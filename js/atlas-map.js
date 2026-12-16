/**
 * Map: Leaflet setup, URL state, basemaps, point layers, layer toggles and mode switching.
 * Classic script: shares globals with the other atlas-*.js files; load order is set in index.html.
 */
// ═══════════════════════════════════════════════════════════════
//  MAP INITIALIZATION
// ═══════════════════════════════════════════════════════════════

let map, currentMode = 'language', playing = false, playInterval = null;
// For modules that cannot see this script's let bindings.
window.atlasGetMode = function () { return currentMode; };
// Embed mode (?embed=1): just the map, timeline and legend, for other sites to show in an iframe.
const ATLAS_EMBED = new URLSearchParams(window.location.search).get('embed') === '1';
if (ATLAS_EMBED) document.documentElement.classList.add('atlas-embed');
let languageMarkers = {}, cultureMarkers = {}, allMarkers = [];
let languageClusterGroup = null;
let cultureClusterGroup = null;
let markerOpacity = 0.85, regionOpacity = 0.4;
let currentBaseTile = null;
let atlasUrlSyncTimer = null;
let atlasUrlSyncSkip = false;
/** Last opened stats detail for share links, Markdown export, and URL sync. */
let atlasLastSelection = null;

let currentLabelTile = null;
let currentBaseKey = 'dark';

/*
 * Basemaps. CARTO's keyless basemaps now return an "API KEY REQUIRED" placeholder for
 * every tile, so dark/light use Esri's keyless canvas services instead. Each entry may add
 * a transparent label layer drawn above the colored washes (non-interactive pane).
 */
const ESRI_TILE = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
const ESRI_CANVAS_ATTR =
  'Basemap: <a class="map-footer-link" href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>, HERE, Garmin, © <a class="map-footer-link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
const baseMaps = {
  dark: {
    url: ESRI_TILE + 'Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    labels: ESRI_TILE + 'Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
    maxNativeZoom: 16,
    opacity: 0.9,
    attribution: ESRI_CANVAS_ATTR
  },
  light: {
    url: ESRI_TILE + 'Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    labels: ESRI_TILE + 'Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
    maxNativeZoom: 16,
    opacity: 0.85,
    attribution: ESRI_CANVAS_ATTR
  },
  satellite: {
    url: ESRI_TILE + 'World_Imagery/MapServer/tile/{z}/{y}/{x}',
    labels: ESRI_TILE + 'Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
    maxNativeZoom: 18,
    opacity: 0.85,
    attribution:
      'Imagery: <a class="map-footer-link" href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>, Maxar, Earthstar Geographics'
  },
  terrain: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    subdomains: 'abc',
    maxNativeZoom: 17,
    opacity: 0.8,
    attribution:
      'Basemap: © <a class="map-footer-link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors, SRTM · <a class="map-footer-link" href="https://opentopomap.org/" target="_blank" rel="noopener">OpenTopoMap</a> (CC-BY-SA)'
  }
};
const BASEMAP_STORAGE_KEY = 'atlasBaseMap';

/** Slider is 0..TIMELINE_SLIDER_MAX; URL and labels use real calendar year (piecewise scale for better drag feel). */
const TIMELINE_MIN_YEAR = -50000;
const TIMELINE_MAX_YEAR = 2025;
const TIMELINE_SLIDER_MAX = 10000;

function lerpT(a, b, t) {
  return a + (b - a) * t;
}
function unlerpT(a, b, y) {
  return (y - a) / (b - a);
}

function yearToT(y) {
  y = Math.max(TIMELINE_MIN_YEAR, Math.min(TIMELINE_MAX_YEAR, y));
  if (y <= -10000) {
    return lerpT(0, 0.12, unlerpT(-50000, -10000, y));
  }
  if (y <= 0) {
    return lerpT(0.12, 0.32, unlerpT(-10000, 0, y));
  }
  if (y <= 1000) {
    return lerpT(0.32, 0.5, unlerpT(0, 1000, y));
  }
  return lerpT(0.5, 1.0, unlerpT(1000, TIMELINE_MAX_YEAR, y));
}

function tToYear(t) {
  t = Math.max(0, Math.min(1, t));
  // Deep time snaps to round numbers, so dragging shows 42,000 BCE rather than 42,033 BCE.
  if (t <= 0.12) {
    return Math.round(lerpT(-50000, -10000, t / 0.12) / 100) * 100;
  }
  if (t <= 0.32) {
    const y = Math.round(lerpT(-10000, 0, (t - 0.12) / 0.2) / 10) * 10;
    return y === 0 ? 1 : y;
  }
  if (t <= 0.5) {
    return Math.round(lerpT(0, 1000, (t - 0.32) / 0.18));
  }
  return Math.round(lerpT(1000, TIMELINE_MAX_YEAR, (t - 0.5) / 0.5));
}

function getAtlasTimelineYear() {
  const s = document.getElementById('timelineSlider');
  if (!s) return TIMELINE_MAX_YEAR;
  const v = parseFloat(s.value);
  if (Number.isNaN(v)) return TIMELINE_MAX_YEAR;
  const t = Math.max(0, Math.min(1, v / TIMELINE_SLIDER_MAX));
  return tToYear(t);
}

function setTimelineSliderToYear(y, skipUpdate) {
  const n = parseInt(y, 10);
  y = Number.isNaN(n) ? TIMELINE_MAX_YEAR : Math.max(TIMELINE_MIN_YEAR, Math.min(TIMELINE_MAX_YEAR, n));
  const el = document.getElementById('timelineSlider');
  if (el) {
    el.value = String(Math.round(yearToT(y) * TIMELINE_SLIDER_MAX));
    atlasSyncTimelineFill();
  }
  if (!skipUpdate && typeof updateTimeline === 'function') {
    updateTimeline(y);
  }
  return y;
}

