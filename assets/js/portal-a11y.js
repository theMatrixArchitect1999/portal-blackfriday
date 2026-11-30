(function () {
  "use strict";

  function sync(list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    list.setAttribute("aria-orientation", "horizontal");
    tabs.forEach(function (tab, index) {
      var panelId = tab.getAttribute("aria-controls");
      if (!panelId && tab.dataset.tab) panelId = "panel-" + tab.dataset.tab;
      if (!panelId && tab.dataset.panel) panelId = "panel-" + tab.dataset.panel;
      if (!tab.id) tab.id = (list.id || "tabs") + "-" + (tab.dataset.tab || tab.dataset.panel || index);
      if (panelId) {
        tab.setAttribute("aria-controls", panelId);
        var panel = document.getElementById(panelId);
        if (panel) {
          panel.setAttribute("role", "tabpanel");
          panel.setAttribute("aria-labelledby", tab.id);
          if (!panel.hasAttribute("tabindex")) panel.setAttribute("tabindex", "0");
        }
      }
      var selected = tab.getAttribute("aria-selected") === "true";
      tab.tabIndex = selected ? 0 : -1;
    });
  }

  function layoutViewsBeforeFilters() {
    Array.prototype.forEach.call(document.querySelectorAll('.panel'), function (panel) {
      var filter = panel.querySelector('details.filters');
      if (!filter || !filter.parentNode) return;
      Array.prototype.forEach.call(panel.querySelectorAll('.view-control'), function (control) {
        if (control.closest('details.filters')) return;
        var isBefore = !!(control.compareDocumentPosition(filter) & Node.DOCUMENT_POSITION_FOLLOWING);
        if (!isBefore) filter.parentNode.insertBefore(control, filter);
        control.classList.add('portal-view-before-filters');
      });
    });
  }

  function enhance() {
    Array.prototype.forEach.call(document.querySelectorAll('[role="tablist"]'), sync);
    layoutViewsBeforeFilters();
  }

  function select(tab, focus) {
    var list = tab.closest('[role="tablist"]');
    if (!list) return;
    Array.prototype.forEach.call(list.querySelectorAll('[role="tab"]'), function (item) {
      var active = item === tab;
      item.tabIndex = active ? 0 : -1;
      item.setAttribute("aria-selected", String(active));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[role="tabpanel"]'), function (panel) {
      if (tab.getAttribute("aria-controls") === panel.id) panel.classList.add("active");
      else if (list.contains(document.getElementById(panel.getAttribute("aria-labelledby")))) panel.classList.remove("active");
    });
    if (focus) tab.focus();
  }

  document.addEventListener("keydown", function (event) {
    var tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    var list = tab.closest('[role="tablist"]');
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var current = tabs.indexOf(tab);
    var next = current;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (current + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    select(tabs[next], true);
    tabs[next].click();
  });

  document.addEventListener("click", function (event) {
    var tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    window.setTimeout(function () {
      enhance();
      sync(tab.closest('[role="tablist"]'));
    }, 0);
  });

  enhance();
  if (window.MutationObserver) {
    new MutationObserver(enhance).observe(document.body, { childList: true, subtree: true });
  }
}());
