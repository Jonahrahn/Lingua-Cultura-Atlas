/**
 * Detail panel, references, language-culture bridges and the legend.
 * Classic script: shares globals with the other atlas-*.js files; load order is set in index.html.
 */
// ═══════════════════════════════════════════════════════════════
//  REFERENCES (scholarship entry points)
// ═══════════════════════════════════════════════════════════════

function escapeRefHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Safe argument for an inline handler inside a double-quoted attribute.
function atlasJsArg(v) {
  return escapeRefHtml(JSON.stringify(String(v)));
}

function copyAtlasText(text, toastMsg) {
  const t = String(text);
  if (typeof showAtlasToast === 'function') showAtlasToast(toastMsg || 'Copied to clipboard');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(t).catch(function () {});
  } else {
    const ta = document.createElement('textarea');
    ta.value = t;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
  }
}

function buildLectCitation(item, familyName, family) {
  const parts = [item.name];
  if (item.iso) parts.push('ISO 639-3 ' + item.iso);
  parts.push(familyName);
  if (item.glottocode) parts.push('Glottolog ' + item.glottocode);
  if (family.linguistics && family.linguistics.glottocode) {
    parts.push('family ' + family.linguistics.glottocode);
  }
  return parts.join(' · ');
}

function buildCultureCitation(item, cultureKey, religion) {
  return [item.name, cultureKey, item.denom, religion.followers + ' global reach (summary)'].join(' · ');
}

function buildAtlasMarkdownLanguage(sel) {
  const item = sel.item;
  const family = sel.family;
  const familyKey = sel.familyKey;
  const L = family.linguistics;
  const lines = [
    '## ' + item.name,
    '',
    '- **Family:** ' + familyKey + ' · ' + item.branch,
    '- **Speakers (summary):** ' + item.speakers,
    '- **Countries:** ' + item.countries,
    '- **Script:** ' + item.script
  ];
  if (family.scripts && family.scripts.length) {
    lines.push('- **Family script inventory:** ' + family.scripts.join(', '));
  }
  if (item.iso) lines.push('- **ISO 639-3:** `' + item.iso + '`');
  if (item.glottocode) lines.push('- **Glottolog:** `' + item.glottocode + '`');
  lines.push('- **Family origin:** ' + family.origin);
  lines.push('');
  if (L) {
    lines.push('### Linguistic profile');
    lines.push('- **Typology:** ' + (L.typology || '—'));
    if (L.capsule) lines.push('- **Summary:** ' + L.capsule);
    lines.push('');
  }
  lines.push('— *Lingua Cultura Atlas export · verify figures in primary sources*');
  lines.push('- ' + window.location.href);
  return lines.join('\n');
}

function buildAtlasMarkdownCulture(sel) {
  const item = sel.item;
  const cult = sel.culture;
  const cultureKey = sel.cultureKey;
  const lines = [
    '## ' + item.name,
    '',
    '- **Culture sphere:** ' + cultureKey + ' · ' + item.denom,
    '- **Local reach (marker):** ' + item.followers,
    '- **Global (summary):** ' + cult.followers + ' (' + cult.percent + ')',
    '- **Emergence (conventional):** ' + cult.founded,
    '- **Key figures / origin:** ' + cult.founder,
    '',
    '— *Lingua Cultura Atlas export · verify figures in primary sources*',
    '- ' + window.location.href
  ];
  return lines.join('\n');
}

function copyAtlasMarkdown() {
  if (!atlasLastSelection) return;
  syncAtlasURLToQueryImmediate();
  const md =
    atlasLastSelection.type === 'language'
      ? buildAtlasMarkdownLanguage(atlasLastSelection)
      : buildAtlasMarkdownCulture(atlasLastSelection);
  copyAtlasText(md, 'Markdown copied');
}

function copyAtlasShareLink() {
  syncAtlasURLToQueryImmediate();
  copyAtlasText(window.location.href, 'Link copied');
}

function exploreRandom() {
  if (Math.random() < 0.58) {
    const keys = Object.keys(LANGUAGE_FAMILIES);
    const k = keys[Math.floor(Math.random() * keys.length)];
    const fam = LANGUAGE_FAMILIES[k];
    const reg = fam.regions[Math.floor(Math.random() * fam.regions.length)];
    setMode('language');
    map.flyTo([reg.lat, reg.lng], 5, { duration: 1.45 });
    showStats(reg, fam, 'language');
  } else {
    const keys = Object.keys(CULTURES);
    const rk = keys[Math.floor(Math.random() * keys.length)];
    const rel = CULTURES[rk];
    const c = rel.centers[Math.floor(Math.random() * rel.centers.length)];
    setMode('culture');
    map.flyTo([c.lat, c.lng], 6, { duration: 1.45 });
    showStats(c, rel, 'culture');
  }
}

function toggleShortcuts(show) {
  const el = document.getElementById('shortcutsOverlay');
  if (!el) return;
  el.classList.toggle('show', !!show);
}

function mergeRefs(family, item) {
  const out = [];
  if (family && family.references) out.push.apply(out, family.references);
  if (item && item.references) out.push.apply(out, item.references);
  return out;
}

function dedupeHistoryLinks(arr) {
  const seen = new Set();
  return (arr || []).filter(function (x) {
    if (!x || !x.url) return false;
    const u = String(x.url).toLowerCase();
    if (seen.has(u)) return false;
    seen.add(u);
    return true;
  });
}