function updateTimelineFromSlider() {
  atlasStopPlayback();
  const y = getAtlasTimelineYear();
  updateTimeline(y);
}

/** Paints the slider track up to the thumb. */
function atlasSyncTimelineFill() {
  const el = document.getElementById('timelineSlider');
  if (!el) return;
  const pct = (parseFloat(el.value) / parseFloat(el.max || TIMELINE_SLIDER_MAX)) * 100;
  el.style.setProperty('--fill', (Number.isFinite(pct) ? pct : 100).toFixed(2) + '%');
}

window.getAtlasTimelineYear = getAtlasTimelineYear;
window.setTimelineSliderToYear = setTimelineSliderToYear;

function scheduleAtlasURLSync() {
  if (atlasUrlSyncSkip || !map) return;
  clearTimeout(atlasUrlSyncTimer);
  atlasUrlSyncTimer = setTimeout(syncAtlasURLToQuery, 400);
}

/** Longitude in (-180, 180] for stable share URLs with single-world bounds. */
function normalizeAtlasLongitude(lng) {
  let x = Number(lng);
  if (Number.isNaN(x)) return 0;
  x = ((((x + 180) % 360) + 360) % 360) - 180;
  if (x === -180) x = 180;
  return x;
}

function normalizeAtlasLat(lat) {
  let x = Number(lat);
  if (Number.isNaN(x)) return 0;
  return Math.max(-85, Math.min(85, x));
}

function buildAtlasQueryString() {
  const y = String(getAtlasTimelineYear());
  const c = map.getCenter();
  const z = map.getZoom();
  const params = new URLSearchParams();
  params.set('year', y);
  params.set('mode', currentMode);
  params.set('lat', normalizeAtlasLat(c.lat).toFixed(4));
  params.set('lng', normalizeAtlasLongitude(c.lng).toFixed(4));
  params.set('z', String(z));
  if (atlasLastSelection) {
    if (atlasLastSelection.type === 'language') {
      params.set('family', atlasLastSelection.familyKey);
      params.set('lect', atlasLastSelection.item.name);
    } else if (atlasLastSelection.type === 'culture') {
      params.set('culture', atlasLastSelection.cultureKey);
      params.set('site', atlasLastSelection.item.name);
    }
  }
  const jOv = document.getElementById('journeyOverlay');
  if (jOv && jOv.classList.contains('show') && typeof AtlasExplorer !== 'undefined' && typeof AtlasExplorer.getJourneyState === 'function') {
    const st = AtlasExplorer.getJourneyState();
    if (st && st.id) {
      params.set('journey', st.id);
      params.set('journeyStep', String(st.step));
    }
  }
  if (typeof UnescoHeritage !== 'undefined' && UnescoHeritage.isVisible) {
    params.set('unesco', UnescoHeritage.isVisible() ? '1' : '0');
  }
  if (ATLAS_EMBED) params.set('embed', '1');
  return params.toString();
}

function syncAtlasURLToQuery() {
  if (!map || atlasUrlSyncSkip) return;
  const qs = buildAtlasQueryString();
  const next = `${window.location.pathname}?${qs}`;
  if (next !== `${window.location.pathname}${window.location.search}`) {
    history.replaceState(null, '', next);
  }
}

function syncAtlasURLToQueryImmediate() {
  if (!map || atlasUrlSyncSkip) return;
  const qs = buildAtlasQueryString();
  const next = `${window.location.pathname}?${qs}`;
  if (next !== `${window.location.pathname}${window.location.search}`) {
    history.replaceState(null, '', next);
  }
}

function applyAtlasURLFromQuery() {
  if (!map) return;
  const p = new URLSearchParams(window.location.search);
  if (!p.toString()) return;
  const famKey = p.get('family');
  const lectName = p.get('lect');
  const cultureKeyParam = p.get('culture') || p.get('religion');
  const siteName = p.get('site') || p.get('place');
  const hasLect = !!(famKey && lectName);
  const hasCultureSite = !!(cultureKeyParam && siteName);
  const hasJourneyUrl = p.has('journey') && p.has('journeyStep') && !hasLect && !hasCultureSite;
  if (hasJourneyUrl) {
    window._atlasJourneyFromURL = { id: p.get('journey'), step: parseInt(p.get('journeyStep'), 10) || 0 };
  } else {
    window._atlasJourneyFromURL = null;
  }
  atlasUrlSyncSkip = true;
  try {
    if (p.has('unesco')) {
      const uv = p.get('unesco');
      window._atlasUnescoInitialVisible = uv === '0' || uv === 'false' ? false : true;
    } else {
      window._atlasUnescoInitialVisible = undefined;
    }
    if (p.has('year') && !hasJourneyUrl) {
      const y = parseInt(p.get('year'), 10);
      if (!Number.isNaN(y)) {
        const clamped = Math.min(Math.max(y, TIMELINE_MIN_YEAR), TIMELINE_MAX_YEAR);
        setTimelineSliderToYear(clamped, false);
      }
    }
    if (p.has('mode')) {
      const m = p.get('mode');
      if (m === 'language' || m === 'culture' || m === 'compare') {
        setMode(m);
      }
    }
    if (!hasLect && !hasCultureSite && p.has('lat') && p.has('lng')) {
      const lat = normalizeAtlasLat(parseFloat(p.get('lat')));
      const lng = normalizeAtlasLongitude(parseFloat(p.get('lng')));
      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        map.setView([lat, lng], atlasUrlZoom(p, map.getZoom(), 0));
      }
    }
  } finally {
    atlasUrlSyncSkip = false;
  }
  if (hasLect) {
    setTimeout(function () {
      const fam = atlasOwn(LANGUAGE_FAMILIES, famKey);
      if (!fam || !Array.isArray(fam.regions)) return;
      const reg = fam.regions.find(function (r) {
        return r.name === lectName;
      });
      if (reg) {
        setMode('language');
        map.flyTo([reg.lat, reg.lng], atlasUrlZoom(p, 5, 4), { duration: 1.2 });
        showStats(reg, fam, 'language');
      }
    }, 220);
  }
  if (hasCultureSite) {
    setTimeout(function () {
      const rel = atlasOwn(CULTURES, cultureKeyParam);
      if (!rel || !Array.isArray(rel.centers)) return;
      const c = rel.centers.find(function (x) {
        return x.name === siteName;
      });
      if (c) {
        setMode('culture');
        map.flyTo([c.lat, c.lng], atlasUrlZoom(p, 6, 4), { duration: 1.2 });
        showStats(c, rel, 'culture');
      }
    }, 280);
  }
}

