import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const categories = [
  { slug: "tvs", collection: "tvs", id: "data" },
  { slug: "monitores", collection: "monitors", id: "embedded-data" },
  { slug: "robos-aspiradores", collection: "robots", id: "embedded-data" },
  { slug: "aspiradores-verticais", collection: "products", id: "embedded-data" },
  { slug: "celulares", collection: "products", id: "embedded-data" },
  { slug: "tablets", collection: "tablets", id: "embedded-data" },
  { slug: "ereaders", collection: "products", id: "embedded-data" },
];

const pendingWrites = [];
for (const category of categories) {
  const dataPath = path.join(root, "categorias", category.slug, "dados.json");
  const pagePath = path.join(root, "categorias", category.slug, "index.html");
  if (!fs.existsSync(dataPath) || !fs.existsSync(pagePath)) {
    console.warn(`${category.slug}: ignorado; dados.json ou index.html ausente`);
    continue;
  }
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  if (["ereaders", "tablets"].includes(category.slug) && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?-03:00$/.test(data.meta?.updatedAt ?? "")) {
    throw new Error(`updatedAt ISO com fuso -03:00 ausente em ${dataPath}`);
  }
  let html = fs.readFileSync(pagePath, "utf8");
  const marker = new RegExp(
    `<script(?: type="application/json")? id="${category.id}"(?: type="application/json")?>[\\s\\S]*?<\\/script>`,
  );
  const serialized = JSON.stringify(data).replaceAll("<", "\\u003c");
  const replacement = `<script type="application/json" id="${category.id}">${serialized}</script>`;
  const matches = html.match(marker);
  if (!matches || matches.length !== 1) {
    throw new Error(`Bloco JSON único não encontrado em ${pagePath}`);
  }

  if (matches) {
    html = html.replace(marker, () => replacement);
  } else {
    const runtimeMarker = '<script>\n"use strict";';
    if (!html.includes(runtimeMarker)) {
      throw new Error(`Marcador de script não encontrado em ${pagePath}`);
    }
    html = html.replace(runtimeMarker, () => `${replacement}\n${runtimeMarker}`);
  }

  if (category.slug === "robos-aspiradores") {
    html = html.replace(
      /fetch\("\.\/dados\.json",\{cache:"no-store"\}\)[^\n]+/,
      'try{DATA=JSON.parse(document.getElementById("embedded-data").textContent);ROBOTS=DATA.robots;boot();}catch(e){document.getElementById("cards").innerHTML=\'<div class="empty">Não foi possível carregar os dados locais.</div>\';}',
    );
  }
  if (category.slug === "aspiradores-verticais" || category.slug === "celulares") {
    html = html.replace(
      /fetch\("\.\/dados\.json",\{cache:"no-store"\}\)[^\n]+/,
      'try{DATA=JSON.parse(document.getElementById("embedded-data").textContent);PRODUCTS=DATA.products;boot();}catch(e){document.getElementById("cards").innerHTML=\'<div class="empty">Não foi possível carregar os dados locais.</div>\';}',
    );
  }

  const finalBlock = html.match(
    new RegExp(`<script type="application/json" id="${category.id}">([\\s\\S]*?)<\\/script>`),
  );
  if (!finalBlock) throw new Error(`Bloco final inválido em ${pagePath}`);
  if (JSON.stringify(JSON.parse(finalBlock[1])) !== JSON.stringify(data)) {
    throw new Error(`JSON final difere de dados.json em ${pagePath}`);
  }
  pendingWrites.push({ pagePath, html, count: data[category.collection]?.length ?? 0, slug: category.slug });
}

for (const write of pendingWrites) {
  fs.writeFileSync(write.pagePath, write.html);
  console.log(`${write.slug}: ${write.count} itens sincronizados`);
}