function mergeHistoryForLanguage(familyKey, family, item) {
  const fromAtlas =
    typeof HISTORY_ATLAS !== 'undefined' && HISTORY_ATLAS.languages && HISTORY_ATLAS.languages[familyKey]
      ? HISTORY_ATLAS.languages[familyKey]
      : [];
  const familyExtra = family.historyLinks || [];
  const itemExtra = (item && item.historyLinks) || [];
  const itemWiki =
    item && item.wikipedia
      ? [{ label: 'Wikipedia · ' + item.name, url: item.wikipedia }]
      : [];
  const isoLink =
    item && item.iso
      ? [
          {
            label: 'Wikipedia · ISO 639-3 ' + item.iso,
            url: 'https://en.wikipedia.org/wiki/ISO_639:' + encodeURIComponent(item.iso)
          }
        ]
      : [];
  return dedupeHistoryLinks([].concat(fromAtlas, familyExtra, itemExtra, itemWiki, isoLink));
}

function mergeHistoryForCulture(cultureKey, religion) {
  const fromAtlas =
    typeof HISTORY_ATLAS !== 'undefined' && HISTORY_ATLAS.cultures && HISTORY_ATLAS.cultures[cultureKey]
      ? HISTORY_ATLAS.cultures[cultureKey]
      : [];
  const extra = religion.historyLinks || [];
  return dedupeHistoryLinks([].concat(fromAtlas, extra));
}

function renderHistoryLinksBlock(links) {
  if (!links || !links.length) return '';
  const items = links
    .map(function (l) {
      return (
        '<li><a class="ext-ref-link" href="' +
        escapeRefHtml(l.url) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeRefHtml(l.label) +
        ' <i class="fas fa-arrow-up-right-from-square" style="font-size:10px;opacity:0.7"></i></a></li>'
      );
    })
    .join('');
  return (
    '<div class="detail-card history-card">' +
    '<div class="detail-card-header">' +
    '<div class="detail-card-icon" style="background:rgba(234,179,8,0.15);color:var(--gold)">' +
    '<i class="fas fa-landmark"></i></div>' +
    '<div><div class="detail-card-title">History &amp; encyclopedias</div>' +
    '<div class="detail-card-subtitle">Wikipedia · Wikidata · Britannica · more</div></div></div>' +
    '<div class="detail-card-body"><p class="history-note">Tertiary sources—verify dates and claims in specialist literature.</p>' +
    '<ul class="ext-ref-list">' +
    items +
    '</ul></div></div>'
  );
}

