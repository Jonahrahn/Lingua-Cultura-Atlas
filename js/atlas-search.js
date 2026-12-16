/**
 * Search, recent places, notes, glossary, saved views and compare.
 * Classic script: shares globals with the other atlas-*.js files; load order is set in index.html.
 */
// ═══════════════════════════════════════════════════════════════
//  SEARCH
// ═══════════════════════════════════════════════════════════════

const ATLAS_SEARCH_RESULT_LIMIT = 50;
let searchDebounceTimer = null;

function dedupeSearchResults(arr) {
  const seen = new Set();
  return arr.filter(function (r) {
    const k = [
      r.type,
      r.name,
      r.detail || '',
      r.territoryId || '',
      r.key || '',
      r.journeyId || '',
      r.step != null ? String(r.step) : ''
    ].join('|');
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function onSearchInput(val) {
  const resultsEl = document.getElementById('searchResults');
  if (!val || String(val).trim().length < 2) {
    clearTimeout(searchDebounceTimer);
    resultsEl.classList.remove('show');
    return;
  }
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(function () {
    handleSearch(val);
  }, 130);
}

function stepTimelineYear(delta) {
  let y = getAtlasTimelineYear() + delta;
  y = Math.max(TIMELINE_MIN_YEAR, Math.min(TIMELINE_MAX_YEAR, y));
  setTimelineSliderToYear(y, false);
}

function jumpToYear(y) {
  atlasStopPlayback();
  setTimelineSliderToYear(y, false);
}

let atlasGeoMarker = null;
function atlasGeolocate() {
  if (!map) return;
  if (!navigator.geolocation) {
    showAtlasToast('Geolocation is not available in this browser');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    function (pos) {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      if (!atlasGeoMarker) {
        atlasGeoMarker = L.circleMarker([lat, lng], {
          pane: 'atlasPoints',
          radius: 8,
          fillColor: '#22d3ee',
          color: '#fff',
          weight: 2,
          fillOpacity: 0.9
        }).addTo(map);
        atlasGeoMarker.bindPopup('<div style="font-size:12px">Your approximate position</div>');
      } else {
        atlasGeoMarker.setLatLng([lat, lng]);
      }
      map.flyTo([lat, lng], Math.max(map.getZoom(), 6), { duration: 1.2 });
      showAtlasToast('Map centered on your location');
    },
    function () {
      showAtlasToast('Location access denied or unavailable');
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 120000 }
  );
}

function atlasNotebookAtCenter() {
  if (typeof AtlasExplorer !== 'undefined' && typeof AtlasExplorer.openNotebookAtCenter === 'function') {
    AtlasExplorer.openNotebookAtCenter();
  }
}

function onSearchFocus() {
  const inp = document.getElementById('searchInput');
  if (!inp) return;
  if (inp.value.trim().length >= 2) {
    onSearchInput(inp.value);
    return;
  }
  if (typeof AtlasFeatures === 'undefined') return;
  const h = AtlasFeatures.getSearchHistory();
  const re = document.getElementById('searchResults');
  if (!h.length || !re) return;
  re.innerHTML =
    '<div class="search-history-label">Recent searches</div>' +
    h.map(function (t) {
      return (
        '<div class="search-result-item search-history-item" role="button" tabindex="0" data-hist="' +
        escapeRefHtml(t).replace(/"/g, '&quot;') +
        '"><div class="search-result-text"><div class="search-result-name">' +
        escapeRefHtml(t) +
        '</div><div class="search-result-detail">Run search</div></div></div>'
      );
    }).join('');
  re.querySelectorAll('.search-history-item').forEach(function (el) {
    const run = function () {
      const v = el.getAttribute('data-hist') || '';
      inp.value = v;
      handleSearch(v);
    };
    el.addEventListener('click', run);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(); }
    });
  });
  re.classList.add('show');
}

function atlasInitSearchFilterCheckboxes() {
  if (typeof AtlasFeatures === 'undefined') return;
  const f = AtlasFeatures.getFilters();
  const map = {
    lang: 'sfLang',
    cult: 'sfCult',
    script: 'sfScript',
    territory: 'sfTerr',
    unesco: 'sfUnesco',
    meta: 'sfMeta'
  };
  Object.keys(map).forEach(function (k) {
    const el = document.getElementById(map[k]);
    if (el) el.checked = !!f[k];
  });
}

function atlasSearchFiltersChanged() {
  if (typeof AtlasFeatures === 'undefined') return;
  AtlasFeatures.setFilters({
    lang: !!document.getElementById('sfLang').checked,
    cult: !!document.getElementById('sfCult').checked,
    script: !!document.getElementById('sfScript').checked,
    territory: !!document.getElementById('sfTerr').checked,
    unesco: !!document.getElementById('sfUnesco').checked,
    meta: !!document.getElementById('sfMeta').checked,
    other: true
  });
  const inp = document.getElementById('searchInput');
  if (inp && inp.value.trim().length >= 2) handleSearch(inp.value);
}

function atlasRenderCompareStripHtml() {
  if (typeof AtlasFeatures === 'undefined') return '';
  const c = AtlasFeatures.getCompare();
  if (!c || !c.a || !c.b) return '';
  const cell = function (x) {
    if (!x) return '—';
    return (
      '<div class="compare-strip-cell"><strong>' +
      escapeRefHtml(x.name) +
      '</strong><div class="compare-strip-mute">' +
      escapeRefHtml(x.familyKey) +
      '</div><div>' +
      escapeRefHtml(x.speakers || '') +
      ' · ' +
      escapeRefHtml(x.script || '') +
      '</div></div>'
    );
  };
  return (
    '<div class="detail-card compare-two-summary" data-key="compare" data-open="1"><div class="detail-card-header"><div class="detail-card-icon" style="background:#6366f122;color:#6366f1"><i class="fas fa-code-compare"></i></div><div><div class="detail-card-title">Compare two languages</div><div class="detail-card-subtitle">Saved in this browser</div></div></div><div class="detail-card-body"><div class="compare-strip">' +
    cell(c.a) +
    cell(c.b) +
    '</div><button type="button" class="ling-copy-btn" onclick="atlasCompareClear()">Clear compare</button></div></div>'
  );
}

function atlasCompareAddFromOpenLect() {
  if (typeof AtlasFeatures === 'undefined' || !atlasLastSelection || atlasLastSelection.type !== 'language') {
    showAtlasToast('Open a language first, then add it to Compare');
    return;
  }
  const c = AtlasFeatures.getCompare();
  const fk = atlasLastSelection.familyKey;
  const it = atlasLastSelection.item;
  if (!c.a) {
    AtlasFeatures.setCompareSlot('a', fk, it);
    showAtlasToast('Compare slot A: ' + it.name);
  } else if (!c.b) {
    AtlasFeatures.setCompareSlot('b', fk, it);
    showAtlasToast('Compare ready: A + B. Scroll detail for the summary card.');
  } else {
    AtlasFeatures.setCompareSlot('a', fk, it);
    AtlasFeatures.setCompareSlot('b', null, null);
    showAtlasToast('Replaced slot A; B cleared. Add a second language to compare.');
  }
  showStats(it, atlasLastSelection.family, 'language');
}

function atlasCompareClear() {
  if (typeof AtlasFeatures === 'undefined') return;
  AtlasFeatures.clearCompare();
  showAtlasToast('Compare slots cleared');
  if (atlasLastSelection) {
    if (atlasLastSelection.type === 'language') {
      showStats(atlasLastSelection.item, atlasLastSelection.family, 'language');
    } else {
      showStats(atlasLastSelection.item, atlasLastSelection.culture, 'culture');
    }
  }
}

// Notes save shortly after each keystroke, bound to the language they were typed for.
var atlasNoteTimer = null;
function atlasQueueLectNoteSave() {
  const sel = atlasLastSelection;
  const ta = document.getElementById('atlasLectNoteField');
  if (typeof AtlasFeatures === 'undefined' || !sel || sel.type !== 'language' || !ta) return;
  const value = ta.value;
  clearTimeout(atlasNoteTimer);
  atlasNoteTimer = setTimeout(function () {
    AtlasFeatures.setLectNote(sel.familyKey, sel.item, value);
  }, 300);
}
window.addEventListener('pagehide', function () { atlasSaveLectNoteFromUI(); });

function atlasSaveLectNoteFromUI() {
  clearTimeout(atlasNoteTimer);
  if (typeof AtlasFeatures === 'undefined' || !atlasLastSelection || atlasLastSelection.type !== 'language') return;
  const ta = document.getElementById('atlasLectNoteField');
  if (!ta) return;
  AtlasFeatures.setLectNote(atlasLastSelection.familyKey, atlasLastSelection.item, ta.value);
}

function atlasToggleGlossary(show) {
  const el = document.getElementById('glossaryOverlay');
  if (!el) return;
  const on = show === undefined ? !el.classList.contains('show') : !!show;
  el.classList.toggle('show', on);
  if (on && typeof AtlasFeatures !== 'undefined' && !el.dataset.glossBuilt) {
    const b = document.getElementById('glossaryBody');
    if (b) {
      b.innerHTML = AtlasFeatures.GLOSSARY.map(function (row) {
        return (
          '<div class="glossary-item" id="' +
          glossaryIdForTerm(row.t) +
          '"><strong>' +
          escapeRefHtml(row.t) +
          '</strong><p>' +
          escapeRefHtml(row.d) +
          '</p></div>'
        );
      }).join('');
    }
    el.dataset.glossBuilt = '1';
  }
  if (on) {
    const x = el.querySelector('.methodology-close');
    if (x) x.focus();
  }
}

function atlasToggleBookmarks(show) {
  const el = document.getElementById('bookmarksOverlay');
  if (!el) return;
  const on = show === undefined ? !el.classList.contains('show') : !!show;
  el.classList.toggle('show', on);
  if (on && typeof AtlasFeatures !== 'undefined') {
    const list = AtlasFeatures.getBookmarks();
    const b = document.getElementById('bookmarksBody');
    if (b) {
      if (!list.length) {
        b.innerHTML = '<p style="color:var(--text-muted);font-size:13px">No saved views yet. Use the bookmark icon in the top bar.</p>';
      } else {
        // Saved views come from browser storage, which anything on this origin can write:
        // every value is escaped and rows are addressed by position, never by stored ids.
        b.innerHTML = list
          .map(function (bm, i) {
            const y = Number(bm.year);
            const when = Number.isFinite(y) ? formatTimelineYearLabel(y) : '';
            return (
              '<div class="bookmark-row"><button type="button" class="bookmark-open" data-bm-idx="' + i + '">' +
              '<span class="bookmark-label">' + escapeRefHtml(bm.label) + '</span>' +
              '<span class="bookmark-meta">' + escapeRefHtml(String(bm.mode || 'language')) + (when ? ' · ' + escapeRefHtml(when) : '') + '</span>' +
              '</button><button type="button" class="ling-copy-btn bookmark-del" data-bm-idx="' + i + '" aria-label="Delete saved view ' +
              escapeRefHtml(bm.label) + '">Delete</button></div>'
            );
          })
          .join('');
        b.querySelectorAll('.bookmark-del').forEach(function (btn) {
          btn.addEventListener('click', function (e) {
            e.stopPropagation();
            e.preventDefault();
            const bm = list[parseInt(btn.getAttribute('data-bm-idx'), 10)];
            if (bm) AtlasFeatures.deleteBookmark(bm.id);
            atlasToggleBookmarks(true);
          });
        });
        b.querySelectorAll('.bookmark-open').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const bm = list[parseInt(btn.getAttribute('data-bm-idx'), 10)];
            atlasToggleBookmarks(false);
            if (bm) AtlasFeatures.loadBookmark(bm);
          });
        });
      }
    }
  }
}

