# RIFAH Annual Conclave 2027 — Asset Drop-In Guide

The application resolves optional original branding, sponsor logos, and dignitary portraits automatically at build time via `src/utils/assetResolver.ts`. Raster files (`.png`, `.webp`, `.jpg`) automatically take priority over SVG fallbacks when placed with matching filenames.

## 1. Branding (`src/assets/branding/`)
- `rifah-logo.png` (or `.webp` / `.svg`)
- `rac-logo.png` (or `.webp` / `.svg`)

## 2. Sponsors (`src/assets/sponsors/`)
Place original sponsor logo files (preserving original colours and aspect ratios) with these exact stems:
- Title Sponsor: `auto-idea.*`
- Co-Sponsors:
  - `bright-lumiere.*`
  - `log.*`
  - `al-prince-home-care.*`
  - `essar-steel-industries.*`
  - `trend.*`
  - `arcoking-doors.*`
- Associate Sponsors:
  - `articarm.*`
  - `yasin.*`
  - `arr.*`
  - `majestic-maharaja.*`
  - `jallani.*`
  - `apple-agency.*`
  - `anbu-group-of-companies.*`

## 3. Leadership, Speakers & Guests (`src/assets/leaders/`, `speakers/`, `guests/`)
- `leaders/`: `s-ameenul-hasan.*`, `younis-sait.*`
- `speakers/`: `dr-ms-asif-ali.*`, `prince-faraqualeeth-raja.*`, `umer-muthar.*`, `reehana-ameer.*`
- `guests/`: `dr-ak-khaja-nazeemudeen.*`, `prof-dr-ma-aleem.*`, `dr-a-zameer-basha.*`, `noor-mohamed.*`

## 4. Official Event URL (`VITE_EVENT_URL`)
Copy `.env.example` to `.env` and set `VITE_EVENT_URL` to your verified official event/enquiry URL so Frame 11's scannable QR code encodes the live destination.
