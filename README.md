# AfriXAsia Market Observatory

Source rebuild of the AfriXAsia market intelligence site: home, interactive globe, economic series, media brief, membership, and the public data API.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run preview
```

## What is included

- Pages: `/`, `/data-pasar`, `/open-data`, `/daily-brief`, `/marketplace`, `/daftar`, `/kualitas-data`, `/api-docs`, `/privasi`, `/anggota/:id`
- English, Indonesian, and French copy, with the language stored in the browser
- Research filters carried across pages in the URL (`ctx=1`) and session storage
- World Bank WDI snapshot (2015–2025, 104 economies, 17 indicators) and the 10 October 2026 market reference snapshot
- Public JSON/CSV endpoints under `/api/*`
- SQLite database for Africa–Asia corridors the observatory tracks: bilateral trade for food (including soybeans, crude soybean oil, other soybean oil, soybean oilcake, crude and other coconut oil, crude and other palm kernel or babassu oil, crude and other groundnut oil, groundnut oilcake, frozen cold-water shrimps, other frozen shrimps, prepared shrimps, crude sunflower-seed or safflower oil, other sunflower-seed or safflower oil, wheat or meslin flour, live cattle other than pure-bred, live sheep, and live goats), apparel, fertilizers (including phosphoric acid and polyphosphoric acids, sulfur other than sublimed, precipitated, or colloidal sulfur, sulfuric acid and oleum, anhydrous ammonia, ammonia in aqueous solution, monoammonium phosphate, NPK fertilizers, NP fertilizers containing nitrates and phosphates, other NP fertilizers, phosphorus-potassium fertilizers, other fertilizers, ammonium sulphate, ammonium nitrate, and potassium sulphate), pepper, vanilla, cinnamon, cloves, nutmeg, ginger, mace, and cardamoms (including whole and crushed or ground lines), turmeric, saffron, dried Capsicum or Pimenta, coriander seeds, cumin seeds, and seeds of anise, badian, caraway, or fennel, and juniper berries (including whole and crushed or ground lines), natural rubber, minerals and energy (including bauxite, unwrought aluminum, manganese ore, chromium ore, cobalt, liquefied natural gas, propane, butanes, gaseous natural gas, light petroleum oils, other petroleum oils, nickel ore, unwrought nickel, tin ore, unwrought tin, zinc ore, unwrought zinc, lead ore, refined lead, copper waste and scrap, and unrefined copper and copper anodes), precious metals, diamonds, natural graphite, titanium ores, zirconium ores, niobium, tantalum, and vanadium ores, and forestry, plus reference prices, official exchange rates, and logistics scores (`npm run collect`, then `/api/observatory`)
- Circle membership on `/daftar` accepts a local Google sign-in (sample profiles, no Google API and no client secret) or a manual identity form. Interest, segment, and capabilities are stored on the member and shown publicly. Email and phone stay private unless the member opts in.

Market figures are historical references, not live orders or inventory. A missing row is not zero demand.
