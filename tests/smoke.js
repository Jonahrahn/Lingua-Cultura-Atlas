/**
 * Browser smoke tests for the atlas. Each check loads the page in headless Chromium and
 * fails on any uncaught script error, so a broken data file or a bad edit shows up at once.
 *
 *   python3 serve_local.py 8766      (in one terminal)
 *   npm test                         (in another)
 *
 * ATLAS_URL overrides the address (default http://127.0.0.1:8766/).
 */
const { chromium, devices } = require('playwright');

const BASE = process.env.ATLAS_URL || 'http://127.0.0.1:8766/';
const SETTLE_MS = 1800;

const results = [];

async function check(name, browser, opts, fn) {
  const ctx = await browser.newContext(opts.context || { viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const started = Date.now();
  try {
    if (opts.before) {
      await page.goto(BASE, { waitUntil: 'domcontentloaded' });
      await page.evaluate(opts.before);
    }
    await page.goto(BASE + (opts.query || ''), { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForFunction(() => window.atlasMap && document.querySelector('.leaflet-tile-loaded, .leaflet-marker-icon'), null, { timeout: 30000 });
    await page.waitForTimeout(SETTLE_MS);
    await fn(page);
    if (errors.length) throw new Error('Script error on the page: ' + errors[0]);
    results.push({ name, ok: true, ms: Date.now() - started });
  } catch (e) {
    results.push({ name, ok: false, ms: Date.now() - started, error: e.message.split('\n')[0] });
  } finally {
    await ctx.close();
  }
}

function expect(cond, msg) {
  if (!cond) throw new Error(msg);
}

const panelTitle = (page) => page.evaluate(() => {
  const open = !document.getElementById('statsPanel').classList.contains('collapsed');
  const t = document.querySelector('#statsPanel .detail-hero-title');
  return open && t ? t.textContent.trim() : null;
});

const skipIntro = () => localStorage.setItem('atlasIntroSeen', '1');

(async () => {
  const browser = await chromium.launch();

  await check('Page loads with map, languages and historical regions', browser, {}, async (page) => {
    const s = await page.evaluate(() => ({
      marks: document.querySelectorAll('.leaflet-marker-icon, path.leaflet-interactive').length,
      regions: !!(window.TemporalTerritories && TemporalTerritories.isLoaded() && !TemporalTerritories.getLoadError()),
      title: document.title,
    }));
    expect(s.marks > 50, 'expected map marks, found ' + s.marks);
    expect(s.regions, 'historical regions did not load');
    expect(/Lingua Cultura Atlas/.test(s.title), 'unexpected title ' + s.title);
  });

  await check('First visit shows the welcome card', browser, {}, async (page) => {
    expect(await page.isVisible('#atlasIntro'), 'welcome card not visible');
  });

  await check('Share link opens a language', browser, { query: '?family=Japonic&lect=Miyako' }, async (page) => {
    const t = await panelTitle(page);
    expect(t === 'Miyako', 'detail panel shows ' + t);
  });

  await check('Search finds and opens a language', browser, { before: skipIntro }, async (page) => {
    await page.fill('#searchInput', 'Basque');
    await page.waitForSelector('.search-result-item', { timeout: 5000 });
    await page.click('.search-result-item >> nth=0');
    await page.waitForTimeout(1500);
    const t = await panelTitle(page);
    expect(t === 'Basque', 'detail panel shows ' + t);
  });

  await check('Bad zoom in a link is clamped', browser, { query: '?family=Indo-European&lect=English&z=1e9' }, async (page) => {
    const s = await page.evaluate(() => ({ z: atlasMap.getZoom(), max: atlasMap.getMaxZoom() }));
    expect(Number.isFinite(s.z) && s.z <= s.max, 'zoom is ' + s.z);
  });

  for (const q of ['?family=constructor&lect=x', '?family=__proto__&lect=x', '?culture=toString&site=x']) {
    await check('Odd names in a link are ignored: ' + q, browser, { query: q }, async (page) => {
      expect((await panelTitle(page)) === null, 'a detail panel opened');
    });
  }

  await check('Saved views cannot run injected code', browser, {
    before: () => {
      localStorage.setItem('atlasIntroSeen', '1');
      localStorage.setItem('atlasBookmarks', JSON.stringify([
        { name: '<img src=x onerror="window.__pwned=1">', url: 'javascript:window.__pwned=2', t: 1 },
        { name: "x');window.__pwned=3;//", url: '?year=100', t: 2 },
      ]));
    },
  }, async (page) => {
    await page.evaluate(() => atlasToggleBookmarks(true));
    await page.waitForTimeout(400);
    const count = (await page.$$('.bookmark-open')).length;
    for (let i = 0; i < count; i++) {
      await page.evaluate(() => atlasToggleBookmarks(true));
      await page.waitForTimeout(200);
      await page.click('.bookmark-open >> nth=' + i).catch(() => {});
      await page.waitForTimeout(400);
    }
    const s = await page.evaluate(() => ({
      pwned: window.__pwned,
      img: !!document.querySelector('#bookmarksOverlay img[src="x"]'),
      proto: location.protocol,
    }));
    expect(!s.pwned && !s.img && s.proto.startsWith('http'), 'injection ran: ' + JSON.stringify(s));
  });

  await check('Tour link opens the tour at the right stop', browser, { query: '?journey=pacific-voyagers&journeyStep=2' }, async (page) => {
    const s = await page.evaluate(() => ({
      open: document.getElementById('journeyOverlay').classList.contains('show'),
      stop: document.getElementById('journeyStepIndex').textContent,
      year: getAtlasTimelineYear(),
    }));
    expect(s.open && s.stop === 'Stop 3 of 5' && Math.abs(s.year + 1000) <= 20, JSON.stringify(s));
  });

  await check('Tours step forward', browser, { before: skipIntro }, async (page) => {
    await page.evaluate(() => toggleJourney(true));
    await page.selectOption('#journeySelect', 'how-writing-began');
    await page.waitForTimeout(1500);
    const y0 = await page.evaluate(() => getAtlasTimelineYear());
    await page.evaluate(() => AtlasExplorer.nextStep());
    await page.waitForTimeout(1500);
    const y1 = await page.evaluate(() => getAtlasTimelineYear());
    expect(Math.abs(y0 + 3200) <= 20 && Math.abs(y1 + 3100) <= 20, 'years ' + y0 + ', ' + y1);
  });

  await check('Year caption follows the timeline', browser, { query: '?year=1250' }, async (page) => {
    const t = await page.textContent('#atlasYearNoteText');
    expect(/Mongol/.test(t), 'caption was: ' + t);
  });

  await check('Embed mode hides the header and keeps the map', browser, { query: '?embed=1&year=500' }, async (page) => {
    const s = await page.evaluate(() => ({
      header: getComputedStyle(document.querySelector('.top-bar')).display,
      link: getComputedStyle(document.getElementById('atlasEmbedOpen')).display,
      kept: new URLSearchParams(location.search).get('embed'),
    }));
    expect(s.header === 'none' && s.link !== 'none' && s.kept === '1', JSON.stringify(s));
  });

  await check('Phone layout loads', browser, { context: { ...devices['iPhone 13'] } }, async (page) => {
    const s = await page.evaluate(() => ({
      sidebarOpen: !document.getElementById('sidebar').classList.contains('collapsed'),
      search: !!document.getElementById('searchInput').offsetParent,
    }));
    expect(!s.sidebarOpen && s.search, JSON.stringify(s));
  });

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  for (const r of results) {
    console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + ' (' + r.ms + ' ms)' + (r.ok ? '' : '\n     ' + r.error));
  }
  console.log('\n' + (results.length - failed.length) + ' of ' + results.length + ' checks passed');
  process.exit(failed.length ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
