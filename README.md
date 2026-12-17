# Languaculture

[![Smoke tests](https://github.com/Jonahrahn/Lingua-Cultura-Atlas/actions/workflows/smoke.yml/badge.svg)](https://github.com/Jonahrahn/Lingua-Cultura-Atlas/actions/workflows/smoke.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

An interactive map of how the world's languages and cultures spread across 50,000 years.

The name comes from the linguistic anthropologist Michael Agar, who used *languaculture* for the idea that a language and the culture around it can't be pulled apart. This atlas tries to show the two together.

**[Open the live atlas](https://jonahrahn.github.io/Lingua-Cultura-Atlas/)**

![The timeline playing from 8000 BCE to today, with language areas, historical regions and a caption for each era](assets/readme/timeline.gif)

## What you can do

- **Travel through time.** Drag the timeline from 50,000 BCE to today. 133 historical regions (states, empires, ancient cultures and language areas) appear and disappear, and a one-line caption says what was happening in each era.
- **Open any language.** 160 languages across 19 families, each with speakers, countries, writing system, its family tree, sample scripts and sources to read next.
- **Switch views.** *Languages* shows families and their languages, *Cultures* shows 9 major traditions and 58 key places, and *Compare* layers the two with notes on how they connect.
- **Take a guided tour.** Five short stories you can step through, from *How writing began* (Uruk to Tikal) to *Pacific voyagers* (Taiwan to Madagascar and New Zealand).
- **Search everything.** Languages, cultures, scripts, places, historical regions and 1,160 UNESCO World Heritage sites.
- **Share and teach.** Every view is a link. Languages have a one-click citation. Views can be saved, and the map can be embedded in a lesson page.

## Who it's for

Teachers and students who want to *show* how languages and cultures moved, not just describe it. Every historical region says how certain it is (written sources, excavation, or reconstruction from language evidence), and every language lists books and databases for further reading.

## Screenshots

| A language, with its family and scripts | A guided tour, beside the map |
| --- | --- |
| ![Detail panel for Japanese, showing speakers, writing system, the Japonic family and its scripts](assets/readme/detail.jpg) | ![The How writing began tour at Tyre, 800 BCE, with the tour card at the lower left](assets/readme/tour.jpg) |

<p align="center"><img src="assets/readme/phone.jpg" width="300" alt="The atlas on a phone, with the welcome card explaining how to use it"></p>

## Embed it in a lesson

Open the **More** menu (the three dots) and choose **Copy embed code**. It copies an iframe of the current view with the header and side panels removed:

```html
<iframe src="https://jonahrahn.github.io/Lingua-Cultura-Atlas/?year=1250&amp;lat=40&amp;lng=60&amp;z=3&amp;embed=1"
        title="Languaculture" width="100%" height="560"
        style="border:0;border-radius:12px" loading="lazy" allow="fullscreen"></iframe>
```

## Run it locally

There is no build step. From the project folder:

```bash
python3 serve_local.py
```

Then open http://127.0.0.1:8766/. (Opening `index.html` directly from disk does not work, because browsers block the data files from loading.)

## Tests

`tests/smoke.js` opens the atlas in headless Chromium and runs 14 checks: a clean load, the welcome card, share links, search, malformed links, an injection attempt through saved views, tours, year captions, embed mode and the phone layout. Any uncaught script error fails the run. GitHub Actions runs it on every push to `main` and every pull request.

To run it yourself, start the local server as above, then in a second terminal:

```bash
npm install
```

```bash
npx playwright install chromium
```

```bash
npm test
```

## How it's built

Plain HTML, CSS and JavaScript, with no framework or bundler, hosted on GitHub Pages. The map uses [Leaflet](https://leafletjs.com/) with marker clustering, on keyless base-map tiles from Esri.

| Path | What it holds |
| --- | --- |
| `index.html` | Page structure |
| `css/atlas.css` | All styles |
| `js/atlas-data.js` | Language families, languages and cultures |
| `js/atlas-map.js` | Map setup, link state, layers and modes |
| `js/atlas-panel.js` | Detail panel, legend and citations |
| `js/atlas-timeline.js` | Timeline and year captions |
| `js/atlas-search.js` | Search, saved views, Compare and notes |
| `js/atlas-ui.js` | Header, keyboard, dialogs and start-up |
| `js/temporal-territories.js` | Historical regions |
| `js/atlas-explorer.js` | Guided tours and the Field notebook |
| `js/atlas-features.js` | Stored views, history and notes |
| `js/language-polygons.js`, `js/culture-polygons.js` | Family and culture areas |
| `js/unesco-heritage.js` | World Heritage sites |
| `data/` | Regions, areas, UNESCO sites and tours (GeoJSON and JSON) |
| `tools/` | Python scripts that build the data files |
| `tests/smoke.js` | Browser checks |

## Decisions and problems solved

1. **The map went blank.** CARTO, the original tile provider, started requiring an API key and served placeholder images instead of the map. The atlas now uses Esri's keyless tiles, with a separate label layer so place names sit above the colored areas.
2. **One bad shape hid every region.** A single malformed polygon made the whole historical-regions file fail to load, and the error message wrongly blamed opening the page from disk. The shape is fixed, and the loader now skips a bad feature instead of dropping all 133.
3. **"750K" was read as 750 million.** The speaker-count parser only understood millions, so it inflated some counts and silently dropped 7 languages (including Basque, Ainu and Coptic) whose counts were written as "750K" or "~0.01M".
4. **Boxes looked like real borders.** 130 of the 133 historical regions were drawn as rectangles. They are now rounded, dashed zones, and each popup says how certain the shape is, based on the kind of evidence behind it.
5. **Tours hid the map.** The tour window darkened and blurred the map, so you couldn't see the place being described. Tours now run in a card beside the map, jump to each stop, and step with the arrow keys.
6. **Security review.** A red-team pass found and fixed saved-view names that could run script, links whose huge zoom values broke the map, link parameters like `constructor` that reached JavaScript internals, and broken quoting that left the Cite and Copy buttons doing nothing. A two-letter search used to build about 300 KB of HTML for its results; it now builds about 18 KB.
7. **Accessibility.** Dialogs are labeled and keep keyboard focus inside them, the More menu works with arrow keys, muted text meets WCAG AA contrast (4.5:1 or better), people who prefer reduced motion get instant jumps instead of animated flights, and a high-contrast mode is in the More menu.
8. **An 8,200-line page.** `index.html` held every style and nearly all the code. It is now a stylesheet plus scripts split by responsibility, still served as plain static files.

## Data and credits

- **Base map:** Esri, HERE, Garmin, © OpenStreetMap contributors.
- **Historical regions, family areas and culture areas:** drawn by hand as teaching aids, released as CC0 (see the files in `data/`). They are approximate; the in-app page *How this map was made* explains what they can and can't show.
- **UNESCO World Heritage sites:** a Wikidata snapshot (CC0). For official boundaries and status, see [whc.unesco.org](https://whc.unesco.org).
- **Photos:** Wikimedia Commons, under each file's own license.
- **Language identifiers:** ISO 639-3 and [Glottolog](https://glottolog.org).
- **Libraries and fonts:** Leaflet, Leaflet.markercluster, Font Awesome, Inter and Cormorant Garamond.

## License

The code is released under the [MIT License](LICENSE). Data files keep the licenses listed above.