function atlasPromptSaveBookmark() {
  if (typeof AtlasFeatures === 'undefined') return;
  const def = 'View ' + new Date().toISOString().slice(0, 16);
  const label = window.prompt('Name this saved view (stored in this browser only)', def);
  if (label == null || !String(label).trim()) return;
  AtlasFeatures.saveBookmark(String(label).trim());
  showAtlasToast('Saved view: ' + String(label).trim());
}

function atlasCopyAllBookmarkUrls() {
  if (typeof AtlasFeatures === 'undefined') return;
  const t = AtlasFeatures.exportBookmarkUrls();
  if (!t) {
    showAtlasToast('No bookmark URLs to copy');
    return;
  }
  copyAtlasText(t);
  showAtlasToast('Copied ' + t.split('\n').length + ' URL(s) to clipboard');
}

function atlasToggleHighContrastClick() {
  if (typeof AtlasFeatures === 'undefined') return;
  const on = !document.body.classList.contains('atlas-high-contrast');
  AtlasFeatures.setHighContrast(on);
  atlasSyncHighContrastButton();
  showAtlasToast(on ? 'High contrast on' : 'High contrast off');
}

function atlasSyncHighContrastButton() {
  const b = document.getElementById('btnHighContrast');
  if (!b) return;
  const on = document.body.classList.contains('atlas-high-contrast');
  b.classList.toggle('active', on);
  b.setAttribute('aria-checked', on ? 'true' : 'false');
}