function renderLinguisticsBlock(family) {
  const L = family.linguistics;
  if (!L) return '';
  const kws = (L.keywords || [])
    .map(function (k) {
      return '<span class="ling-badge">' + escapeRefHtml(k) + '</span>';
    })
    .join('');
  const protoRow = L.proto
    ? '<dt class="ling-span-2">Proto-language</dt><dd class="ling-span-2">' + escapeRefHtml(L.proto) + '</dd>'
    : '';
  const compRow = L.comparative
    ? '<dt class="ling-span-2">Comparative / subgrouping</dt><dd class="ling-span-2">' + escapeRefHtml(L.comparative) + '</dd>'
    : '';
  const phonRow = L.phonology
    ? '<dt class="ling-span-2">Phonology (overview)</dt><dd class="ling-span-2">' + escapeRefHtml(L.phonology) + '</dd>'
    : '';
  const lexRow = L.semanticsLexicon
    ? '<dt class="ling-span-2">Lexicon &amp; semantics (summary)</dt><dd class="ling-span-2">' + escapeRefHtml(L.semanticsLexicon) + '</dd>'
    : '';
  const gcRow = L.glottocode
    ? '<dt>Glottolog (family)</dt><dd><code class="ling-code">' +
      escapeRefHtml(L.glottocode) +
      '</code> <button type="button" class="ling-copy-btn" onclick="copyAtlasText(' +
      atlasJsArg(L.glottocode) +
      ')">Copy</button> <a class="ext-ref-link" href="https://glottolog.org/resource/languoid/id/' +
      encodeURIComponent(L.glottocode) +
      '" target="_blank" rel="noopener noreferrer">Open</a></dd>'
    : '';
  let toolsHtml = '';
  if (L.researchTools && L.researchTools.length) {
    toolsHtml =
      '<div class="ling-research-tools"><div class="ling-research-tools-title">Databases &amp; comparative resources</div><ul>' +
      L.researchTools
        .map(function (rt) {
          return (
            '<li><a class="ext-ref-link" href="' +
            escapeRefHtml(rt.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeRefHtml(rt.label) +
            '</a></li>'
          );
        })
        .join('') +
      '</ul></div>';
  }
  return (
    '<div class="detail-card ling-card">' +
    '<div class="detail-card-header">' +
    '<div class="detail-card-icon" style="background:rgba(6,182,212,0.15);color:var(--accent-cyan)">' +
    '<i class="fas fa-book"></i></div>' +
    '<div><div class="detail-card-title">Linguistic profile</div>' +
    '<div class="detail-card-subtitle">Typology · reconstruction · databases</div></div></div>' +
    '<div class="detail-card-body">' +
    (L.capsule ? '<p class="ling-capsule">' + escapeRefHtml(L.capsule) + '</p>' : '') +
    '<dl class="ling-grid">' +
    protoRow +
    compRow +
    '<dt>Typology</dt><dd>' +
    escapeRefHtml(L.typology || '—') +
    '</dd>' +
    '<dt>Constituent order</dt><dd>' +
    escapeRefHtml(L.wordOrder || '—') +
    '</dd>' +
    '<dt>Morphology</dt><dd>' +
    escapeRefHtml(L.morphology || '—') +
    '</dd>' +
    phonRow +
    lexRow +
    gcRow +
    '</dl>' +
    (kws ? '<div class="ling-badges">' + kws + '</div>' : '') +
    toolsHtml +
    '</div></div>'
  );
}

function renderReferencesBlock(refs) {
  if (!refs || !refs.length) return '';
  const items = refs.map(function (r) {
    return '<li>' + escapeRefHtml(r) + '</li>';
  }).join('');
  return (
    '<div class="detail-card ref-card">' +
    '<div class="detail-card-header">' +
    '<div class="detail-card-icon" style="background:rgba(201,162,39,0.15);color:var(--gold)">' +
    '<i class="fas fa-quote-right"></i></div>' +
    '<div><div class="detail-card-title">Selected references</div>' +
    '<div class="detail-card-subtitle">Entry points to scholarship</div></div></div>' +
    '<div class="detail-card-body"><ol class="ref-list">' +
    items +
    '</ol>' +
    '<p class="ref-note">Demographic totals here are summary graphics; cite census and surveys for research.</p>' +
    '</div></div>'
  );
}

function renderExternalLinksBlock(links) {
  if (!links || !links.length) return '';
  const items = links.map(function (l) {
    return (
      '<li><a class="ext-ref-link" href="' +
      escapeRefHtml(l.url) +
      '" target="_blank" rel="noopener noreferrer">' +
      escapeRefHtml(l.label) +
      ' <i class="fas fa-arrow-up-right-from-square" style="font-size:10px;opacity:0.7"></i></a></li>'
    );
  }).join('');
  return (
    '<div class="detail-card ext-card">' +
    '<div class="detail-card-header">' +
    '<div class="detail-card-icon" style="background:rgba(6,182,212,0.15);color:var(--accent-cyan)">' +
    '<i class="fas fa-globe"></i></div>' +
    '<div><div class="detail-card-title">External references</div>' +
    '<div class="detail-card-subtitle">Glottolog &amp; taxonomy links</div></div></div>' +
    '<div class="detail-card-body"><ul class="ext-ref-list">' +
    items +
    '</ul></div></div>'
  );
}

// ═══════════════════════════════════════════════════════════════
//  STATS PANEL
// ═══════════════════════════════════════════════════════════════

function glossaryIdForTerm(t) {
  const s = String(t)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return 'glossary-term-' + (s || 'x');
}

function atlasOpenGlossaryTerm(term) {
  atlasToggleGlossary(true);
  setTimeout(function () {
    const id = glossaryIdForTerm(term);
    const n = document.getElementById(id);
    if (n) {
      n.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      n.classList.add('glossary-item--flash');
      setTimeout(function () {
        n.classList.remove('glossary-item--flash');
      }, 1200);
    }
  }, 60);
}

function collectLinguisticsGlossaryText(family) {
  const L = family.linguistics;
  if (!L) return '';
  return [L.typology, L.capsule, (L.keywords || []).join(' ')].filter(Boolean).join(' · ');
}

function glossaryTermsInText(text) {
  if (!text || typeof AtlasFeatures === 'undefined' || !AtlasFeatures.GLOSSARY) return [];
  const low = String(text).toLowerCase();
  const out = [];
  AtlasFeatures.GLOSSARY.forEach(function (row) {
    if (!row || row.t == null) return;
    if (low.indexOf(String(row.t).toLowerCase()) !== -1) out.push(row.t);
  });
  return out.slice(0, 8);
}

function renderGlossaryTermLinksForText(text) {
  const terms = glossaryTermsInText(text);
  if (!terms.length) return '';
  const btns = terms
    .map(function (t) {
      return (
        '<button type="button" class="gloss-inline-link" onclick="atlasOpenGlossaryTerm(' + atlasJsArg(t) + ')">' + escapeRefHtml(t) + '</button>'
      );
    })
    .join(' · ');
  return '<div class="gloss-inline-row"><span class="gloss-inline-label">Glossary</span> ' + btns + '</div>';
}

function atlasPrimaryReadLink(history, links) {
  if (history && history.length && history[0].url) return history[0];
  if (links && links[0] && links[0].url) return { label: links[0].label, url: links[0].url };
  return null;
}

function atlasDetailAction(icon, label, onclick, title) {
  return (
    '<button type="button" class="detail-action" onclick="' + onclick + '" title="' + escapeRefHtml(title) + '">' +
    '<i class="fas ' + icon + '" aria-hidden="true"></i><span>' + escapeRefHtml(label) + '</span></button>'
  );
}

function atlasDetailReadAction(link) {
  if (!link) return '';
  return (
    '<a class="detail-action" href="' + escapeRefHtml(link.url) + '" target="_blank" rel="noopener noreferrer" title="' +
    escapeRefHtml(link.label) + ' (opens in a new tab)"><i class="fas fa-book-open" aria-hidden="true"></i><span>Read more</span></a>'
  );
}

// Top of the detail panel: what it is, three key figures, and the main actions.
function atlasDetailHero(o) {
  const facts = (o.facts || [])
    .filter(function (f) {
      const v = f && f.v != null ? String(f.v).trim() : '';
      return v && v !== '-' && v !== '\u2014';
    })
    .map(function (f) {
      const v = String(f.v).trim();
      return (
        '<div class="detail-fact' + (v.length > 9 ? ' detail-fact--long' : '') + '"><span class="detail-fact-v">' +
        escapeRefHtml(v).replace(/([\/,])/g, '$1<wbr>') + '</span><span class="detail-fact-k">' + escapeRefHtml(f.k) + '</span></div>'
      );
    });
  const factCount = facts.length;
  return (
    '<section class="detail-hero" style="--hero-c:' + escapeRefHtml(o.color || '#3b82f6') + '">' +
    '<div class="detail-hero-eyebrow"><i class="fas ' + escapeRefHtml(o.icon || 'fa-circle') + '" aria-hidden="true"></i><span>' + o.eyebrow + '</span></div>' +
    '<h2 class="detail-hero-title">' + escapeRefHtml(o.title) + '</h2>' +
    (o.sub ? '<p class="detail-hero-sub">' + o.sub + '</p>' : '') +
    (factCount ? '<div class="detail-facts" style="grid-template-columns:repeat(' + factCount + ', minmax(0, 1fr))">' + facts.join('') + '</div>' : '') +
    '<div class="detail-actions">' + o.actions + '</div></section>'
  );
}

function atlasDetailCard(key, icon, title, subtitle, body, open) {
  return (
    '<div class="detail-card" data-key="' + escapeRefHtml(key) + '"' + (open ? ' data-open="1"' : '') + '>' +
    '<div class="detail-card-header"><div class="detail-card-icon"><i class="fas ' + icon + '" aria-hidden="true"></i></div>' +
    '<div><div class="detail-card-title">' + title + '</div>' +
    (subtitle ? '<div class="detail-card-subtitle">' + subtitle + '</div>' : '') +
    '</div></div><div class="detail-card-body">' + body + '</div></div>'
  );
}

const ATLAS_DETAIL_OPEN_KEY = 'atlasDetailOpen';

function atlasDetailOpenSet() {
  try {
    const v = JSON.parse(localStorage.getItem(ATLAS_DETAIL_OPEN_KEY) || '[]');
    return new Set(Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }).slice(0, 60) : []);
  } catch (e) {
    return new Set();
  }
}

