/**
 * Time-filtered territory polygons (history / archaeology / linguistic).
 * Expects Leaflet global L and GeoJSON with properties:
 * id, name, domain, startYear, endYear, description, sources,
 * optional wikipedia (URL), optional links: [{ label, url }],
 * optional image or imageUrl (https, usually Wikimedia Commons thumb), optional imageCaption, optional symbolism (short prose).
 * Popup order: lead image, period & domain, description, symbolism block, sources, links.
 */
(function (global) {
  const DOMAIN_COLORS = {
    history: { fill: '#0ea5e9', stroke: '#bae6fd' },
    archaeology: { fill: '#f59e0b', stroke: '#fde68a' },
    linguistic: { fill: '#a855f7', stroke: '#e9d5ff' }
  };

  /** Per-domain fill caps and a thin dashed outline: these are schematic extents, so they
   *  should read as soft overlays rather than hard borders. */
  const TERR_SHADE = {
    history: { fillCap: 0.42, fillMult: 1.3, weight: 1, strokeOp: 0.5 },
    archaeology: { fillCap: 0.42, fillMult: 1.28, weight: 1, strokeOp: 0.5 },
    linguistic: { fillCap: 0.4, fillMult: 1.3, weight: 1, strokeOp: 0.45 }
  };

  // fill/stroke false (not just opacity 0): an invisible SVG path with a fill still
  // catches clicks, which opened popups for extents not drawn in the current year.
  const HIDDEN = {
    fill: false,
    stroke: false,
    fillOpacity: 0,
    opacity: 0,
    weight: 0,
    color: '#000',
    fillColor: '#000'
  };

  /** Most extents in the data are plain lat/lng boxes. Drawn as-is they read as rendering
   *  glitches, so each box is drawn (and hit-tested) as a rounded zone of the same size. */
  function boxOfRing(ring) {
    if (!ring || ring.length < 4 || ring.length > 5) return null;
    const xs = ring.map(function (pt) { return pt[0]; });
    const ys = ring.map(function (pt) { return pt[1]; });
    const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    const y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    const isBox = ring.every(function (pt) {
      return (pt[0] === x0 || pt[0] === x1) && (pt[1] === y0 || pt[1] === y1);
    });
    return isBox && x1 > x0 && y1 > y0 ? [x0, y0, x1, y1] : null;
  }

  function roundedZone(box, grow) {
    const a = ((box[2] - box[0]) / 2) * (1 + grow);
    const b = ((box[3] - box[1]) / 2) * (1 + grow);
    const cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2;
    const n = 3.4; // superellipse exponent: 2 = ellipse, higher = squarer
    const steps = 72;
    const out = [];
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const c = Math.cos(t), sn = Math.sin(t);
      out.push([
        Math.round((cx + a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n)) * 1e4) / 1e4,
        Math.round((cy + b * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n)) * 1e4) / 1e4
      ]);
    }
    out.push(out[0].slice());
    return [out];
  }

  function softenBoxGeometry(geom) {
    if (!geom || !geom.coordinates) return geom;
    const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : null;
    if (!polys || !polys.length) return geom;
    const boxes = polys.map(function (poly) { return poly.length === 1 ? boxOfRing(poly[0]) : null; });
    if (boxes.some(function (bx) { return !bx; })) return geom;
    if (boxes.length === 1) return { type: 'Polygon', coordinates: roundedZone(boxes[0], 0) };
    // Several touching boxes: grow each a little so the rounded parts overlap instead of
    // leaving a seam (the layer fills with the nonzero rule, so overlaps are not holes).
    return { type: 'MultiPolygon', coordinates: boxes.map(function (bx) { return roundedZone(bx, 0.06); }) };
  }

  let mapInstance = null;
  let geoLayer = null;
  let domainEnabled = { history: true, archaeology: true, linguistic: true };
  let regionOpacityMultiplier = 0.4;
  let baseFillOpacity = 0.32;
  let currentYear = 2025;
  let loadError = null;
  let loadState = 'pending';
  let fc = null;
  let onStateChange = null;

  function ringArea(ring) {
    if (!ring || ring.length < 3) return 0;
    let a = 0;
    const n = ring.length - 1;
    for (let i = 0; i < n; i++) {
      a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
    }
    return Math.abs(a / 2);
  }

  function featureArea(feature) {
    const g = feature.geometry;
    if (!g) return 0;
    if (g.type === 'Polygon') return ringArea(g.coordinates[0]);
    if (g.type === 'MultiPolygon') {
      return g.coordinates.reduce(function (sum, poly) {
        return sum + ringArea(poly[0]);
      }, 0);
    }
    return 0;
  }

  function formatYear(y) {
    if (y >= 0) return y + ' CE';
    var a = Math.abs(y);
    if (a >= 10000) return a / 1000 + 'k BCE';
    return a + ' BCE';
  }

  function safeImageUrl(u) {
    if (!u || typeof u !== 'string') return '';
    u = u.trim();
    if (u.indexOf('https://') !== 0) return '';
    if (u.length > 2000) return '';
    return u;
  }

  function buildPopupImageBlock(p) {
    const raw = p.image || p.imageUrl;
    const url = safeImageUrl(raw);
    if (!url) return '';
    const cap = p.imageCaption ? escapeHtml(p.imageCaption) : '';
    const credit = p.imageCredit ? escapeHtml(p.imageCredit) : '';
    const alt = escapeHtml(
      (p.imageCaption && String(p.imageCaption).trim()) || p.name || 'Illustration'
    );
    return (
      '<div class="territory-popup-img-block">' +
      '<div class="territory-img-err-fallback" aria-hidden="true">Image unavailable</div>' +
      '<img class="territory-popup-img" src="' +
      escapeHtml(url) +
      '" alt="' +
      alt +
      '" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="var b=this.closest(&quot;.territory-popup-img-block&quot;);if(b){b.classList.add(&quot;territory-img-block--err&quot;);}" />' +
      (cap
        ? '<div class="territory-popup-img-cap">' + cap + '</div>'
        : '<div class="territory-popup-img-cap" style="opacity:0.75">Wikimedia Commons (open license) · via Wikipedia</div>') +
      (credit ? '<div class="territory-popup-img-credit">' + credit + '</div>' : '') +
      '</div>'
    );
  }

  function buildSymbolismBlock(p) {
    const sym = p.symbolism;
    if (!sym || !String(sym).trim()) return '';
    return (
      '<div class="territory-symbolism-block">' +
      '<div class="territory-symbolism-label"><i class="fas fa-palette"></i> Symbolism &amp; display</div>' +
      '<p class="territory-symbolism-text">' +
      escapeHtml(String(sym)) +
      '</p>' +
      '</div>'
    );
  }

  function buildPopup(p) {
    const domain = p.domain || 'history';
    const col = (DOMAIN_COLORS[domain] || DOMAIN_COLORS.history).fill;
    const label =
      domain === 'history'
        ? 'State or empire'
        : domain === 'archaeology'
          ? 'Archaeological culture'
          : 'Language area';
    // How much to trust the shape depends on the kind of evidence behind it.
    const certainty =
      domain === 'history'
        ? 'Documented in written sources. Borders are simplified.'
        : domain === 'archaeology'
          ? 'Known from excavated sites. Dates and edges are estimates.'
          : 'Reconstructed from language evidence. Dates are debated.';
    const headIcon = domain === 'archaeology' ? 'fa-monument' : domain === 'linguistic' ? 'fa-comments' : 'fa-landmark';
    return (
      '<div class="popup-header">' +
      '<div class="popup-icon" style="background:' +
      col +
      '22;color:' +
      col +
      '">' +
      '<i class="fas ' +
      headIcon +
      '"></i></div>' +
      '<div><div class="popup-title">' +
      escapeHtml(p.name) +
      '</div><div class="popup-subtitle">' +
      label +
      '</div></div></div>' +
      '<div class="popup-body territory-popup-body">' +
      buildPopupImageBlock(p) +
      '<div class="popup-stat"><span class="popup-stat-label">Period</span><span class="popup-stat-value">' +
      formatYear(p.startYear) +
      ' – ' +
      formatYear(p.endYear) +
      '</span></div>' +
      '<div class="popup-stat popup-stat--stack territory-certainty"><span class="popup-stat-label">How sure is this?</span><span class="popup-stat-value">' +
      certainty +
      '</span></div>' +
      '<p class="territory-popup-desc">' +
      escapeHtml(p.description || '') +
      '</p>' +
      buildSymbolismBlock(p) +
      '<div class="popup-stat popup-stat--stack" style="margin-top:6px"><span class="popup-stat-label">Sources</span><span class="popup-stat-value">' +
      escapeHtml(p.sources || '—') +
      '</span></div>' +
      buildPopupHistoryLinks(p) +
      '</div>'
    );
  }

  function buildPopupHistoryLinks(p) {
    let html =
      '<div class="popup-history-links" style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08)">' +
      '<div style="font-size:11px;font-weight:600;color:var(--text-muted);margin-bottom:6px">History &amp; reference</div>';
    if (p.wikipedia) {
      html +=
        '<div style="margin-bottom:6px"><a class="ext-ref-link" style="font-size:12px" href="' +
        escapeHtml(p.wikipedia) +
        '" target="_blank" rel="noopener noreferrer">Wikipedia article <i class="fas fa-arrow-up-right-from-square" style="font-size:9px;opacity:0.75"></i></a></div>';
    }
    html +=
      '<div style="margin-bottom:6px"><a class="ext-ref-link" style="font-size:12px" href="https://en.wikipedia.org/wiki/Special:Search?search=' +
      encodeURIComponent(p.name || '') +
      '" target="_blank" rel="noopener noreferrer">Search Wikipedia for this name</a></div>';
    if (p.links && Array.isArray(p.links)) {
      p.links.forEach(function (lnk) {
        if (lnk && lnk.url && lnk.label) {
          html +=
            '<div style="margin-bottom:6px"><a class="ext-ref-link" style="font-size:12px" href="' +
            escapeHtml(lnk.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(lnk.label) +
            ' <i class="fas fa-arrow-up-right-from-square" style="font-size:9px;opacity:0.75"></i></a></div>';
        }
      });
    }
    html += '</div>';
    return html;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function visibleForYear(feature, year) {
    const p = feature.properties;
    if (!p) return false;
    const d = p.domain;
    if (!domainEnabled[d]) return false;
    return year >= p.startYear && year <= p.endYear;
  }

  /** Ray-cast; ring is GeoJSON [lng, lat][] closed ring */
  function pointInRing(lng, lat, ring) {
    if (!ring || ring.length < 3) return false;
    let inside = false;
    const n = ring.length;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = ring[i][0];
      const yi = ring[i][1];
      const xj = ring[j][0];
      const yj = ring[j][1];
      if (Math.abs(yj - yi) < 1e-14) continue;
      const intersect =
        (yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pointInPolygonGeometry(lng, lat, geom) {
    if (!geom || !geom.coordinates) return false;
    if (geom.type === 'Polygon') {
      const rings = geom.coordinates;
      if (!pointInRing(lng, lat, rings[0])) return false;
      for (let h = 1; h < rings.length; h++) {
        if (pointInRing(lng, lat, rings[h])) return false;
      }
      return true;
    }
    if (geom.type === 'MultiPolygon') {
      const polys = geom.coordinates;
      for (let p = 0; p < polys.length; p++) {
        const poly = polys[p];
        if (!poly || !poly.length) continue;
        if (pointInRing(lng, lat, poly[0])) {
          let inHole = false;
          for (let h = 1; h < poly.length; h++) {
            if (pointInRing(lng, lat, poly[h])) {
              inHole = true;
              break;
            }
          }
          if (!inHole) return true;
        }
      }
    }
    return false;
  }

  /** Active temporal features whose polygon contains (lat, lng) for the given year */
  function getContainingTerritories(lat, lng, year) {
    if (!fc) return [];
    const y = parseInt(year, 10);
    if (Number.isNaN(y)) return [];
    const out = [];
    fc.features.forEach(function (f) {
      if (!visibleForYear(f, y)) return;
      if (pointInPolygonGeometry(lng, lat, f.geometry)) {
        out.push(f.properties);
      }
    });
    return out;
  }

  function applyStyles(year) {
    if (!geoLayer) return;
    const layers = [];
    geoLayer.eachLayer(function (layer) {
      const feature = layer.feature;
      const p = feature.properties;
      const show = visibleForYear(feature, year);
      if (show) {
        let domain = p.domain || 'history';
        if (!TERR_SHADE[domain]) domain = 'history';
        const col = DOMAIN_COLORS[domain] || DOMAIN_COLORS.history;
        const spec = TERR_SHADE[domain];
        const fillBase = baseFillOpacity * regionOpacityMultiplier;
        const fillOp = Math.min(spec.fillCap, fillBase * spec.fillMult);
        layer._terrStyle = {
          fill: true,
          stroke: true,
          fillColor: col.fill,
          color: col.stroke,
          weight: spec.weight,
          opacity: spec.strokeOp,
          dashArray: '4 4',
          fillOpacity: fillOp,
          fillRule: 'nonzero',
          lineJoin: 'round',
          lineCap: 'round'
        };
        layer.setStyle(layer._terrStyle);
        layer._terrArea = featureArea(feature);
        layers.push(layer);
      } else {
        layer._terrStyle = null;
        layer.setStyle(HIDDEN);
      }
    });
    layers.sort(function (a, b) {
      return (a._terrArea || 0) - (b._terrArea || 0);
    });
    layers.forEach(function (lyr) {
      lyr.bringToFront();
    });
    notifyState(year);
  }

  function notifyState(year) {
    if (typeof onStateChange !== 'function') return;
    const active = getActiveSummaries(year);
    onStateChange({
      year: year,
      loaded: !!fc,
      error: loadError,
      active: active,
      activeCount: active.length
    });
  }

  function getActiveSummaries(year) {
    if (!fc) return [];
    const y = year == null ? currentYear : year;
    const out = [];
    fc.features.forEach(function (f) {
      if (visibleForYear(f, y)) {
        out.push({
          name: f.properties.name,
          domain: f.properties.domain || 'history',
          id: f.properties.id
        });
      }
    });
    out.sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
    return out;
  }

  function init(map, options) {
    options = options || {};
    mapInstance = map;
    onStateChange = options.onStateChange || null;
    if (options.baseFillOpacity != null) baseFillOpacity = options.baseFillOpacity;
    if (options.regionOpacityMultiplier != null) {
      regionOpacityMultiplier = options.regionOpacityMultiplier;
    }
    const url = options.geojsonUrl || 'data/temporal-territories.geojson';

    geoLayer = L.geoJSON({ type: 'FeatureCollection', features: [] }, {
      style: function () {
        return HIDDEN;
      },
      onEachFeature: function (feature, layer) {
        layer.bindPopup(buildPopup(feature.properties), {
          maxWidth: 400,
          className: 'atlas-territory-popup',
          maxHeight: 480
        });
        layer._terrArea = featureArea(feature);
        // Hover firms up the outline so it is clear the zone can be clicked.
        layer.on('mouseover', function () {
          if (!layer._terrStyle) return;
          layer.setStyle({ weight: 2, opacity: 0.9, dashArray: null, fillOpacity: Math.min(0.5, layer._terrStyle.fillOpacity + 0.08) });
        });
        layer.on('mouseout', function () {
          if (layer._terrStyle) layer.setStyle(layer._terrStyle);
        });
      }
    }).addTo(map);

    var resolveDataLoad;
    api.loadPromise = new Promise(function (r) {
      resolveDataLoad = r;
    });

    fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        loadError = null;
        loadState = 'ok';
        geoLayer.clearLayers();
        // Add features one at a time: a single malformed geometry used to make
        // L.GeoJSON throw and silently drop every territory on the map.
        const good = [];
        (data && data.features ? data.features : []).forEach(function (raw) {
          const f = raw && raw.geometry ? Object.assign({}, raw, { geometry: softenBoxGeometry(raw.geometry) }) : raw;
          try {
            geoLayer.addData(f);
            good.push(f);
          } catch (err) {
            console.warn(
              '[TemporalTerritories] skipped feature',
              f && f.properties ? f.properties.id || f.properties.name : '?',
              err && err.message ? err.message : err
            );
          }
        });
        fc = Object.assign({}, data, { features: good });
        geoLayer.eachLayer(function (layer) {
          const feature = layer.feature;
          layer._terrArea = featureArea(feature);
        });
        applyStyles(currentYear);
        if (typeof resolveDataLoad === 'function') resolveDataLoad();
      })
      .catch(function (e) {
        loadError = e && e.message ? e.message : String(e);
        loadState = 'error';
        console.warn('[TemporalTerritories]', loadError);
        notifyState(currentYear);
        if (typeof resolveDataLoad === 'function') resolveDataLoad();
      });

    return api;
  }

  function refresh(year) {
    currentYear = parseInt(year, 10);
    applyStyles(currentYear);
  }

  function setRegionOpacityMultiplier(val) {
    regionOpacityMultiplier = Math.max(0, Math.min(1, val));
    applyStyles(currentYear);
  }

  function setDomainEnabled(domain, enabled) {
    if (domainEnabled.hasOwnProperty(domain)) {
      domainEnabled[domain] = !!enabled;
      applyStyles(currentYear);
    }
  }

  function toggleDomain(domain) {
    if (domainEnabled.hasOwnProperty(domain)) {
      domainEnabled[domain] = !domainEnabled[domain];
      applyStyles(currentYear);
    }
    return domainEnabled[domain];
  }

  function getLegendHtml(maxItems) {
    maxItems = maxItems || 14;
    if (loadState === 'pending') {
      return (
        '<div class="legend-title">Historical regions</div>' +
        '<div class="legend-empty">Loading…</div>'
      );
    }
    if (loadError) {
      const isFile = typeof location !== 'undefined' && location.protocol === 'file:';
      const why = isFile
        ? 'this page was opened as <code>file://</code>, so the browser could not load GeoJSON. ' +
          'Run <code>python3 serve_local.py</code> and open ' +
          '<a href="http://127.0.0.1:8766/" target="_blank" rel="noopener" style="color:var(--accent-cyan)">http://127.0.0.1:8766/</a>.'
        : 'the territory data could not be loaded (' + escapeHtml(loadError) + '). Try reloading the page.';
      return (
        '<div class="legend-title">Historical regions</div>' +
        '<div class="legend-item legend-item--territory-error">' +
        '<span class="territory-error-icon" aria-hidden="true">!</span><span><strong>Historical regions unavailable</strong>: ' +
        why +
        '</span></div>'
      );
    }
    const active = getActiveSummaries(currentYear);
    const title = '<div class="legend-title">Historical regions <span class="legend-title-year">' + formatYear(currentYear) + '</span></div>';
    if (!active.length) {
      return title + '<div class="legend-empty">None shown for this year.</div>';
    }
    let html = title + '<ul class="legend-list">';
    active.slice(0, maxItems).forEach(function (item) {
      const col = (DOMAIN_COLORS[item.domain] || DOMAIN_COLORS.history).fill;
      html +=
        '<li><button type="button" class="legend-link" data-terr-id="' + escapeHtml(item.id) + '" title="Zoom to ' + escapeHtml(item.name) + '">' +
        '<span class="lg-sw lg-sw--terr" style="--c:' + col + '"></span>' +
        '<span class="legend-link-text">' + escapeHtml(item.name) + '</span></button></li>';
    });
    html += '</ul>';
    if (active.length > maxItems) {
      html += '<div class="legend-empty">+ ' + (active.length - maxItems) + ' more. Click the map to see what covers a spot.</div>';
    }
    return html;
  }

  function isLoaded() {
    return loadState === 'ok' && !!fc;
  }

  function searchTerritories(query) {
    if (!fc || !query || query.length < 2) return [];
    const qq = query.toLowerCase();
    const out = [];
    for (let i = 0; i < fc.features.length; i++) {
      const f = fc.features[i];
      const p = f.properties;
      if (!p || !p.name) continue;
      const nm = p.name.toLowerCase();
      const id = (p.id && String(p.id).toLowerCase()) || '';
      const sym = (p.symbolism && String(p.symbolism).toLowerCase()) || '';
      if (nm.includes(qq) || id.includes(qq) || sym.includes(qq)) {
        const dom = p.domain || 'history';
        const col = (DOMAIN_COLORS[dom] || DOMAIN_COLORS.history).fill;
        const timeSpan = formatYear(p.startYear) + ' – ' + formatYear(p.endYear);
        out.push({
          type: 'territory',
          territoryId: p.id,
          name: p.name,
          timeSpan: timeSpan,
          detail: dom + ' · historical region',
          color: col,
          icon: 'fa-map-location-dot'
        });
      }
      if (out.length >= 16) break;
    }
    return out;
  }

  function flyToTerritory(id) {
    if (!fc || !mapInstance || !id) return;
    const f = fc.features.find(function (x) {
      return x.properties && x.properties.id === id;
    });
    if (!f || !f.geometry) return;
    const gj = L.geoJSON(f);
    const b = gj.getBounds();
    if (b.isValid()) {
      mapInstance.fitBounds(b, { padding: [48, 48], maxZoom: 6, animate: true, duration: 1 });
    }
  }

  const api = {
    /** Resolves when territory GeoJSON has finished loading (or failed). */
    loadPromise: null,
    init: init,
    refresh: refresh,
    setRegionOpacityMultiplier: setRegionOpacityMultiplier,
    setDomainEnabled: setDomainEnabled,
    toggleDomain: toggleDomain,
    getLegendHtml: getLegendHtml,
    getActiveSummaries: getActiveSummaries,
    isLoaded: isLoaded,
    getLoadError: function () {
      return loadError;
    },
    searchTerritories: searchTerritories,
    flyToTerritory: flyToTerritory,
    getContainingTerritories: getContainingTerritories,
    DOMAIN_COLORS: DOMAIN_COLORS
  };

  global.TemporalTerritories = api;
})(typeof window !== 'undefined' ? window : this);
