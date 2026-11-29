(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char];
    });
  }

  function dataset() {
    var node = document.getElementById("embedded-data") || document.getElementById("data");
    if (!node) return [];
    var data = JSON.parse(node.textContent);
    return data.products || data.monitors || data.robots || data.tablets || data.tvs || [];
  }

  function money(value) {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
  }

  function itemFor(article) {
    var spec = article.querySelector("[data-spec],[data-model]");
    if (!spec) return null;
    var id = spec.dataset.spec || spec.dataset.model;
    return dataset().find(function (item) { return String(item.id || item.key) === id; }) || null;
  }

  function pointsFor(history, months) {
    var cutoff = history.points.length ? new Date(history.points.at(-1).date) : new Date();
    cutoff.setMonth(cutoff.getMonth() - months);
    return history.points.filter(function (point) { return new Date(point.date + "T00:00:00") >= cutoff; });
  }

  function chart(points, installmentPoints) {
    if (!points.length) return '<p>Sem pontos disponíveis para o período.</p>';
    var width = 760, height = 260, left = 54, right = 18, top = 18, bottom = 38;
    var values = points.map(function (point) { return point.price; });
    if (installmentPoints) values = values.concat(installmentPoints.map(function (point) { return point.price; }));
    var low = Math.min.apply(null, values), high = Math.max.apply(null, values);
    var padding = Math.max((high - low) * 0.08, 1);
    var minY = low - padding, maxY = high + padding;
    var firstTime = Date.parse(points[0].date), lastTime = Date.parse(points.at(-1).date);
    var spanTime = Math.max(lastTime - firstTime, 86400000);
    var x = function (date) { return left + (Date.parse(date) - firstTime) / spanTime * (width - left - right); };
    var y = function (price) { return top + (maxY - price) / (maxY - minY) * (height - top - bottom); };
    function stepPath(series) { var out = "M " + x(series[0].date) + " " + y(series[0].price); for (var i = 1; i < series.length; i += 1) out += " H " + x(series[i].date) + " V " + y(series[i].price); return out; }
    var path = stepPath(points), installmentPath = installmentPoints ? stepPath(installmentPoints) : null;
    var ticks = [high, (high + low) / 2, low].map(function (value) {
      var yy = y(value);
      return '<line x1="' + left + '" y1="' + yy + '" x2="' + (width - right) + '" y2="' + yy + '" stroke="#d9dde5" stroke-dasharray="4 4"/><text x="' + (left - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="12" fill="currentColor">' + escapeHtml(money(value)) + "</text>";
    }).join("");
    return '<svg viewBox="0 0 ' + width + " " + height + '" role="img" aria-label="Gráfico em degraus do histórico de preços" style="display:block;width:100%;height:auto;min-height:180px"><rect width="100%" height="100%" fill="transparent"/>' + ticks + '<path d="' + path + '" fill="none" stroke="#167d55" stroke-width="3" vector-effect="non-scaling-stroke"/>' + (installmentPath ? '<path d="' + installmentPath + '" fill="none" stroke="#1351b4" stroke-width="3" stroke-dasharray="7 4" vector-effect="non-scaling-stroke"/>' : '') + '<text x="' + left + '" y="' + (height - 10) + '" font-size="12" fill="currentColor">' + escapeHtml(points[0].date.split("-").reverse().slice(0, 2).join("/")) + '</text><text x="' + (width - right) + '" y="' + (height - 10) + '" text-anchor="end" font-size="12" fill="currentColor">' + escapeHtml(points.at(-1).date.split("-").reverse().slice(0, 2).join("/")) + "</text></svg>";
  }

  function historyDialog() {
    var existing = document.getElementById("spec-dialog") || document.getElementById("dialog");
    if (existing && existing.tagName === "DIALOG") {
      var existingTitle = existing.querySelector("#dialog-title");
      var existingBody = existing.querySelector("#dialog-body");
      if (existingTitle && existingBody) return { dialog: existing, title: existingTitle, body: existingBody };
    }
    var dialog = document.getElementById("price-history-dialog");
    if (dialog) return {
      dialog: dialog,
      title: dialog.querySelector("#price-history-title"),
      body: dialog.querySelector("#price-history-body")
    };
    dialog = document.createElement("dialog");
    dialog.id = "price-history-dialog";
    dialog.setAttribute("aria-labelledby", "price-history-title");
    dialog.style.cssText = "width:min(820px,calc(100% - 24px));max-height:88vh;border:1px solid #d8dce4;border-radius:16px;padding:0;background:#fff;color:#172033";
    dialog.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 18px;border-bottom:1px solid #e4e7ed"><h2 id="price-history-title" style="margin:0;font-size:18px"></h2><button type="button" aria-label="Fechar" style="border:0;background:transparent;font-size:24px;cursor:pointer">×</button></div><div id="price-history-body" style="padding:18px;overflow:auto"></div>';
    dialog.querySelector("button").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
    document.body.appendChild(dialog);
    return {
      dialog: dialog,
      title: dialog.querySelector("#price-history-title"),
      body: dialog.querySelector("#price-history-body")
    };
  }

  function showHistory(item) {
    var history = item.priceHistory;
    if (!history || ["ok", "partial"].indexOf(history.status) < 0) return;
    var modal = historyDialog();
    modal.title.textContent = "Histórico · " + (item.brand || "") + " " + (item.model || item.name || "");
    var body = modal.body;
    var render = function (months) {
      var points = pointsFor(history, months);
      body.innerHTML =
        '<div class="history-range-control" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px"><button type="button" data-history-range="1" style="padding:7px 11px;border-radius:999px;border:1px solid #ccd2dc;background:' + (months === 1 ? "#172033;color:#fff" : "#fff;color:#172033") + '">1 mês</button><button type="button" data-history-range="2" style="padding:7px 11px;border-radius:999px;border:1px solid #ccd2dc;background:' + (months === 2 ? "#172033;color:#fff" : "#fff;color:#172033") + '">2 meses</button><button type="button" data-history-range="6" style="padding:7px 11px;border-radius:999px;border:1px solid #ccd2dc;background:' + (months === 6 ? "#172033;color:#fff" : "#fff;color:#172033") + '">6 meses</button><button type="button" data-history-range="12" style="padding:7px 11px;border-radius:999px;border:1px solid #ccd2dc;background:' + (months === 12 ? "#172033;color:#fff" : "#fff;color:#172033") + '">1 ano</button></div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:14px"><div style="border:1px solid #e1e5ec;border-radius:10px;padding:10px"><small>Mínimo</small><strong style="display:block">' + money(history.min) + '</strong></div><div style="border:1px solid #e1e5ec;border-radius:10px;padding:10px"><small>Máximo</small><strong style="display:block">' + money(history.max) + '</strong></div><div style="border:1px solid #e1e5ec;border-radius:10px;padding:10px"><small>Atual</small><strong style="display:block">' + money(history.current) + '</strong></div></div>' +
        (history.installment ? '<div style="display:flex;gap:14px;flex-wrap:wrap;margin:0 0 6px;font-size:13px"><span><b style="color:#167d55">—</b> À vista</span><span><b style="color:#1351b4">- -</b> Parcelado</span></div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:14px"><div style="border:1px solid #dfe3ea;border-radius:10px;padding:10px"><small>Parcelado mínimo</small><strong style="display:block">' + money(history.installment.min) + '</strong></div><div style="border:1px solid #dfe3ea;border-radius:10px;padding:10px"><small>Parcelado máximo</small><strong style="display:block">' + money(history.installment.max) + '</strong></div><div style="border:1px solid #dfe3ea;border-radius:10px;padding:10px"><small>Parcelado atual</small><strong style="display:block">' + money(history.installment.current) + '</strong></div></div>' : '') +
        chart(points, history.installment ? pointsFor({points:history.installment.points}, months) : null) +
        '<p style="margin:12px 0 0"><a href="' + escapeHtml(history.sourceUrl) + '" target="_blank" rel="noopener">Ver produto no ' + escapeHtml(history.source) + ' →</a></p>' +
        '<p style="font-size:13px;color:#596273;margin:10px 0 0"><strong>Aviso:</strong> histórico do menor preço observado e diário; o preço pode mudar. A Amazon é excluída das ofertas/recomendações do portal.</p>' +
        (history.status === "partial" ? '<p style="font-size:13px;color:#8a4b08"><strong>Cobertura parcial:</strong> o período disponibilizado é menor ou incompleto.</p>' : "") +
        '<p style="font-size:12px;color:#6f7785">Fonte: ' + escapeHtml(history.source) + " · " + escapeHtml(history.date) + " · " + escapeHtml(history.confidence) + " confiança</p>";
      body.querySelectorAll("[data-history-range]").forEach(function (button) {
        button.addEventListener("click", function () { render(Number(button.dataset.historyRange)); });
      });
    };
    render(1);
    modal.dialog.showModal();
  }

  function decorate(root) {
    Array.prototype.forEach.call(root.querySelectorAll("article"), function (article) {
      var price = article.querySelector(".price,.c-price");
      if (!price || article.querySelector(".price-history-button")) return;
      var item = itemFor(article);
      if (!item) return;
      var active = !!item.priceHistory && ["ok", "partial"].indexOf(item.priceHistory.status) >= 0;
      var button = document.createElement("button");
      button.type = "button";
      button.className = "price-history-button";
      button.textContent = "$";
      button.disabled = !active;
      button.title = active ? "Abrir histórico de preços no Zoom" : "Histórico de preços indisponível no momento";
      button.setAttribute("aria-label", button.title);
      button.style.cssText = "margin-left:8px;width:28px;height:28px;padding:0;border:1px solid #bfc6d2;border-radius:8px;background:" + (active ? "#fff;color:#172033;cursor:pointer" : "#eef0f3;color:#858b96;cursor:not-allowed") + ";font-weight:800;vertical-align:middle";
      if (active) button.addEventListener("click", function () { showHistory(item); });
      price.appendChild(button);
    });
    Array.prototype.forEach.call(root.querySelectorAll("table tbody tr"), function (row) {
      if (row.querySelector(".price-history-button")) return;
      var item = itemFor(row);
      if (!item) return;
      var cells = Array.prototype.slice.call(row.querySelectorAll("td"));
      var target = cells.find(function (cell) { return /R\$/.test(cell.textContent || ""); });
      if (!target) return;
      var active = !!item.priceHistory && ["ok", "partial"].indexOf(item.priceHistory.status) >= 0;
      var button = document.createElement("button");
      button.type = "button";
      button.className = "price-history-button";
      button.textContent = "$";
      button.disabled = !active;
      button.title = active ? "Abrir histórico de preços no Zoom" : "Histórico de preços ainda não mapeado para este produto";
      button.setAttribute("aria-label", button.title);
      button.style.cssText = "margin-left:6px;width:28px;height:28px;padding:0;border:1px solid #bfc6d2;border-radius:8px;background:" + (active ? "#fff;color:#172033;cursor:pointer" : "#eef0f3;color:#858b96;cursor:not-allowed") + ";font-weight:800;vertical-align:middle";
      if (active) button.addEventListener("click", function () { showHistory(item); });
      target.appendChild(button);
    });
  }

  function start() {
    decorate(document);
    new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) { decorate(mutation.target.nodeType === 1 ? mutation.target : document); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
}());
