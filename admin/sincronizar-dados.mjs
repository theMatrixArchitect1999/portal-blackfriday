import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const categories = [
  { slug: "tvs", collection: "tvs", id: "data" },
  { slug: "monitores", collection: "monitors", id: "embedded-data" },
  { slug: "robos-aspiradores", collection: "robots", id: "embedded-data" },
  { slug: "aspiradores-verticais", collection: "products", id: "embedded-data" },
];

for (const category of categories) {
  const dataPath = path.join(root, "categorias", category.slug, "dados.json");
  const pagePath = path.join(root, "categorias", category.slug, "index.html");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  let html = fs.readFileSync(pagePath, "utf8");
  const marker = new RegExp(
    `<script(?: type="application/json")? id="${category.id}"(?: type="application/json")?>[\\s\\S]*?<\\/script>`,
  );
  const replacement = `<script type="application/json" id="${category.id}">${JSON.stringify(data)}</script>`;

  if (marker.test(html)) {
    html = html.replace(marker, replacement);
  } else {
    const runtimeMarker = '<script>\n"use strict";';
    if (!html.includes(runtimeMarker)) {
      throw new Error(`Marcador de script não encontrado em ${pagePath}`);
    }
    html = html.replace(runtimeMarker, `${replacement}\n${runtimeMarker}`);
  }

  if (category.slug === "robos-aspiradores") {
    html = html.replace(
      /fetch\("\.\/dados\.json",\{cache:"no-store"\}\)[^\n]+/,
      'try{DATA=JSON.parse(document.getElementById("embedded-data").textContent);ROBOTS=DATA.robots;boot();}catch(e){document.getElementById("cards").innerHTML=\'<div class="empty">Não foi possível carregar os dados locais.</div>\';}',
    );
  }
  if (category.slug === "aspiradores-verticais") {
    html = html.replace(
      /fetch\("\.\/dados\.json",\{cache:"no-store"\}\)[^\n]+/,
      'try{DATA=JSON.parse(document.getElementById("embedded-data").textContent);PRODUCTS=DATA.products;boot();}catch(e){document.getElementById("cards").innerHTML=\'<div class="empty">Não foi possível carregar os dados locais.</div>\';}',
    );
  }

  fs.writeFileSync(pagePath, html);
  console.log(`${category.slug}: ${data[category.collection]?.length ?? 0} itens sincronizados`);
}