/** Own-property lookup, so names like "constructor" from a URL never match. */
function atlasOwn(obj, key) {
  return obj && typeof key === 'string' && Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : null;
}

/** Zoom from a share link, kept finite and inside the map's zoom range. */
function atlasUrlZoom(p, fallback, floor) {
  const raw = p.has('z') ? parseFloat(p.get('z')) : fallback;
  const z = Number.isFinite(raw) ? raw : fallback;
  const lo = Math.max(map.getMinZoom() || 0, floor || 0);
  const hi = Number.isFinite(map.getMaxZoom()) ? map.getMaxZoom() : 14;
  return Math.min(Math.max(z, lo), hi);
}

const ATLAS_HOME_CENTER = [25, 20];
/** One world: tiles are only requested inside it, and the map does not pan past it. */
const ATLAS_WORLD_BOUNDS = L.latLngBounds(L.latLng(-85, -180), L.latLng(85, 180));
const ATLAS_SIDEBAR_KEY = 'atlasSidebarOpen';

/** Default world view, centered on the part of the map not covered by side panels. */
function atlasHomeView(animate) {
  if (!map) return;
  const sb = document.getElementById('sidebar');
  const sp = document.getElementById('statsPanel');
  const narrow = atlasIsNarrow();
  const sideW = sb && !sb.classList.contains('collapsed') && !narrow ? sb.offsetWidth : 0;
  const statsW = sp && !sp.classList.contains('collapsed') && !narrow ? sp.offsetWidth : 0;
  const z = map.getSize().x < 760 ? 2 : 3;
  const pt = map.project(L.latLng(ATLAS_HOME_CENTER[0], ATLAS_HOME_CENTER[1]), z).subtract(L.point((sideW - statsW) / 2, 0));
  const target = map.unproject(pt, z);
  if (animate) map.flyTo(target, z, { duration: 0.8 });
  else map.setView(target, z, { animate: false });
}

/** Reset-view + my-location buttons, stacked under the zoom control. */
const AtlasViewControl = L.Control.extend({
  options: { position: 'topright' },
  onAdd: function () {
    const box = L.DomUtil.create('div', 'leaflet-bar atlas-view-control');
    function addBtn(icon, label, fn) {
      const a = L.DomUtil.create('a', '', box);
      a.href = '#';
      a.title = label;
      a.setAttribute('role', 'button');
      a.setAttribute('aria-label', label);
      a.innerHTML = '<i class="fas ' + icon + '" aria-hidden="true"></i>';
      L.DomEvent.on(a, 'click', function (e) {
        L.DomEvent.preventDefault(e);
        fn();
      });
    }
    addBtn('fa-earth-americas', 'Reset to world view', function () {
      atlasHomeView(true);
    });
    addBtn('fa-location-arrow', 'Show my location', atlasGeolocate);
    L.DomEvent.disableClickPropagation(box);
    return box;
  }
});

/** Cluster bubbles get a ring color per layer so they can be told apart. */
/**
 * Cluster bubble drawn as a small donut whose ring shows the colors of the places inside it,
 * so a bundle of Turkic and Indo-European points looks like both rather than a generic badge.
 */
function atlasClusterIcon(kind) {
  return function (cluster) {
    const n = cluster.getChildCount();
    const size = n < 4 ? 24 : n < 10 ? 28 : n < 50 ? 32 : 38;
    const counts = {};
    cluster.getAllChildMarkers().forEach(function (m) {
      const c = (m.options && m.options.fillColor) || '#64748b';
      counts[c] = (counts[c] || 0) + 1;
    });
    let at = 0;
    const stops = Object.keys(counts)
      .sort(function (a, b) { return counts[b] - counts[a]; })
      .map(function (c) {
        const from = at;
        at += (counts[c] / n) * 360;
        return c + ' ' + from.toFixed(1) + 'deg ' + at.toFixed(1) + 'deg';
      })
      .join(', ');
    const label = n + ' places here. Click to zoom in.';
    return L.divIcon({
      html: '<span class="atlas-cluster-ring" style="background:conic-gradient(' + stops + ')" title="' + label + '"><span class="atlas-cluster-core">' + n + '</span></span>',
      className: 'atlas-cluster atlas-cluster--pie atlas-cluster--' + kind,
      iconSize: L.point(size, size)
    });
  };
}

