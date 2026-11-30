(function () {
  'use strict';
  var root = document.documentElement;
  var storageKey = 'portal-blackfriday:theme';
  var saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey) || 'null'); } catch (e) { saved = null; }
  function apply(value) {
    var theme = (value && value.theme) === 'dark' ? 'dark' : 'light';
    var palette = ['verde', 'azul', 'violeta'].indexOf(value && value.palette) >= 0 ? value.palette : 'verde';
    root.dataset.portalPalette = palette;
    root.dataset.theme = theme;
    try { localStorage.setItem(storageKey, JSON.stringify({ palette: palette, theme: theme })); } catch (e) {}
  }
  apply(saved || { palette: 'verde', theme: 'light' });

  function mount() {
    var actionbar = document.querySelector('.appbar-actions,.top-actions');
    if (!actionbar) {
      var host = document.querySelector('.barin,.top-inner,.top,.hero-inner');
      if (!host) return;
      actionbar = document.createElement('div');
      actionbar.className = 'appbar-actions';
      host.appendChild(actionbar);
    }
    var old = document.getElementById('theme-btn');
    if (old) {
      var clean = old.cloneNode(true);
      old.replaceWith(clean);
      clean.remove();
    }
    var wrapper = document.createElement('div');
    wrapper.className = 'portal-theme';
    wrapper.innerHTML = '<button class="portal-theme-button" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Escolher tema" title="Tema"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg></button><div class="portal-theme-menu" role="menu" hidden><button role="menuitemradio" data-palette="verde" data-theme="light"><span class="portal-theme-dot green"></span>Verde claro</button><button role="menuitemradio" data-palette="azul" data-theme="light"><span class="portal-theme-dot blue"></span>Azul claro</button><button role="menuitemradio" data-palette="violeta" data-theme="light"><span class="portal-theme-dot violet"></span>Violeta claro</button><button role="menuitemradio" data-palette="verde" data-theme="dark"><span class="portal-theme-dot dark"></span>Escuro</button></div>';
    var button = wrapper.querySelector('.portal-theme-button');
    var menu = wrapper.querySelector('.portal-theme-menu');
    function sync() {
      var palette = root.dataset.portalPalette || 'verde';
      var theme = root.dataset.theme || 'light';
      Array.prototype.forEach.call(menu.querySelectorAll('button'), function (item) {
        item.setAttribute('aria-checked', String(item.dataset.palette === palette && item.dataset.theme === theme));
      });
      button.setAttribute('aria-label', 'Tema atual: ' + (theme === 'dark' ? 'escuro' : palette + ' claro'));
    }
    button.addEventListener('click', function (event) {
      event.stopPropagation();
      menu.hidden = !menu.hidden;
      button.setAttribute('aria-expanded', String(!menu.hidden));
    });
    menu.addEventListener('click', function (event) {
      var item = event.target.closest('button[data-theme]');
      if (!item) return;
      apply({ palette: item.dataset.palette, theme: item.dataset.theme });
      sync(); menu.hidden = true; button.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', function (event) { if (!wrapper.contains(event.target)) { menu.hidden = true; button.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && !menu.hidden) { menu.hidden = true; button.setAttribute('aria-expanded', 'false'); button.focus(); } });
    actionbar.appendChild(wrapper);
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
}());
