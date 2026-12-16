# RIFAH Annual Conclave 2027 — Asset Drop-In Guide

The application uses a simple 3-folder structure under `src/assets/` (`bg/`, `sponsors/`, `guests/`) and resolves optional branding, sponsor logos, and portraits automatically at build time via `src/utils/assetResolver.ts`. Raster files (`.png`, `.webp`, `.jpg`) automatically take priority over SVG fallbacks when placed with matching filenames.

## 1. Backgrounds & Branding (`src/assets/bg/`)
- Background, venue, business, and frame images
- Brand logos: `rifah-logo.png.png` (or `.webp` / `.svg`), `rac-logo.png` (or `.webp` / `.svg`)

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

## 3. Leadership, Speakers & Guests (`src/assets/guests/`)
Place all portrait images in `src/assets/guests/` with these exact stems:
- Leadership: `s-ameenul-hasan.*`, `younis-sait.*`
- Speakers: `dr-ms-asif-ali.*`, `prince-faraqualeeth-raja.*`, `umer-muthar.*`, `reehana-ameer.*`
- Guests: `dr-ak-khaja-nazeemudeen.*`, `prof-dr-ma-aleem.*`, `dr-a-zameer-basha.*`, `noor-mohamed.*`

## 4. Official Event URL (`VITE_EVENT_URL`)
Copy `.env.example` to `.env` and set `VITE_EVENT_URL` to your verified official event/enquiry URL so Frame 11's scannable QR code encodes the live destination.