function initMap() {
  if (window.location.protocol === 'file:') {
    const b = document.getElementById('fileProtocolBanner');
    if (b) b.style.display = 'flex';
  }

  positionTimelineLabels();

  const atlasWorldBounds = ATLAS_WORLD_BOUNDS;

  // Layers panel: remember the user's last choice. With no choice yet, start closed unless the
  // screen is wide enough that the map still gets most of it. Always closed on narrow screens.
  {
    const sb = document.getElementById('sidebar');
    let pref = null;
    try { pref = localStorage.getItem(ATLAS_SIDEBAR_KEY); } catch (e) {}
    const open = !ATLAS_EMBED && !atlasIsNarrow() && (pref === null ? window.innerWidth >= 1600 : pref === '1');
    if (sb) sb.classList.toggle('collapsed', !open);
  }
  atlasSyncPanelState();

  map = L.map('map', {
    center: ATLAS_HOME_CENTER,
    zoom: 3,
    minZoom: 2,
    maxZoom: 14,
    zoomControl: false,
    attributionControl: false,
    maxBounds: atlasWorldBounds,
    maxBoundsViscosity: 1,
    worldCopyJump: true
  });
  try {
    window.atlasMap = map;
  } catch (e) {}
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    map.flyTo = function (latlng, zoom) { return this.setView(latlng, zoom, { animate: false }); };
    map.flyToBounds = function (bounds, opts) { return this.fitBounds(bounds, Object.assign({}, opts, { animate: false })); };
  }
  // Point markers get their own pane above territory shapes (400), so a dot is always
  // clickable even when it sits inside a shaded extent. Place labels (470) draw on top.
  map.createPane('atlasPoints').style.zIndex = 460;

  L.control.zoom({ position: 'topright' }).addTo(map);
  new AtlasViewControl().addTo(map);
  L.control
    .scale({ position: 'bottomleft', maxWidth: 140, metric: true, imperial: true, updateWhenIdle: true })
    .addTo(map);
  atlasHomeView(false);
  const syncScaleVisibility = function () {
    document.getElementById('map').classList.toggle('atlas-map--world-zoom', map.getZoom() < 5);
  };
  map.on('zoomend', syncScaleVisibility);
  syncScaleVisibility();

  setBaseMap(getSavedBaseMapKey());
  buildLayers();
  buildSidebarLayers();

  if (typeof TemporalTerritories !== 'undefined') {
    TemporalTerritories.init(map, {
      geojsonUrl: 'data/temporal-territories.geojson',
      onStateChange: function () {
        buildLegend();
      }
    });
    TemporalTerritories.setRegionOpacityMultiplier(regionOpacity);
  }

  const langPolyOpts = {
    geojsonUrl: 'data/language-family-extents.geojson',
    colors: (function () {
      const c = {};
      Object.keys(LANGUAGE_FAMILIES).forEach(function (k) {
        c[k] = LANGUAGE_FAMILIES[k].color;
      });
      return c;
    })(),
    familyOriginYears: (function () {
      const o = {};
      Object.keys(LANGUAGE_FAMILIES).forEach(function (k) {
        o[k] = LANGUAGE_FAMILIES[k].originYear;
      });
      return o;
    })(),
    getTimelineYear: function () {
      return String(getAtlasTimelineYear());
    },
    fillOpacityBase: 0.32,
    getMode: function () {
      return currentMode;
    },
    buildPopupHtml: function (familyKey) {
      const d = LANGUAGE_FAMILIES[familyKey];
      if (!d) return '<p>—</p>';
      return (
        '<div class="popup-header">' +
        '<div class="popup-icon" style="background:' +
        d.color +
        '22;color:' +
        d.color +
        '">' +
        '<i class="fas ' +
        d.icon +
        '"></i></div>' +
        '<div><div class="popup-title">' +
        escapeRefHtml(familyKey) +
        '</div><div class="popup-subtitle">Illustrative historical spread · not exact political boundaries</div></div></div>' +
        '<div class="popup-body">' +
        '<div class="popup-stat"><span class="popup-stat-label">Speakers (summary)</span><span class="popup-stat-value">' +
        escapeRefHtml(d.speakers) +
        '</span></div>' +
        '<div class="popup-stat"><span class="popup-stat-label">Traditional origin</span><span class="popup-stat-value">' +
        escapeRefHtml(d.origin) +
        '</span></div>' +
        '<p style="font-size:11px;color:var(--text-muted);margin-top:8px;line-height:1.45">Washes are teaching aids for macro-areas, not a census, genetic, or state map. Click markers for lect-level detail.</p>' +
        '</div>'
      );
    }
  };

  const cultPolyOpts = {
    geojsonUrl: 'data/culture-extents.geojson',
    colors: (function () {
      const c = {};
      Object.keys(CULTURES).forEach(function (k) {
        c[k] = CULTURES[k].color;
      });
      return c;
    })(),
    cultureFoundedYears: (function () {
      const o = {};
      Object.keys(CULTURES).forEach(function (k) {
        o[k] = CULTURES[k].foundedYear;
      });
      return o;
    })(),
    getTimelineYear: function () {
      return String(getAtlasTimelineYear());
    },
    fillOpacityBase: 0.3,
    getMode: function () {
      return currentMode;
    },
    buildPopupHtml: function (cultureKey) {
      const d = CULTURES[cultureKey];
      if (!d) return '<p>—</p>';
      return (
        '<div class="popup-header">' +
        '<div class="popup-icon" style="background:' +
        d.color +
        '22;color:' +
        d.color +
        '">' +
        '<i class="fas ' +
        d.icon +
        '"></i></div>' +
        '<div><div class="popup-title">' +
        escapeRefHtml(cultureKey) +
        '</div><div class="popup-subtitle">Illustrative cultural-historical spread</div></div></div>' +
        '<div class="popup-body">' +
        '<div class="popup-stat"><span class="popup-stat-label">Global reach (summary)</span><span class="popup-stat-value">' +
        escapeRefHtml(d.followers) +
        '</span></div>' +
        '<div class="popup-stat"><span class="popup-stat-label">Emergence (conventional)</span><span class="popup-stat-value">' +
        escapeRefHtml(d.founded) +
        '</span></div>' +
        '<p style="font-size:11px;color:var(--text-muted);margin-top:8px;line-height:1.45">These shapes suggest long-run centers and diffusion, not a map of modern believers, syncretism, or law. See markers for anchor sites.</p>' +
        '</div>'
      );
    }
  };

  if (typeof AtlasExplorer !== 'undefined') {
    AtlasExplorer.init(map, {
      dataGetters: {
        getLanguageFamilies: function () {
          return LANGUAGE_FAMILIES;
        },
        getCultures: function () {
          return CULTURES;
        }
      },
      onJourneyUiChange: function () {
        scheduleAtlasURLSync();
      }
    });
  }

  buildLegend();
  updateTimelineFromSlider();

  applyAtlasURLFromQuery();

  atlasRenderRecentList();

  map.on('moveend', scheduleAtlasURLSync);

  var _atlasLoadDone = false;
  function completeAtlasLoad() {
    if (_atlasLoadDone) return;
    _atlasLoadDone = true;
    var el = document.getElementById('loadingOverlay');
    if (el) {
      el.classList.add('hidden');
      el.setAttribute('aria-busy', 'false');
      el.setAttribute('aria-hidden', 'true');
    }
    var lt = document.getElementById('loadingText');
    if (lt) lt.textContent = 'Ready';
    if (map && map.invalidateSize) {
      setTimeout(function () {
        map.invalidateSize(true);
      }, 80);
    }
    document.body.classList.add('atlas-ready');
    atlasMaybeShowIntro();
    if (typeof AtlasFeatures !== 'undefined') {
      AtlasFeatures.loadThemePreference();
    }
    atlasSyncHighContrastButton();
    if (typeof atlasInitSearchFilterCheckboxes === 'function') {
      atlasInitSearchFilterCheckboxes();
    }
  }
  // Block the loading overlay only on language + culture “wash” layers (the main map read).
  // Temporal territories + UNESCO load in parallel but do not delay first interaction.
  const _dataWaits = [];
  if (typeof LanguagePolygons !== 'undefined' && typeof LanguagePolygons.init === 'function') {
    _dataWaits.push(
      LanguagePolygons.init(map, langPolyOpts).then(function (ok) {
        if (typeof LanguagePolygons.setRegionOpacityMultiplier === 'function') {
          LanguagePolygons.setRegionOpacityMultiplier(regionOpacity);
        }
        return ok;
      })
    );
  }
  if (typeof CulturePolygons !== 'undefined' && typeof CulturePolygons.init === 'function') {
    _dataWaits.push(
      CulturePolygons.init(map, cultPolyOpts).then(function (ok) {
        if (typeof CulturePolygons.setRegionOpacityMultiplier === 'function') {
          CulturePolygons.setRegionOpacityMultiplier(regionOpacity);
        }
        return ok;
      })
    );
  }
  if (typeof UnescoHeritage !== 'undefined' && typeof UnescoHeritage.init === 'function') {
    UnescoHeritage.init(map, {
      geojsonUrl: 'data/unesco-heritage.geojson',
      getMarkerOpacity: function () {
        return markerOpacity;
      },
      initialVisible: window._atlasUnescoInitialVisible === true,
      onReady: function (info) {
        const el = document.getElementById('unescoLayerItem');
        const cEl = document.getElementById('unescoLayerCount');
        if (cEl && info && info.featureCount != null && info.ok) {
          cEl.textContent = info.featureCount + ' sites';
        } else if (cEl && info && !info.ok) {
          cEl.textContent = 'unavailable';
        }
        if (el && typeof UnescoHeritage !== 'undefined' && UnescoHeritage.isVisible) {
          el.classList.toggle('inactive', !UnescoHeritage.isVisible());
        }
        buildLegend();
        scheduleAtlasURLSync();
      }
    });
  }
  if (_dataWaits.length) {
    const _min = new Promise(function (r) {
      setTimeout(r, 100);
    });
    Promise.all(_dataWaits.concat(_min)).finally(completeAtlasLoad);
  } else {
    setTimeout(completeAtlasLoad, 0);
  }
  setTimeout(completeAtlasLoad, 5000);
}

