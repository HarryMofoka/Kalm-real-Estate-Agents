# Architecture Overview — Kalm Real Estate

- **Pages:** `index.html`, `properties.html`, `sell.html`, `valuation.html`, `about.html`, `contact.html`, `404.html`.
- **Data:** `data/properties.json` drives the listings grid, category filter buttons, and `<dialog>` detail modal.
- **Styles:** `css/variables.css`, `css/base.css` (`:focus-visible` + `prefers-reduced-motion`), `css/layout.css` (high-contrast hero scrim), `css/components.css` (`.split-grid`, POPIA/form status, modal), `css/animations.css`.
- **Scripts:** `js/main.js` handles guarded loader transitions, accessible mobile nav dialog, slider, service rotator, FAQ accordions, dynamic property filtering, and POPIA-validated lead capture.
- **Verification:** `tests/site.test.mjs` validates `data/properties.json`, zero dead `href="#"` links, pinned Lucide version, `#loader` guard, SEO files, and accessibility attributes.
