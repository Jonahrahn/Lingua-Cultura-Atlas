/**
 * Timeline: year scale, labels and playback.
 * Classic script: shares globals with the other atlas-*.js files; load order is set in index.html.
 */
// ═══════════════════════════════════════════════════════════════
//  TIMELINE
// ═══════════════════════════════════════════════════════════════

function formatTimelineYearLabel(year) {
  year = parseInt(year, 10);
  if (year === 0) return '1 CE';
  if (year > 0) return year + ' CE';
  const a = Math.abs(year);
  if (a >= 10000) {
    const k = Math.round(a / 100) / 10;
    return (Number.isInteger(k) ? k : k.toFixed(1)) + 'k BCE';
  }
  return a + ' BCE';
}

/** Same era band as the main timeline (#timelineEra), for detail panels and tooltips. */
function getTimelineEraLabel(year) {
  year = parseInt(year, 10);
  if (Number.isNaN(year)) return '—';
  if (year < -40000) return 'Pleistocene (deep time)';
  if (year < -20000) return 'Last Glacial Maximum vicinity';
  if (year < -12000) return 'Late Glacial—Early Holocene';
  if (year < -8000) return 'Early Holocene villages';
  if (year < -4000) return 'Neolithic to Copper Age';
  if (year < -2000) return 'Bronze Age polities';
  if (year < -500) return 'Classical Antiquity';
  if (year < 500) return 'Axial Age / Late Antiquity';
  if (year < 1500) return 'Medieval Period';
  if (year < 1800) return 'Early Modern';
  if (year < 1945) return 'Modern Era';
  return 'Contemporary';
}

/** Place tick labels under the slider to match the non-linear year scale (yearToT). */
function positionTimelineLabels() {
  const wrap = document.getElementById('timelineTickLabels');
  if (!wrap) return;
  wrap.querySelectorAll('[data-timeline-year]').forEach(function (el) {
    const y = parseInt(el.getAttribute('data-timeline-year'), 10);
    if (Number.isNaN(y)) return;
    el.style.left = yearToT(y) * 100 + '%';
  });
}

function refreshOpenStatsMapContext() {
  const panel = document.getElementById('statsPanel');
  if (!panel || panel.classList.contains('collapsed') || !atlasLastSelection) return;
  const yEl = document.getElementById('atlasStatsMapYear');
  const eEl = document.getElementById('atlasStatsMapEra');
  if (!yEl || !eEl) return;
  const y = getAtlasTimelineYear();
  yEl.textContent = formatTimelineYearLabel(y);
  eEl.textContent = getTimelineEraLabel(y);
}

function refreshMapViewChip() {
  const modeEl = document.getElementById('atlasViewChipMode');
  const yEl = document.getElementById('atlasViewChipYear');
  const eEl = document.getElementById('atlasViewChipEra');
  if (!modeEl || !yEl || !eEl) return;
  const modeLabel = currentMode === 'language' ? 'Languages' : currentMode === 'culture' ? 'Cultures' : 'Compare';
  const y = getAtlasTimelineYear();
  modeEl.textContent = modeLabel;
  yEl.textContent = formatTimelineYearLabel(y);
  eEl.textContent = getTimelineEraLabel(y);
}

// One line of context for each stretch of the timeline. Each note holds from its
// year until the next one, so it is written to stay true across that span.
const ATLAS_YEAR_NOTES = [
  [-50000, 'Modern humans have spread from Africa across Asia and into Australia. No language this old can be reconstructed.'],
  [-40000, 'Modern humans live across Europe and Asia. The oldest known cave art dates from this time.'],
  [-24000, 'The last Ice Age reaches its coldest point. Ice sheets cover northern Europe and North America, and seas are about 120 m lower.'],
  [-14000, 'The ice retreats and seas rise. People are spreading through the Americas.'],
  [-9500, 'Farming begins in the Fertile Crescent, and monumental sites such as Göbekli Tepe are built.'],
  [-7000, 'Farming spreads into Europe, South Asia and Africa. Rice and millet are farmed in China.'],
  [-4500, 'Copper working spreads. Proto-Indo-European is probably spoken on the steppes north of the Black Sea.'],
  [-3300, 'Writing is invented: cuneiform in Mesopotamia, then hieroglyphs in Egypt.'],
  [-2600, 'Cities flourish in the Indus Valley, Egypt builds the great pyramids, and Sumerian is written in Mesopotamia.'],
  [-1900, 'Hittite, the oldest written Indo-European language, is recorded in Anatolia. Chinese writing appears on Shang oracle bones late in this period.'],
  [-1200, 'Bronze Age kingdoms of the eastern Mediterranean collapse. The Phoenician alphabet spreads by sea.'],
  [-800, 'Greeks adapt the Phoenician alphabet and add vowels. Iron working spreads widely.'],
  [-500, 'The Persian Empire stretches from Egypt to the Indus. The Buddha and Confucius teach around this time.'],
  [-330, "Alexander's conquests spread Greek from Egypt to Central Asia, and India's Maurya Empire rises."],
  [-200, 'Rome and Han China dominate the two ends of Eurasia, linked by the Silk Roads. Bantu-speaking peoples spread across central and southern Africa.'],
  [220, "China divides after the Han. Christianity becomes Rome's state religion, and India's Gupta period is a golden age of Sanskrit."],
  [600, "Islam carries Arabic from Spain to Central Asia. Tang China's capital, Chang'an, is one of the largest cities in the world."],
  [900, 'Norse sailors reach North America around 1000. Song China prints books, and Persian and Turkic spread across Central Asia.'],
  [1200, 'The Mongol Empire becomes the largest contiguous land empire in history. Polynesians settle New Zealand, the last large habitable land to be reached.'],
  [1400, 'Ming fleets cross the Indian Ocean, printing with movable type reaches Europe, and the Inca Empire expands along the Andes.'],
  [1500, 'After 1492, epidemics devastate the Americas, and Spanish and Portuguese spread rapidly.'],
  [1700, 'The Atlantic slave trade and colonial empires reshape languages in the Americas, Africa and Asia. New creole languages form.'],
  [1850, 'Colonial empires reach their peak. English, French and Russian spread through schools and government.'],
  [1945, 'Decolonization creates dozens of new states, many of which choose a national language. Many small languages lose speakers.'],
  [2000, 'About 7,000 languages are spoken today. Roughly 40% are endangered, and half the world speaks one of just 23 languages.']
];

