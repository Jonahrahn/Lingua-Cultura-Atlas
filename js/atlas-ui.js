/**
 * UI toggles, keyboard shortcuts, dialogs and start-up.
 * Classic script: shares globals with the other atlas-*.js files; load order is set in index.html.
 */
// ═══════════════════════════════════════════════════════════════
//  UI TOGGLES
// ═══════════════════════════════════════════════════════════════

/** Phones / narrow tablets: side panels overlay most of the map, so open one at a time. */
function atlasIsNarrow() {
  return window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
}

/**
 * Single source of truth for side-panel UI state: body classes (shift map controls + legend),
 * header button states, and popup auto-pan padding so popups never open under a panel.
 */
function atlasSyncPanelState() {
  const sb = document.getElementById('sidebar');
  const sp = document.getElementById('statsPanel');
  const sideOpen = !!sb && !sb.classList.contains('collapsed');
  const statsOpen = !!sp && !sp.classList.contains('collapsed');
  document.body.classList.toggle('atlas-sidebar-open', sideOpen);
  document.body.classList.toggle('atlas-stats-open', statsOpen);
  const tour = document.getElementById('journeyOverlay');
  const tourOpen = !!tour && tour.classList.contains('show');
  document.body.classList.toggle('atlas-tour-open', tourOpen);
  const bSide = document.getElementById('btnSidebar');
  if (bSide) {
    bSide.classList.toggle('active', sideOpen);
    bSide.setAttribute('aria-pressed', sideOpen ? 'true' : 'false');
  }
  const bStats = document.getElementById('btnStats');
  if (bStats) bStats.classList.toggle('active', statsOpen);
  const legend = document.getElementById('mapLegend');
  if (legend) {
    legend.classList.toggle('stats-open', statsOpen);
    // The legend folds down while the detail panel or a tour is open (the map is busier then),
    // unless the user opens it again; that choice lasts until the panel closes.
    if (!statsOpen && !tourOpen) delete legend.dataset.peek;
    legend.classList.toggle('map-legend--tucked', (statsOpen || tourOpen) && !legend.dataset.peek);
    atlasSyncLegendAria(legend);
  }
  const corr = document.getElementById('correlationPanel');
  if (corr) {
    if (!statsOpen && !tourOpen) delete corr.dataset.peek;
    corr.classList.toggle('correlation-panel--tucked', (statsOpen || tourOpen) && !corr.dataset.peek);
    atlasSyncCorrelationAria(corr);
  }
  if (typeof L !== 'undefined' && L.Popup) {
    const narrow = atlasIsNarrow();
    const sideW = sideOpen && !narrow && sb ? sb.offsetWidth : 0;
    const statsW = statsOpen && !narrow && sp ? sp.offsetWidth : 0;
    L.Popup.prototype.options.autoPanPaddingTopLeft = L.point(sideW + 12, 12);
    L.Popup.prototype.options.autoPanPaddingBottomRight = L.point(statsW + 12, 12);
  }
}

function setSidebarOpen(open) {
  const sb = document.getElementById('sidebar');
  if (!sb) return;
  sb.classList.toggle('collapsed', !open);
  if (open && atlasIsNarrow()) {
    const sp = document.getElementById('statsPanel');
    if (sp) sp.classList.add('collapsed');
  }
  atlasSyncPanelState();
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const open = sb.classList.contains('collapsed');
  setSidebarOpen(open);
  if (!atlasIsNarrow()) {
    try { localStorage.setItem(ATLAS_SIDEBAR_KEY, open ? '1' : '0'); } catch (e) {}
  }
}

/** Opens the detail panel (used by marker clicks, search, random, share links). */
function openStatsPanel() {
  const sp = document.getElementById('statsPanel');
  if (!sp) return;
  atlasCloseIntro();
  sp.classList.remove('collapsed');
  if (atlasIsNarrow()) {
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.add('collapsed');
  }
  atlasSyncPanelState();
}