function getSavedBaseMapKey() {
  try {
    const k = localStorage.getItem(BASEMAP_STORAGE_KEY);
    if (k && baseMaps[k]) return k;
  } catch (e) {}
  return 'dark';
}

function setBaseMap(key) {
  if (!baseMaps[key]) key = 'dark';
  const def = baseMaps[key];
  currentBaseKey = key;
  if (currentBaseTile) map.removeLayer(currentBaseTile);
  if (currentLabelTile) map.removeLayer(currentLabelTile);
  currentLabelTile = null;
  currentBaseTile = L.tileLayer(def.url, {
    subdomains: def.subdomains || 'abc',
    maxZoom: 19,
    maxNativeZoom: def.maxNativeZoom || 18,
    opacity: def.opacity != null ? def.opacity : 0.85,
    className: 'atlas-basemap-tile',
    noWrap: true,
    bounds: ATLAS_WORLD_BOUNDS,
    updateWhenIdle: true,
    keepBuffer: 2
  }).addTo(map);
  if (def.labels) {
    if (!map.getPane('atlasLabels')) {
      const pane = map.createPane('atlasLabels');
      // Above washes (349/350), territories (400) and point dots (460) so a dot never hides a
      // place name; below cluster bubbles (markerPane, 600). Clicks pass through (pointer-events none).
      pane.style.zIndex = 470;
      pane.style.pointerEvents = 'none';
    }
    currentLabelTile = L.tileLayer(def.labels, {
      pane: 'atlasLabels',
      maxZoom: 19,
      maxNativeZoom: def.maxNativeZoom || 18,
      opacity: 0.8,
      className: 'atlas-label-tile',
      noWrap: true,
      bounds: ATLAS_WORLD_BOUNDS,
      updateWhenIdle: true
    }).addTo(map);
  }
  const attr = document.getElementById('mapFooterBasemap');
  if (attr) attr.innerHTML = def.attribution || '';
  document.querySelectorAll('[data-basemap]').forEach(function (b) {
    const on = b.getAttribute('data-basemap') === key;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  try {
    localStorage.setItem(BASEMAP_STORAGE_KEY, key);
  } catch (e) {}
}

// ═══════════════════════════════════════════════════════════════
//  LAYER BUILDING
// ═══════════════════════════════════════════════════════════════

/** Point size from a speaker/follower count (millions): log scale, 4px (tiny) to ~11px (huge). */
function atlasPointRadius(millions) {
  return Math.round((4 + Math.log10(1 + Math.max(0, millions || 0)) * 2.2) * 10) / 10;
}

/** Solid dot with a thin light outline: reads on dark, light and colored washes alike. */
function atlasPointStyle(opacity) {
  const o = opacity != null ? opacity : markerOpacity;
  return { opacity: Math.min(1, o + 0.05), fillOpacity: o };
}

/** The point whose details are open in the side panel (drawn with a thicker ring). */
let atlasSelectedPoint = null;

function atlasPointWeight(marker, hover) {
  if (marker === atlasSelectedPoint) return 3;
  return hover ? 2.5 : 1.25;
}

function atlasSelectPoint(marker) {
  const prev = atlasSelectedPoint;
  atlasSelectedPoint = marker || null;
  if (prev && prev !== marker) prev.setStyle({ weight: atlasPointWeight(prev, false) });
  if (marker) {
    marker.setStyle({ weight: atlasPointWeight(marker, false) });
    if (marker._map) marker.bringToFront();
  }
}

/** Hover label for a point: its name, and the family or tradition its color stands for. */
function atlasTipHtml(name, group, color) {
  return '<span class="atlas-tip-name">' + escapeRefHtml(name) + '</span>' +
    '<span class="atlas-tip-group"><i style="background:' + color + '"></i>' + escapeRefHtml(group) + '</span>';
}

/** Language or culture point. Hover shows its name; click opens the detail panel (wired by the caller). */
function createCircleMarker(lat, lng, color, radius, opacity, name) {
  const marker = L.circleMarker([lat, lng], Object.assign({
    pane: 'atlasPoints',
    radius: radius,
    fillColor: color,
    color: '#f8fafc',
    weight: 1.25
  }, atlasPointStyle(opacity)));
  if (name) {
    marker.bindTooltip(name, { direction: 'top', offset: L.point(0, -radius - 2), className: 'atlas-tip', opacity: 1 });
  }
  marker.on('mouseover', function () {
    marker.setStyle({ weight: atlasPointWeight(marker, true) });
    marker.bringToFront();
  });
  marker.on('mouseout', function () {
    marker.setStyle({ weight: atlasPointWeight(marker, false) });
  });
  marker.on('click', function () {
    atlasSelectPoint(marker);
  });
  return marker;
}

/**
 * Speaker/follower summary string → millions. Handles "~0.2M", "750K", "1.3B", "75M L1+L2";
 * text with no number ("liturgical; L2 learners") is 0. (A leading "~" used to yield NaN,
 * which gave those markers an invalid radius so they never drew.)
 */
function speakersToNum(s) {
  if (!s || s === '-') return 0;
  const m = String(s).match(/(\d+(?:\.\d+)?)\s*([BMK])?/i);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  const unit = (m[2] || '').toUpperCase();
  if (unit === 'B') return n * 1000;
  if (unit === 'K') return n / 1000;
  return n;
}

function buildLayers() {
  // Only bundle points that would truly overlap, and never once zoomed in: the colored
  // dots are the point of the map, numbered bubbles are a fallback.
  languageClusterGroup = L.markerClusterGroup({
    maxClusterRadius: 28,
    disableClusteringAtZoom: 5,
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: false,
    iconCreateFunction: atlasClusterIcon('lang')
  });
  cultureClusterGroup = L.markerClusterGroup({
    maxClusterRadius: 28,
    disableClusteringAtZoom: 5,
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: false,
    iconCreateFunction: atlasClusterIcon('culture')
  });

  // Build language markers
  Object.entries(LANGUAGE_FAMILIES).forEach(([family, data]) => {
    languageMarkers[family] = [];
    data.regions.forEach(r => {
      const size = atlasPointRadius(speakersToNum(r.speakers));
      const marker = createCircleMarker(r.lat, r.lng, data.color, size, null, atlasTipHtml(r.name, family, data.color));
      marker._familyKey = family;
      marker._type = 'language';
      marker._data = r;
      marker._familyData = data;
      languageMarkers[family].push(marker);
      allMarkers.push(marker);
      languageClusterGroup.addLayer(marker);
      marker.on('click', () => showStats(r, data, 'language'));
    });
  });

  // Build culture-complex markers
  Object.entries(CULTURES).forEach(([cKey, data]) => {
    cultureMarkers[cKey] = [];
    data.centers.forEach(c => {
      const size = atlasPointRadius(speakersToNum(c.followers)) + 0.5;
      const marker = createCircleMarker(c.lat, c.lng, data.color, size, null, atlasTipHtml(c.name, cKey, data.color));
      marker._cultureKey = cKey;
      marker._type = 'culture';
      marker._data = c;
      marker._cultureData = data;
      cultureMarkers[cKey].push(marker);
      allMarkers.push(marker);
      cultureClusterGroup.addLayer(marker);
      marker.on('click', () => showStats(c, data, 'culture'));
    });
  });

  applyMode();
}

function applyMode() {
  if (languageClusterGroup) map.removeLayer(languageClusterGroup);
  if (cultureClusterGroup) map.removeLayer(cultureClusterGroup);

  if (currentMode === 'language' || currentMode === 'compare') {
    languageClusterGroup.addTo(map);
  }
  if (currentMode === 'culture' || currentMode === 'compare') {
    cultureClusterGroup.addTo(map);
  }

  document.getElementById('correlationPanel').classList.toggle('show', currentMode === 'compare');
  if (currentMode === 'compare') buildCorrelations();
  if (typeof LanguagePolygons !== 'undefined' && typeof LanguagePolygons.setMode === 'function') {
    LanguagePolygons.setMode(currentMode);
  }
  if (typeof CulturePolygons !== 'undefined' && typeof CulturePolygons.setMode === 'function') {
    CulturePolygons.setMode(currentMode);
  }
  buildLegend();
}

// ═══════════════════════════════════════════════════════════════
//  SIDEBAR LAYER TOGGLES
// ═══════════════════════════════════════════════════════════════

function buildSidebarLayers() {
  const langContainer = document.getElementById('languageLayers');
  // Keep the title
  const langTitle = langContainer.querySelector('.sidebar-section-title');

  Object.entries(LANGUAGE_FAMILIES).forEach(([name, data]) => {
    const count = data.regions.length;
    const div = document.createElement('div');
    div.className = 'layer-item';
    div.dataset.key = name;
    div.dataset.type = 'language';
    div.innerHTML = `
      <div class="layer-color" style="--c:${data.color}"></div>
      <span class="layer-name">${name}</span>
      <span class="layer-count">${data.speakers}</span>
      <button type="button" class="layer-only" tabindex="-1" title="Show only ${name} (click again to show all)">Only</button>
      <div class="layer-toggle"></div>`;
    div.querySelector('.layer-only').addEventListener('click', e => { e.stopPropagation(); atlasSoloLayer('language', name); });
    if (data.linguistics && data.linguistics.typology) {
      div.title = name + ' — ' + data.linguistics.typology;
    }
    div.addEventListener('click', () => toggleLayer(name, 'language', div));
    langContainer.appendChild(div);
  });

  const relContainer = document.getElementById('cultureLayers');
  Object.entries(CULTURES).forEach(([name, data]) => {
    const div = document.createElement('div');
    div.className = 'layer-item';
    div.dataset.key = name;
    div.dataset.type = 'culture';
    div.innerHTML = `
      <div class="layer-color" style="--c:${data.color}"></div>
      <span class="layer-name">${name}</span>
      <span class="layer-count">${data.followers}</span>
      <button type="button" class="layer-only" tabindex="-1" title="Show only ${name} (click again to show all)">Only</button>
      <div class="layer-toggle"></div>`;
    div.querySelector('.layer-only').addEventListener('click', e => { e.stopPropagation(); atlasSoloLayer('culture', name); });
    div.addEventListener('click', () => toggleLayer(name, 'culture', div));
    relContainer.appendChild(div);
  });

  const scriptContainer = document.getElementById('scriptLayers');
  WRITING_SYSTEMS.forEach(ws => {
    const div = document.createElement('div');
    div.className = 'layer-item layer-item--script';
    const wiki =
      ws.wikipedia
        ? `<a class="script-wiki" href="${ws.wikipedia}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Article</a>`
        : '';
    div.innerHTML = `
      <div class="layer-color" style="background:${ws.color}"></div>
      <div class="layer-item-main">
        <div class="layer-name-row">
          <span class="layer-name" title="${ws.regions}">${ws.name}</span>
          ${wiki}
        </div>
        <span class="script-sample" style="font-family: 'Noto Sans', 'Noto Sans JP', 'Noto Sans SC', 'Segoe UI', system-ui, sans-serif">${ws.sample || ''}</span>
        <span class="script-regions">${ws.regions}</span>
      </div>
      <span class="layer-count">${ws.users}</span>`;
    scriptContainer.appendChild(div);
  });
  atlasEnhanceLayerRows();
}

/**
 * Layer rows are clickable divs; give them checkbox semantics so they work from the keyboard
 * (Tab, then Space or Enter) and announce on/off. aria-checked follows the 'inactive' class.
 */
function atlasEnhanceLayerRows() {
  const rows = document.querySelectorAll('#sidebar .layer-item:not(.layer-item--script)');
  const sync = function (el) { el.setAttribute('aria-checked', el.classList.contains('inactive') ? 'false' : 'true'); };
  rows.forEach(function (el) {
    if (el.dataset.enhanced) return;
    el.dataset.enhanced = '1';
    el.setAttribute('role', 'checkbox');
    el.tabIndex = 0;
    const nameEl = el.querySelector('.layer-name');
    if (nameEl) el.setAttribute('aria-label', nameEl.textContent.trim());
    sync(el);
    el.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); el.click(); }
    });
    new MutationObserver(function () { sync(el); }).observe(el, { attributes: true, attributeFilter: ['class'] });
  });
}

