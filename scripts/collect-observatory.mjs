import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import wdi from "../data/wdi.json" with { type: "json" };
import {
  FX_INDICATOR,
  LOGISTICS_SERIES,
  OBSERVATORY_DB_PATH,
  PRICE_SERIES,
  PRICE_SOURCE_ID,
  SOURCE_ID,
  WDI_SOURCE_ID,
  ensureSchema,
  openObservatory,
} from "../shared/observatory-db.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const SOURCE_URL = "https://comtradeapi.un.org/public/v1/preview/C/A/HS";
const REPORTERS_URL = "https://comtradeapi.un.org/files/v1/app/reference/Reporters.json";
const LICENSE_URL = "https://comtradeplus.un.org/";
const PINK_SHEET_URL = "https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx";
const PINK_SHEET_PAGE = "https://www.worldbank.org/en/research/commodity-markets";
const PINK_LICENSE_URL = "https://data.worldbank.org/summary-terms-of-use";
const WDI_LICENSE_URL = "https://data.worldbank.org/summary-terms-of-use";
const USER_AGENT = "AfriXAsiaMarketObservatory/1.0";
const BATCHES = [
  [
    "0901", "0902", "1001", "1006", "080131", "180100",
    "070200", "080510", "03", "61", "62", "610910",
  ],
  ["080132", "1803", "1804", "1805", "1511", "120740", "5201"],
  ["2510", "310210", "310311", "310420", "310530"],
  ["1005", "1202", "1701", "4001"],
  ["2709", "2701", "2601", "2603", "740311"],
  ["710812", "710813", "711011", "711019", "710691"],
  ["4403", "4407"],
  ["2606", "760110", "760120"],
  ["2602", "2610", "2605", "282200", "810520"],
  ["271111", "271112", "271113", "271121"],
  ["2604", "750210", "2609", "800110"],
  ["2608", "790111", "2607", "780110"],
  ["710210", "710221", "710231", "710239"],
  ["2504", "2614", "261510", "261590"],
  ["240110", "240120"],
  ["1201", "150710", "150790", "2304"],
  ["151311", "151319", "151321", "151329"],
  ["150810", "150890", "2305"],
  ["020130", "020230", "020712", "020714"],
  ["020410", "020421", "020442", "020450"],
  ["230120", "150420", "150410"],
  ["030616", "030617", "160521", "160529"],
  ["151211", "151219"],
  ["271012", "271019"],
  ["1101"],
  ["740400"],
  ["740200"],
  ["010229", "010410", "010420"],
  ["280920"],
  ["250300", "280700"],
  ["281410", "281420"],
  ["310540"],
  ["310520"],
  ["310551", "310559"],
  ["310560", "310590"],
  ["310221", "310230", "310430"],
  ["090411", "090412", "090510", "090520"],
  ["090611", "090619", "090620", "090710", "090720"],
  ["090811", "090812", "091011", "091012", "091030"],
  ["090821", "090822", "090831", "090832", "091020"],
  ["090421", "090422", "090921", "090922", "090931", "090932"],
  ["090961", "090962"],
];
const FLOWS = [
  ["export", "X"],
  ["import", "M"],
];

const years = (process.env.OBSERVATORY_YEARS || "2023,2024,2025")
  .split(",")
  .map((item) => Number(item.trim()))
  .filter((year) => Number.isInteger(year));