function toggleStats() {
  const sp = document.getElementById('statsPanel');
  if (sp.classList.contains('collapsed')) {
    openStatsPanel();
    return;
  }
  sp.classList.add('collapsed');
  atlasSyncPanelState();
  atlasSelectPoint(null);
  atlasLastSelection = null;
  syncAtlasURLToQueryImmediate();
}

/** Show or hide every family (type 'language') or culture (type 'culture') at once. */
function setAllLayers(type, on) {
  document.querySelectorAll('.layer-item[data-type="' + type + '"]').forEach(function (el) {
    const isOn = !el.classList.contains('inactive');
    if (isOn !== on) toggleLayer(el.dataset.key, type, el);
  });
}

// ── More menu (secondary tools) ──
function toggleMoreMenu(show) {
  const menu = document.getElementById('moreMenu');
  const btn = document.getElementById('btnMore');
  if (!menu || !btn) return;
  const on = show === undefined ? !menu.classList.contains('show') : !!show;
  menu.classList.toggle('show', on);
  btn.setAttribute('aria-expanded', on ? 'true' : 'false');
  btn.classList.toggle('active', on);
  if (on) {
    const first = menu.querySelector('.more-menu-item');
    if (first) first.focus();
  }
}

function onMoreMenuClick(e) {
  if (e.target.closest('.more-menu-item')) toggleMoreMenu(false);
}

document.addEventListener('click', function (e) {
  if (!e.target.closest('.more-menu-wrap')) toggleMoreMenu(false);
});

// ── Search keyboard navigation: ↑/↓ to move, Enter to open ──
function onSearchKeydown(e) {
  const re = document.getElementById('searchResults');
  if (!re) return;
  const items = Array.prototype.slice.call(re.querySelectorAll('.search-result-item'));
  const shown = re.classList.contains('show');
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!shown || !items.length) return;
    e.preventDefault();
    let i = items.findIndex(function (el) {
      return el.classList.contains('is-active');
    });
    i = e.key === 'ArrowDown' ? Math.min(items.length - 1, i + 1) : Math.max(0, i - 1);
    items.forEach(function (el, j) {
      el.classList.toggle('is-active', j === i);
    });
    items[i].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const active = items.find(function (el) {
      return el.classList.contains('is-active');
    });
    if (shown && active) {
      active.click();
      return;
    }
    if (e.target.value.trim().length < 2) {
      if (shown && items[0]) items[0].click();
      return;
    }
    // Run the (debounced) search now so Enter always acts on what was typed.
    clearTimeout(searchDebounceTimer);
    handleSearch(e.target.value);
    const first = re.querySelector('.search-result-item');
    if (first) first.click();
  } else if (e.key === 'Escape') {
    re.classList.remove('show');
    e.target.blur();
  }
}