// ── First-visit guide ──
const ATLAS_INTRO_KEY = 'atlasIntroSeen';

/** Shows the guide once, on a plain visit (not when a share link already opens something). */
function atlasMaybeShowIntro() {
  const el = document.getElementById('atlasIntro');
  if (!el) return;
  let seen = null;
  try { seen = localStorage.getItem(ATLAS_INTRO_KEY); } catch (e) {}
  const q = new URLSearchParams(window.location.search);
  const deepLink = ['family', 'lect', 'culture', 'religion', 'site', 'place', 'journey'].some(function (k) { return q.has(k); });
  if (seen || deepLink || ATLAS_EMBED) return;
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
    const verb = el.querySelector('.atlas-intro-verb');
    if (verb) verb.textContent = 'Tap';
  }
  el.hidden = false;
  requestAnimationFrame(function () { el.classList.add('show'); });
}

function atlasCloseIntro() {
  const el = document.getElementById('atlasIntro');
  try { localStorage.setItem(ATLAS_INTRO_KEY, '1'); } catch (e) {}
  if (!el || el.hidden) return;
  el.classList.remove('show');
  el.hidden = true;
}

/** Show only one family or culture; when it is already the only one shown, show them all again. */
function atlasSoloLayer(type, key) {
  const rows = Array.prototype.slice.call(document.querySelectorAll('.layer-item[data-type="' + type + '"]'));
  const alreadySolo = rows.every(function (el) { return (el.dataset.key === key) !== el.classList.contains('inactive'); });
  rows.forEach(function (el) {
    const want = alreadySolo || el.dataset.key === key;
    const isOn = !el.classList.contains('inactive');
    if (isOn !== want) toggleLayer(el.dataset.key, type, el);
  });
}