const reporterFilter = new Set(
  (process.env.OBSERVATORY_REPORTERS || "")
    .split(",")
    .map((item) => item.trim().toUpperCase())
    .filter(Boolean),
);
let delayMs = Number(process.env.OBSERVATORY_DELAY_MS || 3200);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getJson(url) {
  const response = await fetch(url, {
    headers: { accept: "application/json", "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(60000),
  });
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status} for ${url}`);
    error.status = response.status;
    error.body = (await response.text()).slice(0, 500);
    throw error;
  }
  return response.json();
}

async function withRetry(run) {
  let wait = 5000;
  let last = null;
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    try {
      return await run();
    } catch (error) {
      last = error;
      const quota = error.status === 403 && /quota/i.test(error.body || "");
      const retry = error.status === 429 || quota || error.status >= 500 || error.name === "TimeoutError";
      if (!retry || attempt === 6) break;
      if (error.status === 429) delayMs = Math.min(delayMs + 400, 4000);
      const replenished = /replenished in (\d{2}):(\d{2}):(\d{2})/.exec(error.body || "");
      if (replenished) {
        const seconds = Number(replenished[1]) * 3600 + Number(replenished[2]) * 60 + Number(replenished[3]);
        wait = Math.max(wait, (seconds + 5) * 1000);
      }
      console.warn(`retry ${attempt} after ${wait}ms: ${error.message}`);
      await sleep(wait);
      wait = Math.min(wait * 2, 60000);
    }
  }
  throw last;
}

function canonicalHs(cmdCode, requested) {
  const raw = String(cmdCode ?? "");
  return requested.find((code) => code === raw || Number(code) === Number(raw)) || null;
}

function positiveOrNull(value, estimated) {
  if (estimated) return null;
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return null;
  return number;
}

function closeObservatory(db) {
  db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
  db.exec("PRAGMA journal_mode = DELETE");
  db.close();
}

async function main() {
  const db = openObservatory();
  ensureSchema(db);
  if (process.env.OBSERVATORY_SKIP_MACRO === "1") {
    console.log("skipped exchange-rate and logistics refresh");
  } else {
    await ingestMacro(db);
  }
  if (process.env.OBSERVATORY_SKIP_TRADE === "1") {
    closeObservatory(db);
    console.log("skipped trade and Pink Sheet refresh");
    return;
  }
  if (!years.length) throw new Error("OBSERVATORY_YEARS did not include an integer year.");
  const reporters = await withRetry(() => getJson(REPORTERS_URL));
  const chosen = new Map();
  for (const row of reporters.results || []) {
    if (!row.reporterCodeIsoAlpha3 || row.isGroup) continue;
    const current = chosen.get(row.reporterCodeIsoAlpha3);
    if (!current || String(row.entryEffectiveDate) > String(current.entryEffectiveDate)) {
      chosen.set(row.reporterCodeIsoAlpha3, row);
    }
  }
  const byIso3 = new Map([...chosen].map(([iso3, row]) => [iso3, row.reporterCode]));
  const upsertEconomy = db.prepare(`
    INSERT INTO economies (iso3, iso2, name, region, comtrade_code)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(iso3) DO UPDATE SET
      iso2 = excluded.iso2,
      name = excluded.name,
      region = excluded.region,
      comtrade_code = excluded.comtrade_code
  `);
  const economies = [];
  const missing = [];
  for (const country of wdi.countries) {
    const code = byIso3.get(country.iso3);
    if (!code) {
      missing.push(country.iso3);
      continue;
    }
    upsertEconomy.run(country.iso3, country.iso2, country.name, country.region, code);
    economies.push({ ...country, comtradeCode: code });
  }
  const selected = reporterFilter.size
    ? economies.filter((country) => reporterFilter.has(country.iso3))
    : economies;
  const byCode = new Map(economies.map((country) => [country.comtradeCode, country]));
  const setMeta = db.prepare(`
    INSERT INTO meta (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `);
  setMeta.run("missing_reporters", missing.join(","));
  setMeta.run("years", years.join(","));
  await ingestPrices(db);
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO sources (id, publisher, title, url, license, license_url, retrieved_at, note)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET retrieved_at = excluded.retrieved_at, note = excluded.note
  `).run(
    SOURCE_ID,
    "United Nations Statistics Division",
    "UN Comtrade annual merchandise trade, HS, public preview",
    SOURCE_URL,
    "UN Comtrade terms of use. Attribute United Nations Comtrade.",
    LICENSE_URL,
    now,
    "Africa–Asia bilateral extracts for products the observatory already tracks, including crude petroleum, coal, liquefied natural gas, propane, butanes, gaseous natural gas, iron ore, copper ores, copper cathodes, unwrought and semi-manufactured gold, unwrought and semi-manufactured platinum, unwrought silver, wood in the rough, sawnwood, bauxite, unwrought unalloyed aluminum, unwrought aluminum alloys, manganese ores, chromium ores, cobalt ores, cobalt oxides and hydroxides, unwrought cobalt, mattes, and powders, nickel ores, unwrought unalloyed nickel, tin ores, unwrought unalloyed tin, zinc ores, unwrought zinc of at least 99.99 percent, lead ores, refined unwrought lead, unsorted diamonds, industrial unworked diamonds, non-industrial unworked diamonds, and non-industrial worked diamonds. Preview rows are published trade values. A pair absent from a completed extract is not zero trade. Those lines are not added together. Copper ore is not added to copper cathodes, unwrought gold is not added to semi-manufactured gold, logs are not added to sawnwood, bauxite is not added to either aluminum line, manganese ore, chromium ore, and the three cobalt lines are not added to one another, liquefied natural gas, propane, butanes, and gaseous natural gas are not added to one another or to crude petroleum, nickel ore is not added to unwrought nickel, tin ore is not added to unwrought tin, zinc ore is not added to unwrought zinc, lead ore is not added to refined lead, and the four diamond lines are not added to one another or to gold. A carat is not a kilogram. Worked industrial diamonds, synthetic diamonds, and diamond powder are not stored. The Pink Sheet has no diamond series. Natural graphite, titanium ores, zirconium ores, and the residual niobium, tantalum, and vanadium ore line are separate extracts and are not added together. Customs weight is not contained carbon or contained metal. The residual line is not pure tantalum. Synthetic graphite, titanium oxides, titanium pigment, and unwrought titanium are not stored. The Pink Sheet has no series for these lines. Unmanufactured tobacco that is not stemmed or stripped (240110) and tobacco that is partly or wholly stemmed or stripped (240120) are separate extracts and are not added together. Tobacco refuse (240130), cigars and cigarettes (2402), and other manufactured tobacco (2403) are not stored. The Pink Sheet tobacco series is the US import unit value of unmanufactured tobacco. It is not the unit value of either customs line. Soybeans (1201), crude soybean oil (150710), other soybean oil (150790), and soybean oilcake (2304) are separate extracts and are not added together. The soybean-oil heading (1507) is not stored. The Pink Sheet soybean-oil series is crude degummed oil and is linked to 150710, not to 150790. The soybean meal series is one published grade linked to 2304. Customs weight of oilcake is not contained protein. Crude groundnut oil (150810), other groundnut oil (150890), and groundnut oilcake (2305) are separate extracts and are not added together or to groundnuts (1202). The heading 1508 is not stored. The Pink Sheet groundnut-oil series is US crude through November 2020 and refined oil from December 2020, so it is not linked to 150810 or 150890. The Pink Sheet has no groundnut-oilcake series. Crude coconut oil (151311), other coconut oil (151319), crude palm kernel or babassu oil (151321), and other palm kernel or babassu oil (151329) are separate extracts and are not added together or to palm oil (1511). A palm-kernel line includes babassu. The mixed heading 1513 is not stored. The Pink Sheet coconut-oil series is CFR Europe from January 2025 and is not linked to 151311 or 151319. The palm-kernel series excludes babassu and, from November 2024, is not labeled crude, so it is not linked to 151321 or 151329. Fresh or chilled boneless bovine meat (020130), frozen boneless bovine meat (020230), whole frozen chickens (020712), and frozen chicken cuts and offal (020714) are separate extracts and are not added together. Bovine lines include buffalo. The chicken-cuts line includes edible offal. The headings 0201, 0202, and 0207 are not stored. The Pink Sheet beef series is chemical-lean manufacturing beef imported into the United States, and the specification changes, so it is not linked to 020130 or 020230. The chicken series is a US whole-bird price through August 2021 and a Brazil frozen-chicken wholesale price from September 2021, so it is not linked to 020712 or 020714. Fresh or chilled lamb carcasses (020410), fresh or chilled sheep carcasses other than lamb (020421), frozen bone-in sheep cuts (020442), and goat meat (020450) are separate extracts and are not added together. The frozen bone-in line includes lamb cuts as well as cuts of other sheep. Goat meat includes fresh, chilled, and frozen meat. The heading 0204 is not stored. Live cattle other than pure-bred breeding animals (010229), live sheep (010410), and live goats (010420) are separate extracts and are not added together or to meat. Live sheep includes lambs. Live cattle does not include buffalo. Pure-bred breeding cattle (010221), live buffalo (010231 and 010239), and the headings 0102 and 0104 are not stored. Quantity unit code 5 is a number of animals and is not kilograms. The Pink Sheet has no live-animal series. The beef quote is not linked to 010229, and the lamb quote is not linked to 010410. The Pink Sheet lamb series is a United States boxed leg cut through December 2019 and New Zealand frozen lamb cuts, c.i.f. China, from January 2020, so it is not linked to 020410, 020421, or 020442. The Pink Sheet has no goat-meat series. Fish meal (230120), fish oil other than liver oil (150420), and fish-liver oils (150410) are separate extracts and are not added together or to chapter 03. Fish meal includes meal of crustaceans, molluscs, and other aquatic invertebrates. Customs weight is not contained protein. The headings 2301 and 1504 are not stored. Meat meal (230110) and marine-mammal oil (150430) are not stored. The Pink Sheet fish-meal series is German 64 percent protein meal, ex-works Hamburg, through December 2020, Danish 64 percent protein meal, f.o.b. Bremen, from January 2021 through June 2026, and herring 64 percent protein meal, f.o.b. North Germany, from July 2026, so it is not linked to 230120. The Pink Sheet has no fish-oil series. Frozen cold-water shrimps and prawns (030616), other frozen shrimps and prawns (030617), prepared shrimp not in airtight containers (160521), and prepared shrimp in airtight containers (160529) are separate extracts and are not added together or to chapter 03. The frozen lines are already inside chapter 03. The prepared lines are not. The headings 0306 and 1605 are not stored. Live, fresh, and chilled shrimps, and dried, salted, or smoked shrimps, are not stored. The Pink Sheet column is labeled Shrimps, Mexican. The description is US brown shrimp, shell-on, headless, in frozen blocks, 26 to 30 count per pound, wholesale in the United States from 2004, so the quote is not linked to 030617, 030616, 160521, or 160529. November 2023 through November 2026 were not published as numbers. Crude sunflower-seed or safflower oil (151211) and other sunflower-seed or safflower oil (151219) are separate extracts and are not added together or to soybean oil, palm oil, coconut oil, palm kernel oil, or groundnut oil. Each line includes safflower, so it is not pure sunflower oil. Cotton-seed oil (151221 and 151229) is not stored. The heading 1512 is not stored. The Pink Sheet sunflower-oil series excludes safflower. Through August 2020 it is European crude, f.o.b. Rotterdam. September 2020 through October 2024 is Dutch crude, f.o.b. Rotterdam. From November 2024 it is an EU cash quote, f.o.b. Rotterdam, and is not labeled crude, so it is not linked to 151211 or 151219. Light petroleum oils (271012) and other petroleum oils (271019) are separate extracts and are not added together or to crude petroleum (2709), liquefied natural gas, propane, butanes, or gaseous natural gas. Light oils are those of which at least 90 percent by volume distils at 210°C, including motor gasoline. The other-oils line includes gas oil, diesel, fuel oil, kerosene, and lubricating oils, so it is not any one of those products. Customs kilograms are not barrels. Biodiesel blends (271020) are not stored. The heading 2710 is not stored. The Pink Sheet has no refined-petroleum series. Brent and Dubai are crude quotes, so they are not linked to 271012 or 271019. Wheat or meslin flour (1101) is a separate extract from wheat and meslin grain (1001) and is not added to it. The flour line includes meslin, so it is not pure wheat flour. Other cereal flours (1102), groats, meal, and pellets (1103), and mixes and doughs (1901) are not stored. The US wheat quotes are grain prices and are not linked to 1101. Copper waste and scrap (740400) is a separate extract from copper ores (2603) and from copper cathodes (740311) and is not added to either. The heading 7404 is not stored. Customs weight is not contained copper. The Pink Sheet copper quote is LME cathodes and wire bar, linked to 740311, so it is not linked to 740400. Unrefined copper and copper anodes (740200) are a separate extract from copper ores (2603), copper cathodes (740311), and copper waste and scrap (740400) and are not added to any of them. One customs line covers unrefined copper and anodes for electrolytic refining, so it is not pure blister copper and not pure anodes. Copper wire bars (740312), billets (740313), and other refined unwrought copper (740319) are not stored. The heading 7402 is not stored as a separate code. Customs weight is not contained copper. The Pink Sheet copper quote is not linked to 740200. Phosphoric acid and polyphosphoric acids (280920) are a separate extract from phosphate rock (2510), triple superphosphate (310311), and diammonium phosphate (310530) and are not added to any of them. One customs line covers phosphoric acid and polyphosphoric acids, so it is not pure phosphoric acid. Diphosphorus pentaoxide (280910) is not stored. The heading 2809 is not stored. Customs kilograms are not contained phosphorus pentoxide. The Pink Sheet has no phosphoric-acid series. The phosphate-rock, DAP, and TSP quotes are not linked to 280920. Sulfur other than sublimed, precipitated, or colloidal sulfur (250300) and sulfuric acid and oleum (280700) are separate extracts from each other and from phosphoric acid (280920), phosphate rock (2510), triple superphosphate (310311), and diammonium phosphate (310530), and are not added to any of them. The sulfur line excludes sublimed, precipitated, and colloidal sulfur. Sulfuric acid includes oleum, so it is not pure sulfuric acid. Sublimed sulfur (280200) is not stored. The headings 2503 and 2807 are not stored. Customs kilograms of sulfuric acid are not contained sulfur. The Pink Sheet has no sulfur series and no sulfuric-acid series. The phosphate-rock, DAP, TSP, and urea quotes are not linked to 250300 or 280700. Anhydrous ammonia (281410) and ammonia in aqueous solution (281420) are separate extracts from each other and from urea (310210), phosphoric acid (280920), sulfur (250300), and sulfuric acid and oleum (280700), and are not added to any of them. Anhydrous ammonia is not aqueous ammonia. Urea, whether or not in aqueous solution, is not ammonia. The heading 2814 is not stored. Customs kilograms are not contained nitrogen. The Pink Sheet has no ammonia series. The urea quote is linked to 310210, not to 281410 or 281420. Monoammonium phosphate and mixtures thereof with diammonium phosphate (310540) are a separate extract from diammonium phosphate (310530), phosphoric acid (280920), anhydrous ammonia (281410), ammonia in aqueous solution (281420), urea (310210), phosphate rock (2510), and triple superphosphate (310311), and are not added to any of them. One customs line covers MAP and mixtures of MAP with DAP, so it is not pure MAP. NPK fertilizers (310520) are a separate extract and are not added to this line. NP fertilizers containing nitrates and phosphates (310551) and other NP fertilizers (310559) are separate extracts and are not added to this line. Phosphorus-potassium fertilizers (310560) and other fertilizers (310590) are stored separately and are not added to this line. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) and the heading 3105 are not stored. Customs kilograms are not contained phosphorus pentoxide or contained nitrogen. The Pink Sheet has no monoammonium-phosphate series. The DAP quote is linked to 310530, not to 310540. NPK fertilizers containing the three fertilizing elements nitrogen, phosphorus, and potassium (310520) are a separate extract from monoammonium phosphate (310540), diammonium phosphate (310530), urea (310210), potassium chloride (310420), triple superphosphate (310311), phosphate rock (2510), phosphoric acid (280920), anhydrous ammonia (281410), and ammonia in aqueous solution (281420), and are not added to any of them. The line is not MAP and not DAP. NP fertilizers containing nitrates and phosphates (310551) and other NP fertilizers (310559) are separate extracts and are not added to this line. Phosphorus-potassium fertilizers (310560) and other fertilizers (310590) are stored separately and are not added to this line. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) are not stored. The heading 3105 is not stored. Customs kilograms are not contained nitrogen, contained phosphorus pentoxide, or contained potassium oxide. The Pink Sheet has no NPK series. The DAP quote stays linked to 310530, the urea quote to 310210, and the potassium chloride quote to 310420. NP fertilizers containing nitrates and phosphates (310551) and other mineral or chemical fertilizers containing nitrogen and phosphorus (310559) are separate extracts from each other and from NPK fertilizers (310520), monoammonium phosphate (310540), diammonium phosphate (310530), urea (310210), phosphoric acid (280920), anhydrous ammonia (281410), and ammonia in aqueous solution (281420), and are not added to any of them. 310551 contains nitrates and phosphates. 310559 is the other nitrogen-phosphorus line and does not contain nitrates and phosphates. Neither line is NPK, because potassium is not one of the fertilizing elements required on the line. Phosphorus-potassium fertilizers (310560) and other fertilizers (310590) are stored separately and are not added to this line. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) and the heading 3105 are not stored. Customs kilograms are not contained nitrogen or contained phosphorus pentoxide. The Pink Sheet has no NP-fertilizer series. The DAP quote stays linked to 310530, the urea quote to 310210, and the potassium chloride quote to 310420, not to 310551 or 310559. Phosphorus-potassium fertilizers (310560) and other fertilizers (310590) are separate extracts from each other and from NPK fertilizers (310520), NP fertilizers containing nitrates and phosphates (310551), other NP fertilizers (310559), monoammonium phosphate (310540), diammonium phosphate (310530), urea (310210), and potassium chloride (310420), and are not added to any of them. 310560 contains phosphorus and potassium. Nitrogen is not a required fertilizing element on that line. 310590 is the residual line of heading 3105. It includes nitrogen-potassium fertilizers and other fertilizers not named above, so it is not one product. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) and the heading 3105 are not stored. A small package of a named fertilizer is classified in 310510 and is not added to that fertilizer's line. Customs kilograms are not contained phosphorus pentoxide, contained potassium oxide, or contained nitrogen. The Pink Sheet has no phosphorus-potassium series and no series for the residual line. The DAP quote stays linked to 310530, the urea quote to 310210, and the potassium chloride quote to 310420, not to 310560 or 310590. Ammonium sulphate (310221), ammonium nitrate (310230), and potassium sulphate (310430) are separate extracts from each other and from urea (310210), potassium chloride (310420), NPK fertilizers (310520), and phosphorus-potassium fertilizers (310560), and are not added to any of them. Ammonium nitrate includes aqueous solution. Double salts of ammonium sulphate and ammonium nitrate (310229), calcium ammonium nitrate (310240), urea-ammonium nitrate solutions (310280), other nitrogenous fertilizers, other potassic fertilizers (310490), and the headings 3102 and 3104 are not stored. Customs kilograms are not contained nitrogen, contained sulfur, or contained potassium oxide. The Pink Sheet has no ammonium-sulphate, ammonium-nitrate, or potassium-sulphate series. The urea quote stays linked to 310210, and the potassium chloride quote stays linked to 310420, not to 310221, 310230, or 310430. Pepper of the genus Piper that is neither crushed nor ground (090411), crushed or ground pepper (090412), vanilla that is neither crushed nor ground (090510), and crushed or ground vanilla (090520) are separate extracts and are not added together or to coffee (0901) or tea (0902). The headings 0904 and 0905 are not stored. Fruits of the genus Capsicum or of the genus Pimenta (090421 and 090422) are not stored. The Pink Sheet has no pepper series and no vanilla series. Coffee and tea quotes are not linked to these lines. Cinnamon of Cinnamomum zeylanicum Blume that is neither crushed nor ground (090611), other cinnamon and cinnamon-tree flowers that are neither crushed nor ground (090619), cinnamon and cinnamon-tree flowers that are crushed or ground (090620), cloves that are neither crushed nor ground (090710), and cloves that are crushed or ground (090720) are separate extracts and are not added together or to pepper, vanilla, coffee, or tea. The other-cinnamon line includes cassia, so it is not true cinnamon. The headings 0906 and 0907 are not stored. The Pink Sheet has no cinnamon series and no clove series. Coffee and tea quotes are not linked to these lines. Nutmeg that is neither crushed nor ground (090811), crushed or ground nutmeg (090812), ginger that is neither crushed nor ground (091011), crushed or ground ginger (091012), and turmeric (091030) are separate extracts and are not added together or to cinnamon, cloves, pepper, vanilla, coffee, or tea. Turmeric is one customs line whether or not crushed or ground. The headings 0908 and 0910 are not stored. The Pink Sheet has no nutmeg, ginger, or turmeric series. Coffee and tea quotes are not linked to these lines. Mace that is neither crushed nor ground (090821), crushed or ground mace (090822), cardamoms that are neither crushed nor ground (090831), crushed or ground cardamoms (090832), and saffron (091020) are separate extracts and are not added together or to nutmeg, ginger, turmeric, cinnamon, cloves, pepper, vanilla, coffee, or tea. Each cardamom line covers Elettaria and Amomum. Saffron is one customs line whether or not crushed or ground. The headings 0908 and 0910, mixtures of spices (091091), and other spices of heading 0910 (091099) are not stored. The Pink Sheet has no mace, cardamom, or saffron series. Coffee and tea quotes are not linked to these lines. Dried fruits of Capsicum or Pimenta that are neither crushed nor ground (090421) and crushed or ground fruits of Capsicum or Pimenta (090422) are separate extracts and are not added together or to pepper of the genus Piper, vanilla, coffee, or tea. Each Capsicum line also covers Pimenta. Fresh or chilled Capsicum (070960) and the heading 0904 are not stored. The Pink Sheet has no chili or allspice series. Coriander seeds that are neither crushed nor ground (090921), crushed or ground coriander seeds (090922), cumin seeds that are neither crushed nor ground (090931), and crushed or ground cumin seeds (090932) are separate extracts and are not added together or to pepper, Capsicum, vanilla, coffee, or tea. The heading 0909 is not stored. The Pink Sheet has no coriander series and no cumin series. Coffee and tea quotes are not linked to these lines. Seeds of anise, badian, caraway, or fennel, and juniper berries, that are neither crushed nor ground (090961) and the crushed or ground line (090962) are separate extracts and are not added together or to coriander, cumin, pepper, Capsicum, vanilla, coffee, or tea. Each of those lines covers anise, badian, caraway, fennel, and juniper berries, so neither line is one spice. The Pink Sheet has no anise, badian, caraway, fennel, or juniper series. Coffee and tea quotes are not linked to these lines.",
  );

  const seen = db.prepare("SELECT status FROM fetches WHERE query_key = ?");
  const recordFetch = db.prepare(`
    INSERT INTO fetches (query_key, retrieved_at, row_count, status, detail)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(query_key) DO UPDATE SET
      retrieved_at = excluded.retrieved_at,
      row_count = excluded.row_count,
      status = excluded.status,
      detail = excluded.detail
  `);
  const insertFlow = db.prepare(`
    INSERT INTO trade_flows (
      reporter_iso3, partner_iso3, flow, hs_code, year, value_usd, quantity,
      quantity_unit_code, quantity_unit, net_weight_kg, estimation_flag, source_id, retrieved_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(reporter_iso3, partner_iso3, flow, hs_code, year) DO UPDATE SET
      value_usd = excluded.value_usd,
      quantity = excluded.quantity,
      quantity_unit_code = excluded.quantity_unit_code,
      quantity_unit = excluded.quantity_unit,
      net_weight_kg = excluded.net_weight_kg,
      estimation_flag = excluded.estimation_flag,
      retrieved_at = excluded.retrieved_at
  `);

  let done = 0;
  const jobs = [];
  for (const year of years) {
    for (const [flow, flowCode] of FLOWS) {
      for (const batch of BATCHES) {
        for (const reporter of selected) jobs.push({ year, flow, flowCode, batch, reporter });
      }
    }
  }

  for (const job of jobs) {
    done += 1;
    await fetchBatch(db, job, byCode, seen, recordFetch, insertFlow);
    if (done % 25 === 0 || done === jobs.length) {
      const flows = db.prepare("SELECT COUNT(*) AS n FROM trade_flows").get().n;
      console.log(`progress ${done}/${jobs.length} stored ${flows} delay ${delayMs}ms`);
    }
  }

  setMeta.run("retrieved_at", new Date().toISOString());
  setMeta.run("reporters_collected", String(selected.length));
  const summary = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM trade_flows) AS flows,
      (SELECT COUNT(*) FROM fetches WHERE status = 'error') AS errors
  `).get();
  closeObservatory(db);
  console.log(`wrote ${OBSERVATORY_DB_PATH} flows=${summary.flows} fetch_errors=${summary.errors}`);
  if (!summary.flows) process.exitCode = 1;
}

async function readWdi(indicator, iso3List) {
  const url = `https://api.worldbank.org/v2/en/indicator/${indicator}?downloadformat=csv`;
  const response = await fetch(url, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(120000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${indicator}`);
  const file = path.join(os.tmpdir(), `afrixasia-${indicator}.zip`);
  fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  const parsed = spawnSync("python3", [
    path.join(root, "scripts", "wdi-bulk.py"),
    file,
    iso3List,
    "2015",
    "2025",
  ], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  if (parsed.status !== 0) throw new Error((parsed.stderr || parsed.stdout || `${indicator} parse failed`).trim());
  return JSON.parse(parsed.stdout);
}

async function ingestMacro(db) {
  const iso3List = wdi.countries.map((country) => country.iso3).join(",");
  const allowed = new Set(wdi.countries.map((country) => country.iso3));
  const exchange = await readWdi(FX_INDICATOR, iso3List);
  if (exchange.indicator !== FX_INDICATOR) throw new Error(`Expected ${FX_INDICATOR} and parsed ${exchange.indicator}`);
  const logistics = [];
  for (const series of LOGISTICS_SERIES) {
    const payload = await readWdi(series.indicator, iso3List);
    if (payload.indicator !== series.indicator) throw new Error(`Expected ${series.indicator} and parsed ${payload.indicator}`);
    logistics.push({ series, payload });
  }
  const retrievedAt = new Date().toISOString();
  const insertRate = db.prepare(`
    INSERT INTO exchange_rates (iso3, year, lcu_per_usd, source_id, retrieved_at)
    VALUES (?, ?, ?, ?, ?)
  `);
  const insertLogistics = db.prepare(`
    INSERT INTO logistics_observations (series_code, iso3, year, value, source_id, retrieved_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const setMeta = db.prepare(`
    INSERT INTO meta (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `);
  let rates = 0;
  let points = 0;
  db.exec("BEGIN");
  try {
    db.prepare("DELETE FROM exchange_rates").run();
    db.prepare("DELETE FROM logistics_observations").run();
    for (const row of exchange.rows) {
      if (!allowed.has(row.iso3)) continue;
      insertRate.run(row.iso3, row.year, row.value, WDI_SOURCE_ID, retrievedAt);
      rates += 1;
    }
    for (const item of logistics) {
      for (const row of item.payload.rows) {
        if (!allowed.has(row.iso3)) continue;
        insertLogistics.run(item.series.code, row.iso3, row.year, row.value, WDI_SOURCE_ID, retrievedAt);
        points += 1;
      }
    }
    if (!rates || !points) throw new Error("World Bank extract did not include exchange rates and logistics observations.");
    const dates = [
      `official exchange rate file updated ${exchange.updatedOn}`,
      ...logistics.map((item) => `${item.series.code} file updated ${item.payload.updatedOn}`),
    ];
    db.prepare(`
      INSERT INTO sources (id, publisher, title, url, license, license_url, retrieved_at, note)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        url = excluded.url,
        retrieved_at = excluded.retrieved_at,
        note = excluded.note
    `).run(
      WDI_SOURCE_ID,
      "World Bank",
      "World Development Indicators: official exchange rate, liner shipping connectivity, and logistics performance",
      "https://data.worldbank.org/",
      "World Bank open data terms (generally CC BY 4.0; source-specific exceptions may apply)",
      WDI_LICENSE_URL,
      retrievedAt,
      `Annual observations for the observatory economies, 2015–2025. ${dates.join(". ")}. PA.NUS.FCRF is local currency units per US dollar, an annual average. IS.SHP.GCNW.XQ is the UNCTAD liner shipping connectivity index with 2004 = 100. LP.LPI.OVRL.XQ is a 1-to-5 survey score; its 2022 column is the survey fielded from 6 September to 5 November 2022. A missing economy-year was not published. These are not freight quotes, spot rates for a contract date, orders, or forecasts.`,
    );
    setMeta.run("fx_updated_on", exchange.updatedOn);
    setMeta.run("logistics_updated_on", logistics.map((item) => `${item.series.code}:${item.payload.updatedOn}`).join(","));
    setMeta.run("macro_retrieved_at", retrievedAt);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  console.log(`wdi exchange_rates=${rates} logistics=${points} fx_updated=${exchange.updatedOn}`);
}

function priceUnit(series, published) {
  if (series.code === "iron-ore") {
    if (published !== "($/dmtu)") throw new Error(`Unit for ${series.header} is ${published}`);
    return "USD/dry mt";
  }
  if (published === "($/kg)") return "USD/kg";
  if (published === "($/mt)") return "USD/mt";
  if (published === "($/bbl)") return "USD/bbl";
  if (published === "($/troy oz)") return "USD/troy oz";
  if (published === "($/cubic meter)") return "USD/cubic meter";
  if (published === "($/mmbtu)") return "USD/mmbtu";
  return "";
}

async function ingestPrices(db) {
  const response = await fetch(PINK_SHEET_URL, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(120000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for the Pink Sheet`);
  const file = path.join(os.tmpdir(), "afrixasia-cmo-monthly.xlsx");
  fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  const parsed = spawnSync("python3", [
    path.join(root, "scripts", "pink-sheet.py"),
    file,
    PRICE_SERIES.map((series) => series.header).join("|"),
  ], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  if (parsed.status !== 0) throw new Error((parsed.stderr || parsed.stdout || "Pink Sheet parse failed").trim());
  const payload = JSON.parse(parsed.stdout);
  const byHeader = new Map(payload.columns.map((column) => [column.header, column]));
  const retrievedAt = new Date().toISOString();
  const replace = db.prepare(`
    INSERT INTO commodity_prices (series_code, period, price_usd, source_id, retrieved_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(series_code, period) DO UPDATE SET
      price_usd = excluded.price_usd,
      source_id = excluded.source_id,
      retrieved_at = excluded.retrieved_at
  `);
  const setMeta = db.prepare(`
    INSERT INTO meta (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `);
  let points = 0;
  db.exec("BEGIN");
  try {
    for (const series of PRICE_SERIES) {
      const column = byHeader.get(series.header);
      if (!column) throw new Error(`Missing Pink Sheet column ${series.header}`);
      const unit = priceUnit(series, column.unit);
      if (unit !== series.unit) throw new Error(`Unit for ${series.header} is ${column.unit}`);
      for (const row of column.rows) {
        replace.run(series.code, row.period, row.price, PRICE_SOURCE_ID, retrievedAt);
        points += 1;
      }
    }
    db.prepare(`
      INSERT INTO sources (id, publisher, title, url, license, license_url, retrieved_at, note)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        url = excluded.url,
        retrieved_at = excluded.retrieved_at,
        note = excluded.note
    `).run(
      PRICE_SOURCE_ID,
      "World Bank",
      "World Bank Commodity Price Data (The Pink Sheet), monthly nominal US dollars",
      PINK_SHEET_URL,
      "World Bank open data terms (generally CC BY 4.0)",
      PINK_LICENSE_URL,
      retrievedAt,
      `Workbook updated on ${payload.updatedOn}. Published at ${PINK_SHEET_PAGE}. Extract keeps January 2015 onward for commodities the observatory tracks. A missing month was not published. Prices are nominal reference quotes, not bilateral unit values.`,
    );
    setMeta.run("price_updated_on", payload.updatedOn);
    setMeta.run("price_retrieved_at", retrievedAt);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  console.log(`pink sheet updated ${payload.updatedOn} points=${points}`);
}

async function fetchBatch(db, job, byCode, seen, recordFetch, insertFlow) {
  const { year, flow, flowCode, batch, reporter } = job;
  const key = [reporter.iso3, year, flow, batch.join("+")].join("|") + (job.partnerKey ? `|${job.partnerKey}` : "");
  const previous = seen.get(key);
  if (previous?.status === "ok") return true;

  const partners = job.partners || [...byCode.values()].filter((country) => country.region !== reporter.region);
  const url = `${SOURCE_URL}?reporterCode=${reporter.comtradeCode}&period=${year}&partnerCode=${partners.map((country) => country.comtradeCode).join(",")}&cmdCode=${batch.join(",")}&flowCode=${flowCode}`;
  let payload;
  try {
    payload = await withRetry(() => getJson(url));
  } catch (error) {
    if (error.status === 403 && partners.length > 1 && !/quota/i.test(error.body || "")) {
      const mid = Math.ceil(partners.length / 2);
      const leftPartners = partners.slice(0, mid);
      const rightPartners = partners.slice(mid);
      const left = await fetchBatch(db, { ...job, partners: leftPartners, partnerKey: leftPartners.map((country) => country.iso3).join(".") }, byCode, seen, recordFetch, insertFlow);
      const right = await fetchBatch(db, { ...job, partners: rightPartners, partnerKey: rightPartners.map((country) => country.iso3).join(".") }, byCode, seen, recordFetch, insertFlow);
      if (left && right) recordFetch.run(key, new Date().toISOString(), 0, "ok", "split-partners");
      else recordFetch.run(key, new Date().toISOString(), 0, "error", error.message);
      return left && right;
    }
    recordFetch.run(key, new Date().toISOString(), 0, "error", error.message);
    console.warn(`error ${key} ${error.message}`);
    return false;
  }
  await sleep(delayMs);
  const rows = Array.isArray(payload.data) ? payload.data : [];
  const count = Number(payload.count ?? rows.length);
  if (count > rows.length || rows.length >= 500) {
    if (batch.length === 1) {
      recordFetch.run(key, new Date().toISOString(), rows.length, "error", "response truncated");
      console.warn(`truncated ${key} count=${count} rows=${rows.length}`);
      return false;
    }
    const mid = Math.ceil(batch.length / 2);
    const left = await fetchBatch(db, { ...job, batch: batch.slice(0, mid) }, byCode, seen, recordFetch, insertFlow);
    const right = await fetchBatch(db, { ...job, batch: batch.slice(mid) }, byCode, seen, recordFetch, insertFlow);
    if (left && right) recordFetch.run(key, new Date().toISOString(), 0, "ok", "split");
    return left && right;
  }

  const retrievedAt = new Date().toISOString();
  let stored = 0;
  db.exec("BEGIN");
  try {
    for (const row of rows) {
      const partner = byCode.get(row.partnerCode);
      const hsCode = canonicalHs(row.cmdCode, batch);
      const value = Number(row.primaryValue);
      if (!partner || partner.region === reporter.region || !hsCode || !Number.isFinite(value) || value <= 0) continue;
      const unitCode = Number(row.qtyUnitCode);
      const hasUnit = Number.isInteger(unitCode) && unitCode > 0;
      const quantityEstimated = Boolean(row.isQtyEstimated);
      const weightEstimated = Boolean(row.isNetWgtEstimated);
      const quantityUnit = !quantityEstimated && unitCode === 5 ? "number"
      : !quantityEstimated && unitCode === 8 ? "kg"
      : !quantityEstimated && unitCode === 12 ? "m3"
      : !quantityEstimated && unitCode === 13 ? "carat"
      : null;
      insertFlow.run(
        reporter.iso3,
        partner.iso3,
        flow,
        hsCode,
        year,
        value,
        positiveOrNull(row.qty, quantityEstimated),
        hasUnit ? unitCode : null,
        quantityUnit,
        positiveOrNull(row.netWgt, weightEstimated),
        Number(row.legacyEstimationFlag) || 0,
        SOURCE_ID,
        retrievedAt,
      );
      stored += 1;
    }
    recordFetch.run(key, retrievedAt, stored, "ok", payload.error ? String(payload.error) : null);
    db.exec("COMMIT");
    return true;
  } catch (error) {
    db.exec("ROLLBACK");
    recordFetch.run(key, new Date().toISOString(), 0, "error", error.message);
    console.warn(`write ${key} ${error.message}`);
    return false;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