function handleSearch(query) {
  const resultsEl = document.getElementById('searchResults');
  if (!query || String(query).trim().length < 2) {
    resultsEl.classList.remove('show');
    return;
  }
  const rawQ = String(query).trim();
  const searchTokens = rawQ.split(/\s+/).filter(function (t) {
    return t.length > 0;
  });
  const q = rawQ.toLowerCase();
  function m(s) {
    if (s == null || s === undefined) return false;
    const h = String(s).toLowerCase();
    return searchTokens.some(function (tok) {
      return h.indexOf(String(tok).toLowerCase()) !== -1;
    });
  }
  let results = [];

  // Search languages
  Object.entries(LANGUAGE_FAMILIES).forEach(([family, data]) => {
    if (m(family)) {
      results.push({ name: family, detail: `Language family · ${data.speakers} speakers`, color: data.color, icon: data.icon, type: 'family', key: family });
    }
    data.regions.forEach(r => {
      if (m(r.name)) {
        results.push({ name: r.name, detail: `${family} · ${r.branch} · ${r.speakers}`, color: data.color, icon: data.icon, type: 'language', data: r, family: data });
      }
      if (r.iso && m(r.iso)) {
        results.push({
          name: r.name + ' (' + r.iso + ')',
          detail: family + ' · ISO 639-3',
          color: data.color,
          icon: data.icon,
          type: 'language',
          data: r,
          family: data
        });
      }
      if (r.glottocode && m(r.glottocode)) {
        results.push({
          name: r.name + ' · ' + r.glottocode,
          detail: family + ' · Glottolog ID',
          color: data.color,
          icon: data.icon,
          type: 'language',
          data: r,
          family: data
        });
      }
      if (r.script && m(r.script)) {
        results.push({
          name: r.name + ' — ' + r.script,
          detail: family + ' · writing system',
          color: data.color,
          icon: 'fa-pen-nib',
          type: 'language',
          data: r,
          family: data
        });
      }
      if (r.countries != null && m(String(r.countries))) {
        const cr =
          typeof r.countries === 'number'
            ? r.countries + (r.countries === 1 ? ' polity' : ' polities (summary)')
            : String(r.countries);
        results.push({
          name: r.name + ' · ' + cr,
          detail: family + ' · country / reach (field)',
          color: data.color,
          icon: data.icon,
          type: 'language',
          data: r,
          family: data
        });
      }
      if (r.references) {
        r.references.forEach(function (ref) {
          if (m(String(ref))) {
            const snip = String(ref).length > 100 ? String(ref).slice(0, 100) + '…' : String(ref);
            results.push({
              name: r.name + ' — source note',
              detail: snip,
              color: data.color,
              icon: 'fa-graduation-cap',
              type: 'language',
              data: r,
              family: data
            });
          }
        });
      }
    });
    if (data.origin && m(data.origin)) {
      results.push({
        name: family + ' · homeland / origin locus',
        detail: 'Origin: ' + data.origin,
        color: data.color,
        icon: 'fa-mountain',
        type: 'family',
        key: family
      });
    }
    (data.scripts || []).forEach(function (sname) {
      if (sname && m(sname)) {
        results.push({
          name: sname + ' · ' + family,
          detail: 'Family writing-system inventory',
          color: data.color,
          icon: 'fa-pen-nib',
          type: 'family',
          key: family
        });
      }
    });
    (data.links || []).forEach(function (lnk) {
      if (m(lnk.label) || m(lnk.url)) {
        results.push({
          name: lnk.label,
          detail: 'Curated family link · ' + family,
          color: data.color,
          icon: 'fa-external-link-alt',
          type: 'family',
          key: family
        });
      }
    });
    (data.references || []).forEach(function (ref) {
      if (m(String(ref))) {
        const sn = String(ref);
        results.push({
          name: family + ' — citation',
          detail: sn.length > 96 ? sn.slice(0, 96) + '…' : sn,
          color: data.color,
          icon: 'fa-graduation-cap',
          type: 'family',
          key: family
        });
      }
    });
    data.branches.forEach(b => {
      if (m(b)) {
        results.push({ name: b, detail: `Branch of ${family}`, color: data.color, icon: data.icon, type: 'branch', key: family });
      }
    });
    const ling = data.linguistics;
    if (ling) {
      (ling.keywords || []).forEach(function (kw) {
        if (m(kw)) {
          results.push({
            name: kw + ' · ' + family,
            detail: 'Linguistics keyword · ' + ling.typology,
            color: data.color,
            icon: 'fa-book',
            type: 'family',
            key: family
          });
        }
      });
      [
        ling.typology,
        ling.wordOrder,
        ling.morphology,
        ling.capsule || '',
        ling.phonology || '',
        ling.semanticsLexicon || ''
      ].forEach(function (text) {
        if (text && m(text)) {
          results.push({
            name: family,
            detail: 'Linguistics · ' + (text.length > 72 ? text.slice(0, 72) + '…' : text),
            color: data.color,
            icon: data.icon,
            type: 'family',
            key: family
          });
        }
      });
      if (ling.glottocode && m(ling.glottocode)) {
        results.push({
          name: family + ' — Glottolog ' + ling.glottocode,
          detail: 'Family-level Glottolog ID',
          color: data.color,
          icon: data.icon,
          type: 'family',
          key: family
        });
      }
      if (ling.proto && m(ling.proto)) {
        results.push({
          name: family + ' · proto-language',
          detail: ling.proto.length > 90 ? ling.proto.slice(0, 90) + '…' : ling.proto,
          color: data.color,
          icon: data.icon,
          type: 'family',
          key: family
        });
      }
      if (ling.comparative && m(ling.comparative)) {
        results.push({
          name: family + ' · comparative',
          detail: ling.comparative.length > 90 ? ling.comparative.slice(0, 90) + '…' : ling.comparative,
          color: data.color,
          icon: data.icon,
          type: 'family',
          key: family
        });
      }
      if (ling.researchTools && ling.researchTools.length) {
        ling.researchTools.forEach(function (rt) {
          if (m(rt.label) || m(rt.url)) {
            results.push({
              name: rt.label,
              detail: 'Research tool · ' + family,
              color: data.color,
              icon: 'fa-flask',
              type: 'family',
              key: family
            });
          }
        });
      }
    }
    const histLang = HISTORY_ATLAS.languages && HISTORY_ATLAS.languages[family];
    if (histLang) {
      histLang.forEach(function (hl) {
        if (m(hl.label) || m(hl.url)) {
          results.push({
            name: hl.label,
            detail: 'History & encyclopedias · ' + family,
            color: data.color,
            icon: 'fa-landmark',
            type: 'family',
            key: family
          });
        }
      });
    }
  });

  // Search culture complexes
  Object.entries(CULTURES).forEach(([cKey, data]) => {
    if (m(cKey)) {
      results.push({ name: cKey, detail: `Culture · ${data.followers} global reach (summary)`, color: data.color, icon: data.icon, type: 'culture_family', key: cKey });
    }
    data.centers.forEach(c => {
      if (m(c.name)) {
        results.push({ name: c.name, detail: `${cKey} · ${c.denom}`, color: data.color, icon: data.icon, type: 'culture', data: c, culture: data });
      }
      if (c.denom && m(c.denom) && !c.name.toLowerCase().includes(q)) {
        results.push({
          name: c.denom + ' · ' + c.name,
          detail: cKey + ' · anchor (denomination / role)',
          color: data.color,
          icon: data.icon,
          type: 'culture',
          data: c,
          culture: data
        });
      }
    });
    data.denominations.forEach(d => {
      if (m(d)) {
        results.push({ name: d, detail: `Named current of ${cKey}`, color: data.color, icon: data.icon, type: 'denom', key: cKey });
      }
    });
    if (data.founder && data.founder !== '-' && m(String(data.founder))) {
      results.push({
        name: String(data.founder) + ' · ' + cKey,
        detail: 'Key figure (conventional label) · ' + cKey,
        color: data.color,
        icon: data.icon,
        type: 'culture_family',
        key: cKey
      });
    }
    if (data.founded && data.founded !== '-' && m(String(data.founded))) {
      results.push({
        name: cKey + ' · ' + data.founded,
        detail: 'Emergence (conventional summary)',
        color: data.color,
        icon: 'fa-clock',
        type: 'culture_family',
        key: cKey
      });
    }
    if (data.percent && m(String(data.percent))) {
      results.push({
        name: cKey + ' · ' + data.percent + ' world share (summary)',
        detail: 'Top-line % (teaching layer, not census)',
        color: data.color,
        icon: data.icon,
        type: 'culture_family',
        key: cKey
      });
    }
    (data.references || []).forEach(function (ref) {
      if (m(String(ref))) {
        const sn = String(ref);
        results.push({
          name: cKey + ' — citation',
          detail: sn.length > 100 ? sn.slice(0, 100) + '…' : sn,
          color: data.color,
          icon: 'fa-book',
          type: 'culture_family',
          key: cKey
        });
      }
    });
    const histCult = HISTORY_ATLAS.cultures && HISTORY_ATLAS.cultures[cKey];
    if (histCult) {
      histCult.forEach(function (hl) {
        if (m(hl.label) || m(hl.url)) {
          results.push({
            name: hl.label,
            detail: 'History & encyclopedias · ' + cKey,
            color: data.color,
            icon: 'fa-landmark',
            type: 'culture_family',
            key: cKey
          });
        }
      });
    }
  });

  CORRELATIONS.forEach(function (c) {
    if (m(c.lang + ' ' + c.culture + ' ' + c.note)) {
      results.push({
        name: c.lang + ' ↔ ' + c.culture,
        detail: 'Language–culture bridge ' + (c.strength * 100).toFixed(0) + '% — ' + (c.note.length > 72 ? c.note.slice(0, 72) + '…' : c.note),
        color: '#a78bfa',
        icon: 'fa-code-compare',
        type: 'correlation'
      });
    }
  });

  // Search scripts
  WRITING_SYSTEMS.forEach(ws => {
    if (m(ws.name + ' ' + (ws.regions || '') + ' ' + (ws.sample || '') + ' ' + (ws.wikipedia || ''))) {
      results.push({
        name: ws.name,
        detail: (ws.sample ? ws.sample + ' · ' : '') + 'Writing system · ' + ws.users,
        color: ws.color,
        icon: 'fa-pen-nib',
        type: 'script'
      });
    }
  });

  // Classical / literary languages & canons (research hooks)
  Object.entries(CULTURES).forEach(([cKey, data]) => {
    (data.holyLang || []).forEach(hl => {
      if (m(hl)) {
        results.push({
          name: hl + ' · high / classical register',
          detail: cKey + ' · liturgical & literary traditions',
          color: data.color,
          icon: data.icon,
          type: 'culture_family',
          key: cKey
        });
      }
    });
    (data.holyBooks || []).forEach(book => {
      if (m(String(book))) {
        results.push({
          name: String(book),
          detail: cKey + ' · canonical & reference works',
          color: data.color,
          icon: data.icon,
          type: 'culture_family',
          key: cKey
        });
      }
    });
  });

  if (typeof TemporalTerritories !== 'undefined' && typeof TemporalTerritories.searchTerritories === 'function') {
    results = results.concat(TemporalTerritories.searchTerritories(q));
  }

  if (typeof UnescoHeritage !== 'undefined' && typeof UnescoHeritage.searchUnesco === 'function') {
    results = results.concat(UnescoHeritage.searchUnesco(q));
  }

  if (typeof AtlasExplorer !== 'undefined' && typeof AtlasExplorer.searchJourneys === 'function') {
    results = results.concat(AtlasExplorer.searchJourneys(q));
  }

  results = dedupeSearchResults(results);
  if (typeof AtlasFeatures !== 'undefined') {
    results = results.filter(function (r) {
      return AtlasFeatures.resultMatchesAllTokens(r, searchTokens);
    });
    results = AtlasFeatures.applyTypeFilters(results);
  }
  results = results.slice(0, ATLAS_SEARCH_RESULT_LIMIT);
  atlasSearchResultsShown = results;

  if (results.length === 0) {
    resultsEl.innerHTML = '<div style="padding:12px 14px;font-size:12px;color:var(--text-muted)">No results found</div>';
  } else {
    resultsEl.innerHTML = results
      .map(function (r, i) {
        const timeLine = r.timeSpan
          ? '<div class="search-result-time">' + escapeRefHtml(r.timeSpan) + '</div>'
          : '';
        const col = r.color || '#64748b';
        const icn = r.icon || 'fa-circle';
        return (
          '<div class="search-result-item" onclick="atlasPickSearchResult(' +
          i +
          ')"><div class="search-result-icon" style="background:' +
          col +
          '22;color:' +
          col +
          '"><i class="fas ' +
          icn +
          '"></i></div><div class="search-result-text"><div class="search-result-name">' +
          escapeRefHtml(r.name) +
          '</div>' +
          timeLine +
          '<div class="search-result-detail">' +
          escapeRefHtml(r.detail) +
          '</div></div></div>'
        );
      })
      .join('');
  }
  resultsEl.classList.add('show');
}