function toggleLayer(name, type, el) {
  el.classList.toggle('inactive');
  const isInactive = el.classList.contains('inactive');
  const markers = type === 'language' ? languageMarkers[name] : cultureMarkers[name];
  const cluster = type === 'language' ? languageClusterGroup : cultureClusterGroup;
  if (markers && cluster) {
    const year = getAtlasTimelineYear();
    markers.forEach(m => {
      let yearOk = true;
      if (m._type === 'language' && m._familyData) {
        yearOk = year >= m._familyData.originYear;
      }
      if (m._type === 'culture' && m._cultureData) {
        yearOk = year >= m._cultureData.foundedYear;
      }
      if (isInactive) {
        cluster.removeLayer(m);
      } else if (yearOk) {
        cluster.addLayer(m);
      }
    });
  }
  if (type === 'language' && typeof LanguagePolygons !== 'undefined' && typeof LanguagePolygons.setFamilyVisible === 'function') {
    LanguagePolygons.setFamilyVisible(name, !isInactive);
  }
  if (type === 'culture' && typeof CulturePolygons !== 'undefined' && typeof CulturePolygons.setCultureVisible === 'function') {
    CulturePolygons.setCultureVisible(name, !isInactive);
  }
}

function toggleUnescoLayer(el) {
  if (!el) return;
  el.classList.toggle('inactive');
  const on = !el.classList.contains('inactive');
  if (typeof UnescoHeritage !== 'undefined' && typeof UnescoHeritage.setVisible === 'function') {
    UnescoHeritage.setVisible(on);
  }
  buildLegend();
  scheduleAtlasURLSync();
}