// Sections below the hero fold, so the panel reads as a short list of topics.
// Sections the reader opens (or closes) stay that way for the next place.
function atlasEnhanceDetailCards(root) {
  if (!root) return;
  const remembered = atlasDetailOpenSet();
  root.querySelectorAll('.detail-card').forEach(function (card) {
    const head = card.querySelector(':scope > .detail-card-header');
    const body = card.querySelector(':scope > .detail-card-body');
    if (!head || !body) return;
    const titleEl = head.querySelector('.detail-card-title');
    const key = card.dataset.key || (titleEl ? titleEl.textContent.replace(/:.*$/, '').trim() : '');
    if (!key) return;
    const byDefault = card.dataset.open === '1';
    const open = byDefault ? !remembered.has('!' + key) : remembered.has(key);
    card.classList.add('detail-card--foldable');
    card.classList.toggle('detail-card--folded', !open);
    head.setAttribute('role', 'button');
    head.tabIndex = 0;
    head.setAttribute('aria-expanded', String(open));
    if (!head.querySelector('.detail-card-chev')) {
      head.insertAdjacentHTML('beforeend', '<i class="fas fa-chevron-down detail-card-chev" aria-hidden="true"></i>');
    }
    const toggle = function () {
      const nowOpen = !card.classList.toggle('detail-card--folded');
      head.setAttribute('aria-expanded', String(nowOpen));
      const set = atlasDetailOpenSet();
      if (byDefault) {
        if (nowOpen) set.delete('!' + key); else set.add('!' + key);
      } else if (nowOpen) set.add(key); else set.delete(key);
      try { localStorage.setItem(ATLAS_DETAIL_OPEN_KEY, JSON.stringify(Array.from(set))); } catch (e) {}
    };
    head.addEventListener('click', function (e) {
      if (e.target.closest('a, button, textarea, input')) return;
      toggle();
    });
    head.addEventListener('keydown', function (e) {
      if (e.target !== head) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
}

function atlasRenderRecentList() {
  if (typeof AtlasFeatures === 'undefined' || !AtlasFeatures.getRecentPlaces) return;
  const el = document.getElementById('atlasRecentList');
  if (!el) return;
  const list = AtlasFeatures.getRecentPlaces();
  if (!list.length) {
    el.innerHTML = '<p class="atlas-recent-empty">Open a language or culture place to list it here.</p>';
    return;
  }
  el.innerHTML = list
    .map(function (r, idx) {
      const sub = r.kind === 'lect' ? 'Language · ' + (r.familyKey || '') : 'Culture · ' + (r.cultureKey || '');
      return (
        '<button type="button" class="atlas-recent-item" onclick="atlasOpenRecent(' +
        idx +
        ')"><div class="atlas-recent-item-name">' +
        escapeRefHtml(r.name) +
        '</div><div class="atlas-recent-item-sub">' +
        escapeRefHtml(sub) +
        '</div></button>'
      );
    })
    .join('');
}

function atlasOpenRecent(idx) {
  if (typeof AtlasFeatures === 'undefined' || !AtlasFeatures.getRecentPlaces) return;
  const list = AtlasFeatures.getRecentPlaces();
  const r = list[idx];
  if (!r) return;
  if (r.kind === 'lect' && atlasOwn(LANGUAGE_FAMILIES, r.familyKey)) {
    const fam = atlasOwn(LANGUAGE_FAMILIES, r.familyKey);
    const reg = fam.regions.find(function (x) {
      return x.name === r.name;
    });
    if (reg) {
      setMode('language');
      map.flyTo([reg.lat, reg.lng], Math.max(map.getZoom(), 5), { duration: 1.1 });
      showStats(reg, fam, 'language');
    }
    return;
  }
  if (r.kind === 'culture' && atlasOwn(CULTURES, r.cultureKey)) {
    const rel = atlasOwn(CULTURES, r.cultureKey);
    const c = rel.centers.find(function (x) {
      return x.name === r.name;
    });
    if (c) {
      setMode('culture');
      map.flyTo([c.lat, c.lng], Math.max(map.getZoom(), 6), { duration: 1.1 });
      showStats(c, rel, 'culture');
    }
  }
}

function setStatsPanelContext(type) {
  const titleEl = document.getElementById('statsHeaderTitle');
  const iconEl = document.getElementById('statsHeaderIcon');
  if (type === 'language') {
    titleEl.textContent = 'Language';
    iconEl.className = 'fas fa-language';
    iconEl.style.color = 'var(--accent-blue)';
  } else {
    titleEl.textContent = 'Culture';
    iconEl.className = 'fas fa-masks-theater';
    iconEl.style.color = 'var(--accent-purple)';
  }
}

const MAP_LEGEND_COLLAPSE_KEY = 'atlasMapLegendCollapsed';

/** Stored legend preference: true / false, or null if the user never chose. */
function getMapLegendCollapsedPref() {
  try {
    const v = localStorage.getItem(MAP_LEGEND_COLLAPSE_KEY);
    return v === null ? null : v === '1';
  } catch (e) {
    return null;
  }
}

function getMapLegendCollapsed() {
  // Embedded maps are often short: start folded there unless the viewer opened it on this page.
  if (ATLAS_EMBED && !window._atlasLegendTouched) return window.innerWidth <= 1000 || window.innerHeight <= 640;
  const pref = getMapLegendCollapsedPref();
  if (pref !== null) return pref;
  // No saved choice: keep the legend out of the way on smaller screens.
  return window.innerWidth <= 1000;
}

function setMapLegendCollapsedUI(collapsed) {
  const el = document.getElementById('mapLegend');
  if (!el) return;
  el.classList.toggle('map-legend--collapsed', collapsed);
  atlasSyncLegendAria(el);
}

/** aria-expanded reflects whether the legend body is actually showing. */
function atlasSyncLegendAria(el) {
  const btn = el && el.querySelector('.map-legend-toolbar');
  if (!btn) return;
  const folded = ['map-legend--collapsed', 'map-legend--yield', 'map-legend--tucked'].some(function (c) { return el.classList.contains(c); });
  btn.setAttribute('aria-expanded', folded ? 'false' : 'true');
}

function persistMapLegendCollapsed(collapsed) {
  window._atlasLegendTouched = true;
  try {
    localStorage.setItem(MAP_LEGEND_COLLAPSE_KEY, collapsed ? '1' : '0');
  } catch (e) {}
  setMapLegendCollapsedUI(collapsed);
}

function toggleMapLegendCollapse() {
  const el = document.getElementById('mapLegend');
  if (el && (el.classList.contains('map-legend--yield') || el.classList.contains('map-legend--tucked'))) {
    // Folded for an open popup or detail panel: a click brings it back open.
    el.classList.remove('map-legend--yield', 'map-legend--tucked');
    el.dataset.peek = '1';
    persistMapLegendCollapsed(false);
    return;
  }
  const collapsed = el && el.classList.contains('map-legend--collapsed');
  persistMapLegendCollapsed(!collapsed);
}

function renderFamilyScriptsOverview(family) {
  const list = family && family.scripts;
  if (!list || !list.length) return '';
  const glyphRow = list
    .map(function (sn) {
      const meta = getWritingSystemMeta(sn);
      if (!meta || !meta.sample || meta.sample === '—') return '';
      return (
        '<span class="script-glyph-pill" title="' +
        escapeRefHtml(sn) +
        '"><span class="script-sample" style="font-size:15px;border:none;padding:0;background:transparent">' +
        escapeRefHtml(meta.sample) +
        '</span></span>'
      );
    })
    .filter(Boolean)
    .join('');
  const nameRow = list
    .map(function (sn) {
      const meta = getWritingSystemMeta(sn);
      if (meta && meta.wikipedia) {
        return (
          '<a href="' +
          escapeRefHtml(meta.wikipedia) +
          '" target="_blank" rel="noopener noreferrer" class="ext-ref-link" style="font-size:12px">' +
          escapeRefHtml(sn) +
          '</a>'
        );
      }
      return escapeRefHtml(sn);
    })
    .join(' · ');
  return (
    '<div class="stat-row stat-row--stack stat-row--family-scripts"><span class="stat-label">Scripts used in this family</span><div class="script-glyph-row">' +
    glyphRow +
    '</div><div class="script-name-row">' +
    nameRow +
    '</div></div>'
  );
}

function showStats(item, parentData, type) {
  const content = document.getElementById('statsContent');
  openStatsPanel();
  setStatsPanelContext(type);

  if (type === 'language') {
    const family = parentData;
    const familyName = Object.keys(LANGUAGE_FAMILIES).find(k => LANGUAGE_FAMILIES[k] === family);
    const citation = buildLectCitation(item, familyName, family);
    const isoRow = item.iso
      ? `<div class="stat-row"><span class="stat-label">ISO 639-3</span><span class="stat-value stat-value--actions"><code class="ling-code">${escapeRefHtml(item.iso)}</code><button type="button" class="ling-copy-btn" onclick="copyAtlasText(${atlasJsArg(item.iso)}, 'Code copied')">Copy</button></span></div>`
      : '';
    const lectGlott = item.glottocode
      ? `<div class="stat-row"><span class="stat-label">Glottolog</span><span class="stat-value stat-value--actions"><code class="ling-code">${escapeRefHtml(item.glottocode)}</code><button type="button" class="ling-copy-btn" onclick="copyAtlasText(${atlasJsArg(item.glottocode)}, 'Code copied')">Copy</button><a href="https://glottolog.org/resource/languoid/id/${encodeURIComponent(item.glottocode)}" target="_blank" rel="noopener noreferrer" class="ext-ref-link">Open</a></span></div>`
      : '';
    const copyRow = `<div class="stat-row"><span class="stat-label">Copy as</span><span class="stat-value stat-value--actions"><button type="button" class="ling-copy-btn" onclick="copyAtlasText(${atlasJsArg(citation)}, 'Citation copied')">Plain citation</button><button type="button" class="ling-copy-btn" onclick="copyAtlasMarkdown()">Markdown</button></span></div>`;
    const lectNote =
      typeof AtlasFeatures !== 'undefined' ? AtlasFeatures.getLectNote(familyName, item) : '';
    const compareStripTop = typeof atlasRenderCompareStripHtml === 'function' ? atlasRenderCompareStripHtml() : '';
    const myNotesCard = atlasDetailCard(
      'notes', 'fa-pen', 'My notes', 'Saved in this browser only',
      '<textarea id="atlasLectNoteField" class="atlas-note-textarea" rows="3" aria-label="My notes on ' + escapeRefHtml(item.name) + '" placeholder="Lecture notes, comparisons, exam hints…" oninput="atlasQueueLectNoteSave()" onblur="atlasSaveLectNoteFromUI()">' +
        escapeRefHtml(lectNote) + '</textarea>',
      !!(lectNote && String(lectNote).trim())
    );
    const glossLing = renderGlossaryTermLinksForText(collectLinguisticsGlossaryText(family));
    const nCountries = String(item.countries).trim();
    const hero = atlasDetailHero({
      color: family.color,
      icon: family.icon,
      eyebrow: family.isolates ? 'Language isolate · no known relatives' : escapeRefHtml(familyName) + ' family · ' + escapeRefHtml(item.branch) + ' branch',
      title: item.name,
      facts: [
        { v: item.speakers, k: 'Speakers' },
        { v: item.countries, k: nCountries === '1' ? 'Country' : 'Countries' },
        { v: item.script, k: 'Writing' }
      ],
      actions:
        atlasDetailAction('fa-link', 'Copy link', 'copyAtlasShareLink()', 'Copy a link that reopens this language') +
        atlasDetailAction('fa-quote-right', 'Cite', 'copyAtlasText(' + atlasJsArg(citation) + ', \'Citation copied\')', 'Copy a plain-text citation') +
        atlasDetailAction('fa-code-compare', 'Compare', 'atlasCompareAddFromOpenLect()', 'Add to a side-by-side comparison of two languages') +
        atlasDetailReadAction(atlasPrimaryReadLink(mergeHistoryForLanguage(familyName, family, item), family.links))
    });
    const branchChips = family.branches && family.branches.length
      ? `<div class="stat-row stat-row--stack"><span class="stat-label">Branches</span><div class="popup-tags">${family.branches.map(b => `<span class="popup-tag${b === item.branch ? ' popup-tag--on' : ''}">${escapeRefHtml(b)}</span>`).join('')}</div></div>`
      : '';
    const aboutFamily = family.isolates ? atlasDetailCard(
      'about-family', 'fa-diagram-project', 'What is a language isolate?', 'Why ' + escapeRefHtml(item.name) + ' stands alone',
      '<p class="detail-card-text">An isolate is a language, or a tiny group of close dialects, with no proven relatives. ' +
        'So there is no larger family tree or shared ancestor to show for ' + escapeRefHtml(item.name) + '. ' +
        'Basque, Ainu and Burushaski share a color here only to keep the map readable.</p>',
      true
    ) : atlasDetailCard(
      'about-family', 'fa-diagram-project', 'The ' + escapeRefHtml(familyName) + ' family', escapeRefHtml(family.speakers) + ' speakers worldwide',
      `<div class="stat-row"><span class="stat-label">Homeland</span><span class="stat-value">${escapeRefHtml(family.origin)}</span></div>
       <div class="stat-row"><span class="stat-label">Proto-language (approx.)</span><span class="stat-value">${escapeRefHtml(formatTimelineYearLabel(family.originYear))}</span></div>
       ${branchChips}
       ${renderFamilyScriptsOverview(family)}`,
      true
    );
    const researchCard = atlasDetailCard('research', 'fa-flask', 'For researchers', 'Codes and citation formats', isoRow + lectGlott + copyRow, false);
    const sortedRegions = family.regions.slice().sort((a, b) => speakersToNum(b.speakers) - speakersToNum(a.speakers));
    const maxRegion = speakersToNum(sortedRegions[0] && sortedRegions[0].speakers) || 1;
    const regionsCard = atlasDetailCard(
      'family-regions', 'fa-chart-simple', 'Languages in this family', sortedRegions.length + ' on the map, by speakers',
      '<div class="bar-chart">' + sortedRegions.map(r => {
        const pct = Math.max(2, speakersToNum(r.speakers) / maxRegion * 100);
        return `<div class="bar-row${r.name === item.name ? ' bar-row--on' : ''}">
          <div class="bar-label"><span class="bar-name">${escapeRefHtml(r.name)}</span><span class="bar-value">${escapeRefHtml(r.speakers)}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${family.color}"></div></div>
        </div>`;
      }).join('') + '</div>',
      false
    );
    const bridgesCard = atlasDetailCard('bridges', 'fa-link', 'Culture bridges', 'Teaching pairings of language and culture',
      getCorrelationsForLanguage(familyName), false);
    content.innerHTML = compareStripTop + hero +
      '<div class="detail-sections">' +
      aboutFamily +
      renderHistoryLinksBlock(mergeHistoryForLanguage(familyName, family, item)) +
      renderLinguisticsBlock(family) +
      glossLing +
      regionsCard +
      bridgesCard +
      researchCard +
      myNotesCard +
      renderExternalLinksBlock(family.links) +
      renderReferencesBlock(mergeRefs(family, item)) +
      '</div>';
    content.style.setProperty('--hero-c', family.color);
    atlasEnhanceDetailCards(content);
    atlasLastSelection = { type: 'language', familyKey: familyName, item: item, family: family };
    syncAtlasURLToQueryImmediate();
    if (typeof AtlasFeatures !== 'undefined' && AtlasFeatures.pushRecentPlace) {
      AtlasFeatures.pushRecentPlace({ kind: 'lect', familyKey: familyName, name: item.name });
    }
    atlasRenderRecentList();
  } else {
    const religion = parentData;
    const cultureKey = Object.keys(CULTURES).find(k => CULTURES[k] === religion);
    const relCit = buildCultureCitation(item, cultureKey, religion);
    const cultHero = atlasDetailHero({
      color: religion.color,
      icon: religion.icon,
      eyebrow: escapeRefHtml(cultureKey) + (item.denom && item.denom !== '-' ? ' · ' + escapeRefHtml(item.denom) : ''),
      title: item.name,
      facts: [
        { v: item.followers, k: 'Here' },
        { v: religion.followers, k: 'Worldwide' },
        { v: religion.founded, k: 'Emerged' }
      ],
      actions:
        atlasDetailAction('fa-link', 'Copy link', 'copyAtlasShareLink()', 'Copy a link that reopens this place') +
        atlasDetailAction('fa-quote-right', 'Cite', 'copyAtlasText(' + atlasJsArg(relCit) + ', \'Citation copied\')', 'Copy a plain-text citation') +
        atlasDetailReadAction(atlasPrimaryReadLink(mergeHistoryForCulture(cultureKey, religion), null))
    });
    const aboutCulture = atlasDetailCard(
      'about-culture', religion.icon || 'fa-landmark', 'About ' + escapeRefHtml(cultureKey),
      religion.percent ? escapeRefHtml(religion.percent) + ' of the world' : '',
      `<div class="stat-row"><span class="stat-label">Key figures / origin</span><span class="stat-value">${escapeRefHtml(religion.founder)}</span></div>
       <div class="stat-row"><span class="stat-label">Classical languages</span><span class="stat-value">${escapeRefHtml(religion.holyLang.join(', '))}</span></div>
       <div class="stat-row"><span class="stat-label">Key texts</span><span class="stat-value">${escapeRefHtml(religion.holyBooks.join(', '))}</span></div>
       <div class="stat-row stat-row--stack"><span class="stat-label">Major branches</span><div class="popup-tags">${religion.denominations.map(d => `<span class="popup-tag${d === item.denom ? ' popup-tag--on' : ''}">${escapeRefHtml(d)}</span>`).join('')}</div></div>`,
      true
    );
    const cultBridges = atlasDetailCard('bridges', 'fa-language', 'Language bridges', 'Teaching pairings of culture and language family',
      getCorrelationsForCulture(cultureKey), false);
    const cultResearch = atlasDetailCard('research', 'fa-flask', 'For researchers', 'Citation formats',
      `<div class="stat-row"><span class="stat-label">Copy as</span><span class="stat-value stat-value--actions"><button type="button" class="ling-copy-btn" onclick="copyAtlasText(${atlasJsArg(relCit)}, 'Citation copied')">Plain citation</button><button type="button" class="ling-copy-btn" onclick="copyAtlasMarkdown()">Markdown</button></span></div>`,
      false);
    content.innerHTML = cultHero +
      '<div class="detail-sections">' +
      aboutCulture +
      renderHistoryLinksBlock(mergeHistoryForCulture(cultureKey, religion)) +
      cultBridges +
      cultResearch +
      renderReferencesBlock(religion.references || []) +
      '</div>';
    content.style.setProperty('--hero-c', religion.color);
    atlasEnhanceDetailCards(content);
    atlasLastSelection = { type: 'culture', cultureKey: cultureKey, item: item, culture: religion };
    syncAtlasURLToQueryImmediate();
    if (typeof AtlasFeatures !== 'undefined' && AtlasFeatures.pushRecentPlace) {
      AtlasFeatures.pushRecentPlace({ kind: 'culture', cultureKey: cultureKey, name: item.name });
    }
    atlasRenderRecentList();
  }
}

function getCorrelationsForLanguage(familyName) {
  const matches = CORRELATIONS.filter(c => c.lang.toLowerCase().includes(familyName.toLowerCase().split(' ')[0]) || familyName.toLowerCase().includes(c.lang.toLowerCase().split(' ')[0]));
  if (matches.length === 0) return '<div class="stat-row"><span class="stat-label" style="color:var(--text-muted)">No strong correlations mapped</span></div>';
  return matches.map(c => `
    <div class="bar-row">
      <div class="bar-label"><span class="bar-name">${c.culture}</span><span class="bar-value">${(c.strength*100).toFixed(0)}%</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${c.strength*100}%;background:var(--accent-purple)"></div></div>
      <div style="font-size:10px;color:var(--text-muted);margin-top:2px">${c.note}</div>
    </div>`).join('');
}

function getCorrelationsForCulture(cultureName) {
  const matches = CORRELATIONS.filter(c => c.culture.toLowerCase().includes(cultureName.toLowerCase().split(' ')[0]) || cultureName.toLowerCase().includes(c.culture.toLowerCase().split(' ')[0]));
  if (matches.length === 0) return '<div class="stat-row"><span class="stat-label" style="color:var(--text-muted)">No strong correlations mapped</span></div>';
  return matches.map(c => `
    <div class="bar-row">
      <div class="bar-label"><span class="bar-name">${c.lang}</span><span class="bar-value">${(c.strength*100).toFixed(0)}%</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${c.strength*100}%;background:var(--accent-blue)"></div></div>
      <div style="font-size:10px;color:var(--text-muted);margin-top:2px">${c.note}</div>
    </div>`).join('');
}

// ═══════════════════════════════════════════════════════════════
//  CORRELATIONS (Compare Mode)
// ═══════════════════════════════════════════════════════════════

const CORRELATION_COLLAPSE_KEY = 'atlasBridgesCollapsed';

function toggleCorrelationCollapse(force) {
  const panel = document.getElementById('correlationPanel');
  if (!panel) return;
  if (force === undefined && panel.classList.contains('correlation-panel--tucked')) {
    // Folded for the detail panel: a click opens it again until that panel closes.
    panel.classList.remove('correlation-panel--tucked');
    panel.dataset.peek = '1';
    force = false;
  }
  const collapsed = force === undefined ? !panel.classList.contains('correlation-panel--collapsed') : !!force;
  panel.classList.toggle('correlation-panel--collapsed', collapsed);
  atlasSyncCorrelationAria(panel);
  if (force === undefined) {
    try {
      localStorage.setItem(CORRELATION_COLLAPSE_KEY, collapsed ? '1' : '0');
    } catch (e) {}
  }
}

function atlasSyncCorrelationAria(panel) {
  const btn = document.getElementById('correlationCollapseBtn');
  if (!btn || !panel) return;
  const folded = panel.classList.contains('correlation-panel--collapsed') || panel.classList.contains('correlation-panel--tucked');
  btn.setAttribute('aria-expanded', folded ? 'false' : 'true');
}

function buildCorrelations() {
  let saved = null;
  try {
    saved = localStorage.getItem(CORRELATION_COLLAPSE_KEY);
  } catch (e) {}
  toggleCorrelationCollapse(saved === null ? window.innerWidth <= 1000 : saved === '1');
  const grid = document.getElementById('correlationGrid');
  // Show top 6 correlations
  const top = CORRELATIONS.sort((a,b) => b.strength - a.strength).slice(0, 6);
  grid.innerHTML = top.map(c => {
    const tier = c.strength > 0.9 ? 'high' : c.strength > 0.8 ? 'mid' : 'low';
    return `
    <div class="corr-item corr-item--${tier}">
      <div class="corr-value">${(c.strength * 100).toFixed(0)}%</div>
      <div class="corr-label">${c.lang} ↔ ${c.culture}</div>
    </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════════════════════
//  LEGEND
// ═══════════════════════════════════════════════════════════════

function atlasLegendRow(swatch, text) {
  return '<div class="legend-row">' + swatch + '<span>' + text + '</span></div>';
}

function buildLegend() {
  const legend = document.getElementById('mapLegend');
  if (!legend) return;
  const statsOpen = legend.classList.contains('stats-open');
  const yielding = legend.classList.contains('map-legend--yield');
  const tucked = legend.classList.contains('map-legend--tucked');
  const collapsed = getMapLegendCollapsed();

  // 1. A visual key: what each kind of mark on the map means.
  const reach = currentMode === 'language' ? 'Family reach, tinted by family'
    : currentMode === 'culture' ? 'Tradition heartland and spread'
    : 'Family or tradition reach';
  const point = currentMode === 'language' ? 'Language (bigger = more speakers)'
    : currentMode === 'culture' ? 'Culture anchor site'
    : 'Language or culture site';
  let key =
    atlasLegendRow('<span class="lg-sw lg-sw--wash" aria-hidden="true"></span>', reach) +
    atlasLegendRow('<span class="lg-sw lg-sw--point" aria-hidden="true"></span>', point) +
    atlasLegendRow('<span class="lg-sw lg-sw--cluster" aria-hidden="true">4</span>', 'Group of places, click to zoom in');

  const terrReady = typeof TemporalTerritories !== 'undefined' && TemporalTerritories.isLoaded && TemporalTerritories.isLoaded();
  if (terrReady && TemporalTerritories.DOMAIN_COLORS) {
    const dc = TemporalTerritories.DOMAIN_COLORS;
    key += '<div class="legend-row legend-row--domains"><span class="lg-sw lg-sw--terr" style="--c:' + dc.history.fill + '" aria-hidden="true"></span><span>Historical regions:</span></div>' +
      '<div class="legend-domains">' +
      [['history', 'States and empires'], ['archaeology', 'Ancient cultures'], ['linguistic', 'Language areas']].map(function (d) {
        return '<span class="legend-domain"><span class="lg-sw lg-sw--terr lg-sw--sm" style="--c:' + dc[d[0]].fill + '" aria-hidden="true"></span>' + d[1] + '</span>';
      }).join('') +
      '</div>';
  }
  if (typeof UnescoHeritage !== 'undefined' && UnescoHeritage.isVisible && UnescoHeritage.isVisible()) {
    key += atlasLegendRow('<span class="lg-sw lg-sw--point lg-sw--gold" aria-hidden="true"></span>', 'UNESCO World Heritage site');
  }

  let bodyHtml = '<div class="legend-key">' + key + '</div>';

  // 2. Which historical extents are drawn for the current year (click one to zoom).
  if (typeof TemporalTerritories !== 'undefined' && typeof TemporalTerritories.getLegendHtml === 'function') {
    const terrHtml = TemporalTerritories.getLegendHtml(6);
    if (terrHtml) bodyHtml += '<div class="legend-section">' + terrHtml + '</div>';
  }

  bodyHtml +=
    '<p class="legend-note legend-note--compact">Shapes are simplified teaching aids, not exact borders. <button type="button" class="legend-inline-link" onclick="toggleMethodology(true)">How this map is made</button></p>';

  legend.className = 'map-legend' + (statsOpen ? ' stats-open' : '') + (collapsed ? ' map-legend--collapsed' : '') + (yielding ? ' map-legend--yield' : '') + (tucked ? ' map-legend--tucked' : '');
  legend.innerHTML =
    '<div class="map-legend-card">' +
    '<button type="button" class="map-legend-toolbar" aria-expanded="' + (collapsed || yielding || tucked ? 'false' : 'true') +
    '" title="Show or hide the legend" onclick="toggleMapLegendCollapse()">' +
    '<span class="map-legend-toolbar-title"><i class="fas fa-circle-info" aria-hidden="true"></i>Legend</span>' +
    '<span class="map-legend-collapse-btn" aria-hidden="true"><i class="fas fa-chevron-up"></i></span>' +
    '</button>' +
    '<div class="map-legend-body">' +
    bodyHtml +
    '</div></div>';

  if (!legend.dataset.wired) {
    legend.dataset.wired = '1';
    if (typeof map !== 'undefined' && map) {
      map.on('popupopen', function () { legend.classList.add('map-legend--yield'); atlasSyncLegendAria(legend); });
      map.on('popupclose', function () { legend.classList.remove('map-legend--yield'); atlasSyncLegendAria(legend); });
    }
    legend.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-terr-id]');
      if (btn && typeof TemporalTerritories !== 'undefined' && TemporalTerritories.flyToTerritory) {
        TemporalTerritories.flyToTerritory(btn.getAttribute('data-terr-id'));
      }
    });
  }
}
