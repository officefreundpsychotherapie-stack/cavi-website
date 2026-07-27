# cavi — Limo mit gutem Gewissen

Eigenständige Markenwebsite für **cavi** (Caroline + Vincenz): kohlensäurehaltige
Limonade mit wenig Zucker und 6 g pflanzlichen Ballaststoffen pro 330-ml-Dose.

## Aufbau

- `index.html` — komplette One-Page-Site (Hero-Sorten-Karussell, Produktraster,
  Unsere Geschichte, Wo erhältlich, FAQ, Footer)
- `cavi.css` — Styles inkl. Text-Split-Animationen, magnetischer Button-Hover,
  handgerissene Papierkanten, Responsive/Mobile
- `cavi.js` — Canvas-Film-Grain, SVG-Dosen-Renderer, Swiper-Karussells,
  Tabs, Tooltips, Mobile-Menü
- `fonts/` — selbst gehostete Schriften (Baloo 2, Inconsolata), kein Google-CDN
- `vendor/` — Swiper 11 lokal eingebunden

Keine Build-Tools nötig — statisch hosten genügt (z. B. GitHub Pages).

## Veröffentlichen (GitHub Pages)

Settings → Pages → Branch `main`, Ordner `/ (root)` → Save.
Die Seite erscheint unter `https://officefreundpsychotherapie-stack.github.io/cavi-website/`.

Hinweis: In `index.html` ist aktuell `<meta name="robots" content="noindex">`
gesetzt, solange die Seite ein Entwurf ist. Vor dem echten Launch diese Zeile
entfernen. Kontakt-Mail (`hallo@cavi-limo.at`), Instagram-Link und Händlerliste
sind Platzhalter.
