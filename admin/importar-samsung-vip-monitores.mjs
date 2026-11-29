import fs from "node:fs";

const dataPath = "/Users/tony/Downloads/portal-blackfriday/categorias/monitores/dados.json";
const catalogUrl = "https://vip.samsung.com.br/monitores?initialMap=c&initialQuery=monitores&map=category-1,category-2,category-2&page=4&query=/monitores/monitor-4k/odyssey&sc=77&searchState";
const accessed = "2026-11-29T14:19:00-03:00";
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const offer = (model, price, installments) => ({
  name: "Samsung VIP",
  price,
  available: true,
  url: catalogUrl,
  note: "Preço VIP observado pelo usuário na página autenticada. SKU, CEP, frete, estoque e elegibilidade do cupom ainda não foram confirmados no carrinho.",
  sellerType: "empresa",
  condition: "novo",
  accessed,
  sourceUrl: catalogUrl,
  channel: "samsung-vip",
  channelLabel: "Samsung VIP",
  authRequired: true,
  productTitle: model,
  couponTested: null,
});

const entries = [
  {
    id: "samsung-viewfinity-s7-32-vip",
    model: 'ViewFinity S7 32"',
    resolution: "4K",
    pixels: "3840×2160",
    panel: "n/i",
    flagship: false,
    highlight: "Monitor ViewFinity 4K com preço Samsung VIP",
    price: 1699.01,
    installments: "18x de R$ 99,35 sem juros",
    caveat: "O título da unidade individual não trouxe resolução no trecho, mas o combo adjacente identificou o S7 32 como 4K. Confirmar SKU exato na página do produto.",
  },
  {
    id: "samsung-odyssey-oled-g8-32-4k-vip",
    model: 'Odyssey OLED G8 32" 4K',
    resolution: "4K",
    pixels: "3840×2160",
    panel: "OLED",
    flagship: true,
    highlight: "Odyssey OLED 4K de 32 polegadas no Samsung VIP",
    price: 7699.01,
    installments: "18x de R$ 450,23 sem juros",
    caveat: "Foram observadas duas ofertas VIP do mesmo nome a R$ 7.999 e R$ 7.699; foi preservado o menor valor. Cor, SKU e taxa de atualização precisam ser confirmados.",
  },
  {
    id: "samsung-odyssey-g8-32-6k-vip",
    model: 'Odyssey G8 6K 32"',
    resolution: "6K",
    pixels: "n/i",
    panel: "n/i",
    flagship: true,
    highlight: "Monitor 6K de 32 polegadas no Samsung VIP",
    price: 9599.01,
    installments: "18x de R$ 561,34 sem juros",
    caveat: "A lista confirmou 6K, 32 polegadas e preço; painel, resolução exata, Hz, conexões e SKU ficaram n/i.",
  },
  {
    id: "samsung-odyssey-g5-32-vip",
    model: 'Odyssey G5 32"',
    resolution: "n/i",
    pixels: "n/i",
    panel: "n/i",
    flagship: false,
    highlight: "Odyssey gamer de 32 polegadas com preço Samsung VIP",
    price: 1159,
    installments: "18x de R$ 67,77 sem juros",
    caveat: "A lista confirmou tamanho, linha e preço; resolução, painel, Hz e SKU ficaram n/i.",
  },
];

for (const entry of entries) {
  const item = {
    ...entry,
    brand: "Samsung",
    displaySize: 32,
    hz: "n/i",
    response: "n/i",
    hdr: "n/i",
    shape: "n/i",
    curvature: "n/i",
    connectivity: ["n/i"],
    adaptiveSync: "n/i",
    colorGamut: "n/i",
    brightness: "n/i",
    contrast: "n/i",
    speakers: "n/i",
    ergonomics: "n/i",
    vesa: "n/i",
    warranty: "n/i",
    available: true,
    bestPrice: entry.price,
    priceDate: "2026-11-29",
    priceBasis: `À vista; ${entry.installments}`,
    stores: [offer(entry.model, entry.price, entry.installments)],
    sourceUrls: [catalogUrl],
    confidence: "média",
    pros: ["Preço Samsung VIP publicado", "Venda direta Samsung"],
    cons: ["SKU e ficha completa precisam ser confirmados", "Cupom, frete e elegibilidade devem ser validados no carrinho"],
  };
  delete item.price;
  delete item.installments;
  data.monitors = data.monitors.filter((monitor) => monitor.id !== item.id);
  data.monitors.push(item);
}

data.bundleOffers = [
  ...(data.bundleOffers || []),
  { id: "vip-viewfinity-s7-tab-s10-fe", title: "ViewFinity S7 32 4K + Galaxy Tab S10 FE+", price: 7729, installments: "18x de R$ 451,98 sem juros", channel: "samsung-vip", url: catalogUrl, accessed },
  { id: "vip-viewfinity-s7-galaxy-book-go", title: "ViewFinity S7 32 4K + Galaxy Book Go", price: 4829, installments: "18x de R$ 282,39 sem juros", channel: "samsung-vip", url: catalogUrl, accessed },
  { id: "vip-oled-g8-soundbar-q800h", title: "Odyssey OLED G8 32 4K + Soundbar HW-Q800H", price: 11899, installments: "18x de R$ 695,84 sem juros", channel: "samsung-vip", url: catalogUrl, accessed },
  { id: "vip-oled-g8-essential-s3", title: "Odyssey OLED G8 32 + Essential S3 24", price: 8639, installments: "18x de R$ 505,20 sem juros", channel: "samsung-vip", url: catalogUrl, accessed },
];

data.meta.updatedAt = accessed;
data.meta.updatedAtLabel = "29/11/2026 às 14:19 (Brasília)";
data.meta.note += " Preços Samsung VIP são evidência autenticada compartilhada pelo usuário; combos ficam separados e o cupom ainda não foi aplicado no carrinho.";
data.sources = [
  ...data.sources.filter((source) => source.name !== "Samsung VIP — catálogo de monitores autenticado"),
  {
    name: "Samsung VIP — catálogo de monitores autenticado",
    url: catalogUrl,
    accessed,
    role: "preços VIP unitários e combos; cupom não aplicado sem validação no carrinho",
  },
];

fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`${data.monitors.length} monitores; ${data.bundleOffers.length} combos VIP`);