// Results stay in memory; each row only carries its index.
var atlasSearchResultsShown = [];
function atlasPickSearchResult(i) {
  const r = atlasSearchResultsShown[i];
  if (!r) return;
  // History keeps what people actually chose a result for, not every half-typed prefix.
  const input = document.getElementById('searchInput');
  if (input && typeof AtlasFeatures !== 'undefined') {
    try { AtlasFeatures.pushSearchHistory(input.value); } catch (e) {}
  }
  handleSearchClick(r);
}

function handleSearchClick(result) {
  document.getElementById('searchResults').classList.remove('show');
  document.getElementById('searchInput').value = result.name;

  if (result.type === 'journey' && result.journeyId && typeof AtlasExplorer !== 'undefined' && AtlasExplorer.openJourneyWithStep) {
    AtlasExplorer.openJourneyWithStep(result.journeyId, result.step != null ? result.step : 0, true);
    return;
  }

  if (result.type === 'territory' && result.territoryId && typeof TemporalTerritories !== 'undefined' && TemporalTerritories.flyToTerritory) {
    TemporalTerritories.flyToTerritory(result.territoryId);
    const y = getAtlasTimelineYear();
    if (TemporalTerritories.refresh) TemporalTerritories.refresh(y);
    return;
  }

  if (result.type === 'unesco' && result.lat != null && result.lng != null) {
    const uel = document.getElementById('unescoLayerItem');
    if (uel && uel.classList.contains('inactive')) toggleUnescoLayer(uel);
    map.flyTo([result.lat, result.lng], 8, { duration: 1.2 });
    return;
  }

  if (result.type === 'correlation') {
    setMode('compare');
    if (document.getElementById('correlationPanel')) {
      document.getElementById('correlationPanel').classList.add('show');
    }
    if (typeof showAtlasToast === 'function') {
      showAtlasToast('Compare mode: language–culture bridges in the left panel; refine with search');
    }
    return;
  }

  if (result.type === 'family' && result.key && LANGUAGE_FAMILIES[result.key]) {
    setMode('language');
    const fam = LANGUAGE_FAMILIES[result.key];
    const r0 = fam.regions[0];
    if (r0 && r0.lat) {
      map.flyTo([r0.lat, r0.lng], 4, { duration: 1.2 });
      showStats(r0, fam, 'language');
    }
    return;
  }

  if (result.type === 'culture_family' && result.key && CULTURES[result.key]) {
    setMode('culture');
    const cult = CULTURES[result.key];
    const c0 = cult.centers && cult.centers[0];
    if (c0 && c0.lat) {
      map.flyTo([c0.lat, c0.lng], 4, { duration: 1.2 });
      showStats(c0, cult, 'culture');
    }
    return;
  }

  if (result.type === 'branch' && result.key && LANGUAGE_FAMILIES[result.key]) {
    setMode('language');
    const fam = LANGUAGE_FAMILIES[result.key];
    const branchMatch = fam.regions.find(function (r) {
      return r.branch === result.name;
    });
    const rPick = branchMatch || fam.regions[0];
    if (rPick && rPick.lat) {
      map.flyTo([rPick.lat, rPick.lng], 5, { duration: 1.2 });
      showStats(rPick, fam, 'language');
    }
    return;
  }

  if (result.type === 'script' && result.name) {
    setSidebarOpen(true);
    const scriptSection = document.getElementById('scriptLayers');
    if (scriptSection) scriptSection.open = true;
    const names = document.querySelectorAll('#scriptLayers .layer-item--script .layer-name');
    for (let i = 0; i < names.length; i++) {
      if (names[i].textContent === result.name) {
        const row = names[i].closest('.layer-item');
        if (row) {
          row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          const prev = row.style.boxShadow;
          row.style.boxShadow = '0 0 0 1px var(--accent-blue)';
          setTimeout(function () {
            row.style.boxShadow = prev;
          }, 1800);
        }
        break;
      }
    }
    if (typeof showAtlasToast === 'function') {
      showAtlasToast('Writing system · ' + result.name);
    }
    return;
  }

  if (result.data && result.data.lat) {
    map.flyTo([result.data.lat, result.data.lng], 6, { duration: 1.2 });
    // Results reach here as JSON copies (they are serialized into onclick), so look up
    // the live objects: the detail panel matches families and cultures by identity.
    const hit = atlasResolveSearchPoint(result);
    if (hit) {
      showStats(hit.item, hit.parent, hit.type);
      atlasSelectPoint(hit.marker);
    }
  }
}

