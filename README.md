<p align="center">
  <img src="docs/assets/banner.svg" alt="Kalm-real-Estate-Agents Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-18181b?style=for-the-badge" alt="HTML5" /> <img src="https://img.shields.io/badge/CSS3-18181b?style=for-the-badge" alt="CSS3" /> <img src="https://img.shields.io/badge/JavaScript-18181b?style=for-the-badge" alt="JavaScript" /> <img src="https://img.shields.io/badge/Responsive_UI-18181b?style=for-the-badge" alt="Responsive UI" /> <img src="https://img.shields.io/badge/CI_Tested-18181b?style=for-the-badge" alt="CI Tested" />
  <img src="https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge" alt="MIT License" />
</p>

---

## Overview

Kalm Real Estate Agents is an editorial property showcase website featuring curated residential listings, neighborhood highlights, agent profiles, and viewing enquiry workflows.

For deeper system design notes, see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## Architecture

```mermaid
flowchart LR
    User["User / Browser"] --> UI["Application UI & Views"]
    UI --> State["Client State / Offline Fallback Store"]
    UI --> API["API Routes / Domain Services"]
    API --> Data["Persistent DB or Local Storage"]
    CI["GitHub Actions CI"] --> Tests["Lint · Typecheck · Automated Tests · Build"]
```

---

## Key Features

- Refined visual hierarchy tailored for boutique real estate agencies.
- Responsive listing gallery, interactive enquiry handling, and automated CI checks.

---

## Getting Started

```bash
git clone https://github.com/HarryMofoka/Kalm-real-Estate-Agents.git
cd Kalm-real-Estate-Agents
npm install
npm run dev
```

## Available Scripts

| Script | Command |
| --- | --- |
| `npm run lint` | `node --check js/main.js && node --check tests/site.test.mjs` |
| `npm run test` | `node --test tests/site.test.mjs` |
| `npm run serve` | `npx --yes serve .` |

---

## Security & Privacy Review

- **Secret Hygiene**: Verified via repository-wide secret scanning — zero API keys, private keys, or live credentials committed.
- **Configuration Safety**: Sensitive runtime variables belong in local `.env` files (ignored by `.gitignore`; see `.env.example` where applicable).
- **CI Verification**: Automated tests and build checks run via `.github/workflows/ci.yml`.

---

## Possible Features to Add & Recommended Fixes

### Possible Features to Add
- **Interactive Property Search & Price Filters**: Filter listings by bedrooms, suburb, price range, and property type.
- **Mortgage & Bond Repayment Calculator**: Built-in South African bond affordability and monthly installment estimator.
- **Interactive Map View**: Pin properties on a Leaflet/Mapbox map with nearby schools and amenities.

### Recommended Fixes & Hardening
- Connect viewing enquiry forms to a CRM/email API endpoint with server-side validation.
- Add responsive `srcset` image optimization for faster mobile listing browsing.

---

## License

MIT License — see [LICENSE](LICENSE) for details.
