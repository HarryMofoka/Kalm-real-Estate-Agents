# Kalm Real Estate

A responsive multi-page real estate website for the Vaal region, South Africa, featuring dynamic property listings and filtering, interactive property detail modals, POPIA-compliant lead-capture forms, WCAG AA hero contrast and accessibility, SEO metadata, and automated site verification tests.

---

## Features

- **Dynamic Property Listings (`properties.html`):** Loads structured listings from `data/properties.json` with live **All / For Sale / To Rent / Commercial** filters and a `<dialog>` detail modal linking directly to property inquiries.
- **POPIA-Compliant Lead Capture:** All 4 forms (Newsletter, Seller Callback, Property Valuation, Contact) include honeypot spam protection, validation, POPIA consent checkboxes, inline status messages, and offline `localStorage` fallback (plus optional `KALM_LEADS_API` webhook).
- **Accessible & SEO Ready:** Guarded `#loader` (zero console errors on subpages), WCAG AA hero scrim/contrast across light & dark OS themes, `aria-modal` mobile nav with `Escape` close, `aria-expanded` FAQ accordions, `prefers-reduced-motion`, pinned Lucide icons, `robots.txt`, `sitemap.xml`, and `404.html`.

---

## Running Locally & Testing

```bash
npm run serve
npm run lint
npm test
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [.env.example](.env.example) for deployment and webhook configuration.

## License

Licensed under the [MIT License](LICENSE).