/** Finds the live point, its parent family/culture and its marker for a lect or culture-site search result. */
function atlasResolveSearchPoint(result) {
  const d = result.data;
  const same = function (x) { return x.name === d.name && x.lat === d.lat && x.lng === d.lng; };
  const groups = result.family ? LANGUAGE_FAMILIES : result.culture ? CULTURES : null;
  if (!groups) return null;
  const type = result.family ? 'language' : 'culture';
  for (const key of Object.keys(groups)) {
    const list = type === 'language' ? groups[key].regions : groups[key].centers;
    const item = list && list.find(same);
    if (item) {
      const marker = allMarkers.find(function (m) { return m._data === item; }) || null;
      return { item: item, parent: groups[key], type: type, marker: marker };
    }
  }
  return null;
}

function toggleMethodology(show) {
  document.getElementById('methodologyOverlay').classList.toggle('show', !!show);
}

function toggleArchaeologyDisplay(show) {
  const el = document.getElementById('archaeologyDisplayOverlay');
  if (!el) return;
  const on = show === undefined ? !el.classList.contains('show') : !!show;
  el.classList.toggle('show', on);
  const btn = document.getElementById('btnArchaeology');
  if (btn) btn.classList.toggle('active', on);
  if (on) {
    requestAnimationFrame(function () {
      const closeBtn = el.querySelector('.methodology-close');
      if (closeBtn) closeBtn.focus();
    });
  } else if (btn) {
    try {
      btn.focus();
    } catch (e) {}
  }
}

