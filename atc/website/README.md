# Agency Tool Chest marketing website

Static site, served by GitHub Pages at https://lunaenumen.github.io/atc/website/

- `*.html` and `assets/` are the published pages.
- `src/pages/` holds each page's body, and `src/partials/` holds shared pieces.
- `src/build.py` wraps every page in the shared head, header and footer and writes the HTML into this folder. Run it with `python3 src/build.py`.
- CSS and JS are edited directly in `assets/site.css` and `assets/site.js`. The build adds a `?v=` cache-busting stamp.
