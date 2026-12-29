# Khadija Hmami — Portfolio

Personal portfolio of **Khadija Hmami**, Digital Engineering & Artificial Intelligence student at UIB – SupTech Santé (Morocco).

This is a standalone, hand-coded website: plain HTML, CSS and JavaScript. There is **nothing to install, build or configure**.

## Run it on your computer

**Option 1 — simplest:** open the project folder and double-click `index.html`. It opens in your default browser and works without an internet connection.

**Option 2 — local server** (behaves like a real website; optional): open a terminal in the project folder and run

```bash
python -m http.server 8000
```

then visit <http://localhost:8000>. On macOS/Linux use `python3` if `python` isn't found. The *Live Server* extension in VS Code does the same thing.

## Requirements and dependencies

| Item | Status |
| --- | --- |
| Browser | Any current Chrome, Edge, Firefox or Safari |
| Node.js, npm, build tools | **Not needed** |
| JavaScript libraries / frameworks | **None** — everything is vanilla JavaScript |
| Fonts | **Included** in `assets/fonts/` (Newsreader and Inter — SIL Open Font License, licences in `assets/fonts/licenses/`) |
| Images and data | **Included** (portrait photo; fire-detection data used by the map) |
| Internet | Not needed to view the page. It is only used when a visitor clicks an external link (GitHub, LinkedIn, JobiStart) |

## What the site contains

| Section | Content |
| --- | --- |
| Intro & hero | Animated monogram intro, name, positioning statement, portrait |
| About | Short introduction and skills strip |
| **MRI denoising** | Case study comparing spatial filters under Gaussian and Rician noise, with an interactive chart redrawn from the report's results tables |
| **World Fires** | Python data-visualization project, with an interactive map drawn in the browser from the project's own CSV data |
| **SmartBite** | Ongoing project (data-preparation phase; the application is not built yet) |
| **Drahmi** | Small personal web project on personal finance (dashboard, analytics, expense tracking, budgets, savings goals), shown as a compact card with an expandable feature list and a dashboard interface mockup (screenshot of an HTML/CSS interface built with sample data; source in `assets/mockups-src/`) |
| Experience | QA / API-testing observation internship at JobiStart (OneBotAds) |
| Learning | Machine-learning exercises and independent Python study |
| Education & contact | Education, languages, direct email link, GitHub and LinkedIn |

## Project structure

```
khadija-hmami-portfolio/
├── index.html              # the page
├── css/
│   └── style.css           # all styles (desktop and mobile)
├── js/
│   ├── main.js             # intro, animations, mobile menu, chart, map
│   └── fires-data.js       # fire detections used by the map
├── assets/
│   ├── fonts/              # self-hosted .woff2 fonts + licences
│   └── images/
│       └── khadija-hmami.jpg
├── favicon.ico
├── favicon.svg
├── apple-touch-icon.png
└── README.md
```

## Editing the content

- **Text and sections:** `index.html`
- **Colours, fonts, type sizes, layout:** the variables at the top of `css/style.css` (`--bg`, `--fg`, `--ac`, `--serif`, `--sans`, the `--t-*` type scale, …); the mobile layout is in the `@media(max-width:820px)` block
- **Behaviour and animations:** `js/main.js`
- **Contact email:** search `index.html` for `mailto:` (it appears in the contact box and the mobile menu)
- **Portrait:** replace `assets/images/khadija-hmami.jpg` (keep the name, or update the `<img>` in `index.html`)

## Typography

Two typefaces, both self-hosted:

- **Newsreader** (serif, with italics) — name, section and project titles, statements, numerals
- **Inter** (sans-serif) — body text, labels, navigation, buttons, chart and map text

All sizes come from one named scale in `css/style.css` (`--t-display`, `--t-h2`, `--t-h3`, `--t-statement`, `--t-lead`, `--t-body`, `--t-small`, `--t-cap`, `--t-label`, …). Desktop values are defined once in `:root`; the same variables are redefined inside the `max-width:820px` media query, so every component adapts automatically and no size is hard-coded elsewhere.

## Content accuracy notes

- MRI results come from the project report; the chart is a redrawing of the report's measurements, **not** MRI output images.
- The fire map is redrawn from the CSV in the `world_fires_visualization` repository; the original output is a Plotly export.
- SmartBite is presented as an ongoing project; no application exists yet.
- The internship is presented as an observation / QA experience, not a development role.

## Accessibility

Semantic landmarks, keyboard-accessible navigation with visible focus, reduced-motion support (the intro and animations are simplified), light and dark colour schemes that follow the system setting, and a dedicated mobile layout.

## Credits

Design, content and code: Khadija Hmami. Fonts: Newsreader and Inter, each under the SIL Open Font License 1.1.