function toggleJourney(show) {
  const el = document.getElementById('journeyOverlay');
  if (!el) return;
  const on = show === undefined ? !el.classList.contains('show') : !!show;
  el.classList.toggle('show', on);
  const btn = document.getElementById('btnJourneys');
  if (btn) btn.classList.toggle('active', on);
  if (typeof atlasSyncPanelState === 'function') atlasSyncPanelState();
  if (on && typeof AtlasExplorer !== 'undefined' && AtlasExplorer.applyStep) AtlasExplorer.applyStep();
}

function showAtlasToast(msg, ms) {
  const el = document.getElementById('atlasToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._atlasToastT);
  window._atlasToastT = setTimeout(function () {
    el.classList.remove('show');
  }, ms || 2200);
}

function copyAtlasViewNow() {
  syncAtlasURLToQueryImmediate();
  copyAtlasText(window.location.href);
  showAtlasToast('View link copied');
}

/** Copies an iframe snippet that shows the current view in embed mode. */
function copyAtlasEmbedCode() {
  const p = new URLSearchParams(buildAtlasQueryString());
  p.set('embed', '1');
  const src = window.location.origin + window.location.pathname + '?' + p.toString();
  const code = '<iframe src="' + src.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '" title="Lingua Cultura Atlas" width="100%" height="560" style="border:0;border-radius:12px" loading="lazy" allow="fullscreen"></iframe>';
  copyAtlasText(code, 'Embed code copied. Paste it into any web page.');
}

/** In embed mode, points the "Open the full atlas" link at the same view without embed. */
function atlasOpenFullAtlas(a) {
  const p = new URLSearchParams(buildAtlasQueryString());
  p.delete('embed');
  a.href = window.location.pathname + '?' + p.toString();
}

// Close search on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-container')) {
    document.getElementById('searchResults').classList.remove('show');
  }
});

