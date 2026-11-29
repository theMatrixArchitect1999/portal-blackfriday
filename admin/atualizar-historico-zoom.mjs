#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const adminDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(adminDir, "..");
const mapPath = path.join(adminDir, "zoom-map.json");
const cachePath = path.join(adminDir, ".zoom-price-history-cache.json");
const dryRun = process.argv.includes("--dry-run");
const force = process.argv.includes("--force");
const timeoutMs = 20_000;
const cacheTtlMs = 6 * 60 * 60 * 1000;
const requestIntervalMs = 1_050;
let lastRequestAt = 0;

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function isoNow() {
  return new Date().toISOString();
}

function exactPortalItem(data, entry) {
  const match = entry.portalMatch;
  if (!match) return null;
  const items = data[match.collection];
  if (!Array.isArray(items)) throw new Error(`${match.dataFile}: coleção ${match.collection} ausente`);
  const candidates = items.filter(item => (item.id || item.key) === match.id);
  if (candidates.length !== 1) throw new Error(`${match.dataFile}: id ${match.id} não é único`);
  const item = candidates[0];
  for (const [key, expected] of Object.entries(match.identity || {})) {
    if (!deepEqual(item[key], expected)) {
      throw new Error(`${match.dataFile}/${match.id}: identidade exata diverge em ${key}`);
    }
  }
  return item;
}

function compactPoints(raw) {
  const byDate = new Map();
  for (const row of raw) {
    if (!row || !/^\d{4}-\d{2}-\d{2}$/.test(row.date || "") || !Number.isFinite(Number(row.price))) continue;
    const point = { date: row.date, price: Number(row.price) };
    if (!byDate.has(point.date) || Number(row.price) < byDate.get(point.date).price) byDate.set(point.date, point);
  }
  const daily = [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
  if (!daily.length) return { daily, compact: [] };
  const compact = [daily[0]];
  for (let index = 1; index < daily.length; index += 1) {
    if (daily[index].price !== compact.at(-1).price) compact.push(daily[index]);
  }
  const last = daily.at(-1);
  if (compact.at(-1).date !== last.date) compact.push(last);
  return { daily, compact };
}

async function waitForRateLimit() {
  const delay = lastRequestAt + requestIntervalMs - Date.now();
  if (delay > 0) await new Promise(resolve => setTimeout(resolve, delay));
  lastRequestAt = Date.now();
}

async function fetchHistory(entry, cache) {
  const cacheEntry = cache.entries?.[entry.zoomProductId];
  if (!force && cacheEntry && Date.now() - Date.parse(cacheEntry.fetchedAt) < cacheTtlMs) {
    return { raw: cacheEntry.raw, cached: true, fetchedAt: cacheEntry.fetchedAt };
  }
  await waitForRateLimit();
  const url = new URL(cache.endpoint);
  url.search = new URLSearchParams({
    tenant: "DEFAULT",
    product_id: entry.zoomProductId,
    period: cache.period,
    amount: String(cache.amount),
  });
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  let response;
  try {
    response = await fetch(url, {
      method: "GET",
      signal: controller.signal,
      headers: { accept: "application/json", "user-agent": "portal-blackfriday-history-updater/1" },
    });
  } finally {
    clearTimeout(timeout);
  }
  if (!response.ok) throw new Error(`${entry.sku}: HTTP ${response.status}`);
  const payload = await response.json();
  const result = payload?.product_price_history;
  if (!result || result.details?.success !== true || !Array.isArray(result.result)) {
    throw new Error(`${entry.sku}: resposta Zoom inesperada`);
  }
  const fetchedAt = isoNow();
  return { raw: result.result, cached: false, fetchedAt };
}

function makeHistory(entry, raw, fetchedAt) {
  const { daily, compact } = compactPoints(raw);
  if (!daily.length) {
    return {
      source: "Zoom",
      sourceUrl: entry.zoomUrl,
      date: fetchedAt,
      currency: "BRL",
      productId: entry.zoomProductId,
      periodMonths: 12,
      status: "unavailable",
      confidence: "baixa",
      notes: [
        "Histórico sem pontos válidos no endpoint do Zoom.",
        "Ofertas da Amazon permanecem excluídas das recomendações do portal.",
      ],
      points: [],
      min: null,
      max: null,
      current: null,
    };
  }
  const minimum = Math.min(...daily.map(point => point.price));
  const maximum = Math.max(...daily.map(point => point.price));
  const current = daily.at(-1);
  const status = daily.length >= 30 ? "ok" : "partial";
  return {
    source: "Zoom",
    sourceUrl: entry.zoomUrl,
    date: fetchedAt,
    currency: "BRL",
    productId: entry.zoomProductId,
    periodMonths: 12,
    status,
    confidence: daily.length >= 300 ? "alta" : daily.length >= 90 ? "média" : "baixa",
    notes: [
      "Série histórica de menor preço diário observada pelo Zoom; não é garantia de preço atual.",
      "Amazon é excluída das ofertas/recomendações deste portal; consulte o Zoom para o histórico completo de lojistas.",
      ...(entry.notes || []),
    ],
    points: compact,
    rawPoints: daily.length,
    coverageStart: daily[0].date,
    coverageEnd: current.date,
    min: minimum,
    max: maximum,
    current: current.price,
    currentDate: current.date,
  };
}

const map = readJson(mapPath);
if (map.version !== 1 || !Array.isArray(map.entries) || map.entries.length < 1) {
  throw new Error("zoom-map.json inválido: versão 1 e ao menos uma entrada são esperadas");
}
const cache = fs.existsSync(cachePath)
  ? readJson(cachePath)
  : { endpoint: map.endpoint, period: map.period, amount: map.amount, entries: {} };
cache.endpoint = map.endpoint;
cache.period = map.period;
cache.amount = map.amount;
cache.entries ||= {};

const results = [];
const changedFiles = new Map();
for (const entry of map.entries) {
  const response = await fetchHistory(entry, cache);
  cache.entries[entry.zoomProductId] = {
    fetchedAt: response.fetchedAt,
    raw: response.raw,
  };
  const history = makeHistory(entry, response.raw, response.fetchedAt);
  let portalAction = "extra demonstrativo (não associado)";
  if (entry.portalMatch) {
    const dataFile = path.join(root, entry.portalMatch.dataFile);
    let data = changedFiles.has(dataFile) ? changedFiles.get(dataFile) : readJson(dataFile);
    const item = exactPortalItem(data, entry);
    item.priceHistory = history;
    changedFiles.set(dataFile, data);
    portalAction = entry.portalMatch.id;
  }
  results.push({
    sku: entry.sku,
    id: entry.zoomProductId,
    points: history.points.length,
    rawPoints: response.raw.length,
    min: history.min,
    max: history.max,
    current: history.current,
    status: history.status,
    confidence: history.confidence,
    portal: portalAction,
    source: response.cached ? "cache" : "endpoint",
  });
}

if (!dryRun) {
  for (const [file, data] of changedFiles) {
    fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
  }
  fs.writeFileSync(cachePath, `${JSON.stringify(cache, null, 2)}\n`);
}

console.table(results);
console.log(dryRun ? "dry-run: nenhum arquivo alterado" : `${changedFiles.size} arquivo(s) de dados atualizado(s)`);
console.log("Nenhuma associação fuzzy foi executada.");