// ── Dialogs: named, focus moves in, Tab stays inside, focus returns on close ──
function atlasInitDialogs() {
  const ids = ['methodologyOverlay', 'shortcutsOverlay', 'journeyOverlay', 'glossaryOverlay', 'bookmarksOverlay', 'archaeologyDisplayOverlay'];
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const visible = function (root) {
    return Array.prototype.filter.call(root.querySelectorAll(FOCUSABLE), function (el) {
      return el.offsetParent !== null || el.getClientRects().length > 0;
    });
  };
  ids.forEach(function (id) {
    const ov = document.getElementById(id);
    if (!ov) return;
    const panel = ov.querySelector('[role="dialog"]') || ov.firstElementChild;
    if (!panel) return;
    const modal = id !== 'journeyOverlay';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', modal ? 'true' : 'false');
    const h = panel.querySelector('h2');
    if (h && !panel.hasAttribute('aria-labelledby')) {
      if (!h.id) h.id = id + 'Title';
      panel.setAttribute('aria-labelledby', h.id);
    }
    if (!panel.hasAttribute('tabindex')) panel.tabIndex = -1;
    let returnTo = null;
    new MutationObserver(function () {
      const open = ov.classList.contains('show');
      if (open && !returnTo) {
        const a = document.activeElement;
        // A menu item disappears with its menu, so hand focus back to the menu button.
        returnTo = a && a.closest && a.closest('#moreMenu') ? document.getElementById('btnMore') : a || document.body;
        setTimeout(function () {
          if (ov.classList.contains('show') && !panel.contains(document.activeElement)) panel.focus({ preventScroll: true });
        }, 30);
      } else if (!open && returnTo) {
        const back = returnTo;
        returnTo = null;
        const a = document.activeElement;
        if ((a === document.body || panel.contains(a) || !a) && back && back !== document.body && document.contains(back) && back.focus) {
          back.focus({ preventScroll: true });
        }
      }
    }).observe(ov, { attributes: true, attributeFilter: ['class'] });
    ov.addEventListener('keydown', function (e) {
      if (!modal || e.key !== 'Tab' || !ov.classList.contains('show')) return;
      const items = visible(panel);
      if (!items.length) { e.preventDefault(); panel.focus(); return; }
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  });

  // More menu: arrows, Home/End, Escape back to the button, closes when focus leaves.
  const menu = document.getElementById('moreMenu');
  const btn = document.getElementById('btnMore');
  if (menu && btn) {
    menu.addEventListener('keydown', function (e) {
      const items = Array.prototype.slice.call(menu.querySelectorAll('.more-menu-item'));
      const i = items.indexOf(document.activeElement);
      let next = null;
      if (e.key === 'ArrowDown') next = items[(i + 1) % items.length];
      else if (e.key === 'ArrowUp') next = items[(i - 1 + items.length) % items.length];
      else if (e.key === 'Home') next = items[0];
      else if (e.key === 'End') next = items[items.length - 1];
      else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        toggleMoreMenu(false);
        btn.focus();
        return;
      }
      if (next) {
        e.preventDefault();
        next.focus();
      }
    });
    menu.addEventListener('focusout', function (e) {
      if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('.more-menu-wrap')) {
        if (e.relatedTarget) toggleMoreMenu(false);
      }
    });
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', atlasInitDialogs);
else atlasInitDialogs();

function toggleFullscreen() {
  const root = document.documentElement;
  try {
    if (!document.fullscreenElement) {
      if (!root.requestFullscreen) {
        showAtlasToast('Fullscreen is not available in this browser');
        return;
      }
      const p = root.requestFullscreen();
      if (p && p.catch) p.catch(function () { showAtlasToast('Fullscreen was blocked by the browser'); });
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  } catch (e) {
    showAtlasToast('Fullscreen is not available in this browser');
  }
}

function setMarkerOpacity(val) {
  markerOpacity = val;
  allMarkers.forEach(m => m.setStyle(atlasPointStyle(val)));
  if (typeof UnescoHeritage !== 'undefined' && typeof UnescoHeritage.setMarkerOpacity === 'function') {
    UnescoHeritage.setMarkerOpacity(val);
  }
}

function setRegionOpacity(val) {
  regionOpacity = val;
  if (typeof TemporalTerritories !== 'undefined' && typeof TemporalTerritories.setRegionOpacityMultiplier === 'function') {
    TemporalTerritories.setRegionOpacityMultiplier(val);
  }
  if (typeof LanguagePolygons !== 'undefined' && typeof LanguagePolygons.setRegionOpacityMultiplier === 'function') {
    LanguagePolygons.setRegionOpacityMultiplier(val);
  }
  if (typeof CulturePolygons !== 'undefined' && typeof CulturePolygons.setRegionOpacityMultiplier === 'function') {
    CulturePolygons.setRegionOpacityMultiplier(val);
  }
}

// ═══════════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', initMap);
window.addEventListener('resize', function () {
  clearTimeout(window._atlasResizeT);
  window._atlasResizeT = setTimeout(atlasSyncPanelState, 150);
});