document.addEventListener('keydown', function atlasGlobalKeys(e) {
  const t = e.target;
  const inField =
    t &&
    (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);

  const shortcutsEl = document.getElementById('shortcutsOverlay');
  if (shortcutsEl && shortcutsEl.classList.contains('show')) {
    if (e.key === 'Escape') {
      toggleShortcuts(false);
      e.preventDefault();
    }
    return;
  }

  const journeyOv = document.getElementById('journeyOverlay');
  if (journeyOv && journeyOv.classList.contains('show') && !(e.target && e.target.closest && e.target.closest('input, textarea, select'))) {
    if (e.key === 'Escape') {
      toggleJourney(false);
      e.preventDefault();
      return;
    }
    if (e.key === 'ArrowRight' && !e.altKey) {
      AtlasExplorer.nextStep();
      e.preventDefault();
      return;
    }
    if (e.key === 'ArrowLeft' && !e.altKey) {
      AtlasExplorer.prevStep();
      e.preventDefault();
      return;
    }
  }

  const _meth = document.getElementById('methodologyOverlay');
  if (_meth && _meth.classList.contains('show')) {
    if (e.key === 'Escape') {
      toggleMethodology(false);
      e.preventDefault();
    }
    return;
  }

  const _archDisp = document.getElementById('archaeologyDisplayOverlay');
  if (_archDisp && _archDisp.classList.contains('show')) {
    if (e.key === 'Escape') {
      toggleArchaeologyDisplay(false);
      e.preventDefault();
    }
    return;
  }

  const _glossOv = document.getElementById('glossaryOverlay');
  if (_glossOv && _glossOv.classList.contains('show')) {
    if (e.key === 'Escape') {
      atlasToggleGlossary(false);
      e.preventDefault();
    }
    return;
  }

  const _bmOv = document.getElementById('bookmarksOverlay');
  if (_bmOv && _bmOv.classList.contains('show')) {
    if (e.key === 'Escape') {
      atlasToggleBookmarks(false);
      e.preventDefault();
    }
    return;
  }

  if (e.key === 'Escape') {
    document.getElementById('searchResults').classList.remove('show');
    const mm = document.getElementById('moreMenu');
    if (mm && mm.classList.contains('show')) {
      toggleMoreMenu(false);
      const mb = document.getElementById('btnMore');
      if (mb) mb.focus();
    }
  }

  if (e.key === '?' && !inField && !e.ctrlKey && !e.metaKey && !e.altKey) {
    toggleShortcuts(true);
    e.preventDefault();
    return;
  }

  if ((e.key === 'g' || e.key === 'G') && !inField && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    atlasToggleGlossary(true);
    return;
  }

  if ((e.key === 'r' || e.key === 'R') && !inField && !e.ctrlKey && !e.metaKey && !e.altKey) {
    exploreRandom();
    e.preventDefault();
    return;
  }

  if ((e.key === 'j' || e.key === 'J') && !inField && !e.ctrlKey && !e.metaKey && !e.altKey) {
    toggleJourney(true);
    e.preventDefault();
    return;
  }

  if ((e.key === 'u' || e.key === 'U') && !inField && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const uel = document.getElementById('unescoLayerItem');
    if (uel) toggleUnescoLayer(uel);
    e.preventDefault();
    return;
  }

  if (e.key === '/' && !inField && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    document.getElementById('searchInput').focus();
    return;
  }

  if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    if (inField && t.id !== 'searchInput') return;
    const step = e.shiftKey ? 200 : 25;
    stepTimelineYear(e.key === 'ArrowRight' ? step : -step);
    e.preventDefault();
  }
});
