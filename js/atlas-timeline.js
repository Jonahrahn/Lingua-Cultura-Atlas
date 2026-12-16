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

  // Filter markers by approximate founding/origin date (cluster membership + sidebar toggles)
  allMarkers.forEach(m => {
    let yearOk = true;
    if (m._type === 'language' && m._familyData) {
      yearOk = year >= m._familyData.originYear;
    }
    if (m._type === 'culture' && m._cultureData) {
      yearOk = year >= m._cultureData.foundedYear;
    }

    const el = document.querySelector(`.layer-item[data-key="${m._familyKey || m._cultureKey}"]`);
    const layerOn = !el || !el.classList.contains('inactive');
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
