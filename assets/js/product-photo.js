(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function data() {
    var node = document.getElementById('embedded-data') || document.getElementById('data');
    return node ? JSON.parse(node.textContent) : {};
  }

  function products() {
    var d = data();
    return d.products || d.monitors || d.robots || d.tablets || d.tvs || [];
  }

  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function productLabel(item) {
    return ((item.brand || '') + ' ' + (item.model || item.name || '')).trim() || 'Produto';
  }

  function resolveItem(element) {
    var explicit = element.querySelector('[data-product-id],[data-spec],[data-model]');
    var explicitId = explicit && (explicit.dataset.productId || explicit.dataset.spec || explicit.dataset.model);
    if (explicitId) {
      var exact = products().find(function (item) { return String(item.id || item.key) === String(explicitId); });
      if (exact) return exact;
    }
    var text = normalize(element.textContent);
    var matches = products().map(function (item) {
      var full = normalize(productLabel(item));
      var model = normalize(item.model || item.name || '');
      var score = 0;
      if (full && text.indexOf(full) >= 0) score = full.length + 100;
      else if (model && text.indexOf(model) >= 0) score = model.length;
      return { item: item, score: score };
    }).filter(function (entry) { return entry.score > 0; }).sort(function (a, b) { return b.score - a.score; });
    return matches.length ? matches[0].item : null;
  }

  function dialog() {
    var existing = document.getElementById('product-photo-dialog');
    if (existing) return existing;
    var node = document.createElement('dialog');
    node.className = 'product-photo-dialog';
    node.id = 'product-photo-dialog';
    node.setAttribute('aria-labelledby', 'product-photo-dialog-title');
    node.innerHTML = '<div class="product-photo-dialog-head"><h2 id="product-photo-dialog-title"></h2><button class="product-photo-dialog-close" type="button" aria-label="Fechar">×</button></div><div class="product-photo-dialog-body"><div class="product-photo-stage" id="product-photo-stage"></div><p class="product-photo-source" id="product-photo-source"></p></div>';
    node.querySelector('.product-photo-dialog-close').addEventListener('click', function () { node.close(); });
    node.addEventListener('click', function (event) { if (event.target === node) node.close(); });
    document.body.appendChild(node);
    return node;
  }

  function openPhoto(item) {
    var node = dialog();
    var title = node.querySelector('#product-photo-dialog-title');
    var stage = node.querySelector('#product-photo-stage');
    var source = node.querySelector('#product-photo-source');
    var image = item.image || {};
    title.textContent = 'Foto · ' + productLabel(item);
    if (image.rightsStatus === 'confirmed' && image.url) {
      stage.innerHTML = '<img src="' + escapeHtml(image.url) + '" alt="' + escapeHtml(image.label || productLabel(item)) + '" referrerpolicy="no-referrer">';
      source.innerHTML = 'Imagem oficial · ' + (image.source ? '<a href="' + escapeHtml(image.source) + '" target="_blank" rel="noopener">ver origem</a>' : 'origem no fabricante');
    } else {
      stage.innerHTML = '<div class="product-photo-placeholder"><strong>Foto oficial n/i</strong><span>Origem ou direito de uso ainda pendente para este produto.</span></div>';
      source.textContent = image.fieldnote || 'Nenhuma imagem confirmada foi incluída para este item.';
    }
    node.showModal();
  }

  function addButton(container, item) {
    if (!item || container.querySelector('.product-photo-button[data-photo-item-id="' + CSS.escape(String(item.id || item.key)) + '"]')) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'product-photo-button';
    button.dataset.photoItemId = String(item.id || item.key);
    button.setAttribute('aria-label', 'Ver foto de ' + productLabel(item));
    button.title = 'Ver foto oficial';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 15-5-5L5 19"/></svg>';
    button.addEventListener('click', function () { openPhoto(item); });
    container.appendChild(button);
  }

  function decorate(root) {
    Array.prototype.forEach.call(root.querySelectorAll('article.card, article.pc-card, article.box, article.highlight-card, article.spec-card, .grid > article'), function (article) {
      var item = resolveItem(article);
      var target = article.querySelector('.c-act,.card-foot,.cardfoot,.card-actions,.pc-top') || article;
      addButton(target, item);
    });
    Array.prototype.forEach.call(root.querySelectorAll('table tbody tr'), function (row) {
      var item = resolveItem(row);
      var first = row.querySelector('td:first-child');
      var target = row.querySelector('.product-actions') || first;
      if (target) addButton(target, item);
    });
  }

  function start() {
    decorate(document);
    new MutationObserver(function () { decorate(document); }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}());
