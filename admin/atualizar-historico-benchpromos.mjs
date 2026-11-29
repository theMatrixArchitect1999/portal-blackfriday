#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const adminDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(adminDir, '..');
const dataFile = path.join(root, 'categorias/monitores/dados.json');
const productId = 'monitor-gamer-samsung-odyssey-oled-g8-32-oled-4k-240hz--ls32fg810snxzd';
const portalId = 'samsung-odyssey-oled-g8-32-4k-vip';
const sourceUrl = `https://benchpromos.com.br/monitores/${productId}`;
const endpoint = 'https://api.benchpromos.com.br/api';
const query = `query ($input: GetProductHistoryInput!) { productHistory(productHistoryInput: $input) { dailyHistory { lowestPrice lowestInstallmentPrice date } } }`;
const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 20000);
let response;
try {
  response = await fetch(endpoint, {
    method: 'POST', signal: controller.signal,
    headers: { 'content-type': 'application/json', 'user-agent': 'portal-blackfriday-price-history/1' },
    body: JSON.stringify({ variables: { input: { periodInDays: 30, productId } }, query }),
  });
} finally { clearTimeout(timer); }
if (!response.ok) throw new Error(`BenchPromos HTTP ${response.status}`);
const payload = await response.json();
const daily = payload?.data?.productHistory?.dailyHistory;
if (!Array.isArray(daily) || !daily.length) throw new Error('BenchPromos: histórico ausente');
const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const item = data.monitors.find(x => x.id === portalId);
if (!item) throw new Error(`Item ${portalId} não encontrado`);
item.sku = 'LS32FG810SNXZD';
const all = daily.map(x => ({ date: String(x.date).slice(0, 10), price: Number(x.lowestPrice) / 100, installmentPrice: Number(x.lowestInstallmentPrice) / 100 })).filter(x => Number.isFinite(x.price));
const compact = [];
const installmentCompact = [];
for (const point of all) {
  if (!compact.length || compact.at(-1).price !== point.price) compact.push({ date: point.date, price: point.price });
  if (!installmentCompact.length || installmentCompact.at(-1).price !== point.installmentPrice) installmentCompact.push({ date: point.date, price: point.installmentPrice });
}
const current = all.at(-1);
if (compact.at(-1)?.date !== current.date) compact.push({ date: current.date, price: current.price });
if (installmentCompact.at(-1)?.date !== current.date) installmentCompact.push({ date: current.date, price: current.installmentPrice });
item.priceHistory = {
  source: 'BenchPromos', sourceUrl, date: new Date().toISOString(), currency: 'BRL', productId,
  periodMonths: 1, status: 'partial', confidence: 'alta',
  notes: [
    'Histórico público do BenchPromos com cobertura de 30 dias.',
    'Preço à vista em centavos no endpoint; convertido para BRL.',
    'Fonte alternativa ao Zoom; corresponde exatamente ao SKU LS32FG810SNXZD.',
  ],
  points: compact, installment: { points: installmentCompact, min: Math.min(...all.map(x => x.installmentPrice)), max: Math.max(...all.map(x => x.installmentPrice)), current: current.installmentPrice }, rawPoints: all.length, coverageStart: all[0].date, coverageEnd: current.date,
  min: Math.min(...all.map(x => x.price)), max: Math.max(...all.map(x => x.price)),
  current: current.price, currentDate: current.date,
};
fs.writeFileSync(dataFile, JSON.stringify(data, null, 2) + '\n');
console.log(`${portalId}: ${all.length} pontos, ${compact.length} mudanças, R$ ${item.priceHistory.min}–${item.priceHistory.max}`);