function atlasYearNoteFor(year) {
  let note = ATLAS_YEAR_NOTES[0];
  for (let i = 0; i < ATLAS_YEAR_NOTES.length; i++) {
    if (year >= ATLAS_YEAR_NOTES[i][0]) note = ATLAS_YEAR_NOTES[i];
    else break;
  }
  return note[1];
}

function atlasUpdateYearNote(year) {
  const el = document.getElementById('atlasYearNoteText');
  if (!el) return;
  const text = atlasYearNoteFor(year);
  if (el.textContent !== text) el.textContent = text;
}

function updateTimeline(year) {
  year = parseInt(year, 10);
  if (Number.isNaN(year)) {
    year = getAtlasTimelineYear();
  }
  const yearEl = document.getElementById('timelineYear');
  const eraEl = document.getElementById('timelineEra');

  yearEl.textContent = formatTimelineYearLabel(year);
  eraEl.textContent = getTimelineEraLabel(year);
  atlasSyncTimelineFill();
  atlasUpdateYearNote(year);

  // Layers switched off in the sidebar, read once rather than once per marker.
  const offKeys = new Set();
  document.querySelectorAll('.layer-item.inactive[data-key]').forEach(function (el) {
    offKeys.add(el.getAttribute('data-key'));
  });

  // Filter markers by approximate founding/origin date (cluster membership + sidebar toggles)
  allMarkers.forEach(m => {
    let yearOk = true;
    if (m._type === 'language' && m._familyData) {
      yearOk = year >= m._familyData.originYear;
    }
    if (m._type === 'culture' && m._cultureData) {
      yearOk = year >= m._cultureData.foundedYear;
    }

    const layerOn = !offKeys.has(m._familyKey || m._cultureKey);
    const cluster = m._type === 'language' ? languageClusterGroup : cultureClusterGroup;

    if (yearOk && layerOn) {
      if (cluster && !cluster.hasLayer(m)) cluster.addLayer(m);
    } else if (cluster && cluster.hasLayer(m)) {
      cluster.removeLayer(m);
    }
  });

  scheduleAtlasURLSync();

  if (typeof TemporalTerritories !== 'undefined' && typeof TemporalTerritories.refresh === 'function') {
    TemporalTerritories.refresh(year);
  }
  if (typeof LanguagePolygons !== 'undefined' && typeof LanguagePolygons.setTimelineYear === 'function') {
    LanguagePolygons.setTimelineYear(year);
  }
  if (typeof CulturePolygons !== 'undefined' && typeof CulturePolygons.setTimelineYear === 'function') {
    CulturePolygons.setTimelineYear(year);
  }

  refreshOpenStatsMapContext();
  refreshMapViewChip();
}

function toggleTerritoryDomain(domain, el) {
  el.classList.toggle('inactive');
  const enabled = !el.classList.contains('inactive');
  if (typeof TemporalTerritories !== 'undefined') {
    TemporalTerritories.setDomainEnabled(domain, enabled);
  }
}

function atlasSetPlayButton(on) {
  const btn = document.getElementById('timelinePlay');
  if (!btn) return;
  btn.innerHTML = on ? '<i class="fas fa-pause" aria-hidden="true"></i>' : '<i class="fas fa-play" aria-hidden="true"></i>';
  btn.setAttribute('aria-label', on ? 'Pause timeline' : 'Play timeline');
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  btn.title = on ? 'Pause' : 'Play through time';
}

/** Any direct change to the year (drag, click a label, keys) takes over from playback. */
function atlasStopPlayback() {
  if (!playing) return;
  playing = false;
  clearInterval(playInterval);
  atlasSetPlayButton(false);
}

function toggleTimeline() {
  playing = !playing;
  const btn = document.getElementById('timelinePlay');

  if (playing) {
    atlasSetPlayButton(true);
    let y = getAtlasTimelineYear();
    if (y >= TIMELINE_MAX_YEAR) y = TIMELINE_MIN_YEAR;
    playInterval = setInterval(function () {
      if (y < -20000) y += 750;
      else if (y < -5000) y += 200;
      else y += 25;
      if (y > TIMELINE_MAX_YEAR) {
        y = TIMELINE_MAX_YEAR;
        playing = false;
        atlasSetPlayButton(false);
        clearInterval(playInterval);
      }
      setTimelineSliderToYear(y, true);
      updateTimeline(y);
    }, 80);
  } else {
    atlasSetPlayButton(false);
    clearInterval(playInterval);
  }
}