function fitUnescoBounds() {
  if (!map || typeof UnescoHeritage === 'undefined' || typeof UnescoHeritage.getBounds !== 'function') return;
  const b = UnescoHeritage.getBounds();
  if (b && typeof b.isValid === 'function' && b.isValid()) {
    map.fitBounds(b, { padding: [36, 36], maxZoom: 6, animate: true });
  } else {
    showAtlasToast('UNESCO data still loading or unavailable');
  }
}

// ═══════════════════════════════════════════════════════════════
//  MODE SWITCHING
// ═══════════════════════════════════════════════════════════════

function setMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.mode-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.mode === mode);
    t.setAttribute('aria-pressed', t.dataset.mode === mode ? 'true' : 'false');
  });
  // Only the toggles that affect the current mode are expanded in the layers panel.
  const langSec = document.getElementById('languageLayers');
  const cultSec = document.getElementById('cultureLayers');
  if (langSec) langSec.open = mode !== 'culture';
  if (cultSec) cultSec.open = mode !== 'language';
  applyMode();
  scheduleAtlasURLSync();
  refreshMapViewChip();
  if (mode === 'compare') {
    let seen = false;
    try { seen = localStorage.getItem('atlasCompareHintSeen') === '1'; } catch (e) {}
    if (!seen) {
      showAtlasToast('Compare shows languages and cultures together. The bridges card lists which ones tend to go hand in hand.', 6000);
      try { localStorage.setItem('atlasCompareHintSeen', '1'); } catch (e) {}
    }
  }
}
