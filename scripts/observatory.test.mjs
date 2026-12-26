import assert from "node:assert/strict";
import { openObservatory, queryExchangeRates, queryLogistics, queryPrices, queryTrade } from "../shared/observatory-db.mjs";

const db = openObservatory({ readOnly: true });
assert.ok(db, "observatory database is missing");

const tea = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "PAK",
  flow: "export",
  year: 2024,
  hsCodes: ["0902"],
  page: 1,
  perPage: 5,
});
assert.equal(tea.total, 1);
assert.ok(Math.abs(tea.rows[0].valueUsd - 554186717.21) < 1, tea.rows[0].valueUsd);
assert.equal(tea.rows[0].quantityUnit, "kg");
assert.equal(tea.rows[0].status, "reported");
assert.ok(tea.rows[0].quantity > 0);
assert.equal(tea.rows[0].netWeightKg, tea.rows[0].quantity);

const rice = queryTrade(db, {
  originIso3: "THA",
  targetIso3: "SEN",
  year: 2024,
  hsCodes: ["1006"],
  page: 1,
  perPage: 10,
});
const senegalImport = rice.rows.find((row) => row.flow === "import" && row.reporterIso3 === "SEN");
assert.ok(senegalImport, "Senegal rice import from Thailand is missing");
assert.ok(Math.abs(senegalImport.valueUsd - 158288000) / 158288000 < 0.002, senegalImport.valueUsd);

const cashew = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["080131"],
  page: 1,
  perPage: 5,
});
assert.equal(cashew.total, 1);
assert.ok(Math.abs(cashew.rows[0].valueUsd - 251850942.99) < 1, cashew.rows[0].valueUsd);
assert.equal(cashew.rows[0].product, "Cashew nuts, in shell");
assert.equal(cashew.rows[0].status, "reported");

const shirt = queryTrade(db, {
  hsCodes: ["610910"],
  page: 1,
  perPage: 1,
});
assert.equal(shirt.rows[0]?.parentHs, "61");

const cotton = queryTrade(db, {
  reporterIso3: "BEN",
  partnerIso3: "BGD",
  flow: "export",
  year: 2024,
  hsCodes: ["5201"],
  page: 1,
  perPage: 5,
});
assert.equal(cotton.total, 1);
assert.equal(cotton.rows[0].product, "Cotton, not carded or combed");
assert.ok(Math.abs(cotton.rows[0].valueUsd - 480431716.16) < 0.01, cotton.rows[0].valueUsd);

const sesame = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "SDN",
  flow: "import",
  year: 2024,
  hsCodes: ["120740"],
  page: 1,
  perPage: 5,
});
assert.equal(sesame.total, 1);
assert.ok(Math.abs(sesame.rows[0].valueUsd - 27618437.18) < 0.01, sesame.rows[0].valueUsd);

const paste = queryTrade(db, {
  reporterIso3: "CIV",
  partnerIso3: "SGP",
  flow: "export",
  year: 2024,
  hsCodes: ["1803"],
  page: 1,
  perPage: 5,
});
assert.equal(paste.total, 1);
assert.equal(paste.rows[0].product, "Cocoa paste");
assert.ok(Math.abs(paste.rows[0].valueUsd - 1245225.41) < 0.01, paste.rows[0].valueUsd);

const dapTrade = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["310530"],
  page: 1,
  perPage: 5,
});
assert.equal(dapTrade.total, 1);
assert.equal(dapTrade.rows[0].product, "Diammonium phosphate");
assert.equal(dapTrade.rows[0].category, "Fertilizers");
assert.ok(Math.abs(dapTrade.rows[0].valueUsd - 1206751491.601) < 0.01, dapTrade.rows[0].valueUsd);

const maize = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["1005"],
  page: 1,
  perPage: 5,
});
assert.equal(maize.total, 1);
assert.equal(maize.rows[0].product, "Maize");
assert.equal(maize.rows[0].category, "Food & agriculture");
assert.ok(Math.abs(maize.rows[0].valueUsd - 4678490.638) < 0.01, maize.rows[0].valueUsd);

const groundnuts = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["1202"],
  page: 1,
  perPage: 5,
});
assert.equal(groundnuts.total, 1);
assert.equal(groundnuts.rows[0].product, "Groundnuts");
assert.ok(Math.abs(groundnuts.rows[0].valueUsd - 92525200.621) < 0.01, groundnuts.rows[0].valueUsd);

const sugar = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "SDN",
  flow: "export",
  year: 2024,
  hsCodes: ["1701"],
  page: 1,
  perPage: 5,
});
assert.equal(sugar.total, 1);
assert.equal(sugar.rows[0].product, "Cane or beet sugar");
assert.ok(Math.abs(sugar.rows[0].valueUsd - 284509889.827) < 0.01, sugar.rows[0].valueUsd);

const rubber = queryTrade(db, {
  reporterIso3: "CIV",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["4001"],
  page: 1,
  perPage: 5,
});
assert.equal(rubber.total, 1);
assert.equal(rubber.rows[0].product, "Natural rubber");
assert.equal(rubber.rows[0].category, "Agricultural raw materials");
assert.ok(Math.abs(rubber.rows[0].valueUsd - 578969668.137) < 0.01, rubber.rows[0].valueUsd);

const ironOre = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2601"],
  page: 1,
  perPage: 5,
});
assert.equal(ironOre.total, 1);
assert.equal(ironOre.rows[0].product, "Iron ores and concentrates");
assert.equal(ironOre.rows[0].category, "Minerals & energy");
assert.ok(Math.abs(ironOre.rows[0].valueUsd - 3315436104.443) < 0.01, ironOre.rows[0].valueUsd);
assert.equal(ironOre.rows[0].quantityUnit, "kg");

const coal = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["2701"],
  page: 1,
  perPage: 5,
});
assert.equal(coal.total, 1);
assert.equal(coal.rows[0].product, "Coal");
assert.ok(Math.abs(coal.rows[0].valueUsd - 2780458353.603) < 0.01, coal.rows[0].valueUsd);

const angolaCrude = queryTrade(db, {
  reporterIso3: "AGO",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2709"],
  page: 1,
  perPage: 5,
});
assert.equal(angolaCrude.total, 1);
assert.equal(angolaCrude.rows[0].product, "Crude petroleum");
assert.ok(Math.abs(angolaCrude.rows[0].valueUsd - 16194452099.296) < 0.01, angolaCrude.rows[0].valueUsd);

const chinaCrude = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "AGO",
  flow: "import",
  year: 2024,
  hsCodes: ["2709"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaCrude.total, 1);
assert.notEqual(chinaCrude.rows[0].valueUsd, angolaCrude.rows[0].valueUsd);

const nigeriaCrude = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["2709"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaCrude.total, 1);
assert.equal(nigeriaCrude.rows[0].netWeightKg, null);
assert.equal(nigeriaCrude.rows[0].quantity, null);
assert.ok(Math.abs(nigeriaCrude.rows[0].valueUsd - 2211847998.896) < 0.01, nigeriaCrude.rows[0].valueUsd);

const copperOre = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2603"],
  page: 1,
  perPage: 5,
});
assert.equal(copperOre.total, 1);
assert.equal(copperOre.rows[0].product, "Copper ores and concentrates");
assert.ok(Math.abs(copperOre.rows[0].valueUsd - 2141522675.196) < 0.01, copperOre.rows[0].valueUsd);

const cathodes = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740311"],
  page: 1,
  perPage: 5,
});
assert.equal(cathodes.total, 1);
assert.equal(cathodes.rows[0].product, "Copper cathodes");
assert.ok(Math.abs(cathodes.rows[0].valueUsd - 14303219693.7) < 0.01, cathodes.rows[0].valueUsd);
assert.notEqual(cathodes.rows[0].valueUsd, copperOre.rows[0].valueUsd);

const phosphateRock = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["2510"],
  page: 1,
  perPage: 5,
});
assert.equal(phosphateRock.total, 1);
assert.equal(phosphateRock.rows[0].product, "Phosphate rock");
assert.ok(Math.abs(phosphateRock.rows[0].valueUsd - 217187614.907) < 0.01, phosphateRock.rows[0].valueUsd);

const cocoa = queryPrices(db, {
  codes: ["cocoa"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(cocoa.total, 1);
assert.equal(cocoa.rows[0].priceUsd, 5.75);
assert.equal(cocoa.rows[0].unit, "USD/kg");
assert.equal(cocoa.rows[0].relatedHs, "180100");

const mombasa = queryPrices(db, {
  codes: ["tea-mombasa"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(mombasa.rows[0].priceUsd, 2.33);
assert.equal(mombasa.rows[0].unit, "USD/kg");

const riceQuotes = queryPrices(db, {
  hsCode: "1006",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 10,
});
assert.equal(riceQuotes.total, 4);

const urea = queryPrices(db, {
  codes: ["urea"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(urea.total, 1);
assert.equal(urea.rows[0].priceUsd, 420);
assert.equal(urea.rows[0].unit, "USD/mt");
assert.equal(urea.rows[0].relatedHs, "310210");

const dapPrice = queryPrices(db, {
  codes: ["dap"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(dapPrice.rows[0].priceUsd, 803.1);
assert.equal(dapPrice.rows[0].relatedHs, "310530");

const maizePrice = queryPrices(db, {
  codes: ["maize"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(maizePrice.total, 1);
assert.equal(maizePrice.rows[0].priceUsd, 220.3);
assert.equal(maizePrice.rows[0].unit, "USD/mt");
assert.equal(maizePrice.rows[0].relatedHs, "1005");

const sugarQuotes = queryPrices(db, {
  hsCode: "1701",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 10,
});
assert.equal(sugarQuotes.total, 3);
const sugarWorld = sugarQuotes.rows.find((row) => row.seriesCode === "sugar-world");
assert.equal(sugarWorld.priceUsd, 0.43);
assert.equal(sugarWorld.unit, "USD/kg");

const groundnutPrice = queryPrices(db, {
  codes: ["groundnuts"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(groundnutPrice.rows[0].priceUsd, 1600);

const rubberQuotes = queryPrices(db, {
  hsCode: "4001",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 10,
});
assert.equal(rubberQuotes.total, 2);
const tsr20 = rubberQuotes.rows.find((row) => row.seriesCode === "rubber-tsr20");
const rss3 = rubberQuotes.rows.find((row) => row.seriesCode === "rubber-rss3");
assert.equal(tsr20.priceUsd, 2.55);
assert.equal(rss3.priceUsd, 2.83);
assert.equal(tsr20.name, "Rubber, TSR20");

const brent = queryPrices(db, {
  codes: ["crude-brent"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(brent.total, 1);
assert.equal(brent.rows[0].priceUsd, 125);
assert.equal(brent.rows[0].unit, "USD/bbl");
assert.equal(brent.rows[0].relatedHs, "2709");

const crudeQuotes = queryPrices(db, {
  hsCode: "2709",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 10,
});
assert.equal(crudeQuotes.total, 2);
const dubai = crudeQuotes.rows.find((row) => row.seriesCode === "crude-dubai");
assert.equal(dubai.priceUsd, 102.7);
assert.equal(dubai.unit, "USD/bbl");

const ironPrice = queryPrices(db, {
  codes: ["iron-ore"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(ironPrice.rows[0].priceUsd, 90.8);
assert.equal(ironPrice.rows[0].unit, "USD/dry mt");
assert.equal(ironPrice.rows[0].relatedHs, "2601");

const copperPrice = queryPrices(db, {
  hsCode: "740311",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(copperPrice.total, 1);
assert.equal(copperPrice.rows[0].priceUsd, 14508);
assert.equal(copperPrice.rows[0].unit, "USD/mt");

const chinaGold = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["710812"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaGold.total, 1);
assert.equal(chinaGold.rows[0].product, "Gold, unwrought");
assert.equal(chinaGold.rows[0].category, "Precious metals");
assert.equal(chinaGold.rows[0].quantityUnit, "kg");
assert.ok(Math.abs(chinaGold.rows[0].valueUsd - 8851243166) < 0.01, chinaGold.rows[0].valueUsd);

const saGoldExport = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["710812"],
  page: 1,
  perPage: 5,
});
assert.equal(saGoldExport.total, 0);

const ghanaGold = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["710813"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaGold.total, 1);
assert.equal(ghanaGold.rows[0].product, "Gold, semi-manufactured");
assert.ok(Math.abs(ghanaGold.rows[0].valueUsd - 4067603545.566) < 0.01, ghanaGold.rows[0].valueUsd);
assert.notEqual(ghanaGold.rows[0].valueUsd, chinaGold.rows[0].valueUsd);

const saPlatinum = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "JPN",
  flow: "export",
  year: 2024,
  hsCodes: ["711011"],
  page: 1,
  perPage: 5,
});
assert.equal(saPlatinum.total, 1);
assert.equal(saPlatinum.rows[0].product, "Platinum, unwrought");
assert.ok(Math.abs(saPlatinum.rows[0].valueUsd - 544774293.664) < 0.01, saPlatinum.rows[0].valueUsd);

const saPlatinumChina = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["711011"],
  page: 1,
  perPage: 5,
});
assert.equal(saPlatinumChina.total, 0);

const chinaPlatinum = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["711011"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaPlatinum.total, 1);
assert.ok(Math.abs(chinaPlatinum.rows[0].valueUsd - 2106514761) < 0.01, chinaPlatinum.rows[0].valueUsd);

const saSilver = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["710691"],
  page: 1,
  perPage: 5,
});
assert.equal(saSilver.total, 1);
assert.equal(saSilver.rows[0].product, "Silver, unwrought");
assert.ok(Math.abs(saSilver.rows[0].valueUsd - 13484597.359) < 0.01, saSilver.rows[0].valueUsd);

const goldPrice = queryPrices(db, {
  codes: ["gold"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(goldPrice.total, 1);
assert.equal(goldPrice.rows[0].priceUsd, 4105);
assert.equal(goldPrice.rows[0].unit, "USD/troy oz");
assert.equal(goldPrice.rows[0].relatedHs, "710812");

const platinumPrice = queryPrices(db, {
  codes: ["platinum"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(platinumPrice.rows[0].priceUsd, 1621);
assert.equal(platinumPrice.rows[0].unit, "USD/troy oz");
assert.equal(platinumPrice.rows[0].relatedHs, "711011");

const silverPrice = queryPrices(db, {
  codes: ["silver"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(silverPrice.rows[0].priceUsd, 57);
assert.equal(silverPrice.rows[0].relatedHs, "710691");

const chinaLogs = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "CMR",
  flow: "import",
  year: 2024,
  hsCodes: ["4403"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaLogs.total, 1);
assert.equal(chinaLogs.rows[0].product, "Wood in the rough");
assert.equal(chinaLogs.rows[0].category, "Forestry");
assert.equal(chinaLogs.rows[0].quantityUnit, "m3");
assert.equal(chinaLogs.rows[0].quantity, 331308);
assert.equal(chinaLogs.rows[0].netWeightKg, 323716223);
assert.ok(Math.abs(chinaLogs.rows[0].valueUsd - 91630634) < 0.01, chinaLogs.rows[0].valueUsd);
assert.notEqual(chinaLogs.rows[0].quantity, chinaLogs.rows[0].netWeightKg);

const cameroonLogExport = queryTrade(db, {
  reporterIso3: "CMR",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["4403"],
  page: 1,
  perPage: 5,
});
assert.equal(cameroonLogExport.total, 0);

const congoLogs = queryTrade(db, {
  reporterIso3: "COG",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["4403"],
  page: 1,
  perPage: 5,
});
assert.equal(congoLogs.total, 1);
assert.equal(congoLogs.rows[0].quantity, null);
assert.equal(congoLogs.rows[0].quantityUnit, null);
assert.equal(congoLogs.rows[0].netWeightKg, 148648458);
assert.ok(Math.abs(congoLogs.rows[0].valueUsd - 52257757.52) < 0.01, congoLogs.rows[0].valueUsd);

const chinaCongoLogs = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "COG",
  flow: "import",
  year: 2024,
  hsCodes: ["4403"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaCongoLogs.total, 1);
assert.notEqual(chinaCongoLogs.rows[0].valueUsd, congoLogs.rows[0].valueUsd);
assert.ok(Math.abs(chinaCongoLogs.rows[0].valueUsd - 118245378) < 0.01, chinaCongoLogs.rows[0].valueUsd);

const gabonSawn = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GAB",
  flow: "import",
  year: 2024,
  hsCodes: ["4407"],
  page: 1,
  perPage: 5,
});
assert.equal(gabonSawn.total, 1);
assert.equal(gabonSawn.rows[0].product, "Sawnwood");
assert.equal(gabonSawn.rows[0].quantityUnit, "m3");
assert.equal(gabonSawn.rows[0].quantity, 768491);
assert.ok(Math.abs(gabonSawn.rows[0].valueUsd - 274106985) < 0.01, gabonSawn.rows[0].valueUsd);
assert.notEqual(gabonSawn.rows[0].valueUsd, chinaLogs.rows[0].valueUsd);

const gabonSawnExport = queryTrade(db, {
  reporterIso3: "GAB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["4407"],
  page: 1,
  perPage: 5,
});
assert.equal(gabonSawnExport.total, 0);

const logQuotes = queryPrices(db, {
  hsCode: "4403",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 10,
});
assert.equal(logQuotes.total, 2);
const cameroonLogsPrice = logQuotes.rows.find((row) => row.seriesCode === "logs-cameroon");
const malaysianLogsPrice = logQuotes.rows.find((row) => row.seriesCode === "logs-malaysian");
assert.equal(cameroonLogsPrice.priceUsd, 392.1);
assert.equal(malaysianLogsPrice.priceUsd, 188.5);
assert.equal(cameroonLogsPrice.unit, "USD/cubic meter");
assert.equal(cameroonLogsPrice.relatedHs, "4403");
assert.notEqual(cameroonLogsPrice.priceUsd, malaysianLogsPrice.priceUsd);

const sawnQuotes = queryPrices(db, {
  hsCode: "4407",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 10,
});
assert.equal(sawnQuotes.total, 2);
const cameroonSawnPrice = sawnQuotes.rows.find((row) => row.seriesCode === "sawnwood-cameroon");
const malaysianSawnPrice = sawnQuotes.rows.find((row) => row.seriesCode === "sawnwood-malaysian");
assert.equal(cameroonSawnPrice.priceUsd, 636.8);
assert.equal(malaysianSawnPrice.priceUsd, 724.3);
assert.equal(cameroonSawnPrice.unit, "USD/cubic meter");
assert.equal(cameroonSawnPrice.relatedHs, "4407");
assert.notEqual(cameroonSawnPrice.priceUsd, cameroonLogsPrice.priceUsd);

const chinaBauxite = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GIN",
  flow: "import",
  year: 2024,
  hsCodes: ["2606"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaBauxite.total, 1);
assert.equal(chinaBauxite.rows[0].product, "Aluminum ores and concentrates");
assert.equal(chinaBauxite.rows[0].category, "Minerals & energy");
assert.equal(chinaBauxite.rows[0].quantityUnit, "kg");
assert.equal(chinaBauxite.rows[0].quantity, 110091480000);
assert.equal(chinaBauxite.rows[0].netWeightKg, 110091480000);
assert.ok(Math.abs(chinaBauxite.rows[0].valueUsd - 7589399727) < 0.01, chinaBauxite.rows[0].valueUsd);

const guineaBauxiteExport = queryTrade(db, {
  reporterIso3: "GIN",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2606"],
  page: 1,
  perPage: 5,
});
assert.equal(guineaBauxiteExport.total, 0);

const chinaAluminum = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "TZA",
  flow: "export",
  year: 2024,
  hsCodes: ["760110"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaAluminum.total, 1);
assert.equal(chinaAluminum.rows[0].product, "Aluminum, unwrought, not alloyed");
assert.equal(chinaAluminum.rows[0].quantityUnit, "kg");
assert.equal(chinaAluminum.rows[0].quantity, 4259810);
assert.ok(Math.abs(chinaAluminum.rows[0].valueUsd - 12230380) < 0.01, chinaAluminum.rows[0].valueUsd);
assert.notEqual(chinaAluminum.rows[0].valueUsd, chinaBauxite.rows[0].valueUsd);

const mozambiqueAlloy = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["760120"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueAlloy.total, 1);
assert.equal(mozambiqueAlloy.rows[0].product, "Aluminum alloys, unwrought");
assert.equal(mozambiqueAlloy.rows[0].quantity, 315534);
assert.ok(Math.abs(mozambiqueAlloy.rows[0].valueUsd - 2328628.5) < 0.01, mozambiqueAlloy.rows[0].valueUsd);

const mozambiqueUnalloyed = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["760110"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueUnalloyed.total, 1);
assert.notEqual(mozambiqueUnalloyed.rows[0].valueUsd, mozambiqueAlloy.rows[0].valueUsd);
assert.ok(Math.abs(mozambiqueUnalloyed.rows[0].valueUsd - 97902.8) < 0.01, mozambiqueUnalloyed.rows[0].valueUsd);

const aluminumPrice = queryPrices(db, {
  codes: ["aluminum"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(aluminumPrice.total, 1);
assert.equal(aluminumPrice.rows[0].priceUsd, 3061);
assert.equal(aluminumPrice.rows[0].unit, "USD/mt");
assert.equal(aluminumPrice.rows[0].relatedHs, "760110");

const bauxitePrice = queryPrices(db, {
  hsCode: "2606",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(bauxitePrice.total, 0);
const alloyPrice = queryPrices(db, {
  hsCode: "760120",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(alloyPrice.total, 0);

const semiGoldPrice = queryPrices(db, {
  hsCode: "710813",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(semiGoldPrice.total, 0);

const orePrice = queryPrices(db, {
  hsCode: "2603",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(orePrice.total, 0);

const coalPrice = queryPrices(db, {
  codes: ["coal-south-african"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(coalPrice.rows[0].priceUsd, 100);
assert.equal(coalPrice.rows[0].name, "Coal, South African");
assert.equal(coalPrice.rows[0].relatedHs, "2701");

const potash = queryPrices(db, {
  codes: ["potassium-chloride"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(potash.rows[0].priceUsd, 357.5);
assert.equal(potash.rows[0].name, "Potassium chloride");

const southAfricaManganese = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2602"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaManganese.total, 1);
assert.equal(southAfricaManganese.rows[0].product, "Manganese ores and concentrates");
assert.equal(southAfricaManganese.rows[0].category, "Minerals & energy");
assert.equal(southAfricaManganese.rows[0].quantityUnit, "kg");
assert.equal(southAfricaManganese.rows[0].quantity, 15727923706);
assert.equal(southAfricaManganese.rows[0].netWeightKg, 15727923706);
assert.ok(Math.abs(southAfricaManganese.rows[0].valueUsd - 1796078789.258) < 0.01, southAfricaManganese.rows[0].valueUsd);

const chinaManganese = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["2602"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaManganese.total, 1);
assert.equal(chinaManganese.rows[0].quantity, 15919700000);
assert.equal(chinaManganese.rows[0].valueUsd, 2294343551);
assert.notEqual(chinaManganese.rows[0].valueUsd, southAfricaManganese.rows[0].valueUsd);

const gabonManganeseExport = queryTrade(db, {
  reporterIso3: "GAB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2602"],
  page: 1,
  perPage: 5,
});
assert.equal(gabonManganeseExport.total, 0);

const chinaGabonManganese = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GAB",
  flow: "import",
  year: 2024,
  hsCodes: ["2602"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaGabonManganese.total, 1);
assert.equal(chinaGabonManganese.rows[0].quantity, 4161535700);
assert.equal(chinaGabonManganese.rows[0].valueUsd, 837431559);

const ghanaManganese = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2602"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaManganese.total, 1);
assert.ok(Math.abs(ghanaManganese.rows[0].quantity - 1773100209.54) < 0.01, ghanaManganese.rows[0].quantity);
assert.ok(Math.abs(ghanaManganese.rows[0].netWeightKg - 3833806022.22) < 0.01, ghanaManganese.rows[0].netWeightKg);
assert.notEqual(ghanaManganese.rows[0].quantity, ghanaManganese.rows[0].netWeightKg);
assert.ok(Math.abs(ghanaManganese.rows[0].valueUsd - 237863347.401) < 0.01, ghanaManganese.rows[0].valueUsd);

const southAfricaChromium = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2610"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaChromium.total, 1);
assert.equal(southAfricaChromium.rows[0].product, "Chromium ores and concentrates");
assert.equal(southAfricaChromium.rows[0].quantityUnit, "kg");
assert.ok(Math.abs(southAfricaChromium.rows[0].quantity - 10112636146.12) < 0.01, southAfricaChromium.rows[0].quantity);
assert.ok(Math.abs(southAfricaChromium.rows[0].valueUsd - 2245975887.595) < 0.01, southAfricaChromium.rows[0].valueUsd);
assert.notEqual(southAfricaChromium.rows[0].valueUsd, southAfricaManganese.rows[0].valueUsd);

const chinaChromium = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["2610"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaChromium.total, 1);
assert.equal(chinaChromium.rows[0].quantity, 16998620000);
assert.equal(chinaChromium.rows[0].valueUsd, 4724628862);
assert.notEqual(chinaChromium.rows[0].valueUsd, southAfricaChromium.rows[0].valueUsd);

const drcHydroxide = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["282200"],
  page: 1,
  perPage: 5,
});
assert.equal(drcHydroxide.total, 1);
assert.equal(drcHydroxide.rows[0].product, "Cobalt oxides and hydroxides");
assert.equal(drcHydroxide.rows[0].quantityUnit, "kg");
assert.equal(drcHydroxide.rows[0].quantity, 368551016);
assert.equal(drcHydroxide.rows[0].netWeightKg, 368551016);
assert.ok(Math.abs(drcHydroxide.rows[0].valueUsd - 3319809009.513) < 0.01, drcHydroxide.rows[0].valueUsd);

const chinaHydroxide = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "COD",
  flow: "import",
  year: 2024,
  hsCodes: ["282200"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaHydroxide.total, 0);

const drcUnwrought = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["810520"],
  page: 1,
  perPage: 5,
});
assert.equal(drcUnwrought.total, 0);

const chinaUnwroughtCobalt = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "COD",
  flow: "import",
  year: 2024,
  hsCodes: ["810520"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaUnwroughtCobalt.total, 1);
assert.equal(chinaUnwroughtCobalt.rows[0].product, "Cobalt, unwrought, mattes, and powders");
assert.equal(chinaUnwroughtCobalt.rows[0].quantity, 628191018);
assert.equal(chinaUnwroughtCobalt.rows[0].valueUsd, 3019487639);
assert.notEqual(chinaUnwroughtCobalt.rows[0].valueUsd, drcHydroxide.rows[0].valueUsd);

const zimbabweChromium = queryTrade(db, {
  reporterIso3: "ZWE",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2610"],
  page: 1,
  perPage: 5,
});
assert.equal(zimbabweChromium.total, 1);
assert.equal(zimbabweChromium.rows[0].quantity, null);
assert.equal(zimbabweChromium.rows[0].quantityUnit, null);
assert.ok(Math.abs(zimbabweChromium.rows[0].netWeightKg - 843.8) < 0.01, zimbabweChromium.rows[0].netWeightKg);
assert.ok(Math.abs(zimbabweChromium.rows[0].valueUsd - 84.377) < 0.01, zimbabweChromium.rows[0].valueUsd);

for (const code of ["2602", "2610", "2605", "282200", "810520"]) {
  const quote = queryPrices(db, { hsCode: code, from: "2015-01", to: "2026-10", page: 1, perPage: 5 });
  assert.equal(quote.total, 0, code);
}

const nigeriaLng = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["271111"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaLng.total, 1);
assert.equal(nigeriaLng.rows[0].product, "Liquefied natural gas");
assert.equal(nigeriaLng.rows[0].quantityUnit, "kg");
assert.equal(nigeriaLng.rows[0].quantity, 93786150);
assert.equal(nigeriaLng.rows[0].netWeightKg, 93786150);
assert.ok(Math.abs(nigeriaLng.rows[0].valueUsd - 575504965.914) < 0.01, nigeriaLng.rows[0].valueUsd);

const chinaLng = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["271111"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaLng.total, 1);
assert.equal(chinaLng.rows[0].quantity, 1373241700);
assert.equal(chinaLng.rows[0].valueUsd, 822467736);
assert.notEqual(chinaLng.rows[0].valueUsd, nigeriaLng.rows[0].valueUsd);
assert.notEqual(chinaLng.rows[0].quantity, nigeriaLng.rows[0].quantity);

const angolaLng = queryTrade(db, {
  reporterIso3: "AGO",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["271111"],
  page: 1,
  perPage: 5,
});
assert.equal(angolaLng.total, 1);
assert.equal(angolaLng.rows[0].quantity, 1901549675);
assert.ok(Math.abs(angolaLng.rows[0].valueUsd - 1090986397.99) < 0.01, angolaLng.rows[0].valueUsd);

const angolaLngToChina = queryTrade(db, {
  reporterIso3: "AGO",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["271111"],
  page: 1,
  perPage: 5,
});
assert.equal(angolaLngToChina.total, 1);
assert.ok(Math.abs(angolaLngToChina.rows[0].valueUsd - 49115786.27) < 0.01, angolaLngToChina.rows[0].valueUsd);

const chinaLngFromAngola = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "AGO",
  flow: "import",
  year: 2024,
  hsCodes: ["271111"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaLngFromAngola.total, 0);

const chinaPropaneFromAngola = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "AGO",
  flow: "import",
  year: 2024,
  hsCodes: ["271112"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaPropaneFromAngola.total, 1);
assert.equal(chinaPropaneFromAngola.rows[0].product, "Propane, liquefied");
assert.equal(chinaPropaneFromAngola.rows[0].quantityUnit, "kg");
assert.equal(chinaPropaneFromAngola.rows[0].valueUsd, 311035655);
assert.notEqual(chinaPropaneFromAngola.rows[0].valueUsd, angolaLngToChina.rows[0].valueUsd);

const nigeriaButane = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "THA",
  flow: "export",
  year: 2024,
  hsCodes: ["271113"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaButane.total, 1);
assert.equal(nigeriaButane.rows[0].product, "Butanes, liquefied");
assert.ok(Math.abs(nigeriaButane.rows[0].quantity - 51572.2) < 0.01, nigeriaButane.rows[0].quantity);
assert.ok(Math.abs(nigeriaButane.rows[0].valueUsd - 33886728.137) < 0.01, nigeriaButane.rows[0].valueUsd);

const nigeriaLngToThailand = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "THA",
  flow: "export",
  year: 2024,
  hsCodes: ["271111"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaLngToThailand.total, 1);
assert.notEqual(nigeriaLngToThailand.rows[0].valueUsd, nigeriaButane.rows[0].valueUsd);

const nigeriaGaseous = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["271121"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaGaseous.total, 0);

const chinaMozambiqueLng = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MOZ",
  flow: "import",
  year: 2024,
  hsCodes: ["271111"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMozambiqueLng.total, 1);
assert.equal(chinaMozambiqueLng.rows[0].valueUsd, 439450173);
assert.equal(chinaMozambiqueLng.rows[0].quantity, 842273300);

const mozambiqueLng = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["271111"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueLng.total, 1);
assert.equal(mozambiqueLng.rows[0].quantity, null);
assert.equal(mozambiqueLng.rows[0].netWeightKg, null);
assert.ok(Math.abs(mozambiqueLng.rows[0].valueUsd - 312000604.6) < 0.01, mozambiqueLng.rows[0].valueUsd);
assert.notEqual(mozambiqueLng.rows[0].valueUsd, chinaMozambiqueLng.rows[0].valueUsd);

const mozambiqueGaseous = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["271121"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueGaseous.total, 1);
assert.equal(mozambiqueGaseous.rows[0].product, "Natural gas, gaseous");
assert.equal(mozambiqueGaseous.rows[0].quantity, null);
assert.ok(Math.abs(mozambiqueGaseous.rows[0].valueUsd - 259233773.2) < 0.01, mozambiqueGaseous.rows[0].valueUsd);
assert.notEqual(mozambiqueGaseous.rows[0].valueUsd, mozambiqueLng.rows[0].valueUsd);

const chinaGaseousFromMozambique = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MOZ",
  flow: "import",
  year: 2024,
  hsCodes: ["271121"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaGaseousFromMozambique.total, 0);

const japanLng = queryPrices(db, {
  codes: ["lng-japan"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(japanLng.total, 1);
assert.equal(japanLng.rows[0].priceUsd, 16.2);
assert.equal(japanLng.rows[0].unit, "USD/mmbtu");
assert.equal(japanLng.rows[0].relatedHs, "271111");

const usGas = queryPrices(db, {
  codes: ["gas-us"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(usGas.total, 1);
assert.equal(usGas.rows[0].priceUsd, 2.96);
assert.equal(usGas.rows[0].relatedHs, null);

const europeGas = queryPrices(db, {
  codes: ["gas-europe"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(europeGas.total, 1);
assert.equal(europeGas.rows[0].priceUsd, 28.5);
assert.equal(europeGas.rows[0].relatedHs, null);
assert.notEqual(europeGas.rows[0].priceUsd, japanLng.rows[0].priceUsd);
assert.notEqual(usGas.rows[0].priceUsd, europeGas.rows[0].priceUsd);

const lngByHs = queryPrices(db, {
  hsCode: "271111",
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 10,
});
assert.equal(lngByHs.total, 1);
assert.equal(lngByHs.rows[0].seriesCode, "lng-japan");

for (const code of ["271112", "271113", "271121"]) {
  const quote = queryPrices(db, { hsCode: code, from: "2015-01", to: "2026-10", page: 1, perPage: 5 });
  assert.equal(quote.total, 0, code);
}
const gasIndex = queryPrices(db, {
  codes: ["natural-gas-index"],
  from: "2015-01",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(gasIndex.total, 0);
for (const code of ["gas-us", "gas-europe", "lng-japan"]) {
  const series = queryPrices(db, { codes: [code], from: "2015-01", to: "2026-10", page: 1, perPage: 1 });
  assert.equal(series.total, 142, code);
}

const nickelPrice = queryPrices(db, {
  codes: ["nickel"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(nickelPrice.total, 1);
assert.equal(nickelPrice.rows[0].priceUsd, 15436);
assert.equal(nickelPrice.rows[0].unit, "USD/mt");
assert.equal(nickelPrice.rows[0].relatedHs, "750210");

const tinPrice = queryPrices(db, {
  codes: ["tin"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(tinPrice.total, 1);
assert.equal(tinPrice.rows[0].priceUsd, 51696);
assert.equal(tinPrice.rows[0].unit, "USD/mt");
assert.equal(tinPrice.rows[0].relatedHs, "800110");
assert.notEqual(tinPrice.rows[0].priceUsd, nickelPrice.rows[0].priceUsd);

for (const code of ["2604", "2609"]) {
  const quote = queryPrices(db, { hsCode: code, from: "2015-01", to: "2026-10", page: 1, perPage: 5 });
  assert.equal(quote.total, 0, code);
}
for (const code of ["nickel", "tin"]) {
  const series = queryPrices(db, { codes: [code], from: "2015-01", to: "2026-10", page: 1, perPage: 1 });
  assert.equal(series.total, 142, code);
}

const zincPrice = queryPrices(db, {
  codes: ["zinc"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(zincPrice.total, 1);
assert.equal(zincPrice.rows[0].priceUsd, 3818);
assert.equal(zincPrice.rows[0].unit, "USD/mt");
assert.equal(zincPrice.rows[0].relatedHs, "790111");

const leadPrice = queryPrices(db, {
  codes: ["lead"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(leadPrice.total, 1);
assert.equal(leadPrice.rows[0].priceUsd, 1860);
assert.equal(leadPrice.rows[0].unit, "USD/mt");
assert.equal(leadPrice.rows[0].relatedHs, "780110");
assert.notEqual(leadPrice.rows[0].priceUsd, zincPrice.rows[0].priceUsd);

for (const code of ["2608", "2607"]) {
  const quote = queryPrices(db, { hsCode: code, from: "2015-01", to: "2026-10", page: 1, perPage: 5 });
  assert.equal(quote.total, 0, code);
}
for (const code of ["zinc", "lead"]) {
  const series = queryPrices(db, { codes: [code], from: "2015-01", to: "2026-10", page: 1, perPage: 1 });
  assert.equal(series.total, 142, code);
}

const madagascarNickel = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "KOR",
  flow: "export",
  year: 2024,
  hsCodes: ["750210"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarNickel.total, 1);
assert.equal(madagascarNickel.rows[0].product, "Nickel, unwrought, not alloyed");
assert.equal(madagascarNickel.rows[0].category, "Minerals & energy");
assert.equal(madagascarNickel.rows[0].quantityUnit, "kg");
assert.equal(madagascarNickel.rows[0].quantity, 10652000);
assert.equal(madagascarNickel.rows[0].netWeightKg, 10652000);
assert.ok(Math.abs(madagascarNickel.rows[0].valueUsd - 181564590.09) < 0.01, madagascarNickel.rows[0].valueUsd);

const madagascarOre = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "KOR",
  flow: "export",
  year: 2024,
  hsCodes: ["2604"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarOre.total, 0);

const madagascarToChina = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["750210"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarToChina.total, 0);

const chinaMadagascarNickel = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["750210"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMadagascarNickel.total, 1);
assert.equal(chinaMadagascarNickel.rows[0].valueUsd, 28498);
assert.equal(chinaMadagascarNickel.rows[0].quantity, 1585);
assert.notEqual(chinaMadagascarNickel.rows[0].valueUsd, madagascarNickel.rows[0].valueUsd);

const drcTinOre = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2609"],
  page: 1,
  perPage: 5,
});
assert.equal(drcTinOre.total, 1);
assert.equal(drcTinOre.rows[0].product, "Tin ores and concentrates");
assert.equal(drcTinOre.rows[0].quantityUnit, "kg");
assert.equal(drcTinOre.rows[0].quantity, 1982262423);
assert.equal(drcTinOre.rows[0].netWeightKg, 1982262423);
assert.ok(Math.abs(drcTinOre.rows[0].valueUsd - 409381623.32) < 0.01, drcTinOre.rows[0].valueUsd);

const drcTinMetal = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["800110"],
  page: 1,
  perPage: 5,
});
assert.equal(drcTinMetal.total, 0);

const chinaTinOre = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "COD",
  flow: "import",
  year: 2024,
  hsCodes: ["2609"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaTinOre.total, 1);
assert.equal(chinaTinOre.rows[0].valueUsd, 601163279);
assert.equal(chinaTinOre.rows[0].quantity, 33902580);
assert.notEqual(chinaTinOre.rows[0].valueUsd, drcTinOre.rows[0].valueUsd);
assert.notEqual(chinaTinOre.rows[0].netWeightKg, drcTinOre.rows[0].netWeightKg);

const southAfricaNickelOre = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2604"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaNickelOre.total, 1);
assert.equal(southAfricaNickelOre.rows[0].product, "Nickel ores and concentrates");
assert.equal(southAfricaNickelOre.rows[0].quantity, 185165);
assert.ok(Math.abs(southAfricaNickelOre.rows[0].valueUsd - 386927.523) < 0.01, southAfricaNickelOre.rows[0].valueUsd);

const southAfricaNickel = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["750210"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaNickel.total, 1);
assert.equal(southAfricaNickel.rows[0].quantity, 631172);
assert.ok(Math.abs(southAfricaNickel.rows[0].valueUsd - 10288491.296) < 0.01, southAfricaNickel.rows[0].valueUsd);
assert.notEqual(southAfricaNickel.rows[0].valueUsd, southAfricaNickelOre.rows[0].valueUsd);

const chinaSouthAfricaOre = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["2604"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaOre.total, 1);
assert.equal(chinaSouthAfricaOre.rows[0].valueUsd, 39149);
assert.notEqual(chinaSouthAfricaOre.rows[0].valueUsd, southAfricaNickelOre.rows[0].valueUsd);

const chinaSouthAfricaNickel = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["750210"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaNickel.total, 1);
assert.equal(chinaSouthAfricaNickel.rows[0].valueUsd, 58108611);
assert.equal(chinaSouthAfricaNickel.rows[0].quantity, 3741851);
assert.notEqual(chinaSouthAfricaNickel.rows[0].valueUsd, southAfricaNickel.rows[0].valueUsd);

const rwandaTinOre = queryTrade(db, {
  reporterIso3: "RWA",
  partnerIso3: "THA",
  flow: "export",
  year: 2024,
  hsCodes: ["2609"],
  page: 1,
  perPage: 5,
});
assert.equal(rwandaTinOre.total, 1);
assert.ok(Math.abs(rwandaTinOre.rows[0].quantity - 751575.06) < 0.01, rwandaTinOre.rows[0].quantity);
assert.ok(Math.abs(rwandaTinOre.rows[0].valueUsd - 13747356.724) < 0.01, rwandaTinOre.rows[0].valueUsd);

const rwandaTin = queryTrade(db, {
  reporterIso3: "RWA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["800110"],
  page: 1,
  perPage: 5,
});
assert.equal(rwandaTin.total, 1);
assert.equal(rwandaTin.rows[0].product, "Tin, unwrought, not alloyed");
assert.ok(Math.abs(rwandaTin.rows[0].quantity - 24895.6) < 0.01, rwandaTin.rows[0].quantity);
assert.ok(Math.abs(rwandaTin.rows[0].valueUsd - 586798.861) < 0.01, rwandaTin.rows[0].valueUsd);
assert.notEqual(rwandaTin.rows[0].valueUsd, rwandaTinOre.rows[0].valueUsd);

const zimbabweNickelOre = queryTrade(db, {
  reporterIso3: "ZWE",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2604"],
  page: 1,
  perPage: 5,
});
assert.equal(zimbabweNickelOre.total, 0);

const chinaZimbabweOre = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZWE",
  flow: "import",
  year: 2024,
  hsCodes: ["2604"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaZimbabweOre.total, 1);
assert.equal(chinaZimbabweOre.rows[0].valueUsd, 1722032);
assert.equal(chinaZimbabweOre.rows[0].quantity, 1569992);

const southAfricaZincOre = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2608"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaZincOre.total, 1);
assert.equal(southAfricaZincOre.rows[0].product, "Zinc ores and concentrates");
assert.equal(southAfricaZincOre.rows[0].category, "Minerals & energy");
assert.equal(southAfricaZincOre.rows[0].quantityUnit, "kg");
assert.equal(southAfricaZincOre.rows[0].quantity, 277550200);
assert.equal(southAfricaZincOre.rows[0].netWeightKg, 277550200);
assert.ok(Math.abs(southAfricaZincOre.rows[0].valueUsd - 250809025.388) < 0.01, southAfricaZincOre.rows[0].valueUsd);

const chinaSouthAfricaZinc = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["2608"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaZinc.total, 1);
assert.equal(chinaSouthAfricaZinc.rows[0].valueUsd, 265673278);
assert.equal(chinaSouthAfricaZinc.rows[0].quantity, 254096200);
assert.notEqual(chinaSouthAfricaZinc.rows[0].valueUsd, southAfricaZincOre.rows[0].valueUsd);
assert.notEqual(chinaSouthAfricaZinc.rows[0].netWeightKg, southAfricaZincOre.rows[0].netWeightKg);

const southAfricaZincMetal = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["790111"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaZincMetal.total, 0);

const namibiaZinc = queryTrade(db, {
  reporterIso3: "NAM",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2608"],
  page: 1,
  perPage: 5,
});
assert.equal(namibiaZinc.total, 1);
assert.ok(Math.abs(namibiaZinc.rows[0].quantity - 32727810.3) < 0.01, namibiaZinc.rows[0].quantity);
assert.equal(namibiaZinc.rows[0].netWeightKg, namibiaZinc.rows[0].quantity);
assert.ok(Math.abs(namibiaZinc.rows[0].valueUsd - 25684347.682) < 0.01, namibiaZinc.rows[0].valueUsd);

const namibiaLead = queryTrade(db, {
  reporterIso3: "NAM",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(namibiaLead.total, 1);
assert.equal(namibiaLead.rows[0].product, "Lead ores and concentrates");
assert.equal(namibiaLead.rows[0].quantity, 28023100);
assert.ok(Math.abs(namibiaLead.rows[0].valueUsd - 30970560.93) < 0.01, namibiaLead.rows[0].valueUsd);
assert.notEqual(namibiaLead.rows[0].valueUsd, namibiaZinc.rows[0].valueUsd);

const chinaNamibiaLead = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NAM",
  flow: "import",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaNamibiaLead.total, 1);
assert.equal(chinaNamibiaLead.rows[0].valueUsd, 27505014);
assert.equal(chinaNamibiaLead.rows[0].quantity, 18975810);
assert.notEqual(chinaNamibiaLead.rows[0].valueUsd, namibiaLead.rows[0].valueUsd);

const namibiaMetal = queryTrade(db, {
  reporterIso3: "NAM",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["790111", "780110"],
  page: 1,
  perPage: 5,
});
assert.equal(namibiaMetal.total, 0);

const moroccoLead = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoLead.total, 1);
assert.equal(moroccoLead.rows[0].quantity, 54063390);
assert.ok(Math.abs(moroccoLead.rows[0].valueUsd - 81259821.199) < 0.01, moroccoLead.rows[0].valueUsd);

const chinaMoroccoLead = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMoroccoLead.total, 1);
assert.equal(chinaMoroccoLead.rows[0].valueUsd, 58662603);
assert.equal(chinaMoroccoLead.rows[0].quantity, 39395138);
assert.notEqual(chinaMoroccoLead.rows[0].valueUsd, moroccoLead.rows[0].valueUsd);

const moroccoZinc = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2608"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoZinc.total, 1);
assert.ok(Math.abs(moroccoZinc.rows[0].valueUsd - 49479464.033) < 0.01, moroccoZinc.rows[0].valueUsd);
assert.notEqual(moroccoZinc.rows[0].valueUsd, moroccoLead.rows[0].valueUsd);

const eritreaZinc = queryTrade(db, {
  reporterIso3: "ERI",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2608"],
  page: 1,
  perPage: 5,
});
assert.equal(eritreaZinc.total, 0);

const chinaEritreaZinc = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ERI",
  flow: "import",
  year: 2024,
  hsCodes: ["2608"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaEritreaZinc.total, 1);
assert.equal(chinaEritreaZinc.rows[0].valueUsd, 179716804);
assert.equal(chinaEritreaZinc.rows[0].quantity, 165116600);

const southAfricaLeadToChina = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaLeadToChina.total, 0);

const chinaSouthAfricaLead = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaLead.total, 1);
assert.equal(chinaSouthAfricaLead.rows[0].valueUsd, 10384412);
assert.equal(chinaSouthAfricaLead.rows[0].quantity, 5263500);

const southAfricaLeadOre = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "KOR",
  flow: "export",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaLeadOre.total, 1);
assert.equal(southAfricaLeadOre.rows[0].quantity, 30000000);
assert.ok(Math.abs(southAfricaLeadOre.rows[0].valueUsd - 51715096.363) < 0.01, southAfricaLeadOre.rows[0].valueUsd);

const koreaSouthAfricaLead = queryTrade(db, {
  reporterIso3: "KOR",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(koreaSouthAfricaLead.total, 1);
assert.equal(koreaSouthAfricaLead.rows[0].valueUsd, 41735321);
assert.equal(koreaSouthAfricaLead.rows[0].quantity, 22754160);
assert.notEqual(koreaSouthAfricaLead.rows[0].valueUsd, southAfricaLeadOre.rows[0].valueUsd);

const southAfricaZincToKorea = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "KOR",
  flow: "export",
  year: 2024,
  hsCodes: ["790111"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaZincToKorea.total, 0);

const koreaZinc = queryTrade(db, {
  reporterIso3: "KOR",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["790111"],
  page: 1,
  perPage: 5,
});
assert.equal(koreaZinc.total, 1);
assert.equal(koreaZinc.rows[0].product, "Zinc, unwrought, at least 99.99%");
assert.equal(koreaZinc.rows[0].quantity, 4600945);
assert.equal(koreaZinc.rows[0].valueUsd, 12953160);
assert.notEqual(koreaZinc.rows[0].valueUsd, southAfricaLeadOre.rows[0].valueUsd);

const southAfricaZincImport = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "KOR",
  flow: "import",
  year: 2024,
  hsCodes: ["790111"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaZincImport.total, 1);
assert.equal(southAfricaZincImport.rows[0].quantity, 401498);
assert.ok(Math.abs(southAfricaZincImport.rows[0].valueUsd - 1208307.544) < 0.01, southAfricaZincImport.rows[0].valueUsd);
assert.notEqual(southAfricaZincImport.rows[0].valueUsd, koreaZinc.rows[0].valueUsd);

const indiaZinc = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["790111"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaZinc.total, 1);
assert.equal(indiaZinc.rows[0].quantity, 4846000);
assert.ok(Math.abs(indiaZinc.rows[0].valueUsd - 13799916.908) < 0.01, indiaZinc.rows[0].valueUsd);

const kenyaZinc = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["790111"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaZinc.total, 1);
assert.equal(kenyaZinc.rows[0].quantity, 796938);
assert.ok(Math.abs(kenyaZinc.rows[0].valueUsd - 2379361.369) < 0.01, kenyaZinc.rows[0].valueUsd);
assert.notEqual(kenyaZinc.rows[0].valueUsd, indiaZinc.rows[0].valueUsd);

const indiaEgyptZinc = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["790111"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaEgyptZinc.total, 1);
assert.equal(indiaEgyptZinc.rows[0].quantity, 649577);
assert.ok(Math.abs(indiaEgyptZinc.rows[0].valueUsd - 1857156.791) < 0.01, indiaEgyptZinc.rows[0].valueUsd);

const egyptZinc = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["790111"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptZinc.total, 1);
assert.equal(egyptZinc.rows[0].quantity, null);
assert.equal(egyptZinc.rows[0].netWeightKg, null);
assert.ok(Math.abs(egyptZinc.rows[0].valueUsd - 3045352.46) < 0.01, egyptZinc.rows[0].valueUsd);
assert.notEqual(egyptZinc.rows[0].valueUsd, indiaEgyptZinc.rows[0].valueUsd);

const ghanaLead = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["780110"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaLead.total, 1);
assert.equal(ghanaLead.rows[0].product, "Lead, unwrought, refined");
assert.equal(ghanaLead.rows[0].quantityUnit, "kg");
assert.ok(Math.abs(ghanaLead.rows[0].quantity - 1686331.186) < 0.01, ghanaLead.rows[0].quantity);
assert.equal(ghanaLead.rows[0].netWeightKg, 8700496);
assert.notEqual(ghanaLead.rows[0].quantity, ghanaLead.rows[0].netWeightKg);
assert.ok(Math.abs(ghanaLead.rows[0].valueUsd - 17491814.703) < 0.01, ghanaLead.rows[0].valueUsd);

const ghanaLeadOre = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["2607"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaLeadOre.total, 0);

const southAfricaRefinedLead = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "SGP",
  flow: "export",
  year: 2024,
  hsCodes: ["780110"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaRefinedLead.total, 1);
assert.equal(southAfricaRefinedLead.rows[0].quantity, 6141492);
assert.ok(Math.abs(southAfricaRefinedLead.rows[0].valueUsd - 13328643.328) < 0.01, southAfricaRefinedLead.rows[0].valueUsd);

const singaporeLead = queryTrade(db, {
  reporterIso3: "SGP",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["780110"],
  page: 1,
  perPage: 5,
});
assert.equal(singaporeLead.total, 1);
assert.equal(singaporeLead.rows[0].valueUsd, 9369127.893);
assert.equal(singaporeLead.rows[0].quantity, 4426800);
assert.notEqual(singaporeLead.rows[0].valueUsd, southAfricaRefinedLead.rows[0].valueUsd);

const botswanaRough = queryTrade(db, {
  reporterIso3: "BWA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(botswanaRough.total, 1);
assert.equal(botswanaRough.rows[0].product, "Diamonds, non-industrial, unworked");
assert.equal(botswanaRough.rows[0].category, "Precious stones");
assert.equal(botswanaRough.rows[0].quantityUnit, "carat");
assert.equal(botswanaRough.rows[0].quantity, 3159900);
assert.equal(botswanaRough.rows[0].netWeightKg, 631.98);
assert.notEqual(botswanaRough.rows[0].quantity, botswanaRough.rows[0].netWeightKg);
assert.ok(Math.abs(botswanaRough.rows[0].valueUsd - 451944095.57) < 0.01, botswanaRough.rows[0].valueUsd);

const indiaRough = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "BWA",
  flow: "import",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaRough.total, 1);
assert.equal(indiaRough.rows[0].quantity, 5378191);
assert.equal(indiaRough.rows[0].netWeightKg, 1075.635);
assert.ok(Math.abs(indiaRough.rows[0].valueUsd - 1140746274.389) < 0.01, indiaRough.rows[0].valueUsd);
assert.notEqual(indiaRough.rows[0].valueUsd, botswanaRough.rows[0].valueUsd);

const botswanaWorked = queryTrade(db, {
  reporterIso3: "BWA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["710239"],
  page: 1,
  perPage: 5,
});
assert.equal(botswanaWorked.total, 1);
assert.equal(botswanaWorked.rows[0].product, "Diamonds, non-industrial, worked");
assert.equal(botswanaWorked.rows[0].quantityUnit, "carat");
assert.equal(botswanaWorked.rows[0].quantity, 1442800);
assert.equal(botswanaWorked.rows[0].netWeightKg, 288.56);
assert.ok(Math.abs(botswanaWorked.rows[0].valueUsd - 67363839.623) < 0.01, botswanaWorked.rows[0].valueUsd);
assert.notEqual(botswanaWorked.rows[0].valueUsd, botswanaRough.rows[0].valueUsd);

const indiaWorked = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "BWA",
  flow: "import",
  year: 2024,
  hsCodes: ["710239"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaWorked.total, 1);
assert.equal(indiaWorked.rows[0].quantity, 5985);
assert.equal(indiaWorked.rows[0].netWeightKg, 1.197);
assert.ok(Math.abs(indiaWorked.rows[0].valueUsd - 13492376.917) < 0.01, indiaWorked.rows[0].valueUsd);
assert.notEqual(indiaWorked.rows[0].valueUsd, botswanaWorked.rows[0].valueUsd);

const botswanaChinaRough = queryTrade(db, {
  reporterIso3: "BWA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(botswanaChinaRough.total, 0);

const chinaBotswanaRough = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "BWA",
  flow: "import",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaBotswanaRough.total, 1);
assert.equal(chinaBotswanaRough.rows[0].quantity, 2130);
assert.equal(chinaBotswanaRough.rows[0].netWeightKg, 0.426);
assert.equal(chinaBotswanaRough.rows[0].valueUsd, 632307);

const uaeBotswanaRough = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "BWA",
  flow: "import",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(uaeBotswanaRough.total, 0);

const angolaIndustrial = queryTrade(db, {
  reporterIso3: "AGO",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["710221"],
  page: 1,
  perPage: 5,
});
assert.equal(angolaIndustrial.total, 1);
assert.equal(angolaIndustrial.rows[0].product, "Diamonds, industrial, unworked");
assert.equal(angolaIndustrial.rows[0].quantityUnit, "carat");
assert.ok(Math.abs(angolaIndustrial.rows[0].quantity - 7971432.63) < 0.01, angolaIndustrial.rows[0].quantity);
assert.equal(angolaIndustrial.rows[0].netWeightKg, null);
assert.ok(Math.abs(angolaIndustrial.rows[0].valueUsd - 1189265315.6) < 0.01, angolaIndustrial.rows[0].valueUsd);
assert.notEqual(angolaIndustrial.rows[0].valueUsd, botswanaRough.rows[0].valueUsd);

const angolaGem = queryTrade(db, {
  reporterIso3: "AGO",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(angolaGem.total, 0);

const uaeAngolaIndustrial = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "AGO",
  flow: "import",
  year: 2024,
  hsCodes: ["710221"],
  page: 1,
  perPage: 5,
});
assert.equal(uaeAngolaIndustrial.total, 0);

const southAfricaRough = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaRough.total, 1);
assert.equal(southAfricaRough.rows[0].quantity, 24752.9);
assert.equal(southAfricaRough.rows[0].netWeightKg, 4.951);
assert.ok(Math.abs(southAfricaRough.rows[0].valueUsd - 10934523.395) < 0.01, southAfricaRough.rows[0].valueUsd);

const indiaSouthAfricaRough = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaRough.total, 1);
assert.equal(indiaSouthAfricaRough.rows[0].quantity, 1760967);
assert.equal(indiaSouthAfricaRough.rows[0].netWeightKg, 352.193);
assert.ok(Math.abs(indiaSouthAfricaRough.rows[0].valueUsd - 427651142.36) < 0.01, indiaSouthAfricaRough.rows[0].valueUsd);
assert.notEqual(indiaSouthAfricaRough.rows[0].valueUsd, southAfricaRough.rows[0].valueUsd);

const southAfricaChinaRough = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaChinaRough.total, 0);

const chinaSouthAfricaRough = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaRough.total, 1);
assert.equal(chinaSouthAfricaRough.rows[0].quantity, 103513);
assert.equal(chinaSouthAfricaRough.rows[0].netWeightKg, 20.703);
assert.equal(chinaSouthAfricaRough.rows[0].valueUsd, 31363508);

const indiaWorkedToSouthAfrica = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["710239"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaWorkedToSouthAfrica.total, 1);
assert.equal(indiaWorkedToSouthAfrica.rows[0].product, "Diamonds, non-industrial, worked");
assert.equal(indiaWorkedToSouthAfrica.rows[0].quantityUnit, "carat");
assert.equal(indiaWorkedToSouthAfrica.rows[0].quantity, 15928);
assert.equal(indiaWorkedToSouthAfrica.rows[0].netWeightKg, 3.186);
assert.ok(Math.abs(indiaWorkedToSouthAfrica.rows[0].valueUsd - 16423585.868) < 0.01, indiaWorkedToSouthAfrica.rows[0].valueUsd);
assert.notEqual(indiaWorkedToSouthAfrica.rows[0].valueUsd, indiaSouthAfricaRough.rows[0].valueUsd);

const botswanaUnsorted = queryTrade(db, {
  reporterIso3: "BWA",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["710210"],
  page: 1,
  perPage: 5,
});
assert.equal(botswanaUnsorted.total, 1);
assert.equal(botswanaUnsorted.rows[0].product, "Diamonds, unsorted");
assert.equal(botswanaUnsorted.rows[0].quantityUnit, "carat");
assert.equal(botswanaUnsorted.rows[0].quantity, 60000);
assert.equal(botswanaUnsorted.rows[0].netWeightKg, 12);
assert.ok(Math.abs(botswanaUnsorted.rows[0].valueUsd - 937558.188) < 0.01, botswanaUnsorted.rows[0].valueUsd);
assert.notEqual(botswanaUnsorted.rows[0].valueUsd, botswanaRough.rows[0].valueUsd);

const drcRough = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["710231"],
  page: 1,
  perPage: 5,
});
assert.equal(drcRough.total, 1);
assert.equal(drcRough.rows[0].quantity, null);
assert.equal(drcRough.rows[0].quantityUnit, null);
assert.equal(drcRough.rows[0].netWeightKg, 781);
assert.ok(Math.abs(drcRough.rows[0].valueUsd - 35893737.57) < 0.01, drcRough.rows[0].valueUsd);

const centralAfricanIndustrial = queryTrade(db, {
  reporterIso3: "CAF",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["710221"],
  page: 1,
  perPage: 5,
});
assert.equal(centralAfricanIndustrial.total, 1);
assert.equal(centralAfricanIndustrial.rows[0].quantity, null);
assert.equal(centralAfricanIndustrial.rows[0].netWeightKg, null);
assert.ok(Math.abs(centralAfricanIndustrial.rows[0].valueUsd - 13446226.434) < 0.01, centralAfricanIndustrial.rows[0].valueUsd);

const tanzaniaGraphite = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2504"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaGraphite.total, 1);
assert.equal(tanzaniaGraphite.rows[0].product, "Natural graphite");
assert.equal(tanzaniaGraphite.rows[0].category, "Minerals & energy");
assert.equal(tanzaniaGraphite.rows[0].quantityUnit, "kg");
assert.equal(tanzaniaGraphite.rows[0].quantity, 31372970);
assert.equal(tanzaniaGraphite.rows[0].netWeightKg, 31372970);
assert.ok(Math.abs(tanzaniaGraphite.rows[0].valueUsd - 14198079.359) < 0.01, tanzaniaGraphite.rows[0].valueUsd);

const chinaTanzaniaGraphite = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "TZA",
  flow: "import",
  year: 2024,
  hsCodes: ["2504"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaTanzaniaGraphite.total, 1);
assert.equal(chinaTanzaniaGraphite.rows[0].quantity, 25340300);
assert.equal(chinaTanzaniaGraphite.rows[0].valueUsd, 13557966);
assert.notEqual(chinaTanzaniaGraphite.rows[0].valueUsd, tanzaniaGraphite.rows[0].valueUsd);

const madagascarGraphite = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2504"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarGraphite.total, 1);
assert.equal(madagascarGraphite.rows[0].quantity, 20124900);
assert.ok(Math.abs(madagascarGraphite.rows[0].valueUsd - 7896859.457) < 0.01, madagascarGraphite.rows[0].valueUsd);
assert.notEqual(madagascarGraphite.rows[0].valueUsd, tanzaniaGraphite.rows[0].valueUsd);

const chinaMadagascarGraphite = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["2504"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMadagascarGraphite.total, 1);
assert.equal(chinaMadagascarGraphite.rows[0].quantity, 11886365);
assert.equal(chinaMadagascarGraphite.rows[0].valueUsd, 8307840);
assert.notEqual(chinaMadagascarGraphite.rows[0].valueUsd, madagascarGraphite.rows[0].valueUsd);

const mozambiqueGraphite = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2504"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueGraphite.total, 1);
assert.equal(mozambiqueGraphite.rows[0].quantity, 655084);
assert.ok(Math.abs(mozambiqueGraphite.rows[0].valueUsd - 2252387.4) < 0.01, mozambiqueGraphite.rows[0].valueUsd);

const chinaMozambiqueGraphite = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MOZ",
  flow: "import",
  year: 2024,
  hsCodes: ["2504"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMozambiqueGraphite.total, 1);
assert.equal(chinaMozambiqueGraphite.rows[0].quantity, 11771149);
assert.equal(chinaMozambiqueGraphite.rows[0].valueUsd, 5022606);
assert.notEqual(chinaMozambiqueGraphite.rows[0].valueUsd, mozambiqueGraphite.rows[0].valueUsd);

const mozambiqueTitanium = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2614"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueTitanium.total, 1);
assert.equal(mozambiqueTitanium.rows[0].product, "Titanium ores and concentrates");
assert.equal(mozambiqueTitanium.rows[0].quantityUnit, "kg");
assert.equal(mozambiqueTitanium.rows[0].quantity, 743042000);
assert.equal(mozambiqueTitanium.rows[0].netWeightKg, 743042000);
assert.ok(Math.abs(mozambiqueTitanium.rows[0].valueUsd - 148311867.3) < 0.01, mozambiqueTitanium.rows[0].valueUsd);
assert.notEqual(mozambiqueTitanium.rows[0].valueUsd, mozambiqueGraphite.rows[0].valueUsd);

const chinaMozambiqueTitanium = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MOZ",
  flow: "import",
  year: 2024,
  hsCodes: ["2614"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMozambiqueTitanium.total, 1);
assert.equal(chinaMozambiqueTitanium.rows[0].quantity, 2296356000);
assert.equal(chinaMozambiqueTitanium.rows[0].valueUsd, 716334689);
assert.notEqual(chinaMozambiqueTitanium.rows[0].valueUsd, mozambiqueTitanium.rows[0].valueUsd);

const mozambiqueTitanium2023 = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "export",
  year: 2023,
  hsCodes: ["2614"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueTitanium2023.total, 1);
assert.equal(mozambiqueTitanium2023.rows[0].quantity, 706982300);
assert.equal(mozambiqueTitanium2023.rows[0].netWeightKg, 710696200);
assert.notEqual(mozambiqueTitanium2023.rows[0].quantity, mozambiqueTitanium2023.rows[0].netWeightKg);
assert.equal(mozambiqueTitanium2023.rows[0].valueUsd, 194785000);

const southAfricaTitanium = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2614"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaTitanium.total, 1);
assert.equal(southAfricaTitanium.rows[0].quantity, 211153690);
assert.ok(Math.abs(southAfricaTitanium.rows[0].valueUsd - 76896528.874) < 0.01, southAfricaTitanium.rows[0].valueUsd);

const chinaSouthAfricaTitanium = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["2614"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaTitanium.total, 1);
assert.equal(chinaSouthAfricaTitanium.rows[0].quantity, null);
assert.equal(chinaSouthAfricaTitanium.rows[0].netWeightKg, null);
assert.equal(chinaSouthAfricaTitanium.rows[0].quantityUnit, null);
assert.equal(chinaSouthAfricaTitanium.rows[0].valueUsd, 13288021);
assert.notEqual(chinaSouthAfricaTitanium.rows[0].valueUsd, southAfricaTitanium.rows[0].valueUsd);

const sierraLeoneTitanium = queryTrade(db, {
  reporterIso3: "SLE",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2614"],
  page: 1,
  perPage: 5,
});
assert.equal(sierraLeoneTitanium.total, 0);

const chinaSierraLeoneTitanium = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "SLE",
  flow: "import",
  year: 2024,
  hsCodes: ["2614"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSierraLeoneTitanium.total, 1);
assert.equal(chinaSierraLeoneTitanium.rows[0].quantity, 111920410);
assert.equal(chinaSierraLeoneTitanium.rows[0].valueUsd, 72790939);

const southAfricaZircon = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["261510"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaZircon.total, 1);
assert.equal(southAfricaZircon.rows[0].product, "Zirconium ores and concentrates");
assert.equal(southAfricaZircon.rows[0].quantityUnit, "kg");
assert.ok(Math.abs(southAfricaZircon.rows[0].quantity - 431390704.9) < 0.01, southAfricaZircon.rows[0].quantity);
assert.ok(Math.abs(southAfricaZircon.rows[0].valueUsd - 382947659.104) < 0.01, southAfricaZircon.rows[0].valueUsd);
assert.notEqual(southAfricaZircon.rows[0].valueUsd, southAfricaTitanium.rows[0].valueUsd);

const chinaSouthAfricaZircon = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["261510"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaZircon.total, 1);
assert.equal(chinaSouthAfricaZircon.rows[0].quantity, 429139800);
assert.equal(chinaSouthAfricaZircon.rows[0].valueUsd, 403893158);
assert.notEqual(chinaSouthAfricaZircon.rows[0].valueUsd, southAfricaZircon.rows[0].valueUsd);

const mozambiqueZircon = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["261510"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueZircon.total, 1);
assert.equal(mozambiqueZircon.rows[0].quantity, 75189700);
assert.ok(Math.abs(mozambiqueZircon.rows[0].valueUsd - 63367222.1) < 0.01, mozambiqueZircon.rows[0].valueUsd);
assert.notEqual(mozambiqueZircon.rows[0].valueUsd, mozambiqueTitanium.rows[0].valueUsd);

const rwandaResidual = queryTrade(db, {
  reporterIso3: "RWA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["261590"],
  page: 1,
  perPage: 5,
});
assert.equal(rwandaResidual.total, 1);
assert.equal(rwandaResidual.rows[0].product, "Niobium, tantalum, or vanadium ores");
assert.equal(rwandaResidual.rows[0].quantityUnit, "kg");
assert.ok(Math.abs(rwandaResidual.rows[0].quantity - 1197201.48) < 0.01, rwandaResidual.rows[0].quantity);
assert.ok(Math.abs(rwandaResidual.rows[0].valueUsd - 48976328.857) < 0.01, rwandaResidual.rows[0].valueUsd);

const chinaRwandaResidual = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "RWA",
  flow: "import",
  year: 2024,
  hsCodes: ["261590"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaRwandaResidual.total, 1);
assert.equal(chinaRwandaResidual.rows[0].quantity, 2286483);
assert.equal(chinaRwandaResidual.rows[0].valueUsd, 107655109);
assert.notEqual(chinaRwandaResidual.rows[0].valueUsd, rwandaResidual.rows[0].valueUsd);

const drcResidual = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["261590"],
  page: 1,
  perPage: 5,
});
assert.equal(drcResidual.total, 1);
assert.equal(drcResidual.rows[0].quantity, 352659);
assert.ok(Math.abs(drcResidual.rows[0].valueUsd - 9759036.912) < 0.01, drcResidual.rows[0].valueUsd);
assert.notEqual(drcResidual.rows[0].valueUsd, rwandaResidual.rows[0].valueUsd);

const chinaDrcResidual = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "COD",
  flow: "import",
  year: 2024,
  hsCodes: ["261590"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaDrcResidual.total, 1);
assert.equal(chinaDrcResidual.rows[0].quantity, 1087935);
assert.equal(chinaDrcResidual.rows[0].valueUsd, 54922619);
assert.notEqual(chinaDrcResidual.rows[0].valueUsd, drcResidual.rows[0].valueUsd);
assert.notEqual(chinaDrcResidual.rows[0].valueUsd, chinaRwandaResidual.rows[0].valueUsd);

const nigeriaResidual = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["261590"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaResidual.total, 1);
assert.equal(nigeriaResidual.rows[0].quantity, 2248378);
assert.ok(Math.abs(nigeriaResidual.rows[0].valueUsd - 2430483.393) < 0.01, nigeriaResidual.rows[0].valueUsd);
assert.notEqual(nigeriaResidual.rows[0].valueUsd, rwandaResidual.rows[0].valueUsd);

const chinaNigeriaResidual = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["261590"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaNigeriaResidual.total, 1);
assert.equal(chinaNigeriaResidual.rows[0].quantity, 6066874);
assert.equal(chinaNigeriaResidual.rows[0].valueUsd, 111459995);
assert.notEqual(chinaNigeriaResidual.rows[0].valueUsd, nigeriaResidual.rows[0].valueUsd);
assert.notEqual(chinaNigeriaResidual.rows[0].valueUsd, chinaRwandaResidual.rows[0].valueUsd);

const southAfricaResidual = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["261590"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaResidual.total, 0);

const chinaSouthAfricaResidual = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["261590"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaResidual.total, 1);
assert.equal(chinaSouthAfricaResidual.rows[0].quantity, 31999000);
assert.equal(chinaSouthAfricaResidual.rows[0].valueUsd, 3186331);
assert.notEqual(chinaSouthAfricaResidual.rows[0].valueUsd, southAfricaZircon.rows[0].valueUsd);
assert.notEqual(chinaSouthAfricaResidual.rows[0].valueUsd, southAfricaTitanium.rows[0].valueUsd);

const zimbabweTobacco = queryTrade(db, {
  reporterIso3: "ZWE",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(zimbabweTobacco.total, 1);
assert.equal(zimbabweTobacco.rows[0].product, "Tobacco, stemmed or stripped");
assert.equal(zimbabweTobacco.rows[0].category, "Agricultural raw materials");
assert.equal(zimbabweTobacco.rows[0].quantityUnit, "kg");
assert.equal(zimbabweTobacco.rows[0].quantity, 68738674);
assert.equal(zimbabweTobacco.rows[0].netWeightKg, 68738674);
assert.ok(Math.abs(zimbabweTobacco.rows[0].valueUsd - 627946907.139) < 0.01, zimbabweTobacco.rows[0].valueUsd);

const chinaZimbabweTobacco = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZWE",
  flow: "import",
  year: 2024,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaZimbabweTobacco.total, 1);
assert.equal(chinaZimbabweTobacco.rows[0].quantity, 79992000);
assert.equal(chinaZimbabweTobacco.rows[0].valueUsd, 787911432);
assert.notEqual(chinaZimbabweTobacco.rows[0].valueUsd, zimbabweTobacco.rows[0].valueUsd);

const zimbabweUnstemmed = queryTrade(db, {
  reporterIso3: "ZWE",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["240110"],
  page: 1,
  perPage: 5,
});
assert.equal(zimbabweUnstemmed.total, 0);

const chinaZimbabweUnstemmed = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZWE",
  flow: "import",
  year: 2024,
  hsCodes: ["240110"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaZimbabweUnstemmed.total, 0);

const malawiTobacco = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(malawiTobacco.total, 1);
assert.equal(malawiTobacco.rows[0].quantity, 2099200);
assert.ok(Math.abs(malawiTobacco.rows[0].valueUsd - 17072336.787) < 0.01, malawiTobacco.rows[0].valueUsd);
assert.notEqual(malawiTobacco.rows[0].valueUsd, zimbabweTobacco.rows[0].valueUsd);

const chinaMalawiTobacco = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MWI",
  flow: "import",
  year: 2024,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMalawiTobacco.total, 1);
assert.equal(chinaMalawiTobacco.rows[0].quantity, 554400);
assert.equal(chinaMalawiTobacco.rows[0].valueUsd, 3617072);
assert.notEqual(chinaMalawiTobacco.rows[0].valueUsd, malawiTobacco.rows[0].valueUsd);

const malawiUnstemmed = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["240110"],
  page: 1,
  perPage: 5,
});
assert.equal(malawiUnstemmed.total, 0);

const zambiaTobacco = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(zambiaTobacco.total, 0);

const chinaZambiaTobacco = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZMB",
  flow: "import",
  year: 2024,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaZambiaTobacco.total, 1);
assert.equal(chinaZambiaTobacco.rows[0].quantity, 10395000);
assert.equal(chinaZambiaTobacco.rows[0].valueUsd, 95222032);
assert.notEqual(chinaZambiaTobacco.rows[0].valueUsd, chinaZimbabweTobacco.rows[0].valueUsd);

const indiaUnstemmed = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["240110"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaUnstemmed.total, 1);
assert.equal(indiaUnstemmed.rows[0].product, "Tobacco, not stemmed or stripped");
assert.equal(indiaUnstemmed.rows[0].quantityUnit, "kg");
assert.equal(indiaUnstemmed.rows[0].quantity, 11827400);
assert.ok(Math.abs(indiaUnstemmed.rows[0].valueUsd - 24317974.863) < 0.01, indiaUnstemmed.rows[0].valueUsd);

const indiaStemmed = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaStemmed.total, 1);
assert.equal(indiaStemmed.rows[0].quantity, 17618530);
assert.ok(Math.abs(indiaStemmed.rows[0].valueUsd - 88010887.798) < 0.01, indiaStemmed.rows[0].valueUsd);
assert.notEqual(indiaStemmed.rows[0].valueUsd, indiaUnstemmed.rows[0].valueUsd);

const egyptUnstemmed = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["240110"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptUnstemmed.total, 1);
assert.equal(egyptUnstemmed.rows[0].quantity, null);
assert.equal(egyptUnstemmed.rows[0].netWeightKg, null);
assert.equal(egyptUnstemmed.rows[0].quantityUnit, null);
assert.ok(Math.abs(egyptUnstemmed.rows[0].valueUsd - 36278052.56) < 0.01, egyptUnstemmed.rows[0].valueUsd);
assert.notEqual(egyptUnstemmed.rows[0].valueUsd, indiaUnstemmed.rows[0].valueUsd);

const egyptStemmed = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptStemmed.total, 1);
assert.equal(egyptStemmed.rows[0].quantity, null);
assert.equal(egyptStemmed.rows[0].netWeightKg, null);
assert.ok(Math.abs(egyptStemmed.rows[0].valueUsd - 22545288.515) < 0.01, egyptStemmed.rows[0].valueUsd);
assert.notEqual(egyptStemmed.rows[0].valueUsd, egyptUnstemmed.rows[0].valueUsd);
assert.notEqual(egyptStemmed.rows[0].valueUsd, indiaStemmed.rows[0].valueUsd);

const tanzaniaTobacco = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["240120"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaTobacco.total, 1);
assert.equal(tanzaniaTobacco.rows[0].quantity, 6106340);
assert.equal(tanzaniaTobacco.rows[0].netWeightKg, 6319940);
assert.notEqual(tanzaniaTobacco.rows[0].quantity, tanzaniaTobacco.rows[0].netWeightKg);
assert.ok(Math.abs(tanzaniaTobacco.rows[0].valueUsd - 28288207.24) < 0.01, tanzaniaTobacco.rows[0].valueUsd);

const tobaccoPrice = queryPrices(db, {
  codes: ["tobacco-us"],
  from: "2026-07",
  to: "2026-07",
  page: 1,
  perPage: 5,
});
assert.equal(tobaccoPrice.total, 1);
assert.equal(tobaccoPrice.rows[0].priceUsd, 6775);
assert.equal(tobaccoPrice.rows[0].unit, "USD/mt");
assert.equal(tobaccoPrice.rows[0].relatedHs, null);
assert.equal(tobaccoPrice.rows[0].name, "Tobacco, US import unit value");

const tobaccoAugust = queryPrices(db, {
  codes: ["tobacco-us"],
  from: "2026-08",
  to: "2026-08",
  page: 1,
  perPage: 5,
});
const tobaccoSeptember = queryPrices(db, {
  codes: ["tobacco-us"],
  from: "2026-09",
  to: "2026-09",
  page: 1,
  perPage: 5,
});
assert.equal(tobaccoAugust.total, 1);
assert.equal(tobaccoAugust.rows[0].priceUsd, 6716);
assert.equal(tobaccoSeptember.total, 1);
assert.equal(tobaccoSeptember.rows[0].priceUsd, 6823);
assert.notEqual(tobaccoSeptember.rows[0].priceUsd, tobaccoPrice.rows[0].priceUsd);

const tobaccoGap = queryPrices(db, {
  codes: ["tobacco-us"],
  from: "2026-10",
  to: "2026-11",
  page: 1,
  perPage: 5,
});
assert.equal(tobaccoGap.total, 0);

const tobaccoSeries = queryPrices(db, {
  codes: ["tobacco-us"],
  from: "2015-01",
  to: "2026-10",
  page: 1,
  perPage: 1,
});
assert.equal(tobaccoSeries.total, 141);

const chinaEthiopiaBeans = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ETH",
  flow: "import",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaEthiopiaBeans.total, 1);
assert.equal(chinaEthiopiaBeans.rows[0].product, "Soybeans");
assert.equal(chinaEthiopiaBeans.rows[0].category, "Food & agriculture");
assert.equal(chinaEthiopiaBeans.rows[0].quantityUnit, "kg");
assert.equal(chinaEthiopiaBeans.rows[0].quantity, 29407900);
assert.equal(chinaEthiopiaBeans.rows[0].netWeightKg, 29407900);
assert.equal(chinaEthiopiaBeans.rows[0].valueUsd, 17888199);

for (const code of ["1201", "150710", "150790", "2304"]) {
  const ethiopiaExport = queryTrade(db, {
    reporterIso3: "ETH",
    partnerIso3: "CHN",
    flow: "export",
    year: 2024,
    hsCodes: [code],
    page: 1,
    perPage: 5,
  });
  assert.equal(ethiopiaExport.total, 0, code);
}

for (const code of ["150710", "2304"]) {
  const chinaOther = queryTrade(db, {
    reporterIso3: "CHN",
    partnerIso3: "ETH",
    flow: "import",
    year: 2024,
    hsCodes: [code],
    page: 1,
    perPage: 5,
  });
  assert.equal(chinaOther.total, 0, code);
}

const tanzaniaBeans = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaBeans.total, 1);
assert.equal(tanzaniaBeans.rows[0].valueUsd, 56452);
assert.equal(tanzaniaBeans.rows[0].quantity, null);
assert.equal(tanzaniaBeans.rows[0].netWeightKg, null);
assert.equal(tanzaniaBeans.rows[0].quantityUnit, null);

const chinaTanzaniaBeans = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "TZA",
  flow: "import",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaTanzaniaBeans.total, 1);
assert.equal(chinaTanzaniaBeans.rows[0].quantity, 1691080);
assert.equal(chinaTanzaniaBeans.rows[0].valueUsd, 1041863);
assert.notEqual(chinaTanzaniaBeans.rows[0].valueUsd, tanzaniaBeans.rows[0].valueUsd);

const tanzaniaBeans2023 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2023,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaBeans2023.total, 1);
assert.equal(tanzaniaBeans2023.rows[0].valueUsd, 18024495.05);
assert.equal(tanzaniaBeans2023.rows[0].quantity, null);
assert.notEqual(tanzaniaBeans2023.rows[0].valueUsd, tanzaniaBeans.rows[0].valueUsd);

const chinaTanzania2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "TZA",
  flow: "import",
  year: 2023,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaTanzania2023.total, 1);
assert.equal(chinaTanzania2023.rows[0].valueUsd, 41914769);
assert.equal(chinaTanzania2023.rows[0].netWeightKg, 69740044);
assert.notEqual(chinaTanzania2023.rows[0].valueUsd, tanzaniaBeans2023.rows[0].valueUsd);

const indiaMeal = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["2304"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaMeal.total, 1);
assert.equal(indiaMeal.rows[0].product, "Soybean oilcake");
assert.equal(indiaMeal.rows[0].quantity, 76492900);
assert.ok(Math.abs(indiaMeal.rows[0].valueUsd - 34345549.151) < 0.01, indiaMeal.rows[0].valueUsd);

const kenyaMeal = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["2304"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaMeal.total, 1);
assert.equal(kenyaMeal.rows[0].quantity, 47950900);
assert.ok(Math.abs(kenyaMeal.rows[0].valueUsd - 26436235.141) < 0.01, kenyaMeal.rows[0].valueUsd);
assert.notEqual(kenyaMeal.rows[0].valueUsd, indiaMeal.rows[0].valueUsd);

const beninBeans = queryTrade(db, {
  reporterIso3: "BEN",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
const beninCrude = queryTrade(db, {
  reporterIso3: "BEN",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["150710"],
  page: 1,
  perPage: 5,
});
const beninMeal = queryTrade(db, {
  reporterIso3: "BEN",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["2304"],
  page: 1,
  perPage: 5,
});
const beninOther = queryTrade(db, {
  reporterIso3: "BEN",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["150790"],
  page: 1,
  perPage: 5,
});
assert.equal(beninBeans.total, 1);
assert.equal(beninCrude.rows[0].product, "Soybean oil, crude");
assert.equal(beninMeal.rows[0].product, "Soybean oilcake");
assert.equal(beninOther.total, 0);
assert.ok(Math.abs(beninBeans.rows[0].valueUsd - 19130706.239) < 0.01, beninBeans.rows[0].valueUsd);
assert.ok(Math.abs(beninCrude.rows[0].valueUsd - 3752371.739) < 0.01, beninCrude.rows[0].valueUsd);
assert.equal(beninCrude.rows[0].quantity, 4256130);
assert.ok(Math.abs(beninMeal.rows[0].valueUsd - 4738921.184) < 0.01, beninMeal.rows[0].valueUsd);
assert.notEqual(beninBeans.rows[0].valueUsd, beninCrude.rows[0].valueUsd);
assert.notEqual(beninCrude.rows[0].valueUsd, beninMeal.rows[0].valueUsd);

const togoCrude = queryTrade(db, {
  reporterIso3: "TGO",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["150710"],
  page: 1,
  perPage: 5,
});
const togoOther = queryTrade(db, {
  reporterIso3: "TGO",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["150790"],
  page: 1,
  perPage: 5,
});
assert.equal(togoCrude.total, 1);
assert.equal(togoOther.rows[0].product, "Soybean oil, other");
assert.equal(togoCrude.rows[0].quantity, 12580800);
assert.equal(togoOther.rows[0].quantity, 1739850);
assert.ok(Math.abs(togoCrude.rows[0].valueUsd - 11402237.636) < 0.01, togoCrude.rows[0].valueUsd);
assert.ok(Math.abs(togoOther.rows[0].valueUsd - 1152889.501) < 0.01, togoOther.rows[0].valueUsd);
assert.notEqual(togoCrude.rows[0].valueUsd, togoOther.rows[0].valueUsd);

const indiaTogoCrude = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TGO",
  flow: "import",
  year: 2024,
  hsCodes: ["150710"],
  page: 1,
  perPage: 5,
});
const indiaTogoOther = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TGO",
  flow: "import",
  year: 2024,
  hsCodes: ["150790"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaTogoCrude.total, 1);
assert.equal(indiaTogoOther.total, 0);
assert.equal(indiaTogoCrude.rows[0].quantity, 17687900);
assert.ok(Math.abs(indiaTogoCrude.rows[0].valueUsd - 17091949.731) < 0.01, indiaTogoCrude.rows[0].valueUsd);
assert.notEqual(indiaTogoCrude.rows[0].valueUsd, togoCrude.rows[0].valueUsd);

const togoBeans = queryTrade(db, {
  reporterIso3: "TGO",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
const indiaTogoBeans = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TGO",
  flow: "import",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(togoBeans.total, 1);
assert.ok(Math.abs(togoBeans.rows[0].valueUsd - 7822303.764) < 0.01, togoBeans.rows[0].valueUsd);
assert.ok(Math.abs(indiaTogoBeans.rows[0].valueUsd - 124416808.39) < 0.01, indiaTogoBeans.rows[0].valueUsd);
assert.notEqual(togoBeans.rows[0].valueUsd, togoCrude.rows[0].valueUsd);
assert.notEqual(indiaTogoBeans.rows[0].valueUsd, indiaTogoCrude.rows[0].valueUsd);

const nigeriaBeans = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "PAK",
  flow: "export",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
const pakistanBeans = queryTrade(db, {
  reporterIso3: "PAK",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
const nigeriaMeal = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "PAK",
  flow: "export",
  year: 2024,
  hsCodes: ["2304"],
  page: 1,
  perPage: 5,
});
const pakistanMeal = queryTrade(db, {
  reporterIso3: "PAK",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["2304"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaBeans.total, 1);
assert.equal(nigeriaBeans.rows[0].quantity, 239460150);
assert.ok(Math.abs(nigeriaBeans.rows[0].valueUsd - 55437357.666) < 0.01, nigeriaBeans.rows[0].valueUsd);
assert.equal(pakistanBeans.rows[0].quantity, 257566193);
assert.ok(Math.abs(pakistanBeans.rows[0].valueUsd - 143191037.503) < 0.01, pakistanBeans.rows[0].valueUsd);
assert.notEqual(pakistanBeans.rows[0].valueUsd, nigeriaBeans.rows[0].valueUsd);
assert.equal(nigeriaMeal.total, 0);
assert.equal(pakistanMeal.total, 1);
assert.equal(pakistanMeal.rows[0].quantity, 117640333);
assert.ok(Math.abs(pakistanMeal.rows[0].valueUsd - 64698360.233) < 0.01, pakistanMeal.rows[0].valueUsd);
assert.notEqual(pakistanMeal.rows[0].valueUsd, pakistanBeans.rows[0].valueUsd);

const indiaNigeria = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaNigeria.total, 0);
const nigeriaIndia = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaIndia.total, 1);
assert.equal(nigeriaIndia.rows[0].quantity, 190883749);
assert.ok(Math.abs(nigeriaIndia.rows[0].valueUsd - 47796300.747) < 0.01, nigeriaIndia.rows[0].valueUsd);

const ghanaBeans = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "IND",
  flow: "export",
  year: 2023,
  hsCodes: ["1201"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaBeans.total, 1);
assert.equal(ghanaBeans.rows[0].quantity, 14650861.5);
assert.equal(ghanaBeans.rows[0].netWeightKg, 20989756.5);
assert.notEqual(ghanaBeans.rows[0].quantity, ghanaBeans.rows[0].netWeightKg);
assert.ok(Math.abs(ghanaBeans.rows[0].valueUsd - 4472603.311) < 0.01, ghanaBeans.rows[0].valueUsd);

const turkeyCrude = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DZA",
  flow: "export",
  year: 2024,
  hsCodes: ["150710"],
  page: 1,
  perPage: 5,
});
const algeriaCrude = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["150710"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyCrude.total, 1);
assert.equal(turkeyCrude.rows[0].quantity, 232710700);
assert.equal(turkeyCrude.rows[0].valueUsd, 208713882);
assert.equal(algeriaCrude.total, 1);
assert.equal(algeriaCrude.rows[0].quantity, null);
assert.equal(algeriaCrude.rows[0].netWeightKg, null);
assert.equal(algeriaCrude.rows[0].quantityUnit, null);
assert.equal(algeriaCrude.rows[0].valueUsd, 249751733);
assert.notEqual(algeriaCrude.rows[0].valueUsd, turkeyCrude.rows[0].valueUsd);

const turkeyCrude2025 = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DZA",
  flow: "export",
  year: 2025,
  hsCodes: ["150710"],
  page: 1,
  perPage: 5,
});
const algeriaCrude2025 = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "TUR",
  flow: "import",
  year: 2025,
  hsCodes: ["150710"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyCrude2025.total, 1);
assert.equal(turkeyCrude2025.rows[0].quantity, null);
assert.equal(turkeyCrude2025.rows[0].netWeightKg, 251251881);
assert.equal(turkeyCrude2025.rows[0].valueUsd, 262563242);
assert.notEqual(turkeyCrude2025.rows[0].valueUsd, turkeyCrude.rows[0].valueUsd);
assert.equal(algeriaCrude2025.total, 0);

const soybeanPrice = queryPrices(db, {
  codes: ["soybeans"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
const soybeanOilPrice = queryPrices(db, {
  codes: ["soybean-oil"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
const soybeanMealPrice = queryPrices(db, {
  codes: ["soybean-meal"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(soybeanPrice.total, 1);
assert.equal(soybeanPrice.rows[0].priceUsd, 515);
assert.equal(soybeanPrice.rows[0].unit, "USD/mt");
assert.equal(soybeanPrice.rows[0].relatedHs, "1201");
assert.equal(soybeanOilPrice.rows[0].priceUsd, 1546);
assert.equal(soybeanOilPrice.rows[0].relatedHs, "150710");
assert.equal(soybeanMealPrice.rows[0].priceUsd, 453);
assert.equal(soybeanMealPrice.rows[0].relatedHs, "2304");
assert.equal(soybeanMealPrice.rows[0].name, "Soybean meal");
assert.notEqual(soybeanPrice.rows[0].priceUsd, soybeanOilPrice.rows[0].priceUsd);
assert.notEqual(soybeanOilPrice.rows[0].priceUsd, soybeanMealPrice.rows[0].priceUsd);

const soybeanJanuary = queryPrices(db, {
  codes: ["soybeans", "soybean-oil", "soybean-meal"],
  from: "2015-01",
  to: "2015-01",
  page: 1,
  perPage: 5,
});
assert.equal(soybeanJanuary.total, 3);
const januaryByCode = new Map(soybeanJanuary.rows.map((row) => [row.seriesCode, row.priceUsd]));
assert.equal(januaryByCode.get("soybeans"), 433);
assert.equal(januaryByCode.get("soybean-oil"), 797);
assert.equal(januaryByCode.get("soybean-meal"), 443);

for (const code of ["soybeans", "soybean-oil", "soybean-meal"]) {
  const series = queryPrices(db, { codes: [code], from: "2015-01", to: "2026-10", page: 1, perPage: 1 });
  assert.equal(series.total, 142, code);
}

const soyCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('1201', '150710', '150790', '2304')
  GROUP BY hs_code, year
`).all();
const soyCount = new Map(soyCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(soyCount.get("1201:2023"), 207);
assert.equal(soyCount.get("1201:2024"), 167);
assert.equal(soyCount.get("1201:2025"), 122);
assert.equal(soyCount.get("150710:2023"), 56);
assert.equal(soyCount.get("150710:2024"), 53);
assert.equal(soyCount.get("150710:2025"), 47);
assert.equal(soyCount.get("150790:2023"), 114);
assert.equal(soyCount.get("150790:2024"), 97);
assert.equal(soyCount.get("150790:2025"), 93);
assert.equal(soyCount.get("2304:2023"), 99);
assert.equal(soyCount.get("2304:2024"), 82);
assert.equal(soyCount.get("2304:2025"), 73);

const coconutPrice = queryPrices(db, {
  codes: ["coconut-oil"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
const palmKernelPrice = queryPrices(db, {
  codes: ["palm-kernel-oil"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(coconutPrice.total, 1);
assert.equal(coconutPrice.rows[0].priceUsd, 2029);
assert.equal(coconutPrice.rows[0].unit, "USD/mt");
assert.equal(coconutPrice.rows[0].relatedHs, null);
assert.equal(coconutPrice.rows[0].name, "Coconut oil");
assert.equal(palmKernelPrice.total, 1);
assert.equal(palmKernelPrice.rows[0].priceUsd, 2287);
assert.equal(palmKernelPrice.rows[0].unit, "USD/mt");
assert.equal(palmKernelPrice.rows[0].relatedHs, null);
assert.equal(palmKernelPrice.rows[0].name, "Palm kernel oil");
assert.notEqual(coconutPrice.rows[0].priceUsd, palmKernelPrice.rows[0].priceUsd);

const kernelJanuary = queryPrices(db, {
  codes: ["coconut-oil", "palm-kernel-oil"],
  from: "2015-01",
  to: "2015-01",
  page: 1,
  perPage: 5,
});
assert.equal(kernelJanuary.total, 2);
const kernelJanuaryByCode = new Map(kernelJanuary.rows.map((row) => [row.seriesCode, row.priceUsd]));
assert.equal(kernelJanuaryByCode.get("coconut-oil"), 1146);
assert.equal(kernelJanuaryByCode.get("palm-kernel-oil"), 1010);

for (const code of ["coconut-oil", "palm-kernel-oil"]) {
  const series = queryPrices(db, { codes: [code], from: "2015-01", to: "2026-10", page: 1, perPage: 1 });
  assert.equal(series.total, 142, code);
}

const indonesiaKernel = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["151329"],
  page: 1,
  perPage: 5,
});
const egyptKernel = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IDN",
  flow: "import",
  year: 2024,
  hsCodes: ["151329"],
  page: 1,
  perPage: 5,
});
const indonesiaCrudeToEgypt = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["151311"],
  page: 1,
  perPage: 5,
});
assert.equal(indonesiaKernel.total, 1);
assert.equal(indonesiaKernel.rows[0].product, "Palm kernel or babassu oil, other");
assert.equal(indonesiaKernel.rows[0].quantityUnit, "kg");
assert.equal(indonesiaKernel.rows[0].valueUsd, 45987610.43);
assert.equal(indonesiaKernel.rows[0].quantity, 38591931);
assert.equal(indonesiaKernel.rows[0].netWeightKg, 38591931);
assert.equal(egyptKernel.total, 1);
assert.equal(egyptKernel.rows[0].valueUsd, 37382613.582);
assert.equal(egyptKernel.rows[0].quantity, null);
assert.equal(egyptKernel.rows[0].netWeightKg, null);
assert.notEqual(egyptKernel.rows[0].valueUsd, indonesiaKernel.rows[0].valueUsd);
assert.equal(indonesiaCrudeToEgypt.total, 0);

const malaysiaCrudeKernel = queryTrade(db, {
  reporterIso3: "MYS",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["151321"],
  page: 1,
  perPage: 5,
});
const kenyaCrudeKernel = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "MYS",
  flow: "import",
  year: 2024,
  hsCodes: ["151321"],
  page: 1,
  perPage: 5,
});
const kenyaCrudeCoconut = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "MYS",
  flow: "import",
  year: 2024,
  hsCodes: ["151311"],
  page: 1,
  perPage: 5,
});
assert.equal(malaysiaCrudeKernel.total, 1);
assert.equal(malaysiaCrudeKernel.rows[0].product, "Palm kernel or babassu oil, crude");
assert.equal(malaysiaCrudeKernel.rows[0].valueUsd, 18578157.388);
assert.equal(malaysiaCrudeKernel.rows[0].quantity, 14521910);
assert.equal(kenyaCrudeKernel.total, 1);
assert.equal(kenyaCrudeKernel.rows[0].valueUsd, 14847333.416);
assert.equal(kenyaCrudeKernel.rows[0].quantity, 11509100);
assert.equal(kenyaCrudeKernel.rows[0].netWeightKg, 11509100);
assert.notEqual(kenyaCrudeKernel.rows[0].valueUsd, malaysiaCrudeKernel.rows[0].valueUsd);
assert.notEqual(kenyaCrudeKernel.rows[0].quantity, malaysiaCrudeKernel.rows[0].quantity);
assert.equal(kenyaCrudeCoconut.total, 0);

const indonesiaCoconut = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "TUN",
  flow: "export",
  year: 2024,
  hsCodes: ["151319"],
  page: 1,
  perPage: 5,
});
const tunisiaCoconut = queryTrade(db, {
  reporterIso3: "TUN",
  partnerIso3: "IDN",
  flow: "import",
  year: 2024,
  hsCodes: ["151319"],
  page: 1,
  perPage: 5,
});
assert.equal(indonesiaCoconut.total, 1);
assert.equal(indonesiaCoconut.rows[0].product, "Coconut oil, other");
assert.equal(indonesiaCoconut.rows[0].valueUsd, 8235646.47);
assert.equal(indonesiaCoconut.rows[0].quantity, 6494900);
assert.equal(tunisiaCoconut.total, 1);
assert.equal(tunisiaCoconut.rows[0].valueUsd, 8366293.978);
assert.equal(tunisiaCoconut.rows[0].quantity, null);
assert.equal(tunisiaCoconut.rows[0].netWeightKg, null);
assert.notEqual(tunisiaCoconut.rows[0].valueUsd, indonesiaCoconut.rows[0].valueUsd);

const ivoryKernel = queryTrade(db, {
  reporterIso3: "CIV",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["151321"],
  page: 1,
  perPage: 5,
});
const indiaKernel = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "CIV",
  flow: "import",
  year: 2024,
  hsCodes: ["151321"],
  page: 1,
  perPage: 5,
});
assert.equal(ivoryKernel.total, 1);
assert.equal(ivoryKernel.rows[0].valueUsd, 111138.526);
assert.equal(ivoryKernel.rows[0].quantity, 176880);
assert.equal(indiaKernel.total, 1);
assert.equal(indiaKernel.rows[0].valueUsd, 126932.482);
assert.equal(indiaKernel.rows[0].quantity, 110880);
assert.notEqual(indiaKernel.rows[0].valueUsd, ivoryKernel.rows[0].valueUsd);

const ghanaKernel = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "MYS",
  flow: "import",
  year: 2023,
  hsCodes: ["151329"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaKernel.total, 1);
assert.equal(ghanaKernel.rows[0].quantity, 705779.59);
assert.equal(ghanaKernel.rows[0].netWeightKg, 1280380);
assert.notEqual(ghanaKernel.rows[0].quantity, ghanaKernel.rows[0].netWeightKg);
assert.equal(ghanaKernel.rows[0].valueUsd, 1911852.3);

const oilCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('151311', '151319', '151321', '151329')
  GROUP BY hs_code, year
`).all();
const oilCount = new Map(oilCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(oilCount.get("151311:2023"), 133);
assert.equal(oilCount.get("151311:2024"), 107);
assert.equal(oilCount.get("151311:2025"), 108);
assert.equal(oilCount.get("151319:2023"), 208);
assert.equal(oilCount.get("151319:2024"), 177);
assert.equal(oilCount.get("151319:2025"), 166);
assert.equal(oilCount.get("151321:2023"), 42);
assert.equal(oilCount.get("151321:2024"), 41);
assert.equal(oilCount.get("151321:2025"), 41);
assert.equal(oilCount.get("151329:2023"), 74);
assert.equal(oilCount.get("151329:2024"), 62);
assert.equal(oilCount.get("151329:2025"), 58);

const groundnutOilPrice = queryPrices(db, {
  codes: ["groundnut-oil"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(groundnutOilPrice.total, 1);
assert.equal(groundnutOilPrice.rows[0].priceUsd, 1850);
assert.equal(groundnutOilPrice.rows[0].unit, "USD/mt");
assert.equal(groundnutOilPrice.rows[0].relatedHs, null);
assert.equal(groundnutOilPrice.rows[0].name, "Groundnut oil");
const groundnutNutPrice = queryPrices(db, {
  codes: ["groundnuts"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(groundnutNutPrice.rows[0].priceUsd, 1600);
assert.notEqual(groundnutOilPrice.rows[0].priceUsd, groundnutNutPrice.rows[0].priceUsd);
assert.equal(groundnutNutPrice.rows[0].relatedHs, "1202");

const groundnutOilBreaks = queryPrices(db, {
  codes: ["groundnut-oil"],
  from: "2015-01",
  to: "2025-01",
  page: 1,
  perPage: 200,
});
const groundnutOilByPeriod = new Map(groundnutOilBreaks.rows.map((row) => [row.period, row.priceUsd]));
assert.equal(groundnutOilByPeriod.get("2015-01"), 1350);
assert.equal(groundnutOilByPeriod.get("2020-11"), 1879);
assert.equal(groundnutOilByPeriod.get("2020-12"), 1977);
assert.equal(groundnutOilByPeriod.get("2025-01"), 1661);
assert.equal(queryPrices(db, {
  codes: ["groundnut-oil"],
  from: "2015-01",
  to: "2026-10",
  page: 1,
  perPage: 1,
}).total, 142);

const senegalCrude = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const chinaSenegalCrude = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "SEN",
  flow: "import",
  year: 2024,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const senegalOther = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["150890"],
  page: 1,
  perPage: 5,
});
const chinaSenegalOther = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "SEN",
  flow: "import",
  year: 2024,
  hsCodes: ["150890"],
  page: 1,
  perPage: 5,
});
assert.equal(senegalCrude.total, 1);
assert.equal(senegalCrude.rows[0].product, "Groundnut oil, crude");
assert.equal(senegalCrude.rows[0].quantityUnit, "kg");
assert.equal(senegalCrude.rows[0].valueUsd, 3606399.607);
assert.equal(senegalCrude.rows[0].quantity, 2077040);
assert.equal(senegalCrude.rows[0].netWeightKg, 2077040);
assert.equal(chinaSenegalCrude.total, 1);
assert.equal(chinaSenegalCrude.rows[0].valueUsd, 1257401);
assert.equal(chinaSenegalCrude.rows[0].quantity, 835760);
assert.notEqual(chinaSenegalCrude.rows[0].valueUsd, senegalCrude.rows[0].valueUsd);
assert.notEqual(chinaSenegalCrude.rows[0].quantity, senegalCrude.rows[0].quantity);
assert.equal(senegalOther.total, 1);
assert.equal(senegalOther.rows[0].product, "Groundnut oil, other");
assert.equal(senegalOther.rows[0].valueUsd, 122853.425);
assert.equal(senegalOther.rows[0].quantity, 87900);
assert.notEqual(senegalOther.rows[0].valueUsd, senegalCrude.rows[0].valueUsd);
assert.equal(chinaSenegalOther.total, 0);

const nigeriaGroundnut = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const chinaNigeriaCrude = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const nigeriaGroundnut2023 = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2023,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const chinaNigeriaCrude2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2023,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaGroundnut.total, 0);
assert.equal(chinaNigeriaCrude.total, 1);
assert.equal(chinaNigeriaCrude.rows[0].valueUsd, 4573832);
assert.equal(chinaNigeriaCrude.rows[0].quantity, 2712444);
assert.equal(chinaNigeriaCrude.rows[0].netWeightKg, 2712444);
assert.equal(nigeriaGroundnut2023.total, 1);
assert.equal(nigeriaGroundnut2023.rows[0].valueUsd, 4129332.938);
assert.equal(nigeriaGroundnut2023.rows[0].quantity, 1942710);
assert.equal(chinaNigeriaCrude2023.total, 1);
assert.equal(chinaNigeriaCrude2023.rows[0].valueUsd, 1839897);
assert.equal(chinaNigeriaCrude2023.rows[0].quantity, 1080760);
assert.notEqual(chinaNigeriaCrude2023.rows[0].valueUsd, nigeriaGroundnut2023.rows[0].valueUsd);

const sudanCake = queryTrade(db, {
  reporterIso3: "SDN",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2305"],
  page: 1,
  perPage: 5,
});
const chinaSudanCake = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "SDN",
  flow: "import",
  year: 2024,
  hsCodes: ["2305"],
  page: 1,
  perPage: 5,
});
const chinaSudanCrude2024 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "SDN",
  flow: "import",
  year: 2024,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const chinaSudanCake2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "SDN",
  flow: "import",
  year: 2023,
  hsCodes: ["2305"],
  page: 1,
  perPage: 5,
});
const chinaSudanCrude2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "SDN",
  flow: "import",
  year: 2023,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const sudanCrude2023 = queryTrade(db, {
  reporterIso3: "SDN",
  partnerIso3: "CHN",
  flow: "export",
  year: 2023,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
assert.equal(sudanCake.total, 0);
assert.equal(chinaSudanCake.total, 1);
assert.equal(chinaSudanCake.rows[0].product, "Groundnut oilcake");
assert.equal(chinaSudanCake.rows[0].valueUsd, 18282351);
assert.equal(chinaSudanCake.rows[0].quantity, 35174830);
assert.equal(chinaSudanCake.rows[0].netWeightKg, 35174830);
assert.equal(chinaSudanCrude2024.total, 0);
assert.equal(chinaSudanCake2023.total, 1);
assert.equal(chinaSudanCake2023.rows[0].valueUsd, 48310496);
assert.equal(chinaSudanCake2023.rows[0].quantity, 79445370);
assert.equal(chinaSudanCrude2023.total, 1);
assert.equal(chinaSudanCrude2023.rows[0].valueUsd, 18734908);
assert.equal(chinaSudanCrude2023.rows[0].quantity, 8773390);
assert.notEqual(chinaSudanCake2023.rows[0].valueUsd, chinaSudanCrude2023.rows[0].valueUsd);
assert.equal(sudanCrude2023.total, 0);

const indiaKenyaCrude = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const indiaKenyaOther = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["150890"],
  page: 1,
  perPage: 5,
});
const indiaNigeriaOther = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "NGA",
  flow: "export",
  year: 2024,
  hsCodes: ["150890"],
  page: 1,
  perPage: 5,
});
const indiaNigeriaCrude = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "NGA",
  flow: "export",
  year: 2024,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaKenyaCrude.total, 1);
assert.equal(indiaKenyaCrude.rows[0].valueUsd, 62402.557);
assert.equal(indiaKenyaCrude.rows[0].quantity, 32432);
assert.equal(indiaKenyaOther.total, 1);
assert.equal(indiaKenyaOther.rows[0].valueUsd, 5919.464);
assert.equal(indiaKenyaOther.rows[0].quantity, 2863);
assert.notEqual(indiaKenyaOther.rows[0].valueUsd, indiaKenyaCrude.rows[0].valueUsd);
assert.equal(indiaNigeriaOther.total, 1);
assert.equal(indiaNigeriaOther.rows[0].valueUsd, 114164.475);
assert.equal(indiaNigeriaOther.rows[0].quantity, 46515);
assert.equal(indiaNigeriaCrude.total, 0);

const iraqOther = queryTrade(db, {
  reporterIso3: "IRQ",
  partnerIso3: "EGY",
  flow: "export",
  year: 2023,
  hsCodes: ["150890"],
  page: 1,
  perPage: 5,
});
const egyptIraqOther = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IRQ",
  flow: "import",
  year: 2023,
  hsCodes: ["150890"],
  page: 1,
  perPage: 5,
});
assert.equal(iraqOther.total, 1);
assert.equal(iraqOther.rows[0].valueUsd, 33000000);
assert.equal(iraqOther.rows[0].quantity, null);
assert.equal(iraqOther.rows[0].netWeightKg, 30000000);
assert.equal(egyptIraqOther.total, 0);

const ghanaOther = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "IND",
  flow: "import",
  year: 2023,
  hsCodes: ["150890"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaOther.total, 1);
assert.equal(ghanaOther.rows[0].valueUsd, 3994.766);
assert.equal(ghanaOther.rows[0].quantity, 410);
assert.equal(ghanaOther.rows[0].netWeightKg, 1536.8);
assert.notEqual(ghanaOther.rows[0].quantity, ghanaOther.rows[0].netWeightKg);

const maliCrude = queryTrade(db, {
  reporterIso3: "MLI",
  partnerIso3: "CHN",
  flow: "export",
  year: 2023,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
const chinaMaliCrude = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MLI",
  flow: "import",
  year: 2023,
  hsCodes: ["150810"],
  page: 1,
  perPage: 5,
});
assert.equal(maliCrude.total, 1);
assert.equal(maliCrude.rows[0].valueUsd, 428386.106);
assert.equal(maliCrude.rows[0].quantity, 218260);
assert.equal(chinaMaliCrude.total, 1);
assert.equal(chinaMaliCrude.rows[0].valueUsd, 110);
assert.equal(chinaMaliCrude.rows[0].quantity, null);
assert.equal(chinaMaliCrude.rows[0].netWeightKg, null);
assert.notEqual(chinaMaliCrude.rows[0].valueUsd, maliCrude.rows[0].valueUsd);

const groundnutCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('150810', '150890', '2305')
  GROUP BY hs_code, year
`).all();
const groundnutCount = new Map(groundnutCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(groundnutCount.get("150810:2023"), 29);
assert.equal(groundnutCount.get("150810:2024"), 27);
assert.equal(groundnutCount.get("150810:2025"), 27);
assert.equal(groundnutCount.get("150890:2023"), 81);
assert.equal(groundnutCount.get("150890:2024"), 70);
assert.equal(groundnutCount.get("150890:2025"), 62);
assert.equal(groundnutCount.get("2305:2023"), 11);
assert.equal(groundnutCount.get("2305:2024"), 7);
assert.equal(groundnutCount.get("2305:2025"), 5);

for (const code of ["710210", "710221", "710231", "710239", "2504", "2614", "261510", "261590", "240110", "240120", "150790", "151311", "151319", "151321", "151329", "150810", "150890", "2305", "020130", "020230", "020712", "020714", "020410", "020421", "020442", "020450", "230120", "150420", "150410", "030616", "030617", "160521", "160529", "151211", "151219", "271012", "271019", "1101", "740400", "740200", "010229", "010410", "010420", "280920", "250300", "280700", "281410", "281420", "310540", "310520", "310551", "310559", "310560", "310590", "310221", "310230", "310430", "090411", "090412", "090510", "090520", "090611", "090619", "090620", "090710", "090720", "090811", "090812", "091011", "091012", "091030", "090821", "090822", "090831", "090832", "091020", "090421", "090422", "090921", "090922", "090931", "090932", "090961", "090962"]) {
  const quote = queryPrices(db, { hsCode: code, from: "2015-01", to: "2026-10", page: 1, perPage: 5 });
  assert.equal(quote.total, 0, code);
}

for (const code of ["720260", "750110", "750220", "800120", "790112", "790120", "780191", "780199", "710229", "710421", "710429", "710510", "3801", "2823", "320611", "8108", "240130", "2402", "2403", "1508", "1507", "120110", "120190", "1513", "0201", "0202", "0207", "020120", "020220", "020610", "020711", "020713", "160232", "160250", "0204", "010221", "010231", "010239", "0102", "0104", "020422", "020423", "020430", "020441", "020443", "2301", "230110", "1504", "150430", "0306", "1605", "030635", "030636", "030695", "1512", "151221", "151229", "2710", "271020", "1102", "1103", "1901", "110100", "7404", "740312", "7402", "740313", "740319", "2809", "280910", "2503", "2807", "280200", "2814", "3105", "310510", "3102", "3104", "3101", "310229", "310240", "310250", "310260", "310280", "310290", "310319", "310390", "310490", "0904", "0905", "0906", "0907", "0908", "0909", "0910", "091091", "091099", "070960"]) {
  const product = db.prepare("SELECT hs_code FROM products WHERE hs_code = ?").get(code);
  assert.equal(product, undefined, code);
}

const beefPrice = queryPrices(db, {
  codes: ["beef"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
const chickenPrice = queryPrices(db, {
  codes: ["chicken"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(beefPrice.total, 1);
assert.equal(beefPrice.rows[0].priceUsd, 6.83);
assert.equal(beefPrice.rows[0].unit, "USD/kg");
assert.equal(beefPrice.rows[0].relatedHs, null);
assert.equal(beefPrice.rows[0].name, "Beef");
assert.equal(chickenPrice.total, 1);
assert.equal(chickenPrice.rows[0].priceUsd, 1.84);
assert.equal(chickenPrice.rows[0].unit, "USD/kg");
assert.equal(chickenPrice.rows[0].relatedHs, null);
assert.equal(chickenPrice.rows[0].name, "Chicken");
assert.notEqual(beefPrice.rows[0].priceUsd, chickenPrice.rows[0].priceUsd);

const beefNovember = queryPrices(db, {
  codes: ["beef"],
  from: "2026-11",
  to: "2026-11",
  page: 1,
  perPage: 5,
});
const chickenNovember = queryPrices(db, {
  codes: ["chicken"],
  from: "2026-11",
  to: "2026-11",
  page: 1,
  perPage: 5,
});
assert.equal(beefNovember.rows[0].priceUsd, 7.02);
assert.equal(chickenNovember.rows[0].priceUsd, 1.69);
assert.notEqual(beefNovember.rows[0].priceUsd, beefPrice.rows[0].priceUsd);

const beefBreaks = queryPrices(db, {
  codes: ["beef"],
  from: "2015-01",
  to: "2024-01",
  page: 1,
  perPage: 200,
});
const beefByPeriod = new Map(beefBreaks.rows.map((row) => [row.period, row.priceUsd]));
assert.equal(beefByPeriod.get("2015-01"), 5.3);
assert.equal(beefByPeriod.get("2021-08"), 5.61);
assert.equal(beefByPeriod.get("2021-09"), 5.77);
assert.equal(beefByPeriod.get("2024-01"), 5);
const chickenBreaks = queryPrices(db, {
  codes: ["chicken"],
  from: "2015-01",
  to: "2021-09",
  page: 1,
  perPage: 200,
});
const chickenByPeriod = new Map(chickenBreaks.rows.map((row) => [row.period, row.priceUsd]));
assert.equal(chickenByPeriod.get("2015-01"), 2.22);
assert.equal(chickenByPeriod.get("2021-08"), 2.38);
assert.equal(chickenByPeriod.get("2021-09"), 1.83);
assert.equal(queryPrices(db, {
  codes: ["beef"],
  from: "2015-01",
  to: "2026-10",
  page: 1,
  perPage: 1,
}).total, 142);
assert.equal(queryPrices(db, {
  codes: ["chicken"],
  from: "2015-01",
  to: "2026-11",
  page: 1,
  perPage: 1,
}).total, 143);

const indiaEgyptFrozen = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const egyptIndiaFrozen = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const indiaEgyptFresh = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
const egyptIndiaFresh = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaEgyptFrozen.total, 1);
assert.equal(indiaEgyptFrozen.rows[0].product, "Bovine meat, boneless, frozen");
assert.equal(indiaEgyptFrozen.rows[0].category, "Food & agriculture");
assert.equal(indiaEgyptFrozen.rows[0].quantityUnit, "kg");
assert.equal(indiaEgyptFrozen.rows[0].valueUsd, 602393463.228);
assert.equal(indiaEgyptFrozen.rows[0].quantity, 190905100);
assert.equal(indiaEgyptFrozen.rows[0].netWeightKg, 190905100);
assert.equal(egyptIndiaFrozen.total, 1);
assert.equal(egyptIndiaFrozen.rows[0].valueUsd, 617490814.263);
assert.equal(egyptIndiaFrozen.rows[0].quantity, null);
assert.equal(egyptIndiaFrozen.rows[0].netWeightKg, null);
assert.notEqual(egyptIndiaFrozen.rows[0].valueUsd, indiaEgyptFrozen.rows[0].valueUsd);
assert.equal(indiaEgyptFresh.total, 1);
assert.equal(indiaEgyptFresh.rows[0].product, "Bovine meat, boneless, fresh or chilled");
assert.equal(indiaEgyptFresh.rows[0].valueUsd, 96102.128);
assert.equal(indiaEgyptFresh.rows[0].quantity, 28000);
assert.notEqual(indiaEgyptFresh.rows[0].valueUsd, indiaEgyptFrozen.rows[0].valueUsd);
assert.equal(egyptIndiaFresh.total, 1);
assert.equal(egyptIndiaFresh.rows[0].valueUsd, 2890597.894);
assert.equal(egyptIndiaFresh.rows[0].quantity, null);
assert.notEqual(egyptIndiaFresh.rows[0].valueUsd, indiaEgyptFresh.rows[0].valueUsd);

const indiaSenegalFrozen = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "SEN",
  flow: "export",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const senegalIndiaFrozen = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const indiaSenegalFresh = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "SEN",
  flow: "export",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSenegalFrozen.total, 1);
assert.equal(indiaSenegalFrozen.rows[0].valueUsd, 53652043.154);
assert.equal(indiaSenegalFrozen.rows[0].quantity, 16919330);
assert.equal(senegalIndiaFrozen.total, 1);
assert.equal(senegalIndiaFrozen.rows[0].valueUsd, 16993977.18);
assert.equal(senegalIndiaFrozen.rows[0].quantity, 14643900);
assert.notEqual(senegalIndiaFrozen.rows[0].valueUsd, indiaSenegalFrozen.rows[0].valueUsd);
assert.equal(indiaSenegalFresh.total, 0);

const southAfricaChinaFrozen = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaFrozen = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaFresh = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaFresh = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaChinaFrozen.total, 1);
assert.equal(southAfricaChinaFrozen.rows[0].valueUsd, 16762805.235);
assert.equal(southAfricaChinaFrozen.rows[0].quantity, 3319792.9);
assert.equal(chinaSouthAfricaFrozen.total, 1);
assert.equal(chinaSouthAfricaFrozen.rows[0].valueUsd, 14819281);
assert.equal(chinaSouthAfricaFrozen.rows[0].quantity, 2961947);
assert.notEqual(chinaSouthAfricaFrozen.rows[0].valueUsd, southAfricaChinaFrozen.rows[0].valueUsd);
assert.equal(southAfricaChinaFresh.total, 0);
assert.equal(chinaSouthAfricaFresh.total, 0);

const mauritiusFrozen = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const indiaMauritiusFrozen = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MUS",
  flow: "export",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritiusFrozen.total, 1);
assert.equal(mauritiusFrozen.rows[0].valueUsd, 11115807.763);
assert.equal(mauritiusFrozen.rows[0].quantity, 2486190);
assert.equal(mauritiusFrozen.rows[0].netWeightKg, 2622800);
assert.notEqual(mauritiusFrozen.rows[0].quantity, mauritiusFrozen.rows[0].netWeightKg);
assert.equal(indiaMauritiusFrozen.total, 1);
assert.equal(indiaMauritiusFrozen.rows[0].valueUsd, 13517629.71);
assert.equal(indiaMauritiusFrozen.rows[0].quantity, 3457778);
assert.notEqual(indiaMauritiusFrozen.rows[0].valueUsd, mauritiusFrozen.rows[0].valueUsd);

const southAfricaUaeFresh = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
const uaeSouthAfricaFresh = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
const southAfricaUaeFrozen = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const uaeSouthAfricaFrozen = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaUaeFresh.total, 1);
assert.equal(southAfricaUaeFresh.rows[0].valueUsd, 27701791.204);
assert.equal(southAfricaUaeFresh.rows[0].quantity, 4146956.71);
assert.equal(uaeSouthAfricaFresh.total, 0);
assert.equal(southAfricaUaeFrozen.total, 1);
assert.equal(southAfricaUaeFrozen.rows[0].valueUsd, 7298239.1);
assert.equal(southAfricaUaeFrozen.rows[0].quantity, 1469694.22);
assert.notEqual(southAfricaUaeFrozen.rows[0].valueUsd, southAfricaUaeFresh.rows[0].valueUsd);
assert.equal(uaeSouthAfricaFrozen.total, 0);

const indiaAlgeriaFresh = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "DZA",
  flow: "export",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
const indiaAlgeriaFrozen = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "DZA",
  flow: "export",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const algeriaIndiaFresh = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["020130"],
  page: 1,
  perPage: 5,
});
const algeriaIndiaFrozen = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaAlgeriaFresh.total, 1);
assert.equal(indiaAlgeriaFresh.rows[0].valueUsd, 5490043.902);
assert.equal(indiaAlgeriaFresh.rows[0].quantity, 1358714);
assert.equal(indiaAlgeriaFrozen.total, 1);
assert.equal(indiaAlgeriaFrozen.rows[0].valueUsd, 11925938.736);
assert.equal(indiaAlgeriaFrozen.rows[0].quantity, 3672000);
assert.notEqual(indiaAlgeriaFrozen.rows[0].valueUsd, indiaAlgeriaFresh.rows[0].valueUsd);
assert.equal(algeriaIndiaFresh.total, 1);
assert.equal(algeriaIndiaFresh.rows[0].valueUsd, 7248420);
assert.equal(algeriaIndiaFresh.rows[0].quantity, null);
assert.equal(algeriaIndiaFrozen.total, 1);
assert.equal(algeriaIndiaFrozen.rows[0].valueUsd, 11134558);
assert.equal(algeriaIndiaFrozen.rows[0].quantity, null);
assert.notEqual(algeriaIndiaFrozen.rows[0].valueUsd, algeriaIndiaFresh.rows[0].valueUsd);
assert.notEqual(algeriaIndiaFrozen.rows[0].valueUsd, indiaAlgeriaFrozen.rows[0].valueUsd);

const indiaGabonFrozen = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "GAB",
  flow: "export",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
const gabonIndiaFrozen = queryTrade(db, {
  reporterIso3: "GAB",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["020230"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaGabonFrozen.total, 1);
assert.equal(indiaGabonFrozen.rows[0].valueUsd, 14807201.346);
assert.equal(indiaGabonFrozen.rows[0].quantity, 5865131);
assert.equal(gabonIndiaFrozen.total, 0);

const turkeyCongoWhole = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "COG",
  flow: "export",
  year: 2024,
  hsCodes: ["020712"],
  page: 1,
  perPage: 5,
});
const congoTurkeyWhole = queryTrade(db, {
  reporterIso3: "COG",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["020712"],
  page: 1,
  perPage: 5,
});
const turkeyCongoCuts = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "COG",
  flow: "export",
  year: 2024,
  hsCodes: ["020714"],
  page: 1,
  perPage: 5,
});
const congoTurkeyCuts = queryTrade(db, {
  reporterIso3: "COG",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["020714"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyCongoWhole.total, 1);
assert.equal(turkeyCongoWhole.rows[0].product, "Chickens, whole, frozen");
assert.equal(turkeyCongoWhole.rows[0].valueUsd, 15325403);
assert.equal(turkeyCongoWhole.rows[0].quantity, 16096176);
assert.equal(congoTurkeyWhole.total, 1);
assert.equal(congoTurkeyWhole.rows[0].valueUsd, 20360868.231);
assert.equal(congoTurkeyWhole.rows[0].quantity, 16749850.24);
assert.notEqual(congoTurkeyWhole.rows[0].valueUsd, turkeyCongoWhole.rows[0].valueUsd);
assert.equal(turkeyCongoCuts.total, 1);
assert.equal(turkeyCongoCuts.rows[0].product, "Chicken cuts and offal, frozen");
assert.equal(turkeyCongoCuts.rows[0].valueUsd, 505611);
assert.equal(turkeyCongoCuts.rows[0].quantity, 608770);
assert.notEqual(turkeyCongoCuts.rows[0].valueUsd, turkeyCongoWhole.rows[0].valueUsd);
assert.equal(congoTurkeyCuts.total, 1);
assert.equal(congoTurkeyCuts.rows[0].valueUsd, 796266.281);
assert.equal(congoTurkeyCuts.rows[0].quantity, 734711.8);
assert.notEqual(congoTurkeyCuts.rows[0].valueUsd, turkeyCongoCuts.rows[0].valueUsd);

const turkeyGhanaCuts = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["020714"],
  page: 1,
  perPage: 5,
});
const ghanaTurkeyCuts = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["020714"],
  page: 1,
  perPage: 5,
});
const turkeyGhanaWhole = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["020712"],
  page: 1,
  perPage: 5,
});
const ghanaTurkeyWhole = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["020712"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyGhanaCuts.total, 1);
assert.equal(turkeyGhanaCuts.rows[0].valueUsd, 5003673);
assert.equal(turkeyGhanaCuts.rows[0].quantity, 6793920);
assert.equal(ghanaTurkeyCuts.total, 1);
assert.equal(ghanaTurkeyCuts.rows[0].valueUsd, 4441385.224);
assert.equal(ghanaTurkeyCuts.rows[0].quantity, 6677815.32);
assert.equal(ghanaTurkeyCuts.rows[0].netWeightKg, 6784432.4);
assert.notEqual(ghanaTurkeyCuts.rows[0].quantity, ghanaTurkeyCuts.rows[0].netWeightKg);
assert.notEqual(ghanaTurkeyCuts.rows[0].valueUsd, turkeyGhanaCuts.rows[0].valueUsd);
assert.equal(turkeyGhanaWhole.total, 1);
assert.equal(turkeyGhanaWhole.rows[0].valueUsd, 1171527);
assert.equal(turkeyGhanaWhole.rows[0].quantity, 1153000);
assert.notEqual(turkeyGhanaWhole.rows[0].valueUsd, turkeyGhanaCuts.rows[0].valueUsd);
assert.equal(ghanaTurkeyWhole.total, 1);
assert.equal(ghanaTurkeyWhole.rows[0].valueUsd, 55246.373);
assert.equal(ghanaTurkeyWhole.rows[0].quantity, 55654);
assert.notEqual(ghanaTurkeyWhole.rows[0].valueUsd, turkeyGhanaWhole.rows[0].valueUsd);

const chinaAngolaCuts = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "AGO",
  flow: "export",
  year: 2024,
  hsCodes: ["020714"],
  page: 1,
  perPage: 5,
});
const angolaChinaCuts = queryTrade(db, {
  reporterIso3: "AGO",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["020714"],
  page: 1,
  perPage: 5,
});
const chinaAngolaWhole = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "AGO",
  flow: "export",
  year: 2024,
  hsCodes: ["020712"],
  page: 1,
  perPage: 5,
});
const angolaChinaWhole = queryTrade(db, {
  reporterIso3: "AGO",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["020712"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaAngolaCuts.total, 1);
assert.equal(chinaAngolaCuts.rows[0].valueUsd, 4631052);
assert.equal(chinaAngolaCuts.rows[0].quantity, 3485382);
assert.equal(angolaChinaCuts.total, 1);
assert.equal(angolaChinaCuts.rows[0].valueUsd, 3373681.42);
assert.equal(angolaChinaCuts.rows[0].quantity, null);
assert.equal(angolaChinaCuts.rows[0].netWeightKg, null);
assert.notEqual(angolaChinaCuts.rows[0].valueUsd, chinaAngolaCuts.rows[0].valueUsd);
assert.equal(chinaAngolaWhole.total, 1);
assert.equal(chinaAngolaWhole.rows[0].valueUsd, 272400);
assert.equal(chinaAngolaWhole.rows[0].quantity, 168000);
assert.notEqual(chinaAngolaWhole.rows[0].valueUsd, chinaAngolaCuts.rows[0].valueUsd);
assert.equal(angolaChinaWhole.total, 1);
assert.equal(angolaChinaWhole.rows[0].valueUsd, 28856.71);
assert.equal(angolaChinaWhole.rows[0].quantity, 24956.5);
assert.notEqual(angolaChinaWhole.rows[0].valueUsd, chinaAngolaWhole.rows[0].valueUsd);

const egyptPalestineWhole = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "PSE",
  flow: "export",
  year: 2024,
  hsCodes: ["020712"],
  page: 1,
  perPage: 5,
});
const palestineEgyptWhole = queryTrade(db, {
  reporterIso3: "PSE",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["020712"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptPalestineWhole.total, 1);
assert.equal(egyptPalestineWhole.rows[0].valueUsd, 2577108.263);
assert.equal(egyptPalestineWhole.rows[0].quantity, null);
assert.equal(egyptPalestineWhole.rows[0].netWeightKg, null);
assert.equal(palestineEgyptWhole.total, 0);

const ghanaChinaCuts2023 = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2023,
  hsCodes: ["020714"],
  page: 1,
  perPage: 5,
});
const chinaGhanaCuts2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GHA",
  flow: "export",
  year: 2023,
  hsCodes: ["020714"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaChinaCuts2023.total, 1);
assert.equal(ghanaChinaCuts2023.rows[0].valueUsd, 198381.798);
assert.equal(ghanaChinaCuts2023.rows[0].quantity, 172940.008);
assert.equal(ghanaChinaCuts2023.rows[0].netWeightKg, 226178.45);
assert.notEqual(ghanaChinaCuts2023.rows[0].quantity, ghanaChinaCuts2023.rows[0].netWeightKg);
assert.equal(chinaGhanaCuts2023.total, 1);
assert.equal(chinaGhanaCuts2023.rows[0].valueUsd, 855991);
assert.equal(chinaGhanaCuts2023.rows[0].quantity, 517724);
assert.notEqual(chinaGhanaCuts2023.rows[0].valueUsd, ghanaChinaCuts2023.rows[0].valueUsd);

const meatCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('020130', '020230', '020712', '020714')
  GROUP BY hs_code, year
`).all();
const meatCount = new Map(meatCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(meatCount.get("020130:2023"), 74);
assert.equal(meatCount.get("020130:2024"), 66);
assert.equal(meatCount.get("020130:2025"), 51);
assert.equal(meatCount.get("020230:2023"), 160);
assert.equal(meatCount.get("020230:2024"), 149);
assert.equal(meatCount.get("020230:2025"), 132);
assert.equal(meatCount.get("020712:2023"), 148);
assert.equal(meatCount.get("020712:2024"), 110);
assert.equal(meatCount.get("020712:2025"), 147);
assert.equal(meatCount.get("020714:2023"), 204);
assert.equal(meatCount.get("020714:2024"), 200);
assert.equal(meatCount.get("020714:2025"), 183);

const kenyaGoat = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
const uaeGoat = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "KEN",
  flow: "import",
  year: 2024,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaGoat.total, 1);
assert.equal(kenyaGoat.rows[0].product, "Goat meat");
assert.equal(kenyaGoat.rows[0].valueUsd, 70069179.081);
assert.equal(kenyaGoat.rows[0].quantity, 13250000);
assert.equal(kenyaGoat.rows[0].netWeightKg, 13250000);
assert.equal(kenyaGoat.rows[0].quantityUnit, "kg");
assert.equal(kenyaGoat.rows[0].quantityStatus, "reported");
assert.equal(uaeGoat.total, 0);

const kenyaGoat2023 = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
const uaeGoat2023 = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "KEN",
  flow: "import",
  year: 2023,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaGoat2023.rows[0].valueUsd, 61977216.348);
assert.equal(kenyaGoat2023.rows[0].netWeightKg, 12705590);
assert.equal(uaeGoat2023.total, 1);
assert.equal(uaeGoat2023.rows[0].valueUsd, 78566386.362);
assert.equal(uaeGoat2023.rows[0].netWeightKg, 13372100);
assert.notEqual(uaeGoat2023.rows[0].valueUsd, kenyaGoat2023.rows[0].valueUsd);
assert.notEqual(uaeGoat2023.rows[0].netWeightKg, kenyaGoat2023.rows[0].netWeightKg);

const kenyaLamb = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["020410"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaLamb.total, 1);
assert.equal(kenyaLamb.rows[0].product, "Lamb carcasses, fresh or chilled");
assert.equal(kenyaLamb.rows[0].valueUsd, 5816712.674);
assert.notEqual(kenyaLamb.rows[0].valueUsd, kenyaGoat.rows[0].valueUsd);

const saudiGoat = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "KEN",
  flow: "import",
  year: 2024,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
const kenyaSaudiGoat = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaSaudiGoat.rows[0].valueUsd, 14265242.377);
assert.equal(kenyaSaudiGoat.rows[0].netWeightKg, 3326650);
assert.equal(saudiGoat.rows[0].valueUsd, 13478088.463);
assert.equal(saudiGoat.rows[0].quantity, 2064352);
assert.equal(saudiGoat.rows[0].netWeightKg, 2064352);
assert.notEqual(saudiGoat.rows[0].valueUsd, kenyaSaudiGoat.rows[0].valueUsd);
assert.notEqual(saudiGoat.rows[0].netWeightKg, kenyaSaudiGoat.rows[0].netWeightKg);

const ethiopiaSaudi = queryTrade(db, {
  reporterIso3: "ETH",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
const saudiEthiopia = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "ETH",
  flow: "import",
  year: 2024,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
assert.equal(ethiopiaSaudi.total, 0);
assert.equal(saudiEthiopia.rows[0].valueUsd, 9452081.364);
assert.equal(saudiEthiopia.rows[0].netWeightKg, 1426856);
assert.notEqual(saudiEthiopia.rows[0].valueUsd, saudiGoat.rows[0].valueUsd);

const sudanExport = queryTrade(db, {
  reporterIso3: "SDN",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["020421"],
  page: 1,
  perPage: 5,
});
const saudiSudan = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "SDN",
  flow: "import",
  year: 2024,
  hsCodes: ["020421"],
  page: 1,
  perPage: 5,
});
assert.equal(sudanExport.total, 0);
assert.equal(saudiSudan.rows[0].product, "Sheep carcasses, fresh or chilled");
assert.equal(saudiSudan.rows[0].valueUsd, 1717750.89);
assert.equal(saudiSudan.rows[0].quantity, 302167);
assert.notEqual(saudiSudan.rows[0].hsCode, saudiEthiopia.rows[0].hsCode);

const tanzaniaLamb = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "QAT",
  flow: "export",
  year: 2024,
  hsCodes: ["020410"],
  page: 1,
  perPage: 5,
});
const qatarLamb = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "TZA",
  flow: "import",
  year: 2024,
  hsCodes: ["020410"],
  page: 1,
  perPage: 5,
});
const tanzaniaSheep = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "QAT",
  flow: "export",
  year: 2024,
  hsCodes: ["020421"],
  page: 1,
  perPage: 5,
});
const qatarSheep = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "TZA",
  flow: "import",
  year: 2024,
  hsCodes: ["020421"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaLamb.rows[0].valueUsd, 8068869.029);
assert.equal(tanzaniaLamb.rows[0].quantity, 1267620);
assert.equal(tanzaniaLamb.rows[0].netWeightKg, 1267620);
assert.equal(qatarLamb.rows[0].valueUsd, 11851534.404);
assert.equal(qatarLamb.rows[0].quantity, 1843072.95);
assert.notEqual(qatarLamb.rows[0].valueUsd, tanzaniaLamb.rows[0].valueUsd);
assert.equal(tanzaniaSheep.rows[0].valueUsd, 10886817.448);
assert.equal(tanzaniaSheep.rows[0].quantity, 1859230);
assert.equal(qatarSheep.rows[0].valueUsd, 6198897.925);
assert.equal(qatarSheep.rows[0].quantity, 983997.59);
assert.notEqual(tanzaniaSheep.rows[0].valueUsd, tanzaniaLamb.rows[0].valueUsd);
assert.notEqual(qatarSheep.rows[0].valueUsd, qatarLamb.rows[0].valueUsd);

const southAfricaLamb = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "KWT",
  flow: "export",
  year: 2024,
  hsCodes: ["020410"],
  page: 1,
  perPage: 5,
});
const kuwaitLamb = queryTrade(db, {
  reporterIso3: "KWT",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["020410"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaLamb.rows[0].valueUsd, 14596563.04);
assert.equal(southAfricaLamb.rows[0].quantity, 2095031.53);
assert.equal(southAfricaLamb.rows[0].netWeightKg, 2095031.53);
assert.equal(kuwaitLamb.rows[0].valueUsd, 18012621);
assert.equal(kuwaitLamb.rows[0].quantity, null);
assert.equal(kuwaitLamb.rows[0].netWeightKg, null);
assert.equal(kuwaitLamb.rows[0].quantityStatus, "estimated_omitted");
assert.equal(kuwaitLamb.rows[0].weightStatus, "estimated_omitted");
assert.notEqual(kuwaitLamb.rows[0].valueUsd, southAfricaLamb.rows[0].valueUsd);

const tanzaniaUae = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "ARE",
  flow: "export",
  year: 2023,
  hsCodes: ["020410"],
  page: 1,
  perPage: 5,
});
const uaeTanzania = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "TZA",
  flow: "import",
  year: 2023,
  hsCodes: ["020410"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaUae.rows[0].valueUsd, 12499313.81);
assert.equal(tanzaniaUae.rows[0].quantity, 1958136);
assert.equal(tanzaniaUae.rows[0].netWeightKg, 2102909);
assert.equal(tanzaniaUae.rows[0].quantityStatus, "reported");
assert.equal(tanzaniaUae.rows[0].weightStatus, "reported");
assert.notEqual(tanzaniaUae.rows[0].quantity, tanzaniaUae.rows[0].netWeightKg);
assert.equal(uaeTanzania.rows[0].valueUsd, 2519.902);
assert.equal(uaeTanzania.rows[0].quantity, 602);
assert.notEqual(uaeTanzania.rows[0].valueUsd, tanzaniaUae.rows[0].valueUsd);

const tanzaniaSaudi = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "SAU",
  flow: "export",
  year: 2023,
  hsCodes: ["020421"],
  page: 1,
  perPage: 5,
});
const saudiTanzania = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "TZA",
  flow: "import",
  year: 2023,
  hsCodes: ["020421"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaSaudi.rows[0].valueUsd, 3861753.52);
assert.equal(tanzaniaSaudi.rows[0].quantity, null);
assert.equal(tanzaniaSaudi.rows[0].netWeightKg, null);
assert.equal(tanzaniaSaudi.rows[0].quantityStatus, "estimated_omitted");
assert.equal(saudiTanzania.rows[0].valueUsd, 723619.182);
assert.equal(saudiTanzania.rows[0].quantity, null);
assert.notEqual(saudiTanzania.rows[0].valueUsd, tanzaniaSaudi.rows[0].valueUsd);

const ethiopiaQatar = queryTrade(db, {
  reporterIso3: "ETH",
  partnerIso3: "QAT",
  flow: "export",
  year: 2023,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
const qatarEthiopia = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "ETH",
  flow: "import",
  year: 2023,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
assert.equal(ethiopiaQatar.rows[0].valueUsd, 2601472.729);
assert.equal(ethiopiaQatar.rows[0].netWeightKg, 349057.9);
assert.equal(qatarEthiopia.total, 0);

const kenyaFrozen = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "BHR",
  flow: "export",
  year: 2024,
  hsCodes: ["020442"],
  page: 1,
  perPage: 5,
});
const bahrainFrozen = queryTrade(db, {
  reporterIso3: "BHR",
  partnerIso3: "KEN",
  flow: "import",
  year: 2024,
  hsCodes: ["020442"],
  page: 1,
  perPage: 5,
});
const kenyaBahrainGoat = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "BHR",
  flow: "export",
  year: 2024,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaFrozen.rows[0].product, "Sheep cuts, bone-in, frozen");
assert.equal(kenyaFrozen.rows[0].valueUsd, 510936.779);
assert.equal(kenyaFrozen.rows[0].quantity, 99149.3);
assert.equal(bahrainFrozen.rows[0].valueUsd, 98244.681);
assert.equal(bahrainFrozen.rows[0].quantity, 18000);
assert.notEqual(bahrainFrozen.rows[0].valueUsd, kenyaFrozen.rows[0].valueUsd);
assert.equal(kenyaBahrainGoat.rows[0].valueUsd, 1853702.331);
assert.notEqual(kenyaBahrainGoat.rows[0].valueUsd, kenyaFrozen.rows[0].valueUsd);

const indiaCuts = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "SYC",
  flow: "export",
  year: 2024,
  hsCodes: ["020442"],
  page: 1,
  perPage: 5,
});
const seychellesCuts = queryTrade(db, {
  reporterIso3: "SYC",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["020442"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaCuts.rows[0].valueUsd, 55532.634);
assert.equal(indiaCuts.rows[0].netWeightKg, 9360);
assert.equal(seychellesCuts.rows[0].valueUsd, 79436.521);
assert.equal(seychellesCuts.rows[0].quantity, 24027);
assert.notEqual(seychellesCuts.rows[0].valueUsd, indiaCuts.rows[0].valueUsd);
assert.notEqual(indiaCuts.rows[0].valueUsd, kenyaFrozen.rows[0].valueUsd);

const mauritiusGoat = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "MYS",
  flow: "export",
  year: 2024,
  hsCodes: ["020450"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritiusGoat.rows[0].valueUsd, 49.652);
assert.equal(mauritiusGoat.rows[0].quantity, 250);
assert.equal(mauritiusGoat.rows[0].netWeightKg, 2);
assert.equal(mauritiusGoat.rows[0].quantityStatus, "reported");
assert.equal(mauritiusGoat.rows[0].weightStatus, "reported");
assert.notEqual(mauritiusGoat.rows[0].quantity, mauritiusGoat.rows[0].netWeightKg);

const lambPrice = queryPrices(db, {
  codes: ["lamb"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(lambPrice.total, 1);
assert.equal(lambPrice.rows[0].priceUsd, 7.49);
assert.equal(lambPrice.rows[0].unit, "USD/kg");
assert.equal(lambPrice.rows[0].relatedHs, null);
assert.equal(lambPrice.rows[0].name, "Lamb");
assert.notEqual(lambPrice.rows[0].priceUsd, beefPrice.rows[0].priceUsd);
assert.notEqual(lambPrice.rows[0].priceUsd, chickenPrice.rows[0].priceUsd);
const lambNovember = queryPrices(db, {
  codes: ["lamb"],
  from: "2026-11",
  to: "2026-11",
  page: 1,
  perPage: 5,
});
assert.equal(lambNovember.rows[0].priceUsd, 7.5);
assert.notEqual(lambNovember.rows[0].priceUsd, lambPrice.rows[0].priceUsd);
const lambBreaks = queryPrices(db, {
  codes: ["lamb"],
  from: "2015-01",
  to: "2020-01",
  page: 1,
  perPage: 500,
});
const lambByPeriod = new Map(lambBreaks.rows.map((row) => [row.period, row.priceUsd]));
assert.equal(lambByPeriod.get("2015-01"), 7.93);
assert.equal(lambByPeriod.get("2019-12"), 8.35);
assert.equal(lambByPeriod.get("2020-01"), 6.62);
assert.notEqual(lambByPeriod.get("2019-12"), lambByPeriod.get("2020-01"));
const lambCount = db.prepare("SELECT COUNT(*) AS n FROM commodity_prices WHERE series_code = 'lamb'").get().n;
assert.equal(lambCount, 143);

const sheepCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('020410', '020421', '020442', '020450')
  GROUP BY hs_code, year
`).all();
const sheepCount = new Map(sheepCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(sheepCount.get("020410:2023"), 77);
assert.equal(sheepCount.get("020410:2024"), 57);
assert.equal(sheepCount.get("020410:2025"), 40);
assert.equal(sheepCount.get("020421:2023"), 64);
assert.equal(sheepCount.get("020421:2024"), 49);
assert.equal(sheepCount.get("020421:2025"), 31);
assert.equal(sheepCount.get("020442:2023"), 50);
assert.equal(sheepCount.get("020442:2024"), 50);
assert.equal(sheepCount.get("020442:2025"), 49);
assert.equal(sheepCount.get("020450:2023"), 68);
assert.equal(sheepCount.get("020450:2024"), 48);
assert.equal(sheepCount.get("020450:2025"), 46);

const mauritaniaMeal = queryTrade(db, {
  reporterIso3: "MRT",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const chinaMeal = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MRT",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const mauritaniaOil = queryTrade(db, {
  reporterIso3: "MRT",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
const chinaOil = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MRT",
  flow: "import",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritaniaMeal.total, 1);
assert.equal(mauritaniaMeal.rows[0].product, "Fish, crustacean, or mollusc meal");
assert.equal(mauritaniaMeal.rows[0].valueUsd, 63503060.425);
assert.equal(mauritaniaMeal.rows[0].quantity, 47648900);
assert.equal(mauritaniaMeal.rows[0].netWeightKg, 47648900);
assert.equal(mauritaniaMeal.rows[0].quantityUnit, "kg");
assert.equal(chinaMeal.rows[0].valueUsd, 82982856);
assert.equal(chinaMeal.rows[0].netWeightKg, 54463980);
assert.notEqual(chinaMeal.rows[0].valueUsd, mauritaniaMeal.rows[0].valueUsd);
assert.equal(mauritaniaOil.rows[0].product, "Fish oil, other than liver oil");
assert.equal(mauritaniaOil.rows[0].valueUsd, 824942.551);
assert.equal(mauritaniaOil.rows[0].quantity, 678261);
assert.notEqual(mauritaniaOil.rows[0].valueUsd, mauritaniaMeal.rows[0].valueUsd);
assert.equal(chinaOil.rows[0].valueUsd, 3190681);
assert.equal(chinaOil.rows[0].quantity, null);
assert.equal(chinaOil.rows[0].netWeightKg, null);
assert.equal(chinaOil.rows[0].quantityStatus, "estimated_omitted");
assert.equal(chinaOil.rows[0].weightStatus, "estimated_omitted");
assert.notEqual(chinaOil.rows[0].valueUsd, mauritaniaOil.rows[0].valueUsd);
assert.notEqual(chinaOil.rows[0].hsCode, chinaMeal.rows[0].hsCode);

const moroccoOil = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
const chinaMoroccoOil = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
const moroccoMeal = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const chinaMoroccoMeal = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoOil.rows[0].valueUsd, 8543430.294);
assert.equal(moroccoOil.rows[0].netWeightKg, 1548520);
assert.equal(chinaMoroccoOil.rows[0].valueUsd, 8695255);
assert.equal(chinaMoroccoOil.rows[0].quantity, 881607);
assert.notEqual(chinaMoroccoOil.rows[0].valueUsd, moroccoOil.rows[0].valueUsd);
assert.equal(moroccoMeal.rows[0].valueUsd, 2196346.606);
assert.equal(moroccoMeal.rows[0].quantity, 1252485);
assert.equal(chinaMoroccoMeal.rows[0].valueUsd, 4105100);
assert.equal(chinaMoroccoMeal.rows[0].netWeightKg, 2232348);
assert.notEqual(moroccoMeal.rows[0].valueUsd, moroccoOil.rows[0].valueUsd);
assert.notEqual(chinaMoroccoMeal.rows[0].valueUsd, chinaMoroccoOil.rows[0].valueUsd);

const southAfricaMeal = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfrica = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const southAfricaOilExport = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
const southAfricaOilImport = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaOil = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaMeal.rows[0].valueUsd, 22687948.616);
assert.equal(southAfricaMeal.rows[0].netWeightKg, 14685860);
assert.equal(chinaSouthAfrica.rows[0].valueUsd, 21970198);
assert.equal(chinaSouthAfrica.rows[0].quantity, 14367240);
assert.notEqual(chinaSouthAfrica.rows[0].valueUsd, southAfricaMeal.rows[0].valueUsd);
assert.equal(southAfricaOilExport.total, 0);
assert.equal(southAfricaOilImport.rows[0].valueUsd, 880025.561);
assert.equal(southAfricaOilImport.rows[0].quantity, 59515.96);
assert.equal(chinaSouthAfricaOil.rows[0].valueUsd, 1907189);
assert.equal(chinaSouthAfricaOil.rows[0].netWeightKg, 118040);
assert.notEqual(chinaSouthAfricaOil.rows[0].valueUsd, southAfricaOilImport.rows[0].valueUsd);
assert.notEqual(southAfricaOilImport.rows[0].valueUsd, southAfricaMeal.rows[0].valueUsd);

const gambiaMeal = queryTrade(db, {
  reporterIso3: "GMB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const chinaGambiaMeal = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GMB",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const gambiaOil = queryTrade(db, {
  reporterIso3: "GMB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
const chinaGambiaOil = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GMB",
  flow: "import",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
assert.equal(gambiaMeal.rows[0].valueUsd, 315375.267);
assert.equal(gambiaMeal.rows[0].netWeightKg, 10841300);
assert.equal(chinaGambiaMeal.rows[0].valueUsd, 18211866);
assert.equal(chinaGambiaMeal.rows[0].quantity, 11026628);
assert.notEqual(chinaGambiaMeal.rows[0].valueUsd, gambiaMeal.rows[0].valueUsd);
assert.equal(gambiaOil.rows[0].valueUsd, 44732.991);
assert.equal(gambiaOil.rows[0].quantity, 1538150);
assert.equal(chinaGambiaOil.rows[0].valueUsd, 11957556);
assert.equal(chinaGambiaOil.rows[0].netWeightKg, 4772520);
assert.notEqual(gambiaOil.rows[0].valueUsd, gambiaMeal.rows[0].valueUsd);
assert.notEqual(chinaGambiaOil.rows[0].valueUsd, chinaGambiaMeal.rows[0].valueUsd);

const senegalVietnam = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "VNM",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const vietnamSenegal = queryTrade(db, {
  reporterIso3: "VNM",
  partnerIso3: "SEN",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const senegalVietnam2023 = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "VNM",
  flow: "export",
  year: 2023,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const vietnamSenegal2023 = queryTrade(db, {
  reporterIso3: "VNM",
  partnerIso3: "SEN",
  flow: "import",
  year: 2023,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
assert.equal(senegalVietnam.rows[0].valueUsd, 5815996.306);
assert.equal(senegalVietnam.rows[0].netWeightKg, 5635460);
assert.equal(vietnamSenegal.total, 0);
assert.equal(senegalVietnam2023.rows[0].valueUsd, 5157780.412);
assert.equal(senegalVietnam2023.rows[0].quantity, 5571165);
assert.equal(vietnamSenegal2023.rows[0].valueUsd, 11150132.05);
assert.equal(vietnamSenegal2023.rows[0].quantity, null);
assert.equal(vietnamSenegal2023.rows[0].netWeightKg, null);
assert.notEqual(vietnamSenegal2023.rows[0].valueUsd, senegalVietnam2023.rows[0].valueUsd);
assert.notEqual(senegalVietnam2023.rows[0].valueUsd, senegalVietnam.rows[0].valueUsd);

const namibiaMeal = queryTrade(db, {
  reporterIso3: "NAM",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const chinaNamibia = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NAM",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const namibiaOil = queryTrade(db, {
  reporterIso3: "NAM",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
const chinaNamibiaOil = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NAM",
  flow: "import",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
assert.equal(namibiaMeal.rows[0].valueUsd, 4773358.34);
assert.equal(namibiaMeal.rows[0].quantity, 1100300);
assert.equal(chinaNamibia.rows[0].valueUsd, 4155328);
assert.equal(chinaNamibia.rows[0].netWeightKg, 2206200);
assert.notEqual(chinaNamibia.rows[0].valueUsd, namibiaMeal.rows[0].valueUsd);
assert.equal(namibiaOil.rows[0].valueUsd, 11.003);
assert.equal(namibiaOil.rows[0].quantity, 0.5);
assert.equal(namibiaOil.rows[0].netWeightKg, 0.5);
assert.equal(namibiaOil.rows[0].quantityStatus, "reported");
assert.notEqual(namibiaOil.rows[0].valueUsd, namibiaMeal.rows[0].valueUsd);
assert.equal(chinaNamibiaOil.total, 0);

const turkeyGuineaMeal = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GIN",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const guineaMeal = queryTrade(db, {
  reporterIso3: "GIN",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const turkeyGuineaOil = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GIN",
  flow: "import",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
const guineaOil = queryTrade(db, {
  reporterIso3: "GIN",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["150420"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyGuineaMeal.rows[0].valueUsd, 27355750);
assert.equal(turkeyGuineaMeal.rows[0].netWeightKg, 17540000);
assert.equal(guineaMeal.total, 0);
assert.equal(turkeyGuineaOil.rows[0].valueUsd, 4932111);
assert.equal(turkeyGuineaOil.rows[0].quantity, 1520385);
assert.equal(guineaOil.total, 0);
assert.notEqual(turkeyGuineaOil.rows[0].valueUsd, turkeyGuineaMeal.rows[0].valueUsd);

const ghanaMeal = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const turkeyGhana = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GHA",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const ghanaImport = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaMeal.rows[0].valueUsd, 1887020.293);
assert.equal(ghanaMeal.rows[0].quantity, 32380);
assert.equal(ghanaMeal.rows[0].netWeightKg, 1619000);
assert.equal(ghanaMeal.rows[0].quantityStatus, "reported");
assert.equal(ghanaMeal.rows[0].weightStatus, "reported");
assert.notEqual(ghanaMeal.rows[0].quantity, ghanaMeal.rows[0].netWeightKg);
assert.equal(turkeyGhana.rows[0].valueUsd, 3074940);
assert.equal(turkeyGhana.rows[0].quantity, 2326000);
assert.notEqual(turkeyGhana.rows[0].valueUsd, ghanaMeal.rows[0].valueUsd);
assert.equal(ghanaImport.rows[0].valueUsd, 418147.105);
assert.equal(ghanaImport.rows[0].quantity, 167650);
assert.equal(ghanaImport.rows[0].netWeightKg, 297500);
assert.notEqual(ghanaImport.rows[0].quantity, ghanaImport.rows[0].netWeightKg);
assert.notEqual(ghanaImport.rows[0].valueUsd, ghanaMeal.rows[0].valueUsd);

const mauritiusMeal = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "VNM",
  flow: "export",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
const vietnamMauritius = queryTrade(db, {
  reporterIso3: "VNM",
  partnerIso3: "MUS",
  flow: "import",
  year: 2024,
  hsCodes: ["230120"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritiusMeal.rows[0].valueUsd, 3148314.89);
assert.equal(mauritiusMeal.rows[0].quantity, 2037275);
assert.equal(mauritiusMeal.rows[0].netWeightKg, 1489005);
assert.equal(mauritiusMeal.rows[0].quantityStatus, "reported");
assert.equal(mauritiusMeal.rows[0].weightStatus, "reported");
assert.notEqual(mauritiusMeal.rows[0].quantity, mauritiusMeal.rows[0].netWeightKg);
assert.equal(vietnamMauritius.total, 0);

const japanLiver = queryTrade(db, {
  reporterIso3: "JPN",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["150410"],
  page: 1,
  perPage: 5,
});
const somaliaLiver = queryTrade(db, {
  reporterIso3: "SOM",
  partnerIso3: "JPN",
  flow: "export",
  year: 2024,
  hsCodes: ["150410"],
  page: 1,
  perPage: 5,
});
assert.equal(japanLiver.rows[0].product, "Fish-liver oils");
assert.equal(japanLiver.rows[0].valueUsd, 1887533.651);
assert.equal(japanLiver.rows[0].netWeightKg, 300840);
assert.equal(somaliaLiver.total, 0);
assert.notEqual(japanLiver.rows[0].hsCode, mauritaniaOil.rows[0].hsCode);
assert.notEqual(japanLiver.rows[0].valueUsd, mauritaniaMeal.rows[0].valueUsd);

const fishMealPrice = queryPrices(db, {
  codes: ["fish-meal"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
const fishMealNovember = queryPrices(db, {
  codes: ["fish-meal"],
  from: "2026-11",
  to: "2026-11",
  page: 1,
  perPage: 5,
});
const fishMealBreaks = queryPrices(db, {
  codes: ["fish-meal"],
  from: "2015-01",
  to: "2026-07",
  page: 1,
  perPage: 500,
});
assert.equal(fishMealPrice.total, 1);
assert.equal(fishMealPrice.rows[0].priceUsd, 2840);
assert.equal(fishMealPrice.rows[0].unit, "USD/mt");
assert.equal(fishMealPrice.rows[0].relatedHs, null);
assert.equal(fishMealPrice.rows[0].name, "Fish meal");
assert.equal(fishMealNovember.rows[0].priceUsd, 2800);
assert.notEqual(fishMealNovember.rows[0].priceUsd, fishMealPrice.rows[0].priceUsd);
const fishMealByPeriod = new Map(fishMealBreaks.rows.map((row) => [row.period, row.priceUsd]));
assert.equal(fishMealByPeriod.get("2015-01"), 1713);
assert.equal(fishMealByPeriod.get("2020-12"), 1498);
assert.equal(fishMealByPeriod.get("2021-01"), 1496);
assert.equal(fishMealByPeriod.get("2026-06"), 2145);
assert.equal(fishMealByPeriod.get("2026-07"), 2103);
assert.notEqual(fishMealByPeriod.get("2020-12"), fishMealByPeriod.get("2021-01"));
assert.notEqual(fishMealByPeriod.get("2026-06"), fishMealByPeriod.get("2026-07"));
assert.equal(soybeanMealPrice.rows[0].priceUsd, 453);
assert.notEqual(fishMealPrice.rows[0].priceUsd, soybeanMealPrice.rows[0].priceUsd);
const fishMealCount = db.prepare("SELECT COUNT(*) AS n FROM commodity_prices WHERE series_code = 'fish-meal'").get().n;
assert.equal(fishMealCount, 143);

const fishCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('230120', '150420', '150410')
  GROUP BY hs_code, year
`).all();
const fishCount = new Map(fishCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(fishCount.get("230120:2023"), 99);
assert.equal(fishCount.get("230120:2024"), 104);
assert.equal(fishCount.get("230120:2025"), 94);
assert.equal(fishCount.get("150420:2023"), 75);
assert.equal(fishCount.get("150420:2024"), 69);
assert.equal(fishCount.get("150420:2025"), 70);
assert.equal(fishCount.get("150410:2023"), 24);
assert.equal(fishCount.get("150410:2024"), 20);
assert.equal(fishCount.get("150410:2025"), 31);

const indiaFrozen = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
const southAfricaFrozen = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaFrozen.rows[0].product, "Shrimps and prawns, frozen, other");
assert.equal(indiaFrozen.rows[0].parentHs, "03");
assert.equal(indiaFrozen.rows[0].valueUsd, 17574788.231);
assert.equal(indiaFrozen.rows[0].quantity, 3778449);
assert.equal(indiaFrozen.rows[0].netWeightKg, 3778449);
assert.equal(indiaFrozen.rows[0].quantityUnit, "kg");
assert.equal(southAfricaFrozen.rows[0].valueUsd, 11180651.952);
assert.equal(southAfricaFrozen.rows[0].netWeightKg, 2268441);
assert.notEqual(southAfricaFrozen.rows[0].valueUsd, indiaFrozen.rows[0].valueUsd);

const indiaCold = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["030616"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaCold.total, 0);

const madagascarFrozen = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
const chinaMadagascar = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarFrozen.rows[0].valueUsd, 6217469.25);
assert.equal(madagascarFrozen.rows[0].quantity, 1106570);
assert.equal(madagascarFrozen.rows[0].netWeightKg, 1106570);
assert.equal(chinaMadagascar.rows[0].valueUsd, 280730);
assert.equal(chinaMadagascar.rows[0].netWeightKg, 51817);
assert.notEqual(chinaMadagascar.rows[0].valueUsd, madagascarFrozen.rows[0].valueUsd);

const madagascar2023 = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "CHN",
  flow: "export",
  year: 2023,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
const china2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MDG",
  flow: "import",
  year: 2023,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascar2023.rows[0].valueUsd, 9788525.349);
assert.equal(madagascar2023.rows[0].quantity, 1498912);
assert.equal(madagascar2023.rows[0].netWeightKg, 1521159);
assert.equal(madagascar2023.rows[0].quantityStatus, "reported");
assert.equal(madagascar2023.rows[0].weightStatus, "reported");
assert.notEqual(madagascar2023.rows[0].quantity, madagascar2023.rows[0].netWeightKg);
assert.equal(china2023.rows[0].valueUsd, 1543596);
assert.notEqual(china2023.rows[0].valueUsd, madagascar2023.rows[0].valueUsd);
assert.notEqual(madagascar2023.rows[0].valueUsd, madagascarFrozen.rows[0].valueUsd);

const indiaEgypt = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
const egyptIndia = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaEgypt.rows[0].valueUsd, 350886.747);
assert.equal(indiaEgypt.rows[0].quantity, 72000);
assert.equal(indiaEgypt.rows[0].netWeightKg, 72000);
assert.equal(egyptIndia.rows[0].valueUsd, 398816.71);
assert.equal(egyptIndia.rows[0].quantity, null);
assert.equal(egyptIndia.rows[0].netWeightKg, null);
assert.equal(egyptIndia.rows[0].quantityStatus, "estimated_omitted");
assert.equal(egyptIndia.rows[0].weightStatus, "estimated_omitted");
assert.notEqual(egyptIndia.rows[0].valueUsd, indiaEgypt.rows[0].valueUsd);

const indiaPrepared = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["160529"],
  page: 1,
  perPage: 5,
});
const southAfricaPrepared = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["160529"],
  page: 1,
  perPage: 5,
});
const indiaNotAirtight = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["160521"],
  page: 1,
  perPage: 5,
});
const southAfricaNotAirtight = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["160521"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaPrepared.rows[0].product, "Shrimps and prawns, prepared, airtight");
assert.equal(indiaPrepared.rows[0].parentHs, null);
assert.equal(indiaPrepared.rows[0].valueUsd, 549030.964);
assert.equal(indiaPrepared.rows[0].netWeightKg, 109790);
assert.equal(southAfricaPrepared.total, 0);
assert.equal(indiaNotAirtight.total, 0);
assert.equal(southAfricaNotAirtight.rows[0].product, "Shrimps and prawns, prepared, not airtight");
assert.equal(southAfricaNotAirtight.rows[0].valueUsd, 6538566.326);
assert.equal(southAfricaNotAirtight.rows[0].netWeightKg, 1407338.5);
assert.notEqual(indiaPrepared.rows[0].valueUsd, indiaFrozen.rows[0].valueUsd);
assert.notEqual(southAfricaNotAirtight.rows[0].hsCode, indiaFrozen.rows[0].hsCode);

const uaeNotAirtight = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "EGY",
  flow: "export",
  year: 2023,
  hsCodes: ["160521"],
  page: 1,
  perPage: 5,
});
const uaeAirtight = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "EGY",
  flow: "export",
  year: 2023,
  hsCodes: ["160529"],
  page: 1,
  perPage: 5,
});
const egyptUaePrepared = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "ARE",
  flow: "import",
  year: 2023,
  hsCodes: ["160521"],
  page: 1,
  perPage: 5,
});
const egyptUaeAirtight = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "ARE",
  flow: "import",
  year: 2023,
  hsCodes: ["160529"],
  page: 1,
  perPage: 5,
});
assert.equal(uaeNotAirtight.rows[0].valueUsd, 56353200.659);
assert.equal(uaeNotAirtight.rows[0].netWeightKg, 12078200);
assert.equal(uaeAirtight.rows[0].valueUsd, 33122103.914);
assert.equal(uaeAirtight.rows[0].netWeightKg, 6912340);
assert.notEqual(uaeAirtight.rows[0].valueUsd, uaeNotAirtight.rows[0].valueUsd);
assert.equal(egyptUaePrepared.total, 0);
assert.equal(egyptUaeAirtight.total, 0);

const egyptFrozen = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "ARE",
  flow: "import",
  year: 2023,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
const uaeFrozen = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "EGY",
  flow: "export",
  year: 2023,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptFrozen.rows[0].valueUsd, 110757767.556);
assert.equal(egyptFrozen.rows[0].quantity, null);
assert.equal(egyptFrozen.rows[0].netWeightKg, null);
assert.equal(uaeFrozen.rows[0].valueUsd, 8316803.501);
assert.equal(uaeFrozen.rows[0].netWeightKg, 1664320);
assert.notEqual(egyptFrozen.rows[0].valueUsd, uaeFrozen.rows[0].valueUsd);
assert.notEqual(egyptFrozen.rows[0].valueUsd, uaeNotAirtight.rows[0].valueUsd);

const mauritiusImport = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
const indiaMauritius = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MUS",
  flow: "export",
  year: 2024,
  hsCodes: ["030617"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritiusImport.rows[0].valueUsd, 10794255.569);
assert.equal(mauritiusImport.rows[0].quantity, 1770925);
assert.equal(mauritiusImport.rows[0].netWeightKg, 1773817);
assert.equal(mauritiusImport.rows[0].quantityStatus, "reported");
assert.equal(mauritiusImport.rows[0].weightStatus, "reported");
assert.notEqual(mauritiusImport.rows[0].quantity, mauritiusImport.rows[0].netWeightKg);
assert.equal(indiaMauritius.rows[0].valueUsd, 10983814.419);
assert.equal(indiaMauritius.rows[0].netWeightKg, 1893561);
assert.notEqual(indiaMauritius.rows[0].valueUsd, mauritiusImport.rows[0].valueUsd);

const southAfricaCold = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "VNM",
  flow: "import",
  year: 2023,
  hsCodes: ["030616"],
  page: 1,
  perPage: 5,
});
const vietnamCold = queryTrade(db, {
  reporterIso3: "VNM",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2023,
  hsCodes: ["030616"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaCold.rows[0].product, "Cold-water shrimps and prawns, frozen");
assert.equal(southAfricaCold.rows[0].parentHs, "03");
assert.equal(southAfricaCold.rows[0].valueUsd, 948458.017);
assert.equal(southAfricaCold.rows[0].netWeightKg, 68651.1);
assert.equal(vietnamCold.total, 0);
assert.notEqual(southAfricaCold.rows[0].hsCode, indiaFrozen.rows[0].hsCode);

const shrimpPrice = queryPrices(db, {
  codes: ["shrimp"],
  from: "2023-10",
  to: "2023-10",
  page: 1,
  perPage: 5,
});
const shrimpNovember = queryPrices(db, {
  codes: ["shrimp"],
  from: "2023-11",
  to: "2023-11",
  page: 1,
  perPage: 5,
});
const shrimpAugust = queryPrices(db, {
  codes: ["shrimp"],
  from: "2023-08",
  to: "2023-08",
  page: 1,
  perPage: 5,
});
const shrimpSeptember = queryPrices(db, {
  codes: ["shrimp"],
  from: "2023-09",
  to: "2023-09",
  page: 1,
  perPage: 5,
});
const shrimpJanuary = queryPrices(db, {
  codes: ["shrimp"],
  from: "2015-01",
  to: "2015-01",
  page: 1,
  perPage: 5,
});
assert.equal(shrimpPrice.total, 1);
assert.equal(shrimpPrice.rows[0].priceUsd, 8.6);
assert.equal(shrimpPrice.rows[0].unit, "USD/kg");
assert.equal(shrimpPrice.rows[0].relatedHs, null);
assert.equal(shrimpPrice.rows[0].name, "Shrimp");
assert.equal(shrimpNovember.total, 0);
assert.equal(shrimpAugust.rows[0].priceUsd, 9.05);
assert.equal(shrimpSeptember.rows[0].priceUsd, 8.71);
assert.equal(shrimpJanuary.rows[0].priceUsd, 17.42);
assert.notEqual(shrimpSeptember.rows[0].priceUsd, shrimpPrice.rows[0].priceUsd);
assert.notEqual(shrimpPrice.rows[0].priceUsd, fishMealPrice.rows[0].priceUsd);
assert.notEqual(shrimpPrice.rows[0].unit, fishMealPrice.rows[0].unit);
const shrimpCount = db.prepare("SELECT COUNT(*) AS n FROM commodity_prices WHERE series_code = 'shrimp'").get().n;
assert.equal(shrimpCount, 106);

const shrimpCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('030616', '030617', '160521', '160529')
  GROUP BY hs_code, year
`).all();
const shrimpCountByYear = new Map(shrimpCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(shrimpCountByYear.get("030616:2023"), 30);
assert.equal(shrimpCountByYear.get("030616:2024"), 26);
assert.equal(shrimpCountByYear.get("030616:2025"), 17);
assert.equal(shrimpCountByYear.get("030617:2023"), 208);
assert.equal(shrimpCountByYear.get("030617:2024"), 188);
assert.equal(shrimpCountByYear.get("030617:2025"), 170);
assert.equal(shrimpCountByYear.get("160521:2023"), 52);
assert.equal(shrimpCountByYear.get("160521:2024"), 29);
assert.equal(shrimpCountByYear.get("160521:2025"), 31);
assert.equal(shrimpCountByYear.get("160529:2023"), 93);
assert.equal(shrimpCountByYear.get("160529:2024"), 79);
assert.equal(shrimpCountByYear.get("160529:2025"), 65);

const turkeyDjibouti = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DJI",
  flow: "export",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const djiboutiTurkey = queryTrade(db, {
  reporterIso3: "DJI",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyDjibouti.rows[0].product, "Sunflower-seed or safflower oil, other");
assert.equal(turkeyDjibouti.rows[0].parentHs, null);
assert.equal(turkeyDjibouti.rows[0].valueUsd, 225175517);
assert.equal(turkeyDjibouti.rows[0].quantity, 180692127);
assert.equal(turkeyDjibouti.rows[0].netWeightKg, 180692127);
assert.equal(turkeyDjibouti.rows[0].quantityUnit, "kg");
assert.equal(djiboutiTurkey.total, 0);

const turkeyDjibouti2023 = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DJI",
  flow: "export",
  year: 2023,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const djibouti2023 = queryTrade(db, {
  reporterIso3: "DJI",
  partnerIso3: "TUR",
  flow: "import",
  year: 2023,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const djiboutiCrude2023 = queryTrade(db, {
  reporterIso3: "DJI",
  partnerIso3: "TUR",
  flow: "import",
  year: 2023,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
const turkeyCrude2023 = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DJI",
  flow: "export",
  year: 2023,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyDjibouti2023.rows[0].valueUsd, 244626028);
assert.equal(turkeyDjibouti2023.rows[0].netWeightKg, 186437100);
assert.equal(djibouti2023.rows[0].valueUsd, 171829062.498);
assert.equal(djibouti2023.rows[0].quantity, 124467750);
assert.equal(djibouti2023.rows[0].netWeightKg, 124467750);
assert.notEqual(djibouti2023.rows[0].valueUsd, turkeyDjibouti2023.rows[0].valueUsd);
assert.notEqual(djibouti2023.rows[0].valueUsd, turkeyDjibouti.rows[0].valueUsd);
assert.equal(djiboutiCrude2023.rows[0].product, "Sunflower-seed or safflower oil, crude");
assert.equal(djiboutiCrude2023.rows[0].valueUsd, 236629.418);
assert.equal(djiboutiCrude2023.rows[0].netWeightKg, 202650);
assert.equal(turkeyCrude2023.total, 0);
assert.notEqual(djiboutiCrude2023.rows[0].valueUsd, djibouti2023.rows[0].valueUsd);

const turkeySenegal = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "SEN",
  flow: "export",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const senegalTurkey = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const turkeySenegalCrude = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "SEN",
  flow: "export",
  year: 2024,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
const senegalSunflowerCrude = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeySenegal.rows[0].valueUsd, 25459164);
assert.equal(turkeySenegal.rows[0].netWeightKg, 20545091);
assert.equal(senegalTurkey.rows[0].valueUsd, 10849594.837);
assert.equal(senegalTurkey.rows[0].netWeightKg, 10087700);
assert.notEqual(senegalTurkey.rows[0].valueUsd, turkeySenegal.rows[0].valueUsd);
assert.equal(turkeySenegalCrude.rows[0].valueUsd, 40);
assert.equal(turkeySenegalCrude.rows[0].netWeightKg, 41);
assert.equal(senegalSunflowerCrude.rows[0].valueUsd, 45075.788);
assert.equal(senegalSunflowerCrude.rows[0].netWeightKg, 50700);
assert.notEqual(senegalSunflowerCrude.rows[0].valueUsd, turkeySenegalCrude.rows[0].valueUsd);
assert.notEqual(senegalSunflowerCrude.rows[0].hsCode, turkeySenegal.rows[0].hsCode);

const turkeyGhanaOil = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const ghanaTurkey = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyGhanaOil.rows[0].valueUsd, 11941519);
assert.equal(turkeyGhanaOil.rows[0].netWeightKg, 9498093);
assert.notEqual(ghanaTurkey.rows[0].valueUsd, turkeyGhanaOil.rows[0].valueUsd);
assert.equal(ghanaTurkey.rows[0].valueUsd, 6291476.783);
assert.equal(ghanaTurkey.rows[0].quantity, 3047694.3);
assert.equal(ghanaTurkey.rows[0].netWeightKg, 6124061.696);
assert.notEqual(ghanaTurkey.rows[0].quantity, ghanaTurkey.rows[0].netWeightKg);

const turkeyTunisiaCrude = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "TUN",
  flow: "export",
  year: 2024,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
const tunisiaCrude = queryTrade(db, {
  reporterIso3: "TUN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
const turkeyTunisia = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "TUN",
  flow: "export",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const tunisiaOther = queryTrade(db, {
  reporterIso3: "TUN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyTunisiaCrude.rows[0].valueUsd, 2621594);
assert.equal(turkeyTunisiaCrude.rows[0].netWeightKg, 3048400);
assert.equal(tunisiaCrude.rows[0].valueUsd, 2767261.498);
assert.equal(tunisiaCrude.rows[0].quantity, null);
assert.equal(tunisiaCrude.rows[0].netWeightKg, null);
assert.equal(tunisiaCrude.rows[0].quantityStatus, "estimated_omitted");
assert.equal(tunisiaCrude.rows[0].weightStatus, "estimated_omitted");
assert.notEqual(tunisiaCrude.rows[0].valueUsd, turkeyTunisiaCrude.rows[0].valueUsd);
assert.equal(turkeyTunisia.rows[0].valueUsd, 1130125);
assert.equal(turkeyTunisia.rows[0].netWeightKg, 1019500);
assert.equal(tunisiaOther.rows[0].valueUsd, 949552.82);
assert.equal(tunisiaOther.rows[0].quantity, null);
assert.equal(tunisiaOther.rows[0].netWeightKg, null);
assert.notEqual(tunisiaOther.rows[0].valueUsd, turkeyTunisia.rows[0].valueUsd);
assert.notEqual(tunisiaOther.rows[0].hsCode, tunisiaCrude.rows[0].hsCode);

const turkeyEgypt = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const egyptTurkey = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const turkeyEgyptCrude = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
const egyptCrude = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyEgypt.rows[0].valueUsd, 6194878);
assert.equal(turkeyEgypt.rows[0].netWeightKg, 4925274);
assert.equal(egyptTurkey.rows[0].valueUsd, 1863482.629);
assert.equal(egyptTurkey.rows[0].quantity, null);
assert.equal(egyptTurkey.rows[0].netWeightKg, null);
assert.notEqual(egyptTurkey.rows[0].valueUsd, turkeyEgypt.rows[0].valueUsd);
assert.equal(turkeyEgyptCrude.rows[0].valueUsd, 48);
assert.equal(turkeyEgyptCrude.rows[0].netWeightKg, 40);
assert.equal(egyptCrude.rows[0].valueUsd, 815267.143);
assert.equal(egyptCrude.rows[0].quantity, null);
assert.equal(egyptCrude.rows[0].netWeightKg, null);
assert.notEqual(egyptCrude.rows[0].valueUsd, turkeyEgyptCrude.rows[0].valueUsd);
assert.notEqual(egyptCrude.rows[0].hsCode, turkeyEgypt.rows[0].hsCode);

const turkeySudan = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "SDN",
  flow: "export",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const sudanTurkey = queryTrade(db, {
  reporterIso3: "SDN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const turkeyLibya = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "LBY",
  flow: "export",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const libyaTurkey = queryTrade(db, {
  reporterIso3: "LBY",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeySudan.rows[0].valueUsd, 46119633);
assert.equal(turkeySudan.rows[0].netWeightKg, 36629928);
assert.equal(sudanTurkey.total, 0);
assert.equal(turkeyLibya.rows[0].valueUsd, 68513047);
assert.equal(turkeyLibya.rows[0].netWeightKg, 54571976);
assert.equal(libyaTurkey.total, 0);
assert.notEqual(turkeyLibya.rows[0].valueUsd, turkeySudan.rows[0].valueUsd);

const southAfricaSriLanka = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "LKA",
  flow: "export",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const sriLankaSouthAfrica = queryTrade(db, {
  reporterIso3: "LKA",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["151219"],
  page: 1,
  perPage: 5,
});
const southAfricaUaeCrude = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["151211"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaSriLanka.rows[0].valueUsd, 63747.55);
assert.equal(southAfricaSriLanka.rows[0].netWeightKg, 35412);
assert.equal(sriLankaSouthAfrica.rows[0].valueUsd, 31603.863);
assert.equal(sriLankaSouthAfrica.rows[0].netWeightKg, 15200);
assert.notEqual(sriLankaSouthAfrica.rows[0].valueUsd, southAfricaSriLanka.rows[0].valueUsd);
assert.equal(southAfricaUaeCrude.rows[0].product, "Sunflower-seed or safflower oil, crude");
assert.equal(southAfricaUaeCrude.rows[0].valueUsd, 1474.085);
assert.equal(southAfricaUaeCrude.rows[0].netWeightKg, 226);
assert.notEqual(southAfricaUaeCrude.rows[0].hsCode, southAfricaSriLanka.rows[0].hsCode);

const sunflowerPrice = queryPrices(db, {
  codes: ["sunflower-oil"],
  from: "2026-11",
  to: "2026-11",
  page: 1,
  perPage: 5,
});
const sunflowerOctober = queryPrices(db, {
  codes: ["sunflower-oil"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
const sunflowerBreaks = queryPrices(db, {
  codes: ["sunflower-oil"],
  from: "2015-01",
  to: "2024-11",
  page: 1,
  perPage: 200,
});
const sunflowerByPeriod = new Map(sunflowerBreaks.rows.map((row) => [row.period, row.priceUsd]));
assert.equal(sunflowerPrice.total, 1);
assert.equal(sunflowerPrice.rows[0].priceUsd, 1463);
assert.equal(sunflowerPrice.rows[0].unit, "USD/mt");
assert.equal(sunflowerPrice.rows[0].relatedHs, null);
assert.equal(sunflowerPrice.rows[0].name, "Sunflower oil");
assert.equal(sunflowerOctober.rows[0].priceUsd, 1428);
assert.equal(sunflowerByPeriod.get("2015-01"), 871);
assert.equal(sunflowerByPeriod.get("2020-08"), 877);
assert.equal(sunflowerByPeriod.get("2020-09"), 982);
assert.equal(sunflowerByPeriod.get("2024-10"), 1206);
assert.equal(sunflowerByPeriod.get("2024-11"), 1267);
assert.notEqual(sunflowerByPeriod.get("2020-08"), sunflowerByPeriod.get("2020-09"));
assert.notEqual(sunflowerByPeriod.get("2024-10"), sunflowerByPeriod.get("2024-11"));
assert.notEqual(sunflowerOctober.rows[0].priceUsd, soybeanOilPrice.rows[0].priceUsd);
const palmOctober = queryPrices(db, {
  codes: ["palm-oil"],
  from: "2026-10",
  to: "2026-10",
  page: 1,
  perPage: 5,
});
assert.equal(palmOctober.rows[0].priceUsd, 1125);
assert.notEqual(sunflowerOctober.rows[0].priceUsd, palmOctober.rows[0].priceUsd);
const sunflowerCount = db.prepare("SELECT COUNT(*) AS n FROM commodity_prices WHERE series_code = 'sunflower-oil'").get().n;
assert.equal(sunflowerCount, 143);

const sunflowerCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('151211', '151219')
  GROUP BY hs_code, year
`).all();
const sunflowerCountByYear = new Map(sunflowerCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(sunflowerCountByYear.get("151211:2023"), 101);
assert.equal(sunflowerCountByYear.get("151211:2024"), 71);
assert.equal(sunflowerCountByYear.get("151211:2025"), 65);
assert.equal(sunflowerCountByYear.get("151219:2023"), 319);
assert.equal(sunflowerCountByYear.get("151219:2024"), 253);
assert.equal(sunflowerCountByYear.get("151219:2025"), 226);

const indiaSouthAfricaOther = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaOther = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const indiaSouthAfricaLight = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaLight = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaOther.rows[0].product, "Other petroleum oils");
assert.equal(indiaSouthAfricaOther.rows[0].parentHs, null);
assert.equal(indiaSouthAfricaOther.rows[0].valueUsd, 2688616599.849);
assert.equal(indiaSouthAfricaOther.rows[0].quantity, 3950427292);
assert.equal(indiaSouthAfricaOther.rows[0].netWeightKg, 3950427292);
assert.equal(indiaSouthAfricaOther.rows[0].quantityUnit, "kg");
assert.equal(southAfricaIndiaOther.rows[0].valueUsd, 8608242.746);
assert.equal(southAfricaIndiaOther.rows[0].netWeightKg, 6392734.91);
assert.notEqual(southAfricaIndiaOther.rows[0].valueUsd, indiaSouthAfricaOther.rows[0].valueUsd);
assert.equal(indiaSouthAfricaLight.rows[0].product, "Light petroleum oils");
assert.equal(indiaSouthAfricaLight.rows[0].valueUsd, 874913337.985);
assert.equal(indiaSouthAfricaLight.rows[0].netWeightKg, 1134312242);
assert.equal(southAfricaIndiaLight.rows[0].valueUsd, 2319695766.223);
assert.equal(southAfricaIndiaLight.rows[0].netWeightKg, 3502820291.1);
assert.notEqual(indiaSouthAfricaLight.rows[0].valueUsd, indiaSouthAfricaOther.rows[0].valueUsd);
assert.notEqual(southAfricaIndiaLight.rows[0].valueUsd, southAfricaIndiaOther.rows[0].valueUsd);
assert.notEqual(indiaSouthAfricaLight.rows[0].hsCode, brent.rows[0].relatedHs);

const omanSouthAfrica = queryTrade(db, {
  reporterIso3: "OMN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const southAfricaOman = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "OMN",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const uaeSouthAfricaLight = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const southAfricaUaeLight = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
assert.equal(omanSouthAfrica.total, 0);
assert.equal(southAfricaOman.rows[0].valueUsd, 2802034860.034);
assert.equal(southAfricaOman.rows[0].netWeightKg, 4235415994);
assert.equal(uaeSouthAfricaLight.total, 0);
assert.equal(southAfricaUaeLight.rows[0].valueUsd, 2348246307.32);
assert.equal(southAfricaUaeLight.rows[0].netWeightKg, 3551648974.1);
assert.notEqual(southAfricaOman.rows[0].valueUsd, southAfricaUaeLight.rows[0].valueUsd);

const indiaNigeriaFuel = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "NGA",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const nigeriaIndiaOther = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const indiaNigeriaLight = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "NGA",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const nigeriaIndiaLight = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaNigeriaFuel.rows[0].valueUsd, 192073009.115);
assert.equal(indiaNigeriaFuel.rows[0].netWeightKg, 236507574);
assert.equal(nigeriaIndiaOther.rows[0].valueUsd, 2212805276.398);
assert.equal(nigeriaIndiaOther.rows[0].quantity, 7805434.9);
assert.equal(nigeriaIndiaOther.rows[0].netWeightKg, 7805434.9);
assert.equal(nigeriaIndiaOther.rows[0].quantityStatus, "reported");
assert.notEqual(nigeriaIndiaOther.rows[0].netWeightKg, indiaNigeriaFuel.rows[0].netWeightKg);
assert.equal(indiaNigeriaLight.rows[0].valueUsd, 11430.214);
assert.equal(indiaNigeriaLight.rows[0].netWeightKg, 3929);
assert.equal(nigeriaIndiaLight.rows[0].valueUsd, 12883058.388);
assert.equal(nigeriaIndiaLight.rows[0].quantity, null);
assert.equal(nigeriaIndiaLight.rows[0].netWeightKg, null);
assert.equal(nigeriaIndiaLight.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(indiaNigeriaLight.rows[0].valueUsd, indiaNigeriaFuel.rows[0].valueUsd);
assert.notEqual(nigeriaIndiaLight.rows[0].valueUsd, nigeriaIndiaOther.rows[0].valueUsd);

const indiaTogo = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TGO",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const togoIndia = queryTrade(db, {
  reporterIso3: "TGO",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaTogo.rows[0].valueUsd, 2062075654.313);
assert.equal(indiaTogo.rows[0].netWeightKg, 2896819443);
assert.equal(togoIndia.rows[0].valueUsd, 38810662.278);
assert.equal(togoIndia.rows[0].netWeightKg, 40799666);
assert.notEqual(togoIndia.rows[0].valueUsd, indiaTogo.rows[0].valueUsd);

const chinaLiberiaOther = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "LBR",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const liberiaChinaOther = queryTrade(db, {
  reporterIso3: "LBR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const chinaLiberiaLight = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "LBR",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const liberiaChinaLight = queryTrade(db, {
  reporterIso3: "LBR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaLiberiaOther.rows[0].valueUsd, 2176201462);
assert.equal(chinaLiberiaOther.rows[0].netWeightKg, 3576656275);
assert.equal(liberiaChinaOther.rows[0].valueUsd, 545390.85);
assert.equal(liberiaChinaOther.rows[0].netWeightKg, 220314.73);
assert.notEqual(liberiaChinaOther.rows[0].valueUsd, chinaLiberiaOther.rows[0].valueUsd);
assert.equal(chinaLiberiaLight.rows[0].valueUsd, 27926);
assert.equal(chinaLiberiaLight.rows[0].netWeightKg, 3625);
assert.equal(liberiaChinaLight.rows[0].valueUsd, 65839.42);
assert.equal(liberiaChinaLight.rows[0].netWeightKg, 46850);
assert.notEqual(chinaLiberiaLight.rows[0].valueUsd, chinaLiberiaOther.rows[0].valueUsd);
assert.notEqual(liberiaChinaLight.rows[0].valueUsd, liberiaChinaOther.rows[0].valueUsd);

const ghanaIndia = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const indiaGhana = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const ghanaUae = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const uaeGhana = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaIndia.rows[0].valueUsd, 159123651.608);
assert.equal(ghanaIndia.rows[0].quantity, 228486318.383);
assert.equal(ghanaIndia.rows[0].netWeightKg, 229261501.488);
assert.equal(ghanaIndia.rows[0].quantityStatus, "reported");
assert.equal(ghanaIndia.rows[0].weightStatus, "reported");
assert.notEqual(ghanaIndia.rows[0].quantity, ghanaIndia.rows[0].netWeightKg);
assert.equal(indiaGhana.rows[0].valueUsd, 7992189.232);
assert.equal(indiaGhana.rows[0].netWeightKg, 7800368);
assert.notEqual(indiaGhana.rows[0].valueUsd, ghanaIndia.rows[0].valueUsd);
assert.equal(uaeGhana.total, 0);
assert.equal(ghanaUae.rows[0].valueUsd, 715877896.26);
assert.equal(ghanaUae.rows[0].quantity, 1038976455.54);
assert.equal(ghanaUae.rows[0].netWeightKg, 1049778175.39);
assert.notEqual(ghanaUae.rows[0].quantity, ghanaUae.rows[0].netWeightKg);

const algeriaChina = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const chinaAlgeria = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "DZA",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const algeriaKorea = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "KOR",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const koreaAlgeriaLight = queryTrade(db, {
  reporterIso3: "KOR",
  partnerIso3: "DZA",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const koreaAlgeriaOther = queryTrade(db, {
  reporterIso3: "KOR",
  partnerIso3: "DZA",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
assert.equal(algeriaChina.rows[0].valueUsd, 1643305912.299);
assert.equal(algeriaChina.rows[0].quantity, null);
assert.equal(algeriaChina.rows[0].netWeightKg, null);
assert.equal(algeriaChina.rows[0].quantityStatus, "estimated_omitted");
assert.equal(chinaAlgeria.rows[0].valueUsd, 356097330);
assert.equal(chinaAlgeria.rows[0].netWeightKg, 520945200);
assert.notEqual(chinaAlgeria.rows[0].valueUsd, algeriaChina.rows[0].valueUsd);
assert.equal(algeriaKorea.total, 0);
assert.equal(koreaAlgeriaLight.rows[0].valueUsd, 2467901199);
assert.equal(koreaAlgeriaLight.rows[0].netWeightKg, 3523512000);
assert.equal(koreaAlgeriaOther.rows[0].valueUsd, 15);
assert.equal(koreaAlgeriaOther.rows[0].netWeightKg, 0.25);
assert.notEqual(koreaAlgeriaOther.rows[0].valueUsd, koreaAlgeriaLight.rows[0].valueUsd);

const moroccoSaudi = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const saudiMorocco = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiMorocco.total, 0);
assert.equal(moroccoSaudi.rows[0].valueUsd, 1554878127.261);
assert.equal(moroccoSaudi.rows[0].netWeightKg, 1949061162);

const kenyaUae = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const uaeKenya2024 = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const uaeKenya2023 = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "KEN",
  flow: "export",
  year: 2023,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
assert.equal(uaeKenya2024.total, 0);
assert.equal(kenyaUae.rows[0].valueUsd, 1171148017.148);
assert.equal(kenyaUae.rows[0].netWeightKg, 1577007484);
assert.equal(uaeKenya2023.rows[0].valueUsd, 41793363.078);
assert.equal(uaeKenya2023.rows[0].netWeightKg, 28908317);
assert.notEqual(uaeKenya2023.rows[0].valueUsd, kenyaUae.rows[0].valueUsd);

const indiaTanzaniaOther = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TZA",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const tanzaniaIndiaOther = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const indiaTanzaniaLight = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TZA",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const tanzaniaIndiaLight = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaTanzaniaOther.rows[0].valueUsd, 1777104827.072);
assert.equal(indiaTanzaniaOther.rows[0].netWeightKg, 2516912681);
assert.equal(tanzaniaIndiaOther.rows[0].valueUsd, 404545277.146);
assert.equal(tanzaniaIndiaOther.rows[0].netWeightKg, 575077022.02);
assert.notEqual(tanzaniaIndiaOther.rows[0].valueUsd, indiaTanzaniaOther.rows[0].valueUsd);
assert.equal(indiaTanzaniaLight.rows[0].valueUsd, 1271615631.944);
assert.equal(indiaTanzaniaLight.rows[0].netWeightKg, 1724334370);
assert.equal(tanzaniaIndiaLight.rows[0].valueUsd, 506162678.581);
assert.equal(tanzaniaIndiaLight.rows[0].netWeightKg, 747795779.04);
assert.notEqual(indiaTanzaniaLight.rows[0].valueUsd, indiaTanzaniaOther.rows[0].valueUsd);
assert.notEqual(tanzaniaIndiaLight.rows[0].valueUsd, tanzaniaIndiaOther.rows[0].valueUsd);

const saudiEgyptImport = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const egyptSaudiExport = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const egyptSaudiImport = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const saudiEgyptExport = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["271012"],
  page: 1,
  perPage: 5,
});
const egyptSaudiOther = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
const saudiEgyptOther = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["271019"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiEgyptImport.rows[0].valueUsd, 4681455461.63);
assert.equal(saudiEgyptImport.rows[0].netWeightKg, 8025047830);
assert.equal(egyptSaudiExport.rows[0].valueUsd, 64895658.52);
assert.equal(egyptSaudiExport.rows[0].quantity, null);
assert.equal(egyptSaudiExport.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(egyptSaudiExport.rows[0].valueUsd, saudiEgyptImport.rows[0].valueUsd);
assert.equal(saudiEgyptExport.total, 0);
assert.equal(egyptSaudiImport.rows[0].valueUsd, 3650849657.565);
assert.equal(egyptSaudiImport.rows[0].quantity, null);
assert.equal(egyptSaudiImport.rows[0].netWeightKg, null);
assert.equal(egyptSaudiImport.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(egyptSaudiImport.rows[0].valueUsd, saudiEgyptImport.rows[0].valueUsd);
assert.equal(egyptSaudiOther.rows[0].valueUsd, 1068449382.902);
assert.equal(egyptSaudiOther.rows[0].quantity, null);
assert.equal(saudiEgyptOther.total, 0);
assert.notEqual(egyptSaudiOther.rows[0].valueUsd, egyptSaudiImport.rows[0].valueUsd);

const petroleumCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('271012', '271019')
  GROUP BY hs_code, year
`).all();
const petroleumCountByYear = new Map(petroleumCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(petroleumCountByYear.get("271012:2023"), 530);
assert.equal(petroleumCountByYear.get("271012:2024"), 420);
assert.equal(petroleumCountByYear.get("271012:2025"), 396);
assert.equal(petroleumCountByYear.get("271019:2023"), 1176);
assert.equal(petroleumCountByYear.get("271019:2024"), 1055);
assert.equal(petroleumCountByYear.get("271019:2025"), 1002);

const turkeySomaliaFlour = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "SOM",
  flow: "export",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const somaliaFlour = queryTrade(db, {
  reporterIso3: "SOM",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const turkeySomaliaGrain = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "SOM",
  flow: "export",
  year: 2024,
  hsCodes: ["1001"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeySomaliaFlour.rows[0].product, "Wheat or meslin flour");
assert.equal(turkeySomaliaFlour.rows[0].parentHs, null);
assert.equal(turkeySomaliaFlour.rows[0].valueUsd, 59017409);
assert.equal(turkeySomaliaFlour.rows[0].quantity, 183228059);
assert.equal(turkeySomaliaFlour.rows[0].netWeightKg, 183228059);
assert.equal(turkeySomaliaFlour.rows[0].quantityUnit, "kg");
assert.equal(somaliaFlour.total, 0);
assert.equal(turkeySomaliaGrain.total, 0);

const turkeyDjiboutiFlour = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DJI",
  flow: "export",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const djiboutiFlour = queryTrade(db, {
  reporterIso3: "DJI",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const turkeyDjiboutiGrain = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DJI",
  flow: "export",
  year: 2024,
  hsCodes: ["1001"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyDjiboutiFlour.rows[0].valueUsd, 58678832);
assert.equal(turkeyDjiboutiFlour.rows[0].netWeightKg, 171212240);
assert.equal(djiboutiFlour.total, 0);
assert.equal(turkeyDjiboutiGrain.rows[0].product, "Wheat and meslin");
assert.equal(turkeyDjiboutiGrain.rows[0].valueUsd, 2952327);
assert.equal(turkeyDjiboutiGrain.rows[0].netWeightKg, 8999350);
assert.notEqual(turkeyDjiboutiGrain.rows[0].hsCode, turkeyDjiboutiFlour.rows[0].hsCode);
assert.notEqual(turkeyDjiboutiGrain.rows[0].valueUsd, turkeyDjiboutiFlour.rows[0].valueUsd);

const turkeySudanFlour = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "SDN",
  flow: "export",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const sudanFlour = queryTrade(db, {
  reporterIso3: "SDN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeySudanFlour.rows[0].valueUsd, 37362897);
assert.equal(turkeySudanFlour.rows[0].netWeightKg, 107198417);
assert.equal(sudanFlour.total, 0);

const turkeyGhanaFlour = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const ghanaFlour = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const turkeyGhanaGrain = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["1001"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyGhanaFlour.rows[0].valueUsd, 35440442);
assert.equal(turkeyGhanaFlour.rows[0].netWeightKg, 106310976);
assert.equal(ghanaFlour.rows[0].valueUsd, 38663169.46);
assert.equal(ghanaFlour.rows[0].quantity, 54805469.675);
assert.equal(ghanaFlour.rows[0].netWeightKg, 94221526.5);
assert.notEqual(ghanaFlour.rows[0].quantity, ghanaFlour.rows[0].netWeightKg);
assert.notEqual(ghanaFlour.rows[0].valueUsd, turkeyGhanaFlour.rows[0].valueUsd);
assert.equal(turkeyGhanaGrain.rows[0].valueUsd, 81);
assert.equal(turkeyGhanaGrain.rows[0].netWeightKg, null);
assert.notEqual(turkeyGhanaGrain.rows[0].hsCode, turkeyGhanaFlour.rows[0].hsCode);
assert.notEqual(turkeyGhanaGrain.rows[0].valueUsd, turkeyGhanaFlour.rows[0].valueUsd);

const turkeyEgyptFlour = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const egyptFlour = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const turkeyEgyptGrain = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["1001"],
  page: 1,
  perPage: 5,
});
const egyptGrain = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1001"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyEgyptFlour.rows[0].valueUsd, 11078118);
assert.equal(turkeyEgyptFlour.rows[0].netWeightKg, 24019400);
assert.equal(egyptFlour.rows[0].valueUsd, 6521531.3);
assert.equal(egyptFlour.rows[0].quantity, null);
assert.equal(egyptFlour.rows[0].netWeightKg, null);
assert.notEqual(egyptFlour.rows[0].valueUsd, turkeyEgyptFlour.rows[0].valueUsd);
assert.equal(turkeyEgyptGrain.rows[0].valueUsd, 2372726);
assert.equal(turkeyEgyptGrain.rows[0].netWeightKg, 8366433);
assert.equal(egyptGrain.rows[0].valueUsd, 10.899);
assert.equal(egyptGrain.rows[0].netWeightKg, null);
assert.notEqual(egyptGrain.rows[0].hsCode, egyptFlour.rows[0].hsCode);
assert.notEqual(egyptGrain.rows[0].valueUsd, egyptFlour.rows[0].valueUsd);
assert.notEqual(turkeyEgyptGrain.rows[0].valueUsd, turkeyEgyptFlour.rows[0].valueUsd);

const turkeyKenyaFlour = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const kenyaFlour = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const kenyaGrain = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1001"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyKenyaFlour.rows[0].valueUsd, 19704536);
assert.equal(turkeyKenyaFlour.rows[0].netWeightKg, 54459028);
assert.equal(kenyaFlour.total, 0);
assert.equal(kenyaGrain.rows[0].valueUsd, 400.668);
assert.equal(kenyaGrain.rows[0].netWeightKg, 189.86);
assert.notEqual(kenyaGrain.rows[0].hsCode, turkeyKenyaFlour.rows[0].hsCode);
assert.notEqual(kenyaGrain.rows[0].valueUsd, turkeyKenyaFlour.rows[0].valueUsd);

const turkeyBeninFlour = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "BEN",
  flow: "export",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
const beninFlour = queryTrade(db, {
  reporterIso3: "BEN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["1101"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyBeninFlour.rows[0].valueUsd, 13528169);
assert.equal(turkeyBeninFlour.rows[0].netWeightKg, 43111487);
assert.equal(beninFlour.rows[0].valueUsd, 15569537.836);
assert.equal(beninFlour.rows[0].netWeightKg, 33927700);
assert.notEqual(beninFlour.rows[0].valueUsd, turkeyBeninFlour.rows[0].valueUsd);

const flourCounts = db.prepare(`
  SELECT year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code = '1101'
  GROUP BY year
`).all();
const flourByYear = new Map(flourCounts.map((row) => [row.year, row.n]));
assert.equal(flourByYear.get(2023), 371);
assert.equal(flourByYear.get(2024), 324);
assert.equal(flourByYear.get(2025), 292);

const chinaNigeriaScrap = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaScrap = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const japanNigeriaScrap = queryTrade(db, {
  reporterIso3: "JPN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const nigeriaJapanScrap = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "JPN",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaNigeriaScrap.total, 1);
assert.equal(chinaNigeriaScrap.rows[0].product, "Copper waste and scrap");
assert.equal(chinaNigeriaScrap.rows[0].category, "Minerals & energy");
assert.equal(chinaNigeriaScrap.rows[0].valueUsd, 92144058);
assert.equal(chinaNigeriaScrap.rows[0].netWeightKg, 11986593);
assert.equal(chinaNigeriaScrap.rows[0].quantity, 11986593);
assert.equal(chinaNigeriaScrap.rows[0].quantityUnit, "kg");
assert.equal(nigeriaChinaScrap.total, 0);
assert.equal(nigeriaJapanScrap.total, 0);
assert.equal(japanNigeriaScrap.rows[0].valueUsd, 92186426.334);
assert.equal(japanNigeriaScrap.rows[0].netWeightKg, 11017458);
assert.notEqual(japanNigeriaScrap.rows[0].valueUsd, chinaNigeriaScrap.rows[0].valueUsd);
assert.notEqual(japanNigeriaScrap.rows[0].netWeightKg, chinaNigeriaScrap.rows[0].netWeightKg);

const chinaKenyaScrap = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "KEN",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const kenyaChinaScrap = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const indiaKenyaScrap = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "KEN",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const kenyaIndiaScrap = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaKenyaScrap.rows[0].valueUsd, 54363324);
assert.equal(chinaKenyaScrap.rows[0].netWeightKg, 7246722);
assert.equal(kenyaChinaScrap.rows[0].valueUsd, 24178454.742);
assert.equal(kenyaChinaScrap.rows[0].netWeightKg, 3629410);
assert.notEqual(kenyaChinaScrap.rows[0].valueUsd, chinaKenyaScrap.rows[0].valueUsd);
assert.equal(indiaKenyaScrap.rows[0].valueUsd, 20695640.377);
assert.equal(indiaKenyaScrap.rows[0].netWeightKg, 2768630);
assert.equal(kenyaIndiaScrap.rows[0].valueUsd, 1448621.599);
assert.equal(kenyaIndiaScrap.rows[0].netWeightKg, 347154);
assert.notEqual(kenyaIndiaScrap.rows[0].valueUsd, indiaKenyaScrap.rows[0].valueUsd);
assert.notEqual(kenyaIndiaScrap.rows[0].valueUsd, kenyaChinaScrap.rows[0].valueUsd);

const chinaGhanaScrap = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GHA",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const ghanaChinaScrap = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaGhanaScrap.rows[0].valueUsd, 33175507);
assert.equal(chinaGhanaScrap.rows[0].netWeightKg, 4296424);
assert.equal(ghanaChinaScrap.rows[0].valueUsd, 3765870.454);
assert.equal(ghanaChinaScrap.rows[0].quantity, 250270.908);
assert.equal(ghanaChinaScrap.rows[0].netWeightKg, 1780300);
assert.notEqual(ghanaChinaScrap.rows[0].quantity, ghanaChinaScrap.rows[0].netWeightKg);
assert.notEqual(ghanaChinaScrap.rows[0].valueUsd, chinaGhanaScrap.rows[0].valueUsd);

const chinaSouthAfricaScrap = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaScrap = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaScrap.rows[0].valueUsd, 22508902);
assert.equal(chinaSouthAfricaScrap.rows[0].netWeightKg, 3574781);
assert.equal(southAfricaChinaScrap.rows[0].valueUsd, 17194542.205);
assert.equal(southAfricaChinaScrap.rows[0].netWeightKg, 3072396);
assert.notEqual(southAfricaChinaScrap.rows[0].valueUsd, chinaSouthAfricaScrap.rows[0].valueUsd);

const chinaTunisiaScrap = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "TUN",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const tunisiaChinaScrap = queryTrade(db, {
  reporterIso3: "TUN",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaTunisiaScrap.rows[0].valueUsd, 19793484);
assert.equal(chinaTunisiaScrap.rows[0].netWeightKg, 2560954);
assert.equal(tunisiaChinaScrap.rows[0].valueUsd, 1578980.789);
assert.equal(tunisiaChinaScrap.rows[0].quantity, null);
assert.equal(tunisiaChinaScrap.rows[0].netWeightKg, null);
assert.equal(tunisiaChinaScrap.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(tunisiaChinaScrap.rows[0].valueUsd, chinaTunisiaScrap.rows[0].valueUsd);

const chinaDrcScrap = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "COD",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const drcChinaScrap = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const drcChinaCathodes = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740311"],
  page: 1,
  perPage: 5,
});
const drcChinaOre = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2603"],
  page: 1,
  perPage: 5,
});
assert.equal(drcChinaScrap.rows[0].valueUsd, 9291622.544);
assert.equal(drcChinaScrap.rows[0].netWeightKg, 987248);
assert.equal(chinaDrcScrap.rows[0].valueUsd, 2721580);
assert.equal(chinaDrcScrap.rows[0].netWeightKg, 354759);
assert.notEqual(chinaDrcScrap.rows[0].valueUsd, drcChinaScrap.rows[0].valueUsd);
assert.equal(drcChinaCathodes.rows[0].valueUsd, 14303219693.7);
assert.equal(drcChinaOre.rows[0].valueUsd, 2141522675.196);
assert.notEqual(drcChinaScrap.rows[0].valueUsd, drcChinaCathodes.rows[0].valueUsd);
assert.notEqual(drcChinaScrap.rows[0].valueUsd, drcChinaOre.rows[0].valueUsd);

const turkeyLibyaScrap = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "LBY",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const libyaTurkeyScrap = queryTrade(db, {
  reporterIso3: "LBY",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyLibyaScrap.rows[0].valueUsd, 115252677);
assert.equal(turkeyLibyaScrap.rows[0].netWeightKg, 15293241);
assert.equal(libyaTurkeyScrap.total, 0);

const seychellesUaeScrap = queryTrade(db, {
  reporterIso3: "SYC",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
const uaeSeychellesScrap = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "SYC",
  flow: "import",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
assert.equal(seychellesUaeScrap.rows[0].valueUsd, 39814425.189);
assert.equal(seychellesUaeScrap.rows[0].quantity, null);
assert.equal(seychellesUaeScrap.rows[0].netWeightKg, null);
assert.equal(seychellesUaeScrap.rows[0].quantityStatus, "estimated_omitted");
assert.equal(uaeSeychellesScrap.total, 0);

const scrapCounts = db.prepare(`
  SELECT year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code = '740400'
  GROUP BY year
`).all();
const scrapByYear = new Map(scrapCounts.map((row) => [row.year, row.n]));
assert.equal(scrapByYear.get(2023), 291);
assert.equal(scrapByYear.get(2024), 248);
assert.equal(scrapByYear.get(2025), 228);

const chinaZambiaAnodes = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZMB",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const zambiaChinaAnodes = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const zambiaChinaCathodes = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740311"],
  page: 1,
  perPage: 5,
});
const zambiaChinaOre = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["2603"],
  page: 1,
  perPage: 5,
});
const zambiaChinaScrap = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740400"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaZambiaAnodes.total, 1);
assert.equal(chinaZambiaAnodes.rows[0].product, "Unrefined copper and copper anodes");
assert.equal(chinaZambiaAnodes.rows[0].category, "Minerals & energy");
assert.equal(chinaZambiaAnodes.rows[0].valueUsd, 3963244245);
assert.equal(chinaZambiaAnodes.rows[0].netWeightKg, 422441300);
assert.equal(chinaZambiaAnodes.rows[0].quantityUnit, "kg");
assert.equal(zambiaChinaAnodes.rows[0].valueUsd, 1898215754.722);
assert.equal(zambiaChinaAnodes.rows[0].netWeightKg, 206057651);
assert.notEqual(zambiaChinaAnodes.rows[0].valueUsd, chinaZambiaAnodes.rows[0].valueUsd);
assert.equal(zambiaChinaCathodes.rows[0].valueUsd, 369904056.019);
assert.equal(zambiaChinaOre.rows[0].valueUsd, 12721610.261);
assert.equal(zambiaChinaScrap.total, 0);
assert.notEqual(zambiaChinaAnodes.rows[0].valueUsd, zambiaChinaCathodes.rows[0].valueUsd);
assert.notEqual(zambiaChinaAnodes.rows[0].valueUsd, zambiaChinaOre.rows[0].valueUsd);

const indiaZambiaAnodes = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZMB",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const zambiaIndiaAnodes = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaZambiaAnodes.rows[0].valueUsd, 1591306071.092);
assert.equal(indiaZambiaAnodes.rows[0].netWeightKg, 178969110);
assert.equal(zambiaIndiaAnodes.total, 0);

const drcChinaAnodes = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const chinaDrcAnodes = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "COD",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(drcChinaAnodes.rows[0].valueUsd, 1224795923.18);
assert.equal(drcChinaAnodes.rows[0].netWeightKg, 146710283);
assert.equal(chinaDrcAnodes.rows[0].valueUsd, 1123028312);
assert.equal(chinaDrcAnodes.rows[0].netWeightKg, 123831030);
assert.notEqual(chinaDrcAnodes.rows[0].valueUsd, drcChinaAnodes.rows[0].valueUsd);
assert.equal(drcChinaCathodes.rows[0].valueUsd, 14303219693.7);
assert.equal(drcChinaOre.rows[0].valueUsd, 2141522675.196);
assert.notEqual(drcChinaAnodes.rows[0].valueUsd, drcChinaCathodes.rows[0].valueUsd);
assert.notEqual(drcChinaAnodes.rows[0].valueUsd, drcChinaOre.rows[0].valueUsd);

const southAfricaChinaAnodes = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaAnodes = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaChinaAnodes.rows[0].valueUsd, 384322960.222);
assert.equal(southAfricaChinaAnodes.rows[0].netWeightKg, 43502276);
assert.equal(chinaSouthAfricaAnodes.rows[0].valueUsd, 576023760);
assert.equal(chinaSouthAfricaAnodes.rows[0].netWeightKg, 63327410);
assert.notEqual(southAfricaChinaAnodes.rows[0].valueUsd, chinaSouthAfricaAnodes.rows[0].valueUsd);

const zambiaSingaporeAnodes = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "SGP",
  flow: "export",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const singaporeZambiaAnodes = queryTrade(db, {
  reporterIso3: "SGP",
  partnerIso3: "ZMB",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(zambiaSingaporeAnodes.rows[0].valueUsd, 110393322.06);
assert.equal(zambiaSingaporeAnodes.rows[0].netWeightKg, 12068600);
assert.equal(singaporeZambiaAnodes.total, 0);

const drcUaeAnodes = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const uaeDrcAnodes = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "COD",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(drcUaeAnodes.rows[0].valueUsd, 87157294.193);
assert.equal(drcUaeAnodes.rows[0].netWeightKg, 14034496);
assert.equal(uaeDrcAnodes.total, 0);

const tanzaniaChinaAnodes = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const chinaTanzaniaAnodes = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "TZA",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const tanzaniaChinaAnodeImport = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaChinaAnodes.rows[0].valueUsd, 115.812);
assert.equal(tanzaniaChinaAnodes.rows[0].netWeightKg, 60.9);
assert.equal(chinaTanzaniaAnodes.rows[0].valueUsd, 154283500);
assert.equal(chinaTanzaniaAnodes.rows[0].netWeightKg, 17478669);
assert.equal(tanzaniaChinaAnodeImport.rows[0].valueUsd, 1822.898);
assert.equal(tanzaniaChinaAnodeImport.rows[0].netWeightKg, 2661);
assert.notEqual(tanzaniaChinaAnodes.rows[0].valueUsd, chinaTanzaniaAnodes.rows[0].valueUsd);
assert.notEqual(tanzaniaChinaAnodeImport.rows[0].valueUsd, tanzaniaChinaAnodes.rows[0].valueUsd);

const nigeriaChinaAnodes = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const chinaNigeriaAnodes = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaAnodeImport = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaChinaAnodes.rows[0].valueUsd, 607643.637);
assert.equal(nigeriaChinaAnodes.rows[0].netWeightKg, 150000);
assert.equal(chinaNigeriaAnodes.rows[0].valueUsd, 98790598);
assert.equal(chinaNigeriaAnodes.rows[0].netWeightKg, 11143525);
assert.equal(nigeriaChinaAnodeImport.rows[0].valueUsd, 3.375);
assert.equal(nigeriaChinaAnodeImport.rows[0].netWeightKg, 12);
assert.notEqual(nigeriaChinaAnodes.rows[0].valueUsd, chinaNigeriaAnodes.rows[0].valueUsd);
assert.notEqual(nigeriaChinaAnodeImport.rows[0].valueUsd, nigeriaChinaAnodes.rows[0].valueUsd);

const egyptIndiaAnodes = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptIndiaAnodes.rows[0].valueUsd, 8468.289);
assert.equal(egyptIndiaAnodes.rows[0].quantity, null);
assert.equal(egyptIndiaAnodes.rows[0].netWeightKg, null);
assert.equal(egyptIndiaAnodes.rows[0].quantityStatus, "estimated_omitted");
assert.equal(egyptIndiaAnodes.rows[0].weightStatus, "estimated_omitted");

const ghanaChinaAnodes = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
const ghanaMalaysiaAnodes = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "MYS",
  flow: "import",
  year: 2024,
  hsCodes: ["740200"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaChinaAnodes.rows[0].valueUsd, 80444.19);
assert.equal(ghanaChinaAnodes.rows[0].quantity, null);
assert.equal(ghanaChinaAnodes.rows[0].netWeightKg, 506.33);
assert.equal(ghanaChinaAnodes.rows[0].quantityStatus, "not_reported");
assert.equal(ghanaChinaAnodes.rows[0].weightStatus, "reported");
assert.equal(ghanaMalaysiaAnodes.rows[0].valueUsd, 335.23);
assert.equal(ghanaMalaysiaAnodes.rows[0].quantity, 13);
assert.equal(ghanaMalaysiaAnodes.rows[0].netWeightKg, 0.94);
assert.notEqual(ghanaMalaysiaAnodes.rows[0].quantity, ghanaMalaysiaAnodes.rows[0].netWeightKg);

const anodeCounts = db.prepare(`
  SELECT year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code = '740200'
  GROUP BY year
`).all();
const anodeByYear = new Map(anodeCounts.map((row) => [row.year, row.n]));
assert.equal(anodeByYear.get(2023), 84);
assert.equal(anodeByYear.get(2024), 78);
assert.equal(anodeByYear.get(2025), 92);

const saudiSudanSheep = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "SDN",
  flow: "import",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const sudanSaudiSheep = queryTrade(db, {
  reporterIso3: "SDN",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiSudanSheep.total, 1);
assert.equal(saudiSudanSheep.rows[0].product, "Sheep, live");
assert.equal(saudiSudanSheep.rows[0].valueUsd, 715908975.169);
assert.equal(saudiSudanSheep.rows[0].quantity, null);
assert.equal(saudiSudanSheep.rows[0].netWeightKg, 132349800);
assert.equal(saudiSudanSheep.rows[0].quantityUnitCode, 5);
assert.equal(saudiSudanSheep.rows[0].quantityUnit, null);
assert.equal(saudiSudanSheep.rows[0].quantityStatus, "estimated_omitted");
assert.equal(saudiSudanSheep.rows[0].weightStatus, "reported");
assert.equal(sudanSaudiSheep.total, 0);

const saudiSomaliaSheep = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const saudiSomaliaGoats = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
const saudiSomaliaCattle = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
const somaliaSaudiSheep = queryTrade(db, {
  reporterIso3: "SOM",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiSomaliaSheep.rows[0].valueUsd, 264795038.18);
assert.equal(saudiSomaliaSheep.rows[0].netWeightKg, 81962985);
assert.equal(saudiSomaliaSheep.rows[0].quantity, null);
assert.equal(saudiSomaliaGoats.rows[0].product, "Goats, live");
assert.equal(saudiSomaliaGoats.rows[0].valueUsd, 159999.996);
assert.equal(saudiSomaliaGoats.rows[0].netWeightKg, 60000);
assert.equal(saudiSomaliaCattle.total, 0);
assert.equal(somaliaSaudiSheep.total, 0);
assert.notEqual(saudiSomaliaSheep.rows[0].valueUsd, saudiSomaliaGoats.rows[0].valueUsd);
assert.notEqual(saudiSudanSheep.rows[0].valueUsd, saudiSomaliaSheep.rows[0].valueUsd);

const saudiDjiboutiSheep = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "DJI",
  flow: "import",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const djiboutiSaudiSheep = queryTrade(db, {
  reporterIso3: "DJI",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiDjiboutiSheep.rows[0].valueUsd, 81956913.951);
assert.equal(saudiDjiboutiSheep.rows[0].quantity, null);
assert.equal(saudiDjiboutiSheep.rows[0].netWeightKg, 26831720);
assert.equal(djiboutiSaudiSheep.total, 0);

const saudiSudanGoats = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "SDN",
  flow: "import",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiSudanGoats.rows[0].valueUsd, 11502497.312);
assert.equal(saudiSudanGoats.rows[0].quantity, null);
assert.equal(saudiSudanGoats.rows[0].netWeightKg, 1954001);
assert.notEqual(saudiSudanGoats.rows[0].valueUsd, saudiSudanSheep.rows[0].valueUsd);

const omanSomaliaGoats = queryTrade(db, {
  reporterIso3: "OMN",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
const omanSomaliaSheep = queryTrade(db, {
  reporterIso3: "OMN",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const omanSomaliaCattle = queryTrade(db, {
  reporterIso3: "OMN",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
const somaliaOmanGoats = queryTrade(db, {
  reporterIso3: "SOM",
  partnerIso3: "OMN",
  flow: "export",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
assert.equal(omanSomaliaGoats.rows[0].valueUsd, 93052392.572);
assert.equal(omanSomaliaGoats.rows[0].quantity, null);
assert.equal(omanSomaliaGoats.rows[0].netWeightKg, 13811154);
assert.equal(omanSomaliaSheep.rows[0].valueUsd, 67508800.935);
assert.equal(omanSomaliaSheep.rows[0].netWeightKg, 10277487);
assert.equal(omanSomaliaCattle.rows[0].product, "Cattle, live, other than pure-bred");
assert.equal(omanSomaliaCattle.rows[0].valueUsd, 48908340.626);
assert.equal(omanSomaliaCattle.rows[0].quantity, null);
assert.equal(omanSomaliaCattle.rows[0].netWeightKg, 20593850);
assert.equal(somaliaOmanGoats.total, 0);
assert.notEqual(omanSomaliaGoats.rows[0].valueUsd, omanSomaliaSheep.rows[0].valueUsd);
assert.notEqual(omanSomaliaSheep.rows[0].valueUsd, omanSomaliaCattle.rows[0].valueUsd);
assert.notEqual(omanSomaliaCattle.rows[0].valueUsd, omanSomaliaGoats.rows[0].valueUsd);

const kenyaOmanSheep = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "OMN",
  flow: "export",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const omanKenyaSheep = queryTrade(db, {
  reporterIso3: "OMN",
  partnerIso3: "KEN",
  flow: "import",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const kenyaOmanCattle = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "OMN",
  flow: "export",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
const omanKenyaCattle = queryTrade(db, {
  reporterIso3: "OMN",
  partnerIso3: "KEN",
  flow: "import",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaOmanSheep.rows[0].valueUsd, 1567872.59);
assert.equal(kenyaOmanSheep.rows[0].quantity, 9500);
assert.equal(kenyaOmanSheep.rows[0].quantityUnit, "number");
assert.equal(kenyaOmanSheep.rows[0].quantityUnitCode, 5);
assert.equal(kenyaOmanSheep.rows[0].netWeightKg, 442500);
assert.equal(kenyaOmanSheep.rows[0].quantityStatus, "reported");
assert.equal(kenyaOmanSheep.rows[0].weightStatus, "reported");
assert.notEqual(kenyaOmanSheep.rows[0].quantity, kenyaOmanSheep.rows[0].netWeightKg);
assert.equal(omanKenyaSheep.rows[0].valueUsd, 1438657.995);
assert.equal(omanKenyaSheep.rows[0].quantity, null);
assert.equal(omanKenyaSheep.rows[0].netWeightKg, 348738);
assert.notEqual(kenyaOmanSheep.rows[0].valueUsd, omanKenyaSheep.rows[0].valueUsd);
assert.notEqual(kenyaOmanSheep.rows[0].netWeightKg, omanKenyaSheep.rows[0].netWeightKg);
assert.equal(kenyaOmanCattle.rows[0].valueUsd, 853202.162);
assert.equal(kenyaOmanCattle.rows[0].quantity, 1909);
assert.equal(kenyaOmanCattle.rows[0].quantityUnit, "number");
assert.equal(kenyaOmanCattle.rows[0].netWeightKg, 716150);
assert.notEqual(kenyaOmanCattle.rows[0].quantity, kenyaOmanCattle.rows[0].netWeightKg);
assert.equal(omanKenyaCattle.rows[0].valueUsd, 676879.063);
assert.equal(omanKenyaCattle.rows[0].quantity, null);
assert.equal(omanKenyaCattle.rows[0].netWeightKg, 380000);
assert.notEqual(kenyaOmanCattle.rows[0].valueUsd, omanKenyaCattle.rows[0].valueUsd);
assert.notEqual(kenyaOmanCattle.rows[0].valueUsd, kenyaOmanSheep.rows[0].valueUsd);

const qatarSomaliaSheep = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const qatarSomaliaGoats = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
const qatarSomaliaCattle = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
assert.equal(qatarSomaliaSheep.rows[0].valueUsd, 9642823.849);
assert.equal(qatarSomaliaSheep.rows[0].quantity, null);
assert.equal(qatarSomaliaSheep.rows[0].netWeightKg, 2827867);
assert.equal(qatarSomaliaGoats.rows[0].valueUsd, 4538604.562);
assert.equal(qatarSomaliaGoats.rows[0].netWeightKg, 1460575);
assert.equal(qatarSomaliaCattle.rows[0].valueUsd, 4111224.189);
assert.equal(qatarSomaliaCattle.rows[0].netWeightKg, 1408300);
assert.notEqual(qatarSomaliaSheep.rows[0].valueUsd, qatarSomaliaGoats.rows[0].valueUsd);
assert.notEqual(qatarSomaliaGoats.rows[0].valueUsd, qatarSomaliaCattle.rows[0].valueUsd);

const kuwaitSomaliaSheep = queryTrade(db, {
  reporterIso3: "KWT",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const kuwaitSomaliaCattle = queryTrade(db, {
  reporterIso3: "KWT",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
const kuwaitSomaliaGoats = queryTrade(db, {
  reporterIso3: "KWT",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
assert.equal(kuwaitSomaliaSheep.rows[0].valueUsd, 4923235);
assert.equal(kuwaitSomaliaSheep.rows[0].quantity, null);
assert.equal(kuwaitSomaliaSheep.rows[0].netWeightKg, null);
assert.equal(kuwaitSomaliaSheep.rows[0].quantityStatus, "estimated_omitted");
assert.equal(kuwaitSomaliaSheep.rows[0].weightStatus, "estimated_omitted");
assert.equal(kuwaitSomaliaCattle.rows[0].valueUsd, 926477);
assert.equal(kuwaitSomaliaCattle.rows[0].quantity, null);
assert.equal(kuwaitSomaliaCattle.rows[0].netWeightKg, null);
assert.equal(kuwaitSomaliaGoats.rows[0].valueUsd, 73848);
assert.equal(kuwaitSomaliaGoats.rows[0].quantity, null);
assert.equal(kuwaitSomaliaGoats.rows[0].netWeightKg, null);
assert.notEqual(kuwaitSomaliaSheep.rows[0].valueUsd, kuwaitSomaliaCattle.rows[0].valueUsd);
assert.notEqual(kuwaitSomaliaCattle.rows[0].valueUsd, kuwaitSomaliaGoats.rows[0].valueUsd);

const yemenSomaliaSheep = queryTrade(db, {
  reporterIso3: "YEM",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010410"],
  page: 1,
  perPage: 5,
});
const yemenSomaliaCattle = queryTrade(db, {
  reporterIso3: "YEM",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
const yemenSomaliaGoats = queryTrade(db, {
  reporterIso3: "YEM",
  partnerIso3: "SOM",
  flow: "import",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
assert.equal(yemenSomaliaSheep.rows[0].valueUsd, 7249260);
assert.equal(yemenSomaliaSheep.rows[0].quantity, null);
assert.equal(yemenSomaliaSheep.rows[0].netWeightKg, 4817140);
assert.equal(yemenSomaliaCattle.rows[0].valueUsd, 2035010);
assert.equal(yemenSomaliaCattle.rows[0].quantity, null);
assert.equal(yemenSomaliaCattle.rows[0].netWeightKg, 879160);
assert.equal(yemenSomaliaGoats.total, 0);
assert.notEqual(yemenSomaliaSheep.rows[0].valueUsd, yemenSomaliaCattle.rows[0].valueUsd);

const uaeKenyaGoats = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "KEN",
  flow: "import",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
const kenyaUaeGoats = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["010420"],
  page: 1,
  perPage: 5,
});
const ethiopiaSaudiCattle = queryTrade(db, {
  reporterIso3: "ETH",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
const saudiEthiopiaCattle = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "ETH",
  flow: "import",
  year: 2024,
  hsCodes: ["010229"],
  page: 1,
  perPage: 5,
});
assert.equal(uaeKenyaGoats.total, 0);
assert.equal(kenyaUaeGoats.total, 0);
assert.equal(ethiopiaSaudiCattle.total, 0);
assert.equal(saudiEthiopiaCattle.total, 0);

const livePriceLinks = db.prepare(`
  SELECT COUNT(*) AS n FROM price_series
  WHERE related_hs IN ('010229', '010410', '010420')
`).get().n;
assert.equal(livePriceLinks, 0);

const liveCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('010229', '010410', '010420')
  GROUP BY hs_code, year
`).all();
const liveByKey = new Map(liveCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(liveByKey.get("010229:2023"), 18);
assert.equal(liveByKey.get("010229:2024"), 10);
assert.equal(liveByKey.get("010229:2025"), 11);
assert.equal(liveByKey.get("010410:2023"), 33);
assert.equal(liveByKey.get("010410:2024"), 23);
assert.equal(liveByKey.get("010410:2025"), 16);
assert.equal(liveByKey.get("010420:2023"), 20);
assert.equal(liveByKey.get("010420:2024"), 18);
assert.equal(liveByKey.get("010420:2025"), 20);

const moroccoPakistanAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "PAK",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const pakistanMoroccoAcid = queryTrade(db, {
  reporterIso3: "PAK",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoPakistanAcid.total, 1);
assert.equal(moroccoPakistanAcid.rows[0].product, "Phosphoric acid and polyphosphoric acids");
assert.equal(moroccoPakistanAcid.rows[0].valueUsd, 1056110856.277);
assert.equal(moroccoPakistanAcid.rows[0].quantity, 1601095400);
assert.equal(moroccoPakistanAcid.rows[0].netWeightKg, 1601095400);
assert.equal(moroccoPakistanAcid.rows[0].quantityUnit, "kg");
assert.equal(moroccoPakistanAcid.rows[0].quantityUnitCode, 8);
assert.equal(pakistanMoroccoAcid.rows[0].valueUsd, 404428473.88);
assert.equal(pakistanMoroccoAcid.rows[0].quantity, 781637800);
assert.equal(pakistanMoroccoAcid.rows[0].netWeightKg, 781637800);
assert.notEqual(moroccoPakistanAcid.rows[0].valueUsd, pakistanMoroccoAcid.rows[0].valueUsd);
assert.notEqual(moroccoPakistanAcid.rows[0].netWeightKg, pakistanMoroccoAcid.rows[0].netWeightKg);

const moroccoIndiaAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoAcid = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaRock = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["2510"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaDap = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["310530"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaTsp = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["310311"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoIndiaAcid.rows[0].valueUsd, 788396507.261);
assert.equal(moroccoIndiaAcid.rows[0].quantity, 1201537200);
assert.equal(moroccoIndiaAcid.rows[0].netWeightKg, 1201537200);
assert.equal(indiaMoroccoAcid.rows[0].valueUsd, 395802676.814);
assert.equal(indiaMoroccoAcid.rows[0].quantity, 425092000);
assert.equal(indiaMoroccoAcid.rows[0].netWeightKg, 425092000);
assert.equal(moroccoIndiaRock.rows[0].valueUsd, 217187614.907);
assert.equal(moroccoIndiaDap.rows[0].valueUsd, 1206751491.601);
assert.equal(moroccoIndiaTsp.rows[0].valueUsd, 423914483.087);
assert.notEqual(moroccoIndiaAcid.rows[0].valueUsd, indiaMoroccoAcid.rows[0].valueUsd);
assert.notEqual(moroccoIndiaAcid.rows[0].valueUsd, moroccoIndiaRock.rows[0].valueUsd);
assert.notEqual(moroccoIndiaAcid.rows[0].valueUsd, moroccoIndiaDap.rows[0].valueUsd);
assert.notEqual(moroccoIndiaAcid.rows[0].valueUsd, moroccoIndiaTsp.rows[0].valueUsd);
assert.notEqual(moroccoIndiaRock.rows[0].valueUsd, moroccoIndiaDap.rows[0].valueUsd);
assert.notEqual(moroccoIndiaDap.rows[0].valueUsd, moroccoIndiaTsp.rows[0].valueUsd);

const senegalIndiaAcid = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const indiaSenegalAcid = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "SEN",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const senegalIndiaRock = queryTrade(db, {
  reporterIso3: "SEN",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["2510"],
  page: 1,
  perPage: 5,
});
assert.equal(senegalIndiaAcid.rows[0].valueUsd, 434924154.634);
assert.equal(senegalIndiaAcid.rows[0].quantity, 499184767);
assert.equal(senegalIndiaAcid.rows[0].netWeightKg, 499184767);
assert.equal(indiaSenegalAcid.rows[0].valueUsd, 455480882.228);
assert.equal(indiaSenegalAcid.rows[0].quantity, 470170000);
assert.equal(indiaSenegalAcid.rows[0].netWeightKg, 470170000);
assert.equal(senegalIndiaRock.rows[0].valueUsd, 29802487.051);
assert.notEqual(senegalIndiaAcid.rows[0].valueUsd, indiaSenegalAcid.rows[0].valueUsd);
assert.notEqual(senegalIndiaAcid.rows[0].netWeightKg, indiaSenegalAcid.rows[0].netWeightKg);
assert.notEqual(senegalIndiaAcid.rows[0].valueUsd, senegalIndiaRock.rows[0].valueUsd);

const tunisiaIndiaAcid = queryTrade(db, {
  reporterIso3: "TUN",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const indiaTunisiaAcid = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TUN",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
assert.equal(tunisiaIndiaAcid.rows[0].valueUsd, 115927527.788);
assert.equal(tunisiaIndiaAcid.rows[0].quantity, null);
assert.equal(tunisiaIndiaAcid.rows[0].netWeightKg, null);
assert.equal(tunisiaIndiaAcid.rows[0].quantityStatus, "estimated_omitted");
assert.equal(tunisiaIndiaAcid.rows[0].weightStatus, "estimated_omitted");
assert.equal(indiaTunisiaAcid.rows[0].valueUsd, 116883354.98);
assert.equal(indiaTunisiaAcid.rows[0].quantity, 121098000);
assert.equal(indiaTunisiaAcid.rows[0].netWeightKg, 121098000);
assert.equal(indiaTunisiaAcid.rows[0].quantityStatus, "reported");
assert.notEqual(tunisiaIndiaAcid.rows[0].valueUsd, indiaTunisiaAcid.rows[0].valueUsd);

const moroccoTurkiyeAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const turkiyeMoroccoAcid = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoTurkiyeAcid.rows[0].valueUsd, 231880806.088);
assert.equal(moroccoTurkiyeAcid.rows[0].quantity, 352478840);
assert.equal(moroccoTurkiyeAcid.rows[0].netWeightKg, 352478840);
assert.equal(turkiyeMoroccoAcid.rows[0].valueUsd, 156145590);
assert.equal(turkiyeMoroccoAcid.rows[0].quantity, 283492370);
assert.equal(turkiyeMoroccoAcid.rows[0].netWeightKg, 283492370);
assert.notEqual(moroccoTurkiyeAcid.rows[0].valueUsd, turkiyeMoroccoAcid.rows[0].valueUsd);
assert.notEqual(moroccoTurkiyeAcid.rows[0].netWeightKg, turkiyeMoroccoAcid.rows[0].netWeightKg);

const southAfricaIndiaAcid = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const indiaSouthAfricaAcid = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaIndiaAcid.rows[0].valueUsd, 41249895.343);
assert.equal(southAfricaIndiaAcid.rows[0].quantity, 85064600);
assert.equal(southAfricaIndiaAcid.rows[0].netWeightKg, 85064600);
assert.equal(indiaSouthAfricaAcid.rows[0].valueUsd, 34200838.439);
assert.equal(indiaSouthAfricaAcid.rows[0].quantity, 40612700);
assert.equal(indiaSouthAfricaAcid.rows[0].netWeightKg, 40612700);
assert.notEqual(southAfricaIndiaAcid.rows[0].valueUsd, indiaSouthAfricaAcid.rows[0].valueUsd);
assert.notEqual(southAfricaIndiaAcid.rows[0].netWeightKg, indiaSouthAfricaAcid.rows[0].netWeightKg);

const moroccoBangladeshAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "BGD",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const bangladeshMoroccoAcid = queryTrade(db, {
  reporterIso3: "BGD",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const southAfricaBangladeshAcid = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "BGD",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const bangladeshSouthAfricaAcid = queryTrade(db, {
  reporterIso3: "BGD",
  partnerIso3: "ZAF",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoBangladeshAcid.rows[0].valueUsd, 25712038.938);
assert.equal(moroccoBangladeshAcid.rows[0].quantity, 37957600);
assert.equal(moroccoBangladeshAcid.rows[0].netWeightKg, 37957600);
assert.equal(bangladeshMoroccoAcid.total, 0);
assert.equal(southAfricaBangladeshAcid.rows[0].valueUsd, 14191214.474);
assert.equal(southAfricaBangladeshAcid.rows[0].quantity, 30542680);
assert.equal(southAfricaBangladeshAcid.rows[0].netWeightKg, 30542680);
assert.equal(bangladeshSouthAfricaAcid.total, 0);
assert.notEqual(moroccoBangladeshAcid.rows[0].valueUsd, southAfricaBangladeshAcid.rows[0].valueUsd);

const moroccoChinaAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const chinaMoroccoAcid = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const moroccoIndonesiaAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IDN",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const indonesiaMoroccoAcid = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const thailandMoroccoAcid = queryTrade(db, {
  reporterIso3: "THA",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const moroccoThailandAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "THA",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoChinaAcid.total, 0);
assert.equal(chinaMoroccoAcid.total, 0);
assert.equal(moroccoIndonesiaAcid.total, 0);
assert.equal(indonesiaMoroccoAcid.total, 0);
assert.equal(thailandMoroccoAcid.rows[0].valueUsd, 7404474.622);
assert.equal(thailandMoroccoAcid.rows[0].quantity, 7006269);
assert.equal(thailandMoroccoAcid.rows[0].netWeightKg, 7006269);
assert.equal(moroccoThailandAcid.total, 0);

const jordanAlgeriaAcid = queryTrade(db, {
  reporterIso3: "JOR",
  partnerIso3: "DZA",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const algeriaJordanAcid = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "JOR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const jordanEgyptAcid = queryTrade(db, {
  reporterIso3: "JOR",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const egyptJordanAcid = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "JOR",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const chinaEgyptAcid = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const egyptChinaAcid = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
assert.equal(jordanAlgeriaAcid.rows[0].valueUsd, 8295021.412);
assert.equal(jordanAlgeriaAcid.rows[0].quantity, 18262700);
assert.equal(jordanAlgeriaAcid.rows[0].netWeightKg, 18262700);
assert.equal(algeriaJordanAcid.rows[0].valueUsd, 15853738);
assert.equal(algeriaJordanAcid.rows[0].quantity, null);
assert.equal(algeriaJordanAcid.rows[0].netWeightKg, null);
assert.equal(algeriaJordanAcid.rows[0].quantityStatus, "estimated_omitted");
assert.equal(algeriaJordanAcid.rows[0].weightStatus, "estimated_omitted");
assert.notEqual(jordanAlgeriaAcid.rows[0].valueUsd, algeriaJordanAcid.rows[0].valueUsd);
assert.equal(jordanEgyptAcid.rows[0].valueUsd, 5276376.153);
assert.equal(jordanEgyptAcid.rows[0].quantity, 9086470);
assert.equal(jordanEgyptAcid.rows[0].netWeightKg, 9086470);
assert.equal(egyptJordanAcid.rows[0].valueUsd, 6858364.28);
assert.equal(egyptJordanAcid.rows[0].quantity, null);
assert.equal(egyptJordanAcid.rows[0].netWeightKg, null);
assert.notEqual(jordanEgyptAcid.rows[0].valueUsd, egyptJordanAcid.rows[0].valueUsd);
assert.equal(chinaEgyptAcid.rows[0].valueUsd, 3804710);
assert.equal(chinaEgyptAcid.rows[0].quantity, 3759849);
assert.equal(chinaEgyptAcid.rows[0].netWeightKg, 3759849);
assert.equal(egyptChinaAcid.rows[0].valueUsd, 4770298.508);
assert.equal(egyptChinaAcid.rows[0].quantity, null);
assert.equal(egyptChinaAcid.rows[0].netWeightKg, null);
assert.equal(egyptChinaAcid.rows[0].quantityStatus, "estimated_omitted");
assert.equal(egyptChinaAcid.rows[0].weightStatus, "estimated_omitted");
assert.notEqual(chinaEgyptAcid.rows[0].valueUsd, egyptChinaAcid.rows[0].valueUsd);
assert.notEqual(egyptChinaAcid.rows[0].valueUsd, egyptJordanAcid.rows[0].valueUsd);

const ghanaChinaAcid = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const chinaGhanaAcid = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaChinaAcid.rows[0].valueUsd, 432830.034);
assert.equal(ghanaChinaAcid.rows[0].quantity, 182429.2);
assert.equal(ghanaChinaAcid.rows[0].netWeightKg, 453232);
assert.equal(ghanaChinaAcid.rows[0].quantityStatus, "reported");
assert.equal(ghanaChinaAcid.rows[0].weightStatus, "reported");
assert.notEqual(ghanaChinaAcid.rows[0].quantity, ghanaChinaAcid.rows[0].netWeightKg);
assert.equal(chinaGhanaAcid.rows[0].valueUsd, 363721);
assert.equal(chinaGhanaAcid.rows[0].quantity, 371600);
assert.equal(chinaGhanaAcid.rows[0].netWeightKg, 371600);
assert.notEqual(ghanaChinaAcid.rows[0].valueUsd, chinaGhanaAcid.rows[0].valueUsd);
assert.notEqual(ghanaChinaAcid.rows[0].netWeightKg, chinaGhanaAcid.rows[0].netWeightKg);

const acidPriceLinks = db.prepare(`
  SELECT COUNT(*) AS n FROM price_series WHERE related_hs = '280920'
`).get().n;
assert.equal(acidPriceLinks, 0);

const moroccoUaeSulfur = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const uaeMoroccoSulfur = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const uaeMoroccoAcid = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const moroccoUaeAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoUaeSulfur.total, 1);
assert.equal(moroccoUaeSulfur.rows[0].product, "Sulfur, other than sublimed, precipitated, or colloidal");
assert.equal(moroccoUaeSulfur.rows[0].valueUsd, 553482538.295);
assert.equal(moroccoUaeSulfur.rows[0].quantity, 5081742000);
assert.equal(moroccoUaeSulfur.rows[0].netWeightKg, 5081742000);
assert.equal(moroccoUaeSulfur.rows[0].quantityUnit, "kg");
assert.equal(moroccoUaeSulfur.rows[0].quantityUnitCode, 8);
assert.equal(uaeMoroccoSulfur.total, 0);
assert.equal(uaeMoroccoAcid.total, 0);
assert.equal(moroccoUaeAcid.total, 0);

const moroccoKazakhstanSulfur = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "KAZ",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const kazakhstanMoroccoSulfur = queryTrade(db, {
  reporterIso3: "KAZ",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const kazakhstanMoroccoAcid = queryTrade(db, {
  reporterIso3: "KAZ",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const moroccoKazakhstanAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "KAZ",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoKazakhstanSulfur.rows[0].valueUsd, 879375926.637);
assert.equal(moroccoKazakhstanSulfur.rows[0].quantity, 8114826000);
assert.equal(moroccoKazakhstanSulfur.rows[0].netWeightKg, 8114826000);
assert.equal(kazakhstanMoroccoSulfur.rows[0].valueUsd, 236786482.19);
assert.equal(kazakhstanMoroccoSulfur.rows[0].quantity, 3606620000);
assert.equal(kazakhstanMoroccoSulfur.rows[0].netWeightKg, 3606620000);
assert.equal(kazakhstanMoroccoAcid.total, 0);
assert.equal(moroccoKazakhstanAcid.total, 0);
assert.notEqual(moroccoKazakhstanSulfur.rows[0].valueUsd, kazakhstanMoroccoSulfur.rows[0].valueUsd);
assert.notEqual(moroccoKazakhstanSulfur.rows[0].valueUsd, moroccoUaeSulfur.rows[0].valueUsd);
assert.notEqual(moroccoKazakhstanSulfur.rows[0].netWeightKg, kazakhstanMoroccoSulfur.rows[0].netWeightKg);

const moroccoSaudiSulfur = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const saudiMoroccoSulfur = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const saudiMoroccoAcid = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoSaudiSulfur.rows[0].valueUsd, 218735380.117);
assert.equal(moroccoSaudiSulfur.rows[0].quantity, 1830261000);
assert.equal(moroccoSaudiSulfur.rows[0].netWeightKg, 1830261000);
assert.equal(saudiMoroccoSulfur.rows[0].valueUsd, 68174.932);
assert.equal(saudiMoroccoSulfur.rows[0].quantity, 300000);
assert.equal(saudiMoroccoSulfur.rows[0].netWeightKg, 300000);
assert.equal(saudiMoroccoAcid.total, 0);
assert.notEqual(moroccoSaudiSulfur.rows[0].valueUsd, saudiMoroccoSulfur.rows[0].valueUsd);
assert.notEqual(moroccoSaudiSulfur.rows[0].netWeightKg, saudiMoroccoSulfur.rows[0].netWeightKg);

const moroccoQatarSulfur = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "QAT",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const qatarMoroccoSulfur = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const moroccoKuwaitSulfur = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "KWT",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const kuwaitMoroccoSulfur = queryTrade(db, {
  reporterIso3: "KWT",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoQatarSulfur.rows[0].valueUsd, 53034930.692);
assert.equal(moroccoQatarSulfur.rows[0].quantity, 415391800);
assert.equal(moroccoQatarSulfur.rows[0].netWeightKg, 415391800);
assert.equal(qatarMoroccoSulfur.rows[0].valueUsd, 23974849.102);
assert.equal(qatarMoroccoSulfur.rows[0].quantity, 208583927);
assert.equal(qatarMoroccoSulfur.rows[0].netWeightKg, 208583927);
assert.equal(moroccoKuwaitSulfur.rows[0].valueUsd, 52887450.285);
assert.equal(moroccoKuwaitSulfur.rows[0].quantity, 461998000);
assert.equal(moroccoKuwaitSulfur.rows[0].netWeightKg, 461998000);
assert.equal(kuwaitMoroccoSulfur.total, 0);
assert.notEqual(moroccoQatarSulfur.rows[0].valueUsd, qatarMoroccoSulfur.rows[0].valueUsd);
assert.notEqual(moroccoQatarSulfur.rows[0].valueUsd, moroccoKuwaitSulfur.rows[0].valueUsd);
assert.notEqual(moroccoQatarSulfur.rows[0].valueUsd, moroccoUaeSulfur.rows[0].valueUsd);

const moroccoChinaAcidSulfuric = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const chinaMoroccoAcidSulfuric = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const chinaMoroccoSulfur = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const moroccoChinaSulfur = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoChinaAcidSulfuric.total, 1);
assert.equal(moroccoChinaAcidSulfuric.rows[0].product, "Sulfuric acid and oleum");
assert.equal(moroccoChinaAcidSulfuric.rows[0].valueUsd, 111813982.521);
assert.equal(moroccoChinaAcidSulfuric.rows[0].quantity, 847870600);
assert.equal(moroccoChinaAcidSulfuric.rows[0].netWeightKg, 847870600);
assert.equal(moroccoChinaAcidSulfuric.rows[0].quantityUnit, "kg");
assert.equal(chinaMoroccoAcidSulfuric.rows[0].valueUsd, 9401274);
assert.equal(chinaMoroccoAcidSulfuric.rows[0].quantity, 321227800);
assert.equal(chinaMoroccoAcidSulfuric.rows[0].netWeightKg, 321227800);
assert.equal(chinaMoroccoSulfur.total, 0);
assert.equal(moroccoChinaSulfur.total, 0);
assert.notEqual(moroccoChinaAcidSulfuric.rows[0].valueUsd, chinaMoroccoAcidSulfuric.rows[0].valueUsd);
assert.notEqual(moroccoChinaAcidSulfuric.rows[0].netWeightKg, chinaMoroccoAcidSulfuric.rows[0].netWeightKg);
assert.notEqual(moroccoChinaAcidSulfuric.rows[0].valueUsd, moroccoUaeSulfur.rows[0].valueUsd);

const moroccoTurkeyAcid = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const turkeyMoroccoAcid = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const turkeyMoroccoSulfur = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const moroccoTurkeySulfur = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoTurkeyAcid.rows[0].valueUsd, 46858662.073);
assert.equal(moroccoTurkeyAcid.rows[0].quantity, 414658912);
assert.equal(moroccoTurkeyAcid.rows[0].netWeightKg, 414658912);
assert.equal(turkeyMoroccoAcid.rows[0].valueUsd, 18558119);
assert.equal(turkeyMoroccoAcid.rows[0].quantity, 223853000);
assert.equal(turkeyMoroccoAcid.rows[0].netWeightKg, 223853000);
assert.equal(turkeyMoroccoSulfur.rows[0].valueUsd, 103628);
assert.equal(turkeyMoroccoSulfur.rows[0].quantity, 763166);
assert.equal(turkeyMoroccoSulfur.rows[0].netWeightKg, 763166);
assert.equal(moroccoTurkeySulfur.rows[0].valueUsd, 41535.51);
assert.equal(moroccoTurkeySulfur.rows[0].quantity, 251278);
assert.equal(moroccoTurkeySulfur.rows[0].netWeightKg, 251278);
assert.notEqual(moroccoTurkeyAcid.rows[0].valueUsd, turkeyMoroccoAcid.rows[0].valueUsd);
assert.notEqual(moroccoTurkeyAcid.rows[0].valueUsd, turkeyMoroccoSulfur.rows[0].valueUsd);
assert.notEqual(turkeyMoroccoSulfur.rows[0].valueUsd, moroccoTurkeySulfur.rows[0].valueUsd);

const moroccoIndiaSulfuric = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoSulfuric = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const moroccoKoreaSulfuric = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "KOR",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const koreaMoroccoSulfuric = queryTrade(db, {
  reporterIso3: "KOR",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const moroccoJapanSulfuric = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "JPN",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const japanMoroccoSulfuric = queryTrade(db, {
  reporterIso3: "JPN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoIndiaSulfuric.rows[0].valueUsd, 17787537.556);
assert.equal(moroccoIndiaSulfuric.rows[0].quantity, 111935898.8);
assert.equal(moroccoIndiaSulfuric.rows[0].netWeightKg, 111935898.8);
assert.equal(indiaMoroccoSulfuric.rows[0].valueUsd, 4945644.217);
assert.equal(indiaMoroccoSulfuric.rows[0].quantity, 75567000);
assert.equal(indiaMoroccoSulfuric.rows[0].netWeightKg, 75567000);
assert.equal(moroccoKoreaSulfuric.rows[0].valueUsd, 28747532.514);
assert.equal(moroccoKoreaSulfuric.rows[0].quantity, 208099200);
assert.equal(moroccoKoreaSulfuric.rows[0].netWeightKg, 208099200);
assert.equal(koreaMoroccoSulfuric.rows[0].valueUsd, 2701054);
assert.equal(koreaMoroccoSulfuric.rows[0].quantity, 116599600);
assert.equal(koreaMoroccoSulfuric.rows[0].netWeightKg, 116599600);
assert.equal(moroccoJapanSulfuric.rows[0].valueUsd, 18174636.914);
assert.equal(moroccoJapanSulfuric.rows[0].quantity, 145780000);
assert.equal(moroccoJapanSulfuric.rows[0].netWeightKg, 145780000);
assert.equal(japanMoroccoSulfuric.rows[0].valueUsd, 927927.766);
assert.equal(japanMoroccoSulfuric.rows[0].quantity, 72890000);
assert.equal(japanMoroccoSulfuric.rows[0].netWeightKg, 72890000);
assert.notEqual(moroccoIndiaSulfuric.rows[0].valueUsd, indiaMoroccoSulfuric.rows[0].valueUsd);
assert.notEqual(moroccoKoreaSulfuric.rows[0].valueUsd, koreaMoroccoSulfuric.rows[0].valueUsd);
assert.notEqual(moroccoJapanSulfuric.rows[0].valueUsd, japanMoroccoSulfuric.rows[0].valueUsd);
assert.notEqual(moroccoIndiaSulfuric.rows[0].valueUsd, moroccoIndiaAcid.rows[0].valueUsd);

const drcUaeSulfur = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const uaeDrcSulfur = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "COD",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const drcUaeSulfur2025 = queryTrade(db, {
  reporterIso3: "COD",
  partnerIso3: "ARE",
  flow: "import",
  year: 2025,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const uaeDrcSulfur2025 = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "COD",
  flow: "export",
  year: 2025,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
assert.equal(drcUaeSulfur.rows[0].valueUsd, 261470193.05);
assert.equal(drcUaeSulfur.rows[0].quantity, 667746892);
assert.equal(drcUaeSulfur.rows[0].netWeightKg, 667746892);
assert.equal(uaeDrcSulfur.total, 0);
assert.equal(drcUaeSulfur2025.rows[0].valueUsd, 396683540.111);
assert.equal(drcUaeSulfur2025.rows[0].quantity, null);
assert.equal(drcUaeSulfur2025.rows[0].netWeightKg, null);
assert.equal(drcUaeSulfur2025.rows[0].quantityStatus, "estimated_omitted");
assert.equal(drcUaeSulfur2025.rows[0].weightStatus, "estimated_omitted");
assert.equal(uaeDrcSulfur2025.total, 0);
assert.notEqual(drcUaeSulfur.rows[0].valueUsd, moroccoUaeSulfur.rows[0].valueUsd);
assert.notEqual(drcUaeSulfur.rows[0].valueUsd, drcUaeSulfur2025.rows[0].valueUsd);

const tunisiaUaeSulfur = queryTrade(db, {
  reporterIso3: "TUN",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const uaeTunisiaSulfur = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "TUN",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
assert.equal(tunisiaUaeSulfur.rows[0].valueUsd, 35900714.947);
assert.equal(tunisiaUaeSulfur.rows[0].quantity, null);
assert.equal(tunisiaUaeSulfur.rows[0].netWeightKg, null);
assert.equal(tunisiaUaeSulfur.rows[0].quantityStatus, "not_reported");
assert.equal(tunisiaUaeSulfur.rows[0].weightStatus, "not_reported");
assert.equal(uaeTunisiaSulfur.total, 0);

const egyptSaudiSulfur = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const saudiEgyptSulfur = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const egyptTurkeySulfur = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "import",
  year: 2025,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
const turkeyEgyptSulfur = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "export",
  year: 2025,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptSaudiSulfur.rows[0].valueUsd, 11687281.824);
assert.equal(egyptSaudiSulfur.rows[0].quantity, null);
assert.equal(egyptSaudiSulfur.rows[0].netWeightKg, null);
assert.equal(egyptSaudiSulfur.rows[0].quantityStatus, "not_reported");
assert.equal(egyptSaudiSulfur.rows[0].weightStatus, "not_reported");
assert.equal(saudiEgyptSulfur.rows[0].valueUsd, 6036156.649);
assert.equal(saudiEgyptSulfur.rows[0].quantity, 92422000);
assert.equal(saudiEgyptSulfur.rows[0].netWeightKg, 92422000);
assert.notEqual(egyptSaudiSulfur.rows[0].valueUsd, saudiEgyptSulfur.rows[0].valueUsd);
assert.equal(egyptTurkeySulfur.rows[0].valueUsd, 3416562.664);
assert.equal(egyptTurkeySulfur.rows[0].quantity, null);
assert.equal(egyptTurkeySulfur.rows[0].netWeightKg, null);
assert.equal(egyptTurkeySulfur.rows[0].quantityStatus, "estimated_omitted");
assert.equal(egyptTurkeySulfur.rows[0].weightStatus, "estimated_omitted");
assert.equal(turkeyEgyptSulfur.rows[0].valueUsd, 7732261);
assert.equal(turkeyEgyptSulfur.rows[0].quantity, null);
assert.equal(turkeyEgyptSulfur.rows[0].netWeightKg, 28104953);
assert.equal(turkeyEgyptSulfur.rows[0].quantityStatus, "not_reported");
assert.equal(turkeyEgyptSulfur.rows[0].weightStatus, "reported");
assert.notEqual(egyptTurkeySulfur.rows[0].valueUsd, turkeyEgyptSulfur.rows[0].valueUsd);

const ghanaIndiaSulfuric = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const indiaGhanaSulfuric = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
const ghanaIndiaSulfur = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["250300"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaIndiaSulfuric.rows[0].valueUsd, 2245125.395);
assert.equal(ghanaIndiaSulfuric.rows[0].quantity, 2016226.2);
assert.equal(ghanaIndiaSulfuric.rows[0].netWeightKg, 7656757.115);
assert.equal(ghanaIndiaSulfuric.rows[0].quantityStatus, "reported");
assert.equal(ghanaIndiaSulfuric.rows[0].weightStatus, "reported");
assert.notEqual(ghanaIndiaSulfuric.rows[0].quantity, ghanaIndiaSulfuric.rows[0].netWeightKg);
assert.equal(indiaGhanaSulfuric.rows[0].valueUsd, 2232697.045);
assert.equal(indiaGhanaSulfuric.rows[0].quantity, 12006860);
assert.equal(indiaGhanaSulfuric.rows[0].netWeightKg, 12006860);
assert.equal(ghanaIndiaSulfur.rows[0].valueUsd, 3202.718);
assert.equal(ghanaIndiaSulfur.rows[0].quantity, 1000);
assert.equal(ghanaIndiaSulfur.rows[0].netWeightKg, 1100);
assert.notEqual(ghanaIndiaSulfuric.rows[0].valueUsd, indiaGhanaSulfuric.rows[0].valueUsd);
assert.notEqual(ghanaIndiaSulfuric.rows[0].netWeightKg, indiaGhanaSulfuric.rows[0].netWeightKg);
assert.notEqual(ghanaIndiaSulfuric.rows[0].valueUsd, ghanaIndiaSulfur.rows[0].valueUsd);

const sulfurPriceLinks = db.prepare(`
  SELECT COUNT(*) AS n FROM price_series
  WHERE related_hs IN ('250300', '280700')
`).get().n;
assert.equal(sulfurPriceLinks, 0);

const sulfurCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('250300', '280700')
  GROUP BY hs_code, year
`).all();
const sulfurByKey = new Map(sulfurCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(sulfurByKey.get("250300:2023"), 187);
assert.equal(sulfurByKey.get("250300:2024"), 182);
assert.equal(sulfurByKey.get("250300:2025"), 167);
assert.equal(sulfurByKey.get("280700:2023"), 160);
assert.equal(sulfurByKey.get("280700:2024"), 132);
assert.equal(sulfurByKey.get("280700:2025"), 135);

const acidCounts = db.prepare(`
  SELECT year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code = '280920'
  GROUP BY year
`).all();
const acidByYear = new Map(acidCounts.map((row) => [row.year, row.n]));
assert.equal(acidByYear.get(2023), 206);
assert.equal(acidByYear.get(2024), 167);
assert.equal(acidByYear.get(2025), 146);

const moroccoSaudiAmmonia = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const saudiMoroccoAmmonia = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoSaudiAmmonia2023 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "SAU",
  flow: "import",
  year: 2023,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const saudiMoroccoAmmonia2023 = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "MAR",
  flow: "export",
  year: 2023,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoSaudiAmmonia2025 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "SAU",
  flow: "import",
  year: 2025,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const saudiMoroccoAmmonia2025 = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "MAR",
  flow: "export",
  year: 2025,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoSaudiAqueous = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
const moroccoSaudiSulfuric = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["280700"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoSaudiAmmonia.rows[0].product, "Anhydrous ammonia");
assert.equal(moroccoSaudiAmmonia.rows[0].category, "Fertilizers");
assert.equal(moroccoSaudiAmmonia.rows[0].valueUsd, 449278050.44);
assert.equal(moroccoSaudiAmmonia.rows[0].quantity, 951646200);
assert.equal(moroccoSaudiAmmonia.rows[0].netWeightKg, 951646200);
assert.equal(moroccoSaudiAmmonia.rows[0].quantityUnit, "kg");
assert.equal(moroccoSaudiAmmonia.rows[0].quantityStatus, "reported");
assert.equal(saudiMoroccoAmmonia.rows[0].valueUsd, 171129352.255);
assert.equal(saudiMoroccoAmmonia.rows[0].quantity, 451400000);
assert.equal(saudiMoroccoAmmonia.rows[0].netWeightKg, 451400000);
assert.notEqual(moroccoSaudiAmmonia.rows[0].valueUsd, saudiMoroccoAmmonia.rows[0].valueUsd);
assert.notEqual(moroccoSaudiAmmonia.rows[0].netWeightKg, saudiMoroccoAmmonia.rows[0].netWeightKg);
assert.equal(saudiMoroccoAmmonia2023.rows[0].valueUsd, 191405432.282);
assert.equal(saudiMoroccoAmmonia2023.rows[0].quantity, null);
assert.equal(saudiMoroccoAmmonia2023.rows[0].netWeightKg, null);
assert.equal(saudiMoroccoAmmonia2023.rows[0].quantityStatus, "estimated_omitted");
assert.equal(saudiMoroccoAmmonia2023.rows[0].weightStatus, "estimated_omitted");
assert.equal(moroccoSaudiAmmonia2023.rows[0].valueUsd, 244028721.362);
assert.equal(moroccoSaudiAmmonia2023.rows[0].quantity, 431391500);
assert.equal(moroccoSaudiAmmonia2023.rows[0].netWeightKg, 431391500);
assert.equal(moroccoSaudiAmmonia2023.rows[0].quantityStatus, "reported");
assert.notEqual(moroccoSaudiAmmonia2023.rows[0].valueUsd, saudiMoroccoAmmonia2023.rows[0].valueUsd);
assert.equal(moroccoSaudiAmmonia2025.rows[0].valueUsd, 292324532.911);
assert.equal(moroccoSaudiAmmonia2025.rows[0].netWeightKg, 673856066);
assert.equal(saudiMoroccoAmmonia2025.rows[0].valueUsd, 104238047.97);
assert.equal(saudiMoroccoAmmonia2025.rows[0].netWeightKg, 277500000);
assert.notEqual(moroccoSaudiAmmonia.rows[0].valueUsd, moroccoSaudiAmmonia2023.rows[0].valueUsd);
assert.notEqual(moroccoSaudiAmmonia.rows[0].valueUsd, moroccoSaudiAmmonia2025.rows[0].valueUsd);
assert.notEqual(saudiMoroccoAmmonia.rows[0].valueUsd, saudiMoroccoAmmonia2023.rows[0].valueUsd);
assert.notEqual(saudiMoroccoAmmonia.rows[0].valueUsd, saudiMoroccoAmmonia2025.rows[0].valueUsd);
assert.equal(moroccoSaudiAqueous.total, 0);
assert.equal(moroccoSaudiSulfuric.total, 0);
assert.equal(moroccoSaudiSulfur.rows[0].valueUsd, 218735380.117);
assert.notEqual(moroccoSaudiAmmonia.rows[0].valueUsd, moroccoSaudiSulfur.rows[0].valueUsd);

const moroccoQatarAmmonia = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "QAT",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const qatarMoroccoAmmonia = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoQatarAmmonia2023 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "QAT",
  flow: "import",
  year: 2023,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoQatarAmmonia2025 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "QAT",
  flow: "import",
  year: 2025,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const qatarMoroccoAmmonia2023 = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "MAR",
  flow: "export",
  year: 2023,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const qatarMoroccoAmmonia2025 = queryTrade(db, {
  reporterIso3: "QAT",
  partnerIso3: "MAR",
  flow: "export",
  year: 2025,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoUaeAmmonia = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const uaeMoroccoAmmonia = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoQatarAmmonia.rows[0].valueUsd, 135060565.522);
assert.equal(moroccoQatarAmmonia.rows[0].quantity, 283821400);
assert.equal(moroccoQatarAmmonia.rows[0].netWeightKg, 283821400);
assert.equal(qatarMoroccoAmmonia.total, 0);
assert.equal(moroccoQatarAmmonia2023.rows[0].valueUsd, 38294700.834);
assert.equal(moroccoQatarAmmonia2023.rows[0].netWeightKg, 101158500);
assert.equal(moroccoQatarAmmonia2025.rows[0].valueUsd, 76476259.46);
assert.equal(moroccoQatarAmmonia2025.rows[0].netWeightKg, 150248886);
assert.equal(qatarMoroccoAmmonia2023.total, 0);
assert.equal(qatarMoroccoAmmonia2025.total, 0);
assert.notEqual(moroccoQatarAmmonia.rows[0].valueUsd, moroccoQatarAmmonia2023.rows[0].valueUsd);
assert.notEqual(moroccoQatarAmmonia.rows[0].valueUsd, moroccoQatarAmmonia2025.rows[0].valueUsd);
assert.equal(moroccoUaeAmmonia.rows[0].valueUsd, 11233095.18);
assert.equal(moroccoUaeAmmonia.rows[0].quantity, 20000400);
assert.equal(moroccoUaeAmmonia.rows[0].netWeightKg, 20000400);
assert.equal(uaeMoroccoAmmonia.total, 0);
assert.notEqual(moroccoQatarAmmonia.rows[0].valueUsd, moroccoUaeAmmonia.rows[0].valueUsd);
assert.notEqual(moroccoQatarAmmonia.rows[0].valueUsd, moroccoSaudiAmmonia.rows[0].valueUsd);

const omanMoroccoAmmonia = queryTrade(db, {
  reporterIso3: "OMN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoOmanAmmonia = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "OMN",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const indonesiaMoroccoAmmonia = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoIndonesiaAmmonia = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IDN",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const moroccoIndonesiaAqueous = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IDN",
  flow: "import",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
assert.equal(omanMoroccoAmmonia.rows[0].valueUsd, 40809966.126);
assert.equal(omanMoroccoAmmonia.rows[0].netWeightKg, 129850293);
assert.equal(moroccoOmanAmmonia.rows[0].valueUsd, 114243126.942);
assert.equal(moroccoOmanAmmonia.rows[0].netWeightKg, 254256860);
assert.notEqual(omanMoroccoAmmonia.rows[0].valueUsd, moroccoOmanAmmonia.rows[0].valueUsd);
assert.equal(indonesiaMoroccoAmmonia.rows[0].valueUsd, 8223034.55);
assert.equal(indonesiaMoroccoAmmonia.rows[0].netWeightKg, 26588597);
assert.equal(moroccoIndonesiaAmmonia.rows[0].valueUsd, 44308622.787);
assert.equal(moroccoIndonesiaAmmonia.rows[0].netWeightKg, 105204200);
assert.notEqual(indonesiaMoroccoAmmonia.rows[0].valueUsd, moroccoIndonesiaAmmonia.rows[0].valueUsd);
assert.equal(moroccoIndonesiaAqueous.total, 0);
assert.notEqual(omanMoroccoAmmonia.rows[0].valueUsd, indonesiaMoroccoAmmonia.rows[0].valueUsd);
assert.notEqual(moroccoOmanAmmonia.rows[0].valueUsd, moroccoIndonesiaAmmonia.rows[0].valueUsd);

const egyptTurkeyAnhydrous = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const turkeyEgyptAnhydrous = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const egyptTurkeyAqueous = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
const turkeyEgyptAqueous = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
const egyptTurkeyAnhydrous2025 = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "export",
  year: 2025,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const turkeyEgyptAnhydrous2025 = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "import",
  year: 2025,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptTurkeyAnhydrous.rows[0].valueUsd, 29587202.97);
assert.equal(egyptTurkeyAnhydrous.rows[0].quantity, null);
assert.equal(egyptTurkeyAnhydrous.rows[0].netWeightKg, null);
assert.equal(egyptTurkeyAnhydrous.rows[0].quantityStatus, "estimated_omitted");
assert.equal(egyptTurkeyAnhydrous.rows[0].weightStatus, "estimated_omitted");
assert.equal(turkeyEgyptAnhydrous.rows[0].valueUsd, 18318159);
assert.equal(turkeyEgyptAnhydrous.rows[0].quantity, 38080310);
assert.equal(turkeyEgyptAnhydrous.rows[0].netWeightKg, 38080310);
assert.notEqual(egyptTurkeyAnhydrous.rows[0].valueUsd, turkeyEgyptAnhydrous.rows[0].valueUsd);
assert.equal(egyptTurkeyAqueous.rows[0].product, "Ammonia in aqueous solution");
assert.equal(egyptTurkeyAqueous.rows[0].valueUsd, 6119826.1);
assert.equal(egyptTurkeyAqueous.rows[0].quantity, null);
assert.equal(egyptTurkeyAqueous.rows[0].netWeightKg, null);
assert.equal(egyptTurkeyAqueous.rows[0].quantityStatus, "estimated_omitted");
assert.equal(turkeyEgyptAqueous.total, 0);
assert.notEqual(egyptTurkeyAnhydrous.rows[0].valueUsd, egyptTurkeyAqueous.rows[0].valueUsd);
assert.equal(egyptTurkeyAnhydrous2025.rows[0].valueUsd, 54795490.44);
assert.equal(egyptTurkeyAnhydrous2025.rows[0].quantity, null);
assert.equal(egyptTurkeyAnhydrous2025.rows[0].netWeightKg, null);
assert.equal(egyptTurkeyAnhydrous2025.rows[0].quantityStatus, "estimated_omitted");
assert.equal(turkeyEgyptAnhydrous2025.rows[0].valueUsd, 28588460);
assert.equal(turkeyEgyptAnhydrous2025.rows[0].quantity, null);
assert.equal(turkeyEgyptAnhydrous2025.rows[0].netWeightKg, 65560026);
assert.equal(turkeyEgyptAnhydrous2025.rows[0].quantityStatus, "not_reported");
assert.equal(turkeyEgyptAnhydrous2025.rows[0].weightStatus, "reported");
assert.notEqual(egyptTurkeyAnhydrous2025.rows[0].valueUsd, turkeyEgyptAnhydrous2025.rows[0].valueUsd);
assert.notEqual(egyptTurkeyAnhydrous.rows[0].valueUsd, egyptTurkeyAnhydrous2025.rows[0].valueUsd);
assert.notEqual(turkeyEgyptAnhydrous.rows[0].valueUsd, turkeyEgyptAnhydrous2025.rows[0].valueUsd);

const algeriaTurkeyAmmonia = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const turkeyAlgeriaAmmonia = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DZA",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const algeriaTurkeyAmmonia2025 = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "TUR",
  flow: "export",
  year: 2025,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const turkeyAlgeriaAmmonia2025 = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "DZA",
  flow: "import",
  year: 2025,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
assert.equal(algeriaTurkeyAmmonia.rows[0].valueUsd, 80413272.199);
assert.equal(algeriaTurkeyAmmonia.rows[0].quantity, null);
assert.equal(algeriaTurkeyAmmonia.rows[0].netWeightKg, null);
assert.equal(algeriaTurkeyAmmonia.rows[0].quantityStatus, "estimated_omitted");
assert.equal(turkeyAlgeriaAmmonia.rows[0].valueUsd, 130931105);
assert.equal(turkeyAlgeriaAmmonia.rows[0].quantity, 263814570);
assert.equal(turkeyAlgeriaAmmonia.rows[0].netWeightKg, 263814570);
assert.notEqual(algeriaTurkeyAmmonia.rows[0].valueUsd, turkeyAlgeriaAmmonia.rows[0].valueUsd);
assert.equal(algeriaTurkeyAmmonia2025.total, 0);
assert.equal(turkeyAlgeriaAmmonia2025.rows[0].valueUsd, 47438599);
assert.equal(turkeyAlgeriaAmmonia2025.rows[0].quantity, null);
assert.equal(turkeyAlgeriaAmmonia2025.rows[0].netWeightKg, 102905073);
assert.equal(turkeyAlgeriaAmmonia2025.rows[0].quantityStatus, "not_reported");
assert.equal(turkeyAlgeriaAmmonia2025.rows[0].weightStatus, "reported");
assert.notEqual(turkeyAlgeriaAmmonia.rows[0].valueUsd, turkeyAlgeriaAmmonia2025.rows[0].valueUsd);
assert.notEqual(turkeyAlgeriaAmmonia2025.rows[0].valueUsd, turkeyEgyptAnhydrous2025.rows[0].valueUsd);

const kenyaIndiaAnhydrous = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const indiaKenyaAnhydrous = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const kenyaIndiaAqueous = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
const indiaKenyaAqueous = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "KEN",
  flow: "export",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaIndiaAnhydrous.rows[0].valueUsd, 91498.209);
assert.equal(kenyaIndiaAnhydrous.rows[0].quantity, 58950);
assert.equal(kenyaIndiaAnhydrous.rows[0].netWeightKg, 58950);
assert.equal(indiaKenyaAnhydrous.rows[0].valueUsd, 65346.975);
assert.equal(indiaKenyaAnhydrous.rows[0].quantity, 63740);
assert.equal(indiaKenyaAnhydrous.rows[0].netWeightKg, 63740);
assert.notEqual(kenyaIndiaAnhydrous.rows[0].valueUsd, indiaKenyaAnhydrous.rows[0].valueUsd);
assert.equal(kenyaIndiaAqueous.rows[0].valueUsd, 96150.478);
assert.equal(kenyaIndiaAqueous.rows[0].quantity, 227227);
assert.equal(kenyaIndiaAqueous.rows[0].netWeightKg, 227227);
assert.equal(indiaKenyaAqueous.rows[0].valueUsd, 136477.779);
assert.equal(indiaKenyaAqueous.rows[0].quantity, 444910);
assert.equal(indiaKenyaAqueous.rows[0].netWeightKg, 444910);
assert.notEqual(kenyaIndiaAqueous.rows[0].valueUsd, indiaKenyaAqueous.rows[0].valueUsd);
assert.notEqual(kenyaIndiaAnhydrous.rows[0].valueUsd, kenyaIndiaAqueous.rows[0].valueUsd);
assert.notEqual(indiaKenyaAnhydrous.rows[0].valueUsd, indiaKenyaAqueous.rows[0].valueUsd);

const ghanaIndiaAqueous = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
const indiaGhanaAqueous = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
const ghanaChinaAnhydrous = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const chinaGhanaAnhydrous = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const ghanaSriLankaAnhydrous = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "LKA",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const sriLankaGhanaAnhydrous = queryTrade(db, {
  reporterIso3: "LKA",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaIndiaAqueous.rows[0].valueUsd, 10253.555);
assert.equal(ghanaIndiaAqueous.rows[0].quantity, 17307);
assert.equal(ghanaIndiaAqueous.rows[0].netWeightKg, 17356.71);
assert.equal(ghanaIndiaAqueous.rows[0].quantityStatus, "reported");
assert.equal(ghanaIndiaAqueous.rows[0].weightStatus, "reported");
assert.notEqual(ghanaIndiaAqueous.rows[0].quantity, ghanaIndiaAqueous.rows[0].netWeightKg);
assert.equal(indiaGhanaAqueous.rows[0].valueUsd, 8191.267);
assert.equal(indiaGhanaAqueous.rows[0].quantity, 17298);
assert.equal(indiaGhanaAqueous.rows[0].netWeightKg, 17298);
assert.notEqual(ghanaIndiaAqueous.rows[0].valueUsd, indiaGhanaAqueous.rows[0].valueUsd);
assert.notEqual(ghanaIndiaAqueous.rows[0].quantity, indiaGhanaAqueous.rows[0].quantity);
assert.equal(ghanaChinaAnhydrous.rows[0].valueUsd, 11193.381);
assert.equal(ghanaChinaAnhydrous.rows[0].quantity, null);
assert.equal(ghanaChinaAnhydrous.rows[0].netWeightKg, 6800);
assert.equal(ghanaChinaAnhydrous.rows[0].quantityStatus, "not_reported");
assert.equal(ghanaChinaAnhydrous.rows[0].weightStatus, "reported");
assert.equal(chinaGhanaAnhydrous.rows[0].valueUsd, 8158);
assert.equal(chinaGhanaAnhydrous.rows[0].quantity, 6800);
assert.equal(chinaGhanaAnhydrous.rows[0].netWeightKg, 6800);
assert.notEqual(ghanaChinaAnhydrous.rows[0].valueUsd, chinaGhanaAnhydrous.rows[0].valueUsd);
assert.equal(ghanaSriLankaAnhydrous.rows[0].valueUsd, 34891.247);
assert.equal(ghanaSriLankaAnhydrous.rows[0].quantity, 223.552);
assert.equal(ghanaSriLankaAnhydrous.rows[0].netWeightKg, 21376);
assert.equal(ghanaSriLankaAnhydrous.rows[0].quantityStatus, "reported");
assert.equal(ghanaSriLankaAnhydrous.rows[0].weightStatus, "reported");
assert.notEqual(ghanaSriLankaAnhydrous.rows[0].quantity, ghanaSriLankaAnhydrous.rows[0].netWeightKg);
assert.equal(sriLankaGhanaAnhydrous.rows[0].valueUsd, 38217.049);
assert.equal(sriLankaGhanaAnhydrous.rows[0].quantity, 15232);
assert.equal(sriLankaGhanaAnhydrous.rows[0].netWeightKg, 15232);
assert.notEqual(ghanaSriLankaAnhydrous.rows[0].valueUsd, sriLankaGhanaAnhydrous.rows[0].valueUsd);
assert.notEqual(ghanaSriLankaAnhydrous.rows[0].netWeightKg, sriLankaGhanaAnhydrous.rows[0].netWeightKg);

const egyptIsraelAqueous = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "ISR",
  flow: "export",
  year: 2023,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
const israelEgyptAqueous = queryTrade(db, {
  reporterIso3: "ISR",
  partnerIso3: "EGY",
  flow: "import",
  year: 2023,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
const israelEgyptAqueous2024 = queryTrade(db, {
  reporterIso3: "ISR",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["281420"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptIsraelAqueous.rows[0].valueUsd, 18137380.45);
assert.equal(egyptIsraelAqueous.rows[0].quantity, null);
assert.equal(egyptIsraelAqueous.rows[0].netWeightKg, null);
assert.equal(egyptIsraelAqueous.rows[0].quantityStatus, "not_reported");
assert.equal(egyptIsraelAqueous.rows[0].weightStatus, "not_reported");
assert.equal(israelEgyptAqueous.rows[0].valueUsd, 15000);
assert.equal(israelEgyptAqueous.rows[0].quantity, null);
assert.equal(israelEgyptAqueous.rows[0].netWeightKg, null);
assert.equal(israelEgyptAqueous.rows[0].quantityStatus, "not_reported");
assert.notEqual(egyptIsraelAqueous.rows[0].valueUsd, israelEgyptAqueous.rows[0].valueUsd);
assert.equal(israelEgyptAqueous2024.rows[0].valueUsd, 20000);
assert.notEqual(israelEgyptAqueous.rows[0].valueUsd, israelEgyptAqueous2024.rows[0].valueUsd);

const southAfricaSaudiAmmonia = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
const saudiSouthAfricaAmmonia = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["281410"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaSaudiAmmonia.rows[0].valueUsd, 15262644.944);
assert.equal(southAfricaSaudiAmmonia.rows[0].netWeightKg, 37647700);
assert.equal(saudiSouthAfricaAmmonia.rows[0].valueUsd, 13541942.061);
assert.equal(saudiSouthAfricaAmmonia.rows[0].netWeightKg, 38400000);
assert.notEqual(southAfricaSaudiAmmonia.rows[0].valueUsd, saudiSouthAfricaAmmonia.rows[0].valueUsd);
assert.notEqual(southAfricaSaudiAmmonia.rows[0].netWeightKg, saudiSouthAfricaAmmonia.rows[0].netWeightKg);

const moroccoIndiaMap2023 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2023,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoMap2023 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "import",
  year: 2023,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaMap2024 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoMap2024 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaMap2025 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2025,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoMap2025 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "import",
  year: 2025,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaDap2024 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["310530"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaAcid2024 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["280920"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaMapImport2024 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoMapExport2024 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoIndiaMap2023.rows[0].product, "Monoammonium phosphate");
assert.equal(moroccoIndiaMap2023.rows[0].category, "Fertilizers");
assert.equal(moroccoIndiaMap2023.rows[0].valueUsd, 25868024.681);
assert.equal(moroccoIndiaMap2023.rows[0].quantity, 44000000);
assert.equal(moroccoIndiaMap2023.rows[0].netWeightKg, 44000000);
assert.equal(moroccoIndiaMap2023.rows[0].quantityUnit, "kg");
assert.equal(moroccoIndiaMap2023.rows[0].quantityStatus, "reported");
assert.equal(indiaMoroccoMap2023.rows[0].valueUsd, 27279419.155);
assert.equal(indiaMoroccoMap2023.rows[0].netWeightKg, 44000000);
assert.notEqual(moroccoIndiaMap2023.rows[0].valueUsd, indiaMoroccoMap2023.rows[0].valueUsd);
assert.equal(moroccoIndiaMap2024.rows[0].valueUsd, 255505.015);
assert.equal(moroccoIndiaMap2024.rows[0].netWeightKg, 624000);
assert.equal(indiaMoroccoMap2024.rows[0].valueUsd, 319287.315);
assert.equal(indiaMoroccoMap2024.rows[0].netWeightKg, 312000);
assert.notEqual(moroccoIndiaMap2024.rows[0].valueUsd, indiaMoroccoMap2024.rows[0].valueUsd);
assert.notEqual(moroccoIndiaMap2024.rows[0].netWeightKg, indiaMoroccoMap2024.rows[0].netWeightKg);
assert.equal(moroccoIndiaMap2025.rows[0].valueUsd, 10367940.876);
assert.equal(moroccoIndiaMap2025.rows[0].netWeightKg, 16277274.74);
assert.equal(indiaMoroccoMap2025.rows[0].valueUsd, 8676987.748);
assert.equal(indiaMoroccoMap2025.rows[0].netWeightKg, 7814000);
assert.notEqual(moroccoIndiaMap2023.rows[0].valueUsd, moroccoIndiaMap2024.rows[0].valueUsd);
assert.notEqual(moroccoIndiaMap2023.rows[0].valueUsd, moroccoIndiaMap2025.rows[0].valueUsd);
assert.notEqual(moroccoIndiaMap2024.rows[0].valueUsd, moroccoIndiaMap2025.rows[0].valueUsd);
assert.equal(moroccoIndiaDap2024.rows[0].valueUsd, 1206751491.601);
assert.equal(moroccoIndiaAcid2024.rows[0].valueUsd, 788396507.261);
assert.notEqual(moroccoIndiaMap2024.rows[0].valueUsd, moroccoIndiaDap2024.rows[0].valueUsd);
assert.notEqual(moroccoIndiaMap2024.rows[0].valueUsd, moroccoIndiaAcid2024.rows[0].valueUsd);
assert.equal(moroccoIndiaMapImport2024.total, 0);
assert.equal(indiaMoroccoMapExport2024.total, 0);

const egyptJapanMap = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "JPN",
  flow: "export",
  year: 2023,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const japanEgyptMap = queryTrade(db, {
  reporterIso3: "JPN",
  partnerIso3: "EGY",
  flow: "import",
  year: 2023,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const egyptJapanMap2024 = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "JPN",
  flow: "export",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const egyptJapanDap = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "JPN",
  flow: "export",
  year: 2023,
  hsCodes: ["310530"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptJapanMap.rows[0].hsCode, "310540");
assert.equal(egyptJapanMap.rows[0].valueUsd, 31053000);
assert.equal(egyptJapanMap.rows[0].quantity, null);
assert.equal(egyptJapanMap.rows[0].netWeightKg, null);
assert.equal(egyptJapanMap.rows[0].quantityStatus, "estimated_omitted");
assert.equal(egyptJapanMap.rows[0].weightStatus, "estimated_omitted");
assert.equal(japanEgyptMap.total, 0);
assert.equal(egyptJapanMap2024.total, 0);
assert.equal(egyptJapanDap.rows[0].hsCode, "310530");
assert.equal(egyptJapanDap.rows[0].valueUsd, 58500);
assert.equal(egyptJapanDap.rows[0].quantity, null);
assert.equal(egyptJapanDap.rows[0].netWeightKg, null);
assert.notEqual(egyptJapanMap.rows[0].valueUsd, egyptJapanDap.rows[0].valueUsd);
assert.notEqual(egyptJapanMap.rows[0].hsCode, egyptJapanDap.rows[0].hsCode);

const saudiSouthAfricaMap2024 = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const southAfricaSaudiMap2024 = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const saudiSouthAfricaMap2023 = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2023,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const southAfricaSaudiMap2023 = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "SAU",
  flow: "import",
  year: 2023,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiSouthAfricaMap2024.rows[0].valueUsd, 32077999.198);
assert.equal(saudiSouthAfricaMap2024.rows[0].netWeightKg, 51000000);
assert.equal(southAfricaSaudiMap2024.rows[0].valueUsd, 23172856.965);
assert.equal(southAfricaSaudiMap2024.rows[0].netWeightKg, 38499800);
assert.notEqual(saudiSouthAfricaMap2024.rows[0].valueUsd, southAfricaSaudiMap2024.rows[0].valueUsd);
assert.notEqual(saudiSouthAfricaMap2024.rows[0].netWeightKg, southAfricaSaudiMap2024.rows[0].netWeightKg);
assert.equal(saudiSouthAfricaMap2023.rows[0].valueUsd, 16449999.589);
assert.equal(saudiSouthAfricaMap2023.rows[0].quantity, null);
assert.equal(saudiSouthAfricaMap2023.rows[0].netWeightKg, null);
assert.equal(saudiSouthAfricaMap2023.rows[0].quantityStatus, "estimated_omitted");
assert.equal(southAfricaSaudiMap2023.rows[0].valueUsd, 17094395.987);
assert.equal(southAfricaSaudiMap2023.rows[0].netWeightKg, 31230250);
assert.notEqual(saudiSouthAfricaMap2023.rows[0].valueUsd, southAfricaSaudiMap2023.rows[0].valueUsd);
assert.notEqual(saudiSouthAfricaMap2023.rows[0].valueUsd, saudiSouthAfricaMap2024.rows[0].valueUsd);

const chinaEthiopiaMap2024 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ETH",
  flow: "export",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const ethiopiaChinaMap2024 = queryTrade(db, {
  reporterIso3: "ETH",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const chinaEthiopiaMap2025 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ETH",
  flow: "export",
  year: 2025,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const ethiopiaChinaMap2025 = queryTrade(db, {
  reporterIso3: "ETH",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaEthiopiaMap2024.rows[0].valueUsd, 192460);
assert.equal(chinaEthiopiaMap2024.rows[0].netWeightKg, 228900);
assert.equal(ethiopiaChinaMap2024.total, 0);
assert.equal(chinaEthiopiaMap2025.rows[0].valueUsd, 175220);
assert.equal(chinaEthiopiaMap2025.rows[0].netWeightKg, 182000);
assert.equal(ethiopiaChinaMap2025.total, 0);
assert.notEqual(chinaEthiopiaMap2024.rows[0].valueUsd, chinaEthiopiaMap2025.rows[0].valueUsd);

const ghanaChinaMap2024 = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const chinaGhanaMap2024 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaChinaMap2024.rows[0].valueUsd, 149056.828);
assert.equal(ghanaChinaMap2024.rows[0].quantity, null);
assert.equal(ghanaChinaMap2024.rows[0].netWeightKg, 104477.5);
assert.equal(ghanaChinaMap2024.rows[0].quantityStatus, "not_reported");
assert.equal(ghanaChinaMap2024.rows[0].weightStatus, "reported");
assert.equal(chinaGhanaMap2024.rows[0].valueUsd, 82300);
assert.equal(chinaGhanaMap2024.rows[0].netWeightKg, 101000);
assert.notEqual(ghanaChinaMap2024.rows[0].valueUsd, chinaGhanaMap2024.rows[0].valueUsd);
assert.notEqual(ghanaChinaMap2024.rows[0].netWeightKg, chinaGhanaMap2024.rows[0].netWeightKg);

const mozambiqueSaudiMap = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "SAU",
  flow: "import",
  year: 2023,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const saudiMozambiqueMap = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "MOZ",
  flow: "export",
  year: 2023,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueSaudiMap.rows[0].valueUsd, 16748000);
assert.equal(mozambiqueSaudiMap.rows[0].quantity, 29000000);
assert.equal(mozambiqueSaudiMap.rows[0].netWeightKg, 28969340);
assert.equal(mozambiqueSaudiMap.rows[0].quantityStatus, "reported");
assert.equal(mozambiqueSaudiMap.rows[0].weightStatus, "reported");
assert.notEqual(mozambiqueSaudiMap.rows[0].quantity, mozambiqueSaudiMap.rows[0].netWeightKg);
assert.equal(saudiMozambiqueMap.rows[0].valueUsd, 7904999.802);
assert.equal(saudiMozambiqueMap.rows[0].quantity, null);
assert.equal(saudiMozambiqueMap.rows[0].netWeightKg, null);
assert.equal(saudiMozambiqueMap.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(mozambiqueSaudiMap.rows[0].valueUsd, saudiMozambiqueMap.rows[0].valueUsd);

const mapPriceLinks = db.prepare(`
  SELECT COUNT(*) AS n FROM price_series
  WHERE related_hs = '310540'
`).get().n;
assert.equal(mapPriceLinks, 0);
const dapSeries = db.prepare("SELECT related_hs AS relatedHs FROM price_series WHERE code = 'dap'").get();
assert.equal(dapSeries.relatedHs, "310530");
const octoberDap = queryPrices(db, { codes: ["dap"], from: "2026-10", to: "2026-10", page: 1, perPage: 5 });
const octoberUrea = queryPrices(db, { codes: ["urea"], from: "2026-10", to: "2026-10", page: 1, perPage: 5 });
assert.equal(octoberDap.rows[0].priceUsd, 803.1);
assert.equal(octoberDap.rows[0].relatedHs, "310530");
assert.equal(octoberUrea.rows[0].priceUsd, 420);
assert.equal(octoberUrea.rows[0].relatedHs, "310210");

const mapCounts = db.prepare(`
  SELECT year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code = '310540'
  GROUP BY year
`).all();
const mapByYear = new Map(mapCounts.map((row) => [row.year, row.n]));
assert.equal(mapByYear.get(2023), 99);
assert.equal(mapByYear.get(2024), 105);
assert.equal(mapByYear.get(2025), 97);

const kenyaChinaNpk2025 = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const chinaKenyaNpk2025 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "KEN",
  flow: "export",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const kenyaChinaNpk2024 = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const kenyaChinaNpk2023 = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "CHN",
  flow: "import",
  year: 2023,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const kenyaChinaMap2025 = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const kenyaChinaUrea2025 = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310210"],
  page: 1,
  perPage: 5,
});
assert.equal(kenyaChinaNpk2025.rows[0].product, "NPK fertilizers");
assert.equal(kenyaChinaNpk2025.rows[0].category, "Fertilizers");
assert.equal(kenyaChinaNpk2025.rows[0].hsCode, "310520");
assert.equal(kenyaChinaNpk2025.rows[0].valueUsd, 50021389.787);
assert.equal(kenyaChinaNpk2025.rows[0].quantity, 107274489.08);
assert.equal(kenyaChinaNpk2025.rows[0].netWeightKg, 107274489.08);
assert.equal(kenyaChinaNpk2025.rows[0].quantityUnit, "kg");
assert.equal(kenyaChinaNpk2025.rows[0].quantityStatus, "reported");
assert.equal(chinaKenyaNpk2025.rows[0].valueUsd, 39406995);
assert.equal(chinaKenyaNpk2025.rows[0].netWeightKg, 106333045);
assert.notEqual(kenyaChinaNpk2025.rows[0].valueUsd, chinaKenyaNpk2025.rows[0].valueUsd);
assert.notEqual(kenyaChinaNpk2025.rows[0].netWeightKg, chinaKenyaNpk2025.rows[0].netWeightKg);
assert.equal(kenyaChinaNpk2024.rows[0].valueUsd, 509022.565);
assert.equal(kenyaChinaNpk2024.rows[0].netWeightKg, 511149);
assert.equal(kenyaChinaNpk2023.rows[0].valueUsd, 1190301.913);
assert.equal(kenyaChinaNpk2023.rows[0].netWeightKg, 940956);
assert.notEqual(kenyaChinaNpk2025.rows[0].valueUsd, kenyaChinaNpk2024.rows[0].valueUsd);
assert.notEqual(kenyaChinaNpk2025.rows[0].valueUsd, kenyaChinaNpk2023.rows[0].valueUsd);
assert.equal(kenyaChinaMap2025.rows[0].valueUsd, 2823902.48);
assert.equal(kenyaChinaUrea2025.rows[0].valueUsd, 45387.994);
assert.notEqual(kenyaChinaNpk2025.rows[0].valueUsd, kenyaChinaMap2025.rows[0].valueUsd);
assert.notEqual(kenyaChinaNpk2025.rows[0].valueUsd, kenyaChinaUrea2025.rows[0].valueUsd);

const malawiChinaNpk2023 = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "CHN",
  flow: "import",
  year: 2023,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const chinaMalawiNpk2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MWI",
  flow: "export",
  year: 2023,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const chinaMalawiNpk2025 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MWI",
  flow: "export",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const malawiChinaNpk2025 = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const malawiUaeNpk2024 = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "ARE",
  flow: "import",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const uaeMalawiNpk2024 = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "MWI",
  flow: "export",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
assert.equal(malawiChinaNpk2023.rows[0].valueUsd, 38289220.59);
assert.equal(malawiChinaNpk2023.rows[0].netWeightKg, 40208000);
assert.equal(chinaMalawiNpk2023.total, 0);
assert.equal(malawiChinaNpk2025.rows[0].valueUsd, 24588469.978);
assert.equal(malawiChinaNpk2025.rows[0].netWeightKg, 38943099);
assert.equal(chinaMalawiNpk2025.total, 0);
assert.notEqual(malawiChinaNpk2023.rows[0].valueUsd, malawiChinaNpk2025.rows[0].valueUsd);
assert.equal(malawiUaeNpk2024.rows[0].valueUsd, 34948815.106);
assert.equal(malawiUaeNpk2024.rows[0].quantity, 42737700);
assert.equal(malawiUaeNpk2024.rows[0].netWeightKg, 42737700);
assert.equal(uaeMalawiNpk2024.total, 0);

const egyptJordanNpk = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "JOR",
  flow: "import",
  year: 2023,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const jordanEgyptNpk = queryTrade(db, {
  reporterIso3: "JOR",
  partnerIso3: "EGY",
  flow: "export",
  year: 2023,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptJordanNpk.rows[0].valueUsd, 50164962.493);
assert.equal(egyptJordanNpk.rows[0].quantity, null);
assert.equal(egyptJordanNpk.rows[0].netWeightKg, null);
assert.equal(egyptJordanNpk.rows[0].quantityStatus, "estimated_omitted");
assert.equal(egyptJordanNpk.rows[0].weightStatus, "estimated_omitted");
assert.equal(jordanEgyptNpk.rows[0].valueUsd, 1408758.827);
assert.equal(jordanEgyptNpk.rows[0].quantity, null);
assert.equal(jordanEgyptNpk.rows[0].netWeightKg, null);
assert.equal(jordanEgyptNpk.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(egyptJordanNpk.rows[0].valueUsd, jordanEgyptNpk.rows[0].valueUsd);

const saudiAlgeriaNpk2023 = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "DZA",
  flow: "export",
  year: 2023,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const algeriaSaudiNpk2023 = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2023,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const saudiAlgeriaNpk2024 = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "DZA",
  flow: "export",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const algeriaSaudiNpk2024 = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiAlgeriaNpk2023.rows[0].valueUsd, 13974945.251);
assert.equal(saudiAlgeriaNpk2023.rows[0].quantity, null);
assert.equal(saudiAlgeriaNpk2023.rows[0].netWeightKg, null);
assert.equal(saudiAlgeriaNpk2023.rows[0].quantityStatus, "estimated_omitted");
assert.equal(algeriaSaudiNpk2023.total, 0);
assert.equal(saudiAlgeriaNpk2024.rows[0].valueUsd, 13185490.07);
assert.equal(saudiAlgeriaNpk2024.rows[0].quantity, 13918460);
assert.equal(saudiAlgeriaNpk2024.rows[0].netWeightKg, 13918460);
assert.equal(saudiAlgeriaNpk2024.rows[0].quantityStatus, "reported");
assert.equal(algeriaSaudiNpk2024.rows[0].valueUsd, 7975835);
assert.equal(algeriaSaudiNpk2024.rows[0].quantity, null);
assert.equal(algeriaSaudiNpk2024.rows[0].netWeightKg, null);
assert.equal(algeriaSaudiNpk2024.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(saudiAlgeriaNpk2023.rows[0].valueUsd, saudiAlgeriaNpk2024.rows[0].valueUsd);
assert.notEqual(saudiAlgeriaNpk2024.rows[0].valueUsd, algeriaSaudiNpk2024.rows[0].valueUsd);

const ghanaChinaNpk2024 = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const chinaGhanaNpk2024 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GHA",
  flow: "export",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaChinaNpk2024.rows[0].valueUsd, 8877064.001);
assert.equal(ghanaChinaNpk2024.rows[0].quantity, 31849526);
assert.equal(ghanaChinaNpk2024.rows[0].netWeightKg, 31861184);
assert.equal(ghanaChinaNpk2024.rows[0].quantityStatus, "reported");
assert.equal(ghanaChinaNpk2024.rows[0].weightStatus, "reported");
assert.notEqual(ghanaChinaNpk2024.rows[0].quantity, ghanaChinaNpk2024.rows[0].netWeightKg);
assert.equal(chinaGhanaNpk2024.rows[0].valueUsd, 31792);
assert.equal(chinaGhanaNpk2024.rows[0].netWeightKg, 31104);
assert.notEqual(ghanaChinaNpk2024.rows[0].valueUsd, chinaGhanaNpk2024.rows[0].valueUsd);
assert.notEqual(ghanaChinaNpk2024.rows[0].netWeightKg, chinaGhanaNpk2024.rows[0].netWeightKg);

const turkeyTunisiaNpk2025 = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "TUN",
  flow: "export",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const tunisiaTurkeyNpk2025 = queryTrade(db, {
  reporterIso3: "TUN",
  partnerIso3: "TUR",
  flow: "import",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const turkeyTunisiaNpk2024 = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "TUN",
  flow: "export",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyTunisiaNpk2025.rows[0].valueUsd, 652993);
assert.equal(turkeyTunisiaNpk2025.rows[0].quantity, null);
assert.equal(turkeyTunisiaNpk2025.rows[0].netWeightKg, 552760);
assert.equal(turkeyTunisiaNpk2025.rows[0].quantityStatus, "not_reported");
assert.equal(turkeyTunisiaNpk2025.rows[0].weightStatus, "reported");
assert.equal(tunisiaTurkeyNpk2025.total, 0);
assert.equal(turkeyTunisiaNpk2024.rows[0].valueUsd, 1010759);
assert.equal(turkeyTunisiaNpk2024.rows[0].netWeightKg, 1791176);
assert.notEqual(turkeyTunisiaNpk2025.rows[0].valueUsd, turkeyTunisiaNpk2024.rows[0].valueUsd);

const mozambiqueChinaNpk2024 = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const chinaMozambiqueNpk2024 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MOZ",
  flow: "export",
  year: 2024,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const mozambiqueChinaNpk2025 = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const chinaMozambiqueNpk2025 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MOZ",
  flow: "export",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueChinaNpk2024.rows[0].valueUsd, 5.1);
assert.equal(mozambiqueChinaNpk2024.rows[0].quantity, 1);
assert.equal(mozambiqueChinaNpk2024.rows[0].netWeightKg, 1);
assert.equal(chinaMozambiqueNpk2024.rows[0].valueUsd, 24665303);
assert.equal(chinaMozambiqueNpk2024.rows[0].netWeightKg, 66937800);
assert.notEqual(mozambiqueChinaNpk2024.rows[0].valueUsd, chinaMozambiqueNpk2024.rows[0].valueUsd);
assert.equal(mozambiqueChinaNpk2025.rows[0].valueUsd, 3755280.864);
assert.equal(mozambiqueChinaNpk2025.rows[0].netWeightKg, 6090324);
assert.equal(chinaMozambiqueNpk2025.rows[0].valueUsd, 19858079);
assert.equal(chinaMozambiqueNpk2025.rows[0].netWeightKg, 54673000);
assert.notEqual(mozambiqueChinaNpk2024.rows[0].valueUsd, mozambiqueChinaNpk2025.rows[0].valueUsd);
assert.notEqual(chinaMozambiqueNpk2024.rows[0].valueUsd, chinaMozambiqueNpk2025.rows[0].valueUsd);

const npkPriceLinks = db.prepare(`
  SELECT COUNT(*) AS n FROM price_series
  WHERE related_hs = '310520'
`).get().n;
assert.equal(npkPriceLinks, 0);
const dapForNpk = db.prepare("SELECT related_hs AS relatedHs FROM price_series WHERE code = 'dap'").get();
const potashForNpk = db.prepare("SELECT related_hs AS relatedHs FROM price_series WHERE code = 'potassium-chloride'").get();
assert.equal(dapForNpk.relatedHs, "310530");
assert.equal(potashForNpk.relatedHs, "310420");

const npkCounts = db.prepare(`
  SELECT year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code = '310520'
  GROUP BY year
`).all();
const npkByYear = new Map(npkCounts.map((row) => [row.year, row.n]));
assert.equal(npkByYear.get(2023), 243);
assert.equal(npkByYear.get(2024), 270);
assert.equal(npkByYear.get(2025), 210);

const ammoniaPriceLinks = db.prepare(`
  SELECT COUNT(*) AS n FROM price_series
  WHERE related_hs IN ('281410', '281420')
`).get().n;
assert.equal(ammoniaPriceLinks, 0);
const ureaSeries = db.prepare("SELECT related_hs AS relatedHs FROM price_series WHERE code = 'urea'").get();
assert.equal(ureaSeries.relatedHs, "310210");

const ammoniaCounts = db.prepare(`
  SELECT hs_code AS hsCode, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('281410', '281420')
  GROUP BY hs_code, year
`).all();
const ammoniaByKey = new Map(ammoniaCounts.map((row) => [`${row.hsCode}:${row.year}`, row.n]));
assert.equal(ammoniaByKey.get("281410:2023"), 77);
assert.equal(ammoniaByKey.get("281410:2024"), 75);
assert.equal(ammoniaByKey.get("281410:2025"), 71);
assert.equal(ammoniaByKey.get("281420:2023"), 140);
assert.equal(ammoniaByKey.get("281420:2024"), 127);
assert.equal(ammoniaByKey.get("281420:2025"), 102);

const flows = db.prepare("SELECT value_usd, quantity, net_weight_kg FROM trade_flows").all();
assert.ok(flows.length > 0);
for (const row of flows) {
  assert.ok(row.value_usd > 0);
  if (row.quantity != null) assert.ok(row.quantity > 0);
  if (row.net_weight_kg != null) assert.ok(row.net_weight_kg > 0);
}

const prices = db.prepare("SELECT price_usd FROM commodity_prices").all();
assert.ok(prices.length > 0);
for (const row of prices) assert.ok(row.price_usd > 0);

const chinaRate = queryExchangeRates(db, { iso3: "CHN", year: 2025, page: 1, perPage: 5 });
assert.equal(chinaRate.total, 1);
assert.ok(Math.abs(chinaRate.rows[0].lcuPerUsd - 7.18984737402171) < 1e-9, chinaRate.rows[0].lcuPerUsd);
assert.equal(chinaRate.rows[0].unit, "LCU per USD, period average");

const kenyaRate = queryExchangeRates(db, { iso3: "KEN", year: 2025, page: 1, perPage: 5 });
assert.equal(kenyaRate.total, 1);
assert.ok(Math.abs(kenyaRate.rows[0].lcuPerUsd - 129.302572099377) < 1e-9);

const vietnamRate = queryExchangeRates(db, { iso3: "VNM", year: 2025, page: 1, perPage: 5 });
assert.equal(vietnamRate.total, 0);
const koreaRate = queryExchangeRates(db, { iso3: "PRK", from: 2015, to: 2025, page: 1, perPage: 5 });
assert.equal(koreaRate.total, 0);

const cfa = db.prepare(`
  SELECT a.lcu_per_usd AS benin, b.lcu_per_usd AS senegal
  FROM exchange_rates a
  JOIN exchange_rates b ON b.year = a.year AND b.iso3 = 'SEN'
  WHERE a.iso3 = 'BEN' AND a.year = 2025
`).get();
assert.equal(cfa.benin, cfa.senegal);

const singaporeShipping = queryLogistics(db, { iso3: "SGP", codes: ["lsci"], year: 2021, page: 1, perPage: 5 });
assert.equal(singaporeShipping.total, 1);
assert.ok(Math.abs(singaporeShipping.rows[0].value - 110.6756480462) < 1e-9, singaporeShipping.rows[0].value);
assert.equal(singaporeShipping.rows[0].unit, "index, 2004 = 100");

const chinaLogistics = queryLogistics(db, { iso3: "CHN", codes: ["lpi-overall"], year: 2022, page: 1, perPage: 5 });
assert.equal(chinaLogistics.total, 1);
assert.equal(chinaLogistics.rows[0].value, 3.7);

const kenyaLogistics = queryLogistics(db, { iso3: "KEN", codes: ["lpi-overall"], year: 2022, page: 1, perPage: 5 });
assert.equal(kenyaLogistics.total, 0);

const rateCount = db.prepare("SELECT COUNT(*) AS n FROM exchange_rates").get().n;
const logisticsCount = db.prepare("SELECT COUNT(*) AS n FROM logistics_observations").get().n;
assert.equal(rateCount, 1060);
assert.equal(logisticsCount, 757);
for (const row of db.prepare("SELECT lcu_per_usd AS value FROM exchange_rates").all()) assert.ok(row.value > 0);
for (const row of db.prepare("SELECT value FROM logistics_observations").all()) assert.ok(row.value > 0);

const npCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('310551', '310559')
  GROUP BY hs_code, year
`).all();
const npByYear = new Map(npCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(npByYear.get("310551:2023"), 19);
assert.equal(npByYear.get("310551:2024"), 23);
assert.equal(npByYear.get("310551:2025"), 20);
assert.equal(npByYear.get("310559:2023"), 54);
assert.equal(npByYear.get("310559:2024"), 54);
assert.equal(npByYear.get("310559:2025"), 56);

const thailandTunisiaOther = queryTrade(db, {
  reporterIso3: "THA",
  partnerIso3: "TUN",
  flow: "import",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const tunisiaThailandOther = queryTrade(db, {
  reporterIso3: "TUN",
  partnerIso3: "THA",
  flow: "export",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const thailandTunisiaNitrate = queryTrade(db, {
  reporterIso3: "THA",
  partnerIso3: "TUN",
  flow: "import",
  year: 2025,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
const thailandTunisia2024 = queryTrade(db, {
  reporterIso3: "THA",
  partnerIso3: "TUN",
  flow: "import",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(thailandTunisiaOther.rows[0].product, "Other NP fertilizers");
assert.equal(thailandTunisiaOther.rows[0].category, "Fertilizers");
assert.equal(thailandTunisiaOther.rows[0].hsCode, "310559");
assert.equal(thailandTunisiaOther.rows[0].valueUsd, 28830115.94);
assert.equal(thailandTunisiaOther.rows[0].quantity, 40011476);
assert.equal(thailandTunisiaOther.rows[0].netWeightKg, 40011476);
assert.equal(thailandTunisiaOther.rows[0].quantityUnit, "kg");
assert.equal(thailandTunisiaOther.rows[0].quantityStatus, "reported");
assert.equal(tunisiaThailandOther.total, 0);
assert.equal(thailandTunisiaNitrate.total, 0);
assert.equal(thailandTunisia2024.total, 0);

const tanzaniaSaudiOther = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const saudiTanzaniaOther = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "TZA",
  flow: "export",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const tanzaniaSaudi2024 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaSaudiOther.rows[0].valueUsd, 22484116);
assert.equal(tanzaniaSaudiOther.rows[0].quantity, 42442000);
assert.equal(tanzaniaSaudiOther.rows[0].netWeightKg, 42442000);
assert.equal(saudiTanzaniaOther.rows[0].valueUsd, 990.933);
assert.equal(saudiTanzaniaOther.rows[0].netWeightKg, 2000);
assert.notEqual(tanzaniaSaudiOther.rows[0].valueUsd, saudiTanzaniaOther.rows[0].valueUsd);
assert.equal(tanzaniaSaudi2024.total, 0);

const thailandMorocco2024 = queryTrade(db, {
  reporterIso3: "THA",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const moroccoThailand2024 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "THA",
  flow: "export",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const thailandMorocco2025 = queryTrade(db, {
  reporterIso3: "THA",
  partnerIso3: "MAR",
  flow: "import",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(thailandMorocco2024.rows[0].valueUsd, 17843457.272);
assert.equal(thailandMorocco2024.rows[0].netWeightKg, 29542014);
assert.equal(moroccoThailand2024.total, 0);
assert.equal(thailandMorocco2025.rows[0].valueUsd, 177.647);
assert.notEqual(thailandMorocco2024.rows[0].valueUsd, thailandMorocco2025.rows[0].valueUsd);

const turkeyMoroccoOther = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "MAR",
  flow: "import",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const moroccoTurkeyOther = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "TUR",
  flow: "export",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const moroccoTurkeyNitrate = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "TUR",
  flow: "export",
  year: 2025,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
const turkeyMoroccoNitrate = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "MAR",
  flow: "import",
  year: 2025,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
const moroccoTurkey2024 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyMoroccoOther.rows[0].valueUsd, 14453317);
assert.equal(turkeyMoroccoOther.rows[0].netWeightKg, 29898387);
assert.equal(moroccoTurkeyOther.rows[0].valueUsd, 9901973.2);
assert.equal(moroccoTurkeyOther.rows[0].netWeightKg, 19207250);
assert.notEqual(turkeyMoroccoOther.rows[0].valueUsd, moroccoTurkeyOther.rows[0].valueUsd);
assert.equal(moroccoTurkeyNitrate.rows[0].product, "NP fertilizers containing nitrates and phosphates");
assert.equal(moroccoTurkeyNitrate.rows[0].hsCode, "310551");
assert.equal(moroccoTurkeyNitrate.rows[0].valueUsd, 338852.766);
assert.equal(moroccoTurkeyNitrate.rows[0].netWeightKg, 857190);
assert.notEqual(moroccoTurkeyNitrate.rows[0].valueUsd, moroccoTurkeyOther.rows[0].valueUsd);
assert.equal(turkeyMoroccoNitrate.total, 0);
assert.equal(moroccoTurkey2024.rows[0].valueUsd, 4015.043);
assert.notEqual(moroccoTurkey2024.rows[0].valueUsd, moroccoTurkeyOther.rows[0].valueUsd);

const tanzaniaChinaOther2025 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const tanzaniaChinaNitrate2025 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
const chinaTanzaniaOther2025 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "TZA",
  flow: "export",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const tanzaniaChinaNpk2025 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const tanzaniaChinaMap2025 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310540"],
  page: 1,
  perPage: 5,
});
const tanzaniaChinaOther2024 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const tanzaniaChinaOther2023 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2023,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaChinaOther2025.rows[0].valueUsd, 12678786.533);
assert.equal(tanzaniaChinaOther2025.rows[0].netWeightKg, 27551812);
assert.equal(tanzaniaChinaNitrate2025.rows[0].valueUsd, 18007.83);
assert.equal(tanzaniaChinaNitrate2025.rows[0].netWeightKg, 17000);
assert.notEqual(tanzaniaChinaOther2025.rows[0].valueUsd, tanzaniaChinaNitrate2025.rows[0].valueUsd);
assert.equal(chinaTanzaniaOther2025.total, 0);
assert.equal(tanzaniaChinaNpk2025.rows[0].valueUsd, 1980157.581);
assert.equal(tanzaniaChinaMap2025.rows[0].valueUsd, 511137.46);
assert.notEqual(tanzaniaChinaOther2025.rows[0].valueUsd, tanzaniaChinaNpk2025.rows[0].valueUsd);
assert.notEqual(tanzaniaChinaOther2025.rows[0].valueUsd, tanzaniaChinaMap2025.rows[0].valueUsd);
assert.equal(tanzaniaChinaOther2024.rows[0].valueUsd, 137516.939);
assert.equal(tanzaniaChinaOther2023.rows[0].valueUsd, 889823.41);
assert.equal(tanzaniaChinaOther2023.rows[0].quantity, 1524852);
assert.equal(tanzaniaChinaOther2023.rows[0].netWeightKg, 1526308);
assert.equal(tanzaniaChinaOther2023.rows[0].quantityStatus, "reported");
assert.equal(tanzaniaChinaOther2023.rows[0].weightStatus, "reported");
assert.notEqual(tanzaniaChinaOther2023.rows[0].quantity, tanzaniaChinaOther2023.rows[0].netWeightKg);
assert.notEqual(tanzaniaChinaOther2025.rows[0].valueUsd, tanzaniaChinaOther2024.rows[0].valueUsd);
assert.notEqual(tanzaniaChinaOther2025.rows[0].valueUsd, tanzaniaChinaOther2023.rows[0].valueUsd);

const gambiaTurkeyNitrate = queryTrade(db, {
  reporterIso3: "GMB",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
const turkeyGambiaNitrate = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "GMB",
  flow: "export",
  year: 2024,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
const gambiaTurkeyOther = queryTrade(db, {
  reporterIso3: "GMB",
  partnerIso3: "TUR",
  flow: "import",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(gambiaTurkeyNitrate.rows[0].valueUsd, 4690215.501);
assert.equal(gambiaTurkeyNitrate.rows[0].quantity, 6000000);
assert.equal(gambiaTurkeyNitrate.rows[0].netWeightKg, 6000000);
assert.equal(turkeyGambiaNitrate.total, 0);
assert.equal(gambiaTurkeyOther.total, 0);

const chinaSouthAfricaOther = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaOther = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaNitrate = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaNitrate = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaOther.rows[0].valueUsd, 3171000);
assert.equal(chinaSouthAfricaOther.rows[0].netWeightKg, 7000000);
assert.equal(southAfricaChinaOther.rows[0].valueUsd, 325569.783);
assert.equal(southAfricaChinaOther.rows[0].netWeightKg, 330112);
assert.notEqual(chinaSouthAfricaOther.rows[0].valueUsd, southAfricaChinaOther.rows[0].valueUsd);
assert.equal(southAfricaChinaNitrate.rows[0].valueUsd, 59719.923);
assert.notEqual(southAfricaChinaOther.rows[0].valueUsd, southAfricaChinaNitrate.rows[0].valueUsd);
assert.equal(chinaSouthAfricaNitrate.total, 0);

const zambiaUaeOther = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "ARE",
  flow: "import",
  year: 2023,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const uaeZambiaOther = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "ZMB",
  flow: "export",
  year: 2023,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(zambiaUaeOther.rows[0].valueUsd, 8186599.999);
assert.equal(zambiaUaeOther.rows[0].netWeightKg, 8598230);
assert.equal(uaeZambiaOther.total, 0);

const turkeyEthiopiaOther = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "ETH",
  flow: "export",
  year: 2023,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const ethiopiaTurkeyOther = queryTrade(db, {
  reporterIso3: "ETH",
  partnerIso3: "TUR",
  flow: "import",
  year: 2023,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyEthiopiaOther.rows[0].valueUsd, 2889824);
assert.equal(turkeyEthiopiaOther.rows[0].netWeightKg, 4653500);
assert.equal(ethiopiaTurkeyOther.rows[0].valueUsd, 10276.9);
assert.equal(ethiopiaTurkeyOther.rows[0].netWeightKg, 4000);
assert.notEqual(turkeyEthiopiaOther.rows[0].valueUsd, ethiopiaTurkeyOther.rows[0].valueUsd);

const algeriaSaudiOther = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const saudiAlgeriaOther = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "DZA",
  flow: "export",
  year: 2024,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(algeriaSaudiOther.rows[0].valueUsd, 2346563);
assert.equal(algeriaSaudiOther.rows[0].quantity, null);
assert.equal(algeriaSaudiOther.rows[0].netWeightKg, null);
assert.equal(algeriaSaudiOther.rows[0].quantityStatus, "estimated_omitted");
assert.equal(algeriaSaudiOther.rows[0].weightStatus, "estimated_omitted");
assert.equal(saudiAlgeriaOther.total, 0);

const ghanaIsraelNitrate = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "ISR",
  flow: "import",
  year: 2025,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
const ghanaIsraelOther = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "ISR",
  flow: "import",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
const israelGhanaNitrate = queryTrade(db, {
  reporterIso3: "ISR",
  partnerIso3: "GHA",
  flow: "export",
  year: 2025,
  hsCodes: ["310551"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaIsraelNitrate.rows[0].valueUsd, 24842.632);
assert.equal(ghanaIsraelNitrate.rows[0].quantity, null);
assert.equal(ghanaIsraelNitrate.rows[0].netWeightKg, 24000);
assert.equal(ghanaIsraelNitrate.rows[0].quantityStatus, "not_reported");
assert.equal(ghanaIsraelNitrate.rows[0].weightStatus, "reported");
assert.equal(ghanaIsraelOther.rows[0].valueUsd, 27042.005);
assert.equal(ghanaIsraelOther.rows[0].netWeightKg, 20869);
assert.notEqual(ghanaIsraelNitrate.rows[0].valueUsd, ghanaIsraelOther.rows[0].valueUsd);
assert.equal(israelGhanaNitrate.total, 0);

const octoberDapStill = queryPrices(db, { codes: ["dap"], from: "2026-10", to: "2026-10", page: 1, perPage: 5 });
const octoberUreaStill = queryPrices(db, { codes: ["urea"], from: "2026-10", to: "2026-10", page: 1, perPage: 5 });
assert.equal(octoberDapStill.rows[0].priceUsd, 803.1);
assert.equal(octoberDapStill.rows[0].relatedHs, "310530");
assert.equal(octoberUreaStill.rows[0].priceUsd, 420);
assert.equal(octoberUreaStill.rows[0].relatedHs, "310210");

const pkCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('310560', '310590')
  GROUP BY hs_code, year
`).all();
const pkByYear = new Map(pkCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(pkByYear.get("310560:2023"), 62);
assert.equal(pkByYear.get("310560:2024"), 76);
assert.equal(pkByYear.get("310560:2025"), 60);
assert.equal(pkByYear.get("310590:2023"), 272);
assert.equal(pkByYear.get("310590:2024"), 248);
assert.equal(pkByYear.get("310590:2025"), 226);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '310510'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '3105'").get(), undefined);

const malawiOmanPk = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "OMN",
  flow: "import",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const omanMalawiPk = queryTrade(db, {
  reporterIso3: "OMN",
  partnerIso3: "MWI",
  flow: "export",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const malawiOmanPk2024 = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "OMN",
  flow: "import",
  year: 2024,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const malawiOmanPk2023 = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "OMN",
  flow: "import",
  year: 2023,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const malawiOmanNpk = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "OMN",
  flow: "import",
  year: 2025,
  hsCodes: ["310520"],
  page: 1,
  perPage: 5,
});
const malawiOmanOther = queryTrade(db, {
  reporterIso3: "MWI",
  partnerIso3: "OMN",
  flow: "import",
  year: 2025,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
assert.equal(malawiOmanPk.rows[0].product, "Phosphorus-potassium fertilizers");
assert.equal(malawiOmanPk.rows[0].category, "Fertilizers");
assert.equal(malawiOmanPk.rows[0].hsCode, "310560");
assert.equal(malawiOmanPk.rows[0].valueUsd, 11927191.156);
assert.equal(malawiOmanPk.rows[0].quantity, 11531000);
assert.equal(malawiOmanPk.rows[0].netWeightKg, 11531000);
assert.equal(malawiOmanPk.rows[0].quantityUnit, "kg");
assert.equal(malawiOmanPk.rows[0].quantityStatus, "reported");
assert.equal(omanMalawiPk.total, 0);
assert.equal(malawiOmanPk2024.rows[0].valueUsd, 9659099.667);
assert.equal(malawiOmanPk2024.rows[0].netWeightKg, 10000000);
assert.equal(malawiOmanPk2023.total, 0);
assert.equal(malawiOmanNpk.rows[0].valueUsd, 2082863.56);
assert.notEqual(malawiOmanPk.rows[0].valueUsd, malawiOmanNpk.rows[0].valueUsd);
assert.equal(malawiOmanOther.total, 0);

const tanzaniaSaudiResidual = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2025,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const saudiTanzaniaResidual = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "TZA",
  flow: "export",
  year: 2025,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const tanzaniaSaudiResidual2024 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2024,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const tanzaniaSaudiPk = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const tanzaniaSaudiNp = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "SAU",
  flow: "import",
  year: 2025,
  hsCodes: ["310559"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaSaudiResidual.rows[0].product, "Other fertilizers");
assert.equal(tanzaniaSaudiResidual.rows[0].hsCode, "310590");
assert.equal(tanzaniaSaudiResidual.rows[0].valueUsd, 10450463);
assert.equal(tanzaniaSaudiResidual.rows[0].quantity, 22803000);
assert.equal(tanzaniaSaudiResidual.rows[0].netWeightKg, 22803000);
assert.equal(saudiTanzaniaResidual.total, 0);
assert.equal(tanzaniaSaudiResidual2024.rows[0].valueUsd, 23915466.928);
assert.equal(tanzaniaSaudiResidual2024.rows[0].netWeightKg, 58329300);
assert.equal(tanzaniaSaudiPk.total, 0);
assert.equal(tanzaniaSaudiNp.rows[0].valueUsd, 22484116);
assert.notEqual(tanzaniaSaudiResidual.rows[0].valueUsd, tanzaniaSaudiNp.rows[0].valueUsd);

const egyptChinaResidual = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const chinaEgyptResidual = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2025,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptChinaResidual.rows[0].valueUsd, 21448666.818);
assert.equal(egyptChinaResidual.rows[0].quantity, null);
assert.equal(egyptChinaResidual.rows[0].netWeightKg, null);
assert.equal(egyptChinaResidual.rows[0].quantityStatus, "estimated_omitted");
assert.equal(chinaEgyptResidual.rows[0].valueUsd, 7644942);
assert.equal(chinaEgyptResidual.rows[0].netWeightKg, 9712500);
assert.notEqual(egyptChinaResidual.rows[0].valueUsd, chinaEgyptResidual.rows[0].valueUsd);

const mozambiqueChinaResidual2023 = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "import",
  year: 2023,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const chinaMozambiqueResidual2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MOZ",
  flow: "export",
  year: 2023,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const mozambiqueChinaResidual2024 = queryTrade(db, {
  reporterIso3: "MOZ",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const chinaMozambiqueResidual2024 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MOZ",
  flow: "export",
  year: 2024,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
assert.equal(mozambiqueChinaResidual2023.rows[0].valueUsd, 11689000);
assert.equal(mozambiqueChinaResidual2023.rows[0].netWeightKg, 17000000);
assert.equal(chinaMozambiqueResidual2023.total, 0);
assert.equal(mozambiqueChinaResidual2024.rows[0].valueUsd, 1044782);
assert.equal(mozambiqueChinaResidual2024.rows[0].netWeightKg, 1278970);
assert.equal(chinaMozambiqueResidual2024.rows[0].valueUsd, 7017);
assert.equal(chinaMozambiqueResidual2024.rows[0].netWeightKg, 6000);
assert.notEqual(mozambiqueChinaResidual2024.rows[0].valueUsd, chinaMozambiqueResidual2024.rows[0].valueUsd);

const southAfricaIsraelPk = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "ISR",
  flow: "import",
  year: 2023,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const israelSouthAfricaPk = queryTrade(db, {
  reporterIso3: "ISR",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2023,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const southAfricaIsraelPk2025 = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "ISR",
  flow: "import",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const israelSouthAfricaPk2025 = queryTrade(db, {
  reporterIso3: "ISR",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const southAfricaIsraelResidual = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "ISR",
  flow: "import",
  year: 2023,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaIsraelPk.rows[0].valueUsd, 1180526.002);
assert.equal(southAfricaIsraelPk.rows[0].netWeightKg, 504000);
assert.equal(israelSouthAfricaPk.rows[0].valueUsd, 340000);
assert.equal(israelSouthAfricaPk.rows[0].quantity, null);
assert.equal(israelSouthAfricaPk.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(southAfricaIsraelPk.rows[0].valueUsd, israelSouthAfricaPk.rows[0].valueUsd);
assert.equal(southAfricaIsraelPk2025.rows[0].valueUsd, 458651.61);
assert.equal(southAfricaIsraelPk2025.rows[0].netWeightKg, 312768);
assert.equal(israelSouthAfricaPk2025.total, 0);
assert.equal(southAfricaIsraelResidual.rows[0].valueUsd, 7284126.254);
assert.notEqual(southAfricaIsraelPk.rows[0].valueUsd, southAfricaIsraelResidual.rows[0].valueUsd);

const zimbabweUaeResidual = queryTrade(db, {
  reporterIso3: "ZWE",
  partnerIso3: "ARE",
  flow: "import",
  year: 2023,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const uaeZimbabweResidual = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "ZWE",
  flow: "export",
  year: 2023,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
assert.equal(zimbabweUaeResidual.rows[0].valueUsd, 2655145.49);
assert.equal(zimbabweUaeResidual.rows[0].quantity, 3298000);
assert.equal(zimbabweUaeResidual.rows[0].netWeightKg, 3388000);
assert.notEqual(zimbabweUaeResidual.rows[0].quantity, zimbabweUaeResidual.rows[0].netWeightKg);
assert.equal(uaeZimbabweResidual.total, 0);

const turkeyMoroccoResidual = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "MAR",
  flow: "export",
  year: 2025,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
const moroccoTurkeyResidual = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "TUR",
  flow: "import",
  year: 2025,
  hsCodes: ["310590"],
  page: 1,
  perPage: 5,
});
assert.equal(turkeyMoroccoResidual.rows[0].valueUsd, 141375);
assert.equal(turkeyMoroccoResidual.rows[0].quantity, null);
assert.equal(turkeyMoroccoResidual.rows[0].quantityStatus, "not_reported");
assert.equal(turkeyMoroccoResidual.rows[0].netWeightKg, 66772);
assert.equal(turkeyMoroccoResidual.rows[0].weightStatus, "reported");
assert.equal(moroccoTurkeyResidual.rows[0].valueUsd, 130017.225);
assert.equal(moroccoTurkeyResidual.rows[0].netWeightKg, 89388);
assert.notEqual(turkeyMoroccoResidual.rows[0].valueUsd, moroccoTurkeyResidual.rows[0].valueUsd);

const chinaKenyaPk = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "KEN",
  flow: "export",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const kenyaChinaPk = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const kenyaChinaPk2024 = queryTrade(db, {
  reporterIso3: "KEN",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaKenyaPk.rows[0].valueUsd, 443396);
assert.equal(chinaKenyaPk.rows[0].netWeightKg, 372474);
assert.equal(kenyaChinaPk.rows[0].valueUsd, 2940.685);
assert.equal(kenyaChinaPk.rows[0].netWeightKg, 2068);
assert.notEqual(chinaKenyaPk.rows[0].valueUsd, kenyaChinaPk.rows[0].valueUsd);
assert.equal(kenyaChinaPk2024.total, 0);

const egyptChinaPk = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
const chinaEgyptPk = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2025,
  hsCodes: ["310560"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptChinaPk.rows[0].valueUsd, 901186.256);
assert.equal(egyptChinaPk.rows[0].quantity, null);
assert.equal(egyptChinaPk.rows[0].quantityStatus, "estimated_omitted");
assert.equal(chinaEgyptPk.total, 0);
assert.notEqual(egyptChinaPk.rows[0].valueUsd, egyptChinaResidual.rows[0].valueUsd);

const straightCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('310221', '310230', '310430')
  GROUP BY hs_code, year
`).all();
const straightByYear = new Map(straightCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(straightByYear.get("310221:2023"), 107);
assert.equal(straightByYear.get("310221:2024"), 97);
assert.equal(straightByYear.get("310221:2025"), 104);
assert.equal(straightByYear.get("310230:2023"), 81);
assert.equal(straightByYear.get("310230:2024"), 74);
assert.equal(straightByYear.get("310230:2025"), 82);
assert.equal(straightByYear.get("310430:2023"), 147);
assert.equal(straightByYear.get("310430:2024"), 119);
assert.equal(straightByYear.get("310430:2025"), 142);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '3102'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '3104'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '310229'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '310280'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '310490'").get(), undefined);

const nigeriaChinaSulphate = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
const chinaNigeriaSulphate = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "export",
  year: 2024,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaSulphate2023 = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2023,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaSulphate2025 = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaUrea = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310210"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaNitrate = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
assert.equal(nigeriaChinaSulphate.rows[0].product, "Ammonium sulphate");
assert.equal(nigeriaChinaSulphate.rows[0].category, "Fertilizers");
assert.equal(nigeriaChinaSulphate.rows[0].hsCode, "310221");
assert.equal(nigeriaChinaSulphate.rows[0].valueUsd, 102170497.083);
assert.equal(nigeriaChinaSulphate.rows[0].quantity, null);
assert.equal(nigeriaChinaSulphate.rows[0].netWeightKg, null);
assert.equal(nigeriaChinaSulphate.rows[0].quantityStatus, "estimated_omitted");
assert.equal(chinaNigeriaSulphate.rows[0].valueUsd, 66819686);
assert.equal(chinaNigeriaSulphate.rows[0].netWeightKg, 430538000);
assert.notEqual(nigeriaChinaSulphate.rows[0].valueUsd, chinaNigeriaSulphate.rows[0].valueUsd);
assert.equal(nigeriaChinaSulphate2023.rows[0].valueUsd, 112631999.025);
assert.equal(nigeriaChinaSulphate2025.rows[0].valueUsd, 51984898.628);
assert.equal(nigeriaChinaUrea.total, 0);
assert.equal(nigeriaChinaNitrate.total, 0);

const southAfricaChinaSulphate = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaSulphate = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2025,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaSulphate2024 = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaChinaSulphate.rows[0].valueUsd, 63283009.128);
assert.equal(southAfricaChinaSulphate.rows[0].netWeightKg, 347103369);
assert.equal(chinaSouthAfricaSulphate.rows[0].valueUsd, 73911644);
assert.equal(chinaSouthAfricaSulphate.rows[0].netWeightKg, 457734200);
assert.notEqual(southAfricaChinaSulphate.rows[0].valueUsd, chinaSouthAfricaSulphate.rows[0].valueUsd);
assert.equal(southAfricaChinaSulphate2024.rows[0].valueUsd, 54882107.387);
assert.notEqual(southAfricaChinaSulphate.rows[0].valueUsd, southAfricaChinaSulphate2024.rows[0].valueUsd);

const ghanaChinaSulphate = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
const chinaGhanaSulphate = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "GHA",
  flow: "export",
  year: 2025,
  hsCodes: ["310221"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaChinaSulphate.rows[0].valueUsd, 31126339.329);
assert.equal(ghanaChinaSulphate.rows[0].quantity, 76994435);
assert.equal(ghanaChinaSulphate.rows[0].netWeightKg, 124231602.6);
assert.notEqual(ghanaChinaSulphate.rows[0].quantity, ghanaChinaSulphate.rows[0].netWeightKg);
assert.equal(ghanaChinaSulphate.rows[0].quantityStatus, "reported");
assert.equal(chinaGhanaSulphate.rows[0].valueUsd, 21262587);
assert.notEqual(ghanaChinaSulphate.rows[0].valueUsd, chinaGhanaSulphate.rows[0].valueUsd);

const saudiEgyptNitrate = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
const egyptSaudiNitrate = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
const saudiEgyptNitrate2023 = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "EGY",
  flow: "import",
  year: 2023,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
const saudiEgyptNitrate2025 = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "EGY",
  flow: "import",
  year: 2025,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
const egyptSaudiNitrate2025 = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "SAU",
  flow: "export",
  year: 2025,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
assert.equal(saudiEgyptNitrate.rows[0].product, "Ammonium nitrate");
assert.equal(saudiEgyptNitrate.rows[0].hsCode, "310230");
assert.equal(saudiEgyptNitrate.rows[0].valueUsd, 33454741.83);
assert.equal(saudiEgyptNitrate.rows[0].netWeightKg, 68280000);
assert.equal(egyptSaudiNitrate.rows[0].valueUsd, 31989724.4);
assert.equal(egyptSaudiNitrate.rows[0].quantity, null);
assert.equal(egyptSaudiNitrate.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(saudiEgyptNitrate.rows[0].valueUsd, egyptSaudiNitrate.rows[0].valueUsd);
assert.equal(saudiEgyptNitrate2023.rows[0].valueUsd, 49043614.241);
assert.equal(saudiEgyptNitrate2023.rows[0].quantity, null);
assert.equal(saudiEgyptNitrate2025.rows[0].valueUsd, 27748493.414);
assert.equal(egyptSaudiNitrate2025.rows[0].valueUsd, 26997317.9);
assert.notEqual(saudiEgyptNitrate.rows[0].valueUsd, saudiEgyptNitrate2025.rows[0].valueUsd);

const zambiaGeorgiaNitrate = queryTrade(db, {
  reporterIso3: "ZMB",
  partnerIso3: "GEO",
  flow: "import",
  year: 2025,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
const georgiaZambiaNitrate = queryTrade(db, {
  reporterIso3: "GEO",
  partnerIso3: "ZMB",
  flow: "export",
  year: 2025,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
assert.equal(zambiaGeorgiaNitrate.rows[0].valueUsd, 27601393.351);
assert.equal(zambiaGeorgiaNitrate.rows[0].netWeightKg, 37104050);
assert.equal(georgiaZambiaNitrate.total, 0);

const moroccoGeorgiaNitrate = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "GEO",
  flow: "import",
  year: 2023,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
const georgiaMoroccoNitrate = queryTrade(db, {
  reporterIso3: "GEO",
  partnerIso3: "MAR",
  flow: "export",
  year: 2023,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoGeorgiaNitrate.rows[0].valueUsd, 26609869.671);
assert.equal(moroccoGeorgiaNitrate.rows[0].netWeightKg, 68798000);
assert.equal(georgiaMoroccoNitrate.rows[0].valueUsd, 17678089.54);
assert.equal(georgiaMoroccoNitrate.rows[0].netWeightKg, 68797996);
assert.notEqual(moroccoGeorgiaNitrate.rows[0].valueUsd, georgiaMoroccoNitrate.rows[0].valueUsd);

const southAfricaChinaSop = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310430"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaSop = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["310430"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaSop2025 = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2025,
  hsCodes: ["310430"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaKcl = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310420"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaAmmoniumNitrate = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaChinaSop.rows[0].product, "Potassium sulphate");
assert.equal(southAfricaChinaSop.rows[0].hsCode, "310430");
assert.equal(southAfricaChinaSop.rows[0].valueUsd, 14568049.441);
assert.equal(southAfricaChinaSop.rows[0].netWeightKg, 33420227);
assert.equal(chinaSouthAfricaSop.rows[0].valueUsd, 2584556);
assert.equal(chinaSouthAfricaSop.rows[0].netWeightKg, 4500000);
assert.notEqual(southAfricaChinaSop.rows[0].valueUsd, chinaSouthAfricaSop.rows[0].valueUsd);
assert.equal(southAfricaChinaSop2025.rows[0].valueUsd, 15317515.132);
assert.equal(southAfricaChinaKcl.rows[0].valueUsd, 807079.956);
assert.notEqual(southAfricaChinaSop.rows[0].valueUsd, southAfricaChinaKcl.rows[0].valueUsd);
assert.equal(southAfricaChinaAmmoniumNitrate.rows[0].valueUsd, 228096.522);
assert.notEqual(southAfricaChinaSop.rows[0].valueUsd, southAfricaChinaSulphate2024.rows[0].valueUsd);

const egyptTurkeySop = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "TUR",
  flow: "export",
  year: 2024,
  hsCodes: ["310430"],
  page: 1,
  perPage: 5,
});
const turkeyEgyptSop = queryTrade(db, {
  reporterIso3: "TUR",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["310430"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptTurkeySop.rows[0].valueUsd, 5446532);
assert.equal(egyptTurkeySop.rows[0].quantity, null);
assert.equal(egyptTurkeySop.rows[0].netWeightKg, null);
assert.equal(egyptTurkeySop.rows[0].quantityStatus, "not_reported");
assert.equal(turkeyEgyptSop.rows[0].valueUsd, 5805351);
assert.equal(turkeyEgyptSop.rows[0].netWeightKg, 8238970);
assert.notEqual(egyptTurkeySop.rows[0].valueUsd, turkeyEgyptSop.rows[0].valueUsd);

const zimbabweUaeSop = queryTrade(db, {
  reporterIso3: "ZWE",
  partnerIso3: "ARE",
  flow: "import",
  year: 2025,
  hsCodes: ["310430"],
  page: 1,
  perPage: 5,
});
const uaeZimbabweSop = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "ZWE",
  flow: "export",
  year: 2025,
  hsCodes: ["310430"],
  page: 1,
  perPage: 5,
});
const zimbabweUaeNitrate = queryTrade(db, {
  reporterIso3: "ZWE",
  partnerIso3: "ARE",
  flow: "import",
  year: 2025,
  hsCodes: ["310230"],
  page: 1,
  perPage: 5,
});
assert.equal(zimbabweUaeSop.rows[0].valueUsd, 8460342.806);
assert.equal(zimbabweUaeSop.rows[0].netWeightKg, 9926920);
assert.equal(uaeZimbabweSop.total, 0);
assert.equal(zimbabweUaeNitrate.rows[0].valueUsd, 22472412.358);
assert.notEqual(zimbabweUaeSop.rows[0].valueUsd, zimbabweUaeNitrate.rows[0].valueUsd);

const octoberUreaStraight = queryPrices(db, { codes: ["urea"], from: "2026-10", to: "2026-10", page: 1, perPage: 5 });
const octoberKclStraight = queryPrices(db, { codes: ["potassium-chloride"], from: "2026-10", to: "2026-10", page: 1, perPage: 5 });
assert.equal(octoberUreaStraight.rows[0].priceUsd, 420);
assert.equal(octoberUreaStraight.rows[0].relatedHs, "310210");
assert.equal(octoberKclStraight.rows[0].priceUsd, 357.5);
assert.equal(octoberKclStraight.rows[0].relatedHs, "310420");

const spiceCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('090411', '090412', '090510', '090520')
  GROUP BY hs_code, year
`).all();
const spiceByYear = new Map(spiceCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(spiceByYear.get("090411:2023"), 404);
assert.equal(spiceByYear.get("090411:2024"), 340);
assert.equal(spiceByYear.get("090411:2025"), 295);
assert.equal(spiceByYear.get("090412:2023"), 357);
assert.equal(spiceByYear.get("090412:2024"), 310);
assert.equal(spiceByYear.get("090412:2025"), 272);
assert.equal(spiceByYear.get("090510:2023"), 97);
assert.equal(spiceByYear.get("090510:2024"), 105);
assert.equal(spiceByYear.get("090510:2025"), 116);
assert.equal(spiceByYear.get("090520:2023"), 90);
assert.equal(spiceByYear.get("090520:2024"), 96);
assert.equal(spiceByYear.get("090520:2025"), 83);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0904'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0905'").get(), undefined);
assert.equal(db.prepare("SELECT name FROM products WHERE hs_code = '090421'").get().name, "Fruits of Capsicum or Pimenta, dried, neither crushed nor ground");
assert.equal(db.prepare("SELECT name FROM products WHERE hs_code = '090422'").get().name, "Fruits of Capsicum or Pimenta, crushed or ground");

const indonesiaEgyptPepper = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
const egyptIndonesiaPepper = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IDN",
  flow: "import",
  year: 2024,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
const indonesiaEgyptPepper2023 = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2023,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
const indonesiaEgyptPepper2025 = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2025,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
const indonesiaEgyptCrushedPepper = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["090412"],
  page: 1,
  perPage: 5,
});
assert.equal(indonesiaEgyptPepper.rows[0].product, "Pepper, neither crushed nor ground");
assert.equal(indonesiaEgyptPepper.rows[0].category, "Food & agriculture");
assert.equal(indonesiaEgyptPepper.rows[0].hsCode, "090411");
assert.equal(indonesiaEgyptPepper.rows[0].valueUsd, 467704.24);
assert.equal(indonesiaEgyptPepper.rows[0].netWeightKg, 92827.987);
assert.equal(egyptIndonesiaPepper.rows[0].valueUsd, 357056.543);
assert.equal(egyptIndonesiaPepper.rows[0].quantity, null);
assert.equal(egyptIndonesiaPepper.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(indonesiaEgyptPepper.rows[0].valueUsd, egyptIndonesiaPepper.rows[0].valueUsd);
assert.equal(indonesiaEgyptPepper2023.total, 0);
assert.equal(indonesiaEgyptPepper2025.rows[0].valueUsd, 106277);
assert.notEqual(indonesiaEgyptPepper.rows[0].valueUsd, indonesiaEgyptPepper2025.rows[0].valueUsd);
assert.equal(indonesiaEgyptCrushedPepper.rows[0].valueUsd, 100144.54);
assert.notEqual(indonesiaEgyptPepper.rows[0].valueUsd, indonesiaEgyptCrushedPepper.rows[0].valueUsd);

const egyptVietnamPepper = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "VNM",
  flow: "import",
  year: 2024,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
const vietnamEgyptPepper = queryTrade(db, {
  reporterIso3: "VNM",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptVietnamPepper.rows[0].valueUsd, 22538716.168);
assert.equal(egyptVietnamPepper.rows[0].quantity, null);
assert.equal(egyptVietnamPepper.rows[0].quantityStatus, "estimated_omitted");
assert.equal(vietnamEgyptPepper.total, 0);

const southAfricaVietnamPepper = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "VNM",
  flow: "import",
  year: 2024,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
const vietnamSouthAfricaPepper = queryTrade(db, {
  reporterIso3: "VNM",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
const southAfricaVietnamCrushedPepper = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "VNM",
  flow: "import",
  year: 2024,
  hsCodes: ["090412"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaVietnamPepper.rows[0].valueUsd, 9479855.962);
assert.equal(southAfricaVietnamPepper.rows[0].netWeightKg, 1699733.51);
assert.equal(vietnamSouthAfricaPepper.total, 0);
assert.equal(southAfricaVietnamCrushedPepper.rows[0].valueUsd, 6399946.08);
assert.notEqual(southAfricaVietnamPepper.rows[0].valueUsd, southAfricaVietnamCrushedPepper.rows[0].valueUsd);

const madagascarIndiaPepper = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
const indiaMadagascarPepper = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["090411"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarIndiaPepper.rows[0].valueUsd, 1004362.919);
assert.equal(madagascarIndiaPepper.rows[0].netWeightKg, 348288);
assert.equal(indiaMadagascarPepper.rows[0].valueUsd, 2048554.893);
assert.equal(indiaMadagascarPepper.rows[0].netWeightKg, 418108);
assert.notEqual(madagascarIndiaPepper.rows[0].valueUsd, indiaMadagascarPepper.rows[0].valueUsd);

const ghanaIndiaCrushedPepper = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090412"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaIndiaCrushedPepper.rows[0].product, "Pepper, crushed or ground");
assert.equal(ghanaIndiaCrushedPepper.rows[0].valueUsd, 14036991.122);
assert.equal(ghanaIndiaCrushedPepper.rows[0].quantity, 8086486);
assert.equal(ghanaIndiaCrushedPepper.rows[0].netWeightKg, 8060754);
assert.notEqual(ghanaIndiaCrushedPepper.rows[0].quantity, ghanaIndiaCrushedPepper.rows[0].netWeightKg);

const madagascarIndonesiaVanilla = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IDN",
  flow: "export",
  year: 2024,
  hsCodes: ["090510"],
  page: 1,
  perPage: 5,
});
const indonesiaMadagascarVanilla = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["090510"],
  page: 1,
  perPage: 5,
});
const madagascarIndonesiaVanilla2023 = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IDN",
  flow: "export",
  year: 2023,
  hsCodes: ["090510"],
  page: 1,
  perPage: 5,
});
const madagascarIndonesiaVanilla2025 = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IDN",
  flow: "export",
  year: 2025,
  hsCodes: ["090510"],
  page: 1,
  perPage: 5,
});
const madagascarIndonesiaCrushedVanilla = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IDN",
  flow: "export",
  year: 2024,
  hsCodes: ["090520"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarIndonesiaVanilla.rows[0].product, "Vanilla, neither crushed nor ground");
assert.equal(madagascarIndonesiaVanilla.rows[0].hsCode, "090510");
assert.equal(madagascarIndonesiaVanilla.rows[0].valueUsd, 1818673.994);
assert.equal(madagascarIndonesiaVanilla.rows[0].netWeightKg, 37000);
assert.equal(indonesiaMadagascarVanilla.rows[0].valueUsd, 2068980);
assert.equal(indonesiaMadagascarVanilla.rows[0].netWeightKg, 37010);
assert.notEqual(madagascarIndonesiaVanilla.rows[0].valueUsd, indonesiaMadagascarVanilla.rows[0].valueUsd);
assert.equal(madagascarIndonesiaVanilla2023.total, 0);
assert.equal(madagascarIndonesiaVanilla2025.rows[0].valueUsd, 14219.268);
assert.notEqual(madagascarIndonesiaVanilla.rows[0].valueUsd, madagascarIndonesiaVanilla2025.rows[0].valueUsd);
assert.equal(madagascarIndonesiaCrushedVanilla.total, 0);

const madagascarJapanVanilla = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "JPN",
  flow: "export",
  year: 2024,
  hsCodes: ["090510"],
  page: 1,
  perPage: 5,
});
const japanMadagascarVanilla = queryTrade(db, {
  reporterIso3: "JPN",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["090510"],
  page: 1,
  perPage: 5,
});
const madagascarJapanCrushedVanilla = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "JPN",
  flow: "export",
  year: 2024,
  hsCodes: ["090520"],
  page: 1,
  perPage: 5,
});
const japanMadagascarCrushedVanilla = queryTrade(db, {
  reporterIso3: "JPN",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["090520"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarJapanVanilla.rows[0].valueUsd, 1415910.144);
assert.equal(madagascarJapanVanilla.rows[0].netWeightKg, 23363.7);
assert.equal(japanMadagascarVanilla.rows[0].valueUsd, 5920187.999);
assert.equal(japanMadagascarVanilla.rows[0].netWeightKg, 71309);
assert.notEqual(madagascarJapanVanilla.rows[0].valueUsd, japanMadagascarVanilla.rows[0].valueUsd);
assert.equal(madagascarJapanCrushedVanilla.rows[0].product, "Vanilla, crushed or ground");
assert.equal(madagascarJapanCrushedVanilla.rows[0].valueUsd, 60361.47);
assert.equal(japanMadagascarCrushedVanilla.rows[0].valueUsd, 300919.013);
assert.notEqual(madagascarJapanVanilla.rows[0].valueUsd, madagascarJapanCrushedVanilla.rows[0].valueUsd);
assert.notEqual(madagascarJapanCrushedVanilla.rows[0].valueUsd, japanMadagascarCrushedVanilla.rows[0].valueUsd);

const ugandaIndiaVanilla = queryTrade(db, {
  reporterIso3: "UGA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090510"],
  page: 1,
  perPage: 5,
});
const indiaUgandaVanilla = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "UGA",
  flow: "import",
  year: 2024,
  hsCodes: ["090510"],
  page: 1,
  perPage: 5,
});
assert.equal(ugandaIndiaVanilla.rows[0].valueUsd, 1495535.67);
assert.equal(ugandaIndiaVanilla.rows[0].netWeightKg, 29998.3);
assert.equal(indiaUgandaVanilla.rows[0].valueUsd, 960234.518);
assert.equal(indiaUgandaVanilla.rows[0].netWeightKg, 38543);
assert.notEqual(ugandaIndiaVanilla.rows[0].valueUsd, indiaUgandaVanilla.rows[0].valueUsd);
assert.notEqual(ugandaIndiaVanilla.rows[0].netWeightKg, indiaUgandaVanilla.rows[0].netWeightKg);

const cinnamonCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('090611', '090619', '090620', '090710', '090720')
  GROUP BY hs_code, year
`).all();
const cinnamonByYear = new Map(cinnamonCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(cinnamonByYear.get("090611:2023"), 191);
assert.equal(cinnamonByYear.get("090611:2024"), 152);
assert.equal(cinnamonByYear.get("090611:2025"), 148);
assert.equal(cinnamonByYear.get("090619:2023"), 153);
assert.equal(cinnamonByYear.get("090619:2024"), 121);
assert.equal(cinnamonByYear.get("090619:2025"), 113);
assert.equal(cinnamonByYear.get("090620:2023"), 168);
assert.equal(cinnamonByYear.get("090620:2024"), 158);
assert.equal(cinnamonByYear.get("090620:2025"), 138);
assert.equal(cinnamonByYear.get("090710:2023"), 291);
assert.equal(cinnamonByYear.get("090710:2024"), 244);
assert.equal(cinnamonByYear.get("090710:2025"), 221);
assert.equal(cinnamonByYear.get("090720:2023"), 104);
assert.equal(cinnamonByYear.get("090720:2024"), 95);
assert.equal(cinnamonByYear.get("090720:2025"), 79);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0906'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0907'").get(), undefined);

const madagascarVietnamCinnamon = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "VNM",
  flow: "export",
  year: 2024,
  hsCodes: ["090611"],
  page: 1,
  perPage: 5,
});
const vietnamMadagascarCinnamon = queryTrade(db, {
  reporterIso3: "VNM",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["090611"],
  page: 1,
  perPage: 5,
});
const madagascarVietnamCinnamon2023 = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "VNM",
  flow: "export",
  year: 2023,
  hsCodes: ["090611"],
  page: 1,
  perPage: 5,
});
const madagascarVietnamCinnamon2025 = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "VNM",
  flow: "export",
  year: 2025,
  hsCodes: ["090611"],
  page: 1,
  perPage: 5,
});
const madagascarVietnamCrushedCinnamon = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "VNM",
  flow: "export",
  year: 2024,
  hsCodes: ["090620"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarVietnamCinnamon.rows[0].product, "Cinnamon (Cinnamomum zeylanicum Blume), neither crushed nor ground");
assert.equal(madagascarVietnamCinnamon.rows[0].category, "Food & agriculture");
assert.equal(madagascarVietnamCinnamon.rows[0].hsCode, "090611");
assert.equal(madagascarVietnamCinnamon.rows[0].valueUsd, 417648.502);
assert.equal(madagascarVietnamCinnamon.rows[0].netWeightKg, 236000);
assert.equal(vietnamMadagascarCinnamon.total, 0);
assert.equal(madagascarVietnamCinnamon2023.rows[0].valueUsd, 163399.601);
assert.notEqual(madagascarVietnamCinnamon.rows[0].valueUsd, madagascarVietnamCinnamon2023.rows[0].valueUsd);
assert.equal(madagascarVietnamCinnamon2025.rows[0].valueUsd, 342133.065);
assert.notEqual(madagascarVietnamCinnamon.rows[0].valueUsd, madagascarVietnamCinnamon2025.rows[0].valueUsd);
assert.equal(madagascarVietnamCrushedCinnamon.rows[0].valueUsd, 29887.626);
assert.notEqual(madagascarVietnamCinnamon.rows[0].valueUsd, madagascarVietnamCrushedCinnamon.rows[0].valueUsd);

const sriLankaSouthAfricaCinnamon = queryTrade(db, {
  reporterIso3: "LKA",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090611"],
  page: 1,
  perPage: 5,
});
const southAfricaSriLankaCinnamon = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "LKA",
  flow: "import",
  year: 2024,
  hsCodes: ["090611"],
  page: 1,
  perPage: 5,
});
assert.equal(sriLankaSouthAfricaCinnamon.rows[0].valueUsd, 97626.841);
assert.equal(sriLankaSouthAfricaCinnamon.rows[0].netWeightKg, 7434);
assert.equal(southAfricaSriLankaCinnamon.rows[0].valueUsd, 94993.483);
assert.equal(southAfricaSriLankaCinnamon.rows[0].netWeightKg, 7287.5);
assert.notEqual(sriLankaSouthAfricaCinnamon.rows[0].valueUsd, southAfricaSriLankaCinnamon.rows[0].valueUsd);

const chinaMoroccoCassia = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090619"],
  page: 1,
  perPage: 5,
});
const moroccoChinaCassia = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["090619"],
  page: 1,
  perPage: 5,
});
const moroccoChinaTrueCinnamon = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["090611"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMoroccoCassia.rows[0].product, "Other cinnamon and cinnamon-tree flowers, neither crushed nor ground");
assert.equal(chinaMoroccoCassia.rows[0].valueUsd, 4464149);
assert.equal(chinaMoroccoCassia.rows[0].netWeightKg, 1988285);
assert.equal(moroccoChinaCassia.rows[0].valueUsd, 598005.293);
assert.equal(moroccoChinaCassia.rows[0].netWeightKg, 242090);
assert.notEqual(chinaMoroccoCassia.rows[0].valueUsd, moroccoChinaCassia.rows[0].valueUsd);
assert.equal(moroccoChinaTrueCinnamon.rows[0].valueUsd, 3538625.078);
assert.notEqual(moroccoChinaCassia.rows[0].valueUsd, moroccoChinaTrueCinnamon.rows[0].valueUsd);

const egyptChinaCassia = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["090619"],
  page: 1,
  perPage: 5,
});
const chinaEgyptCassia = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["090619"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptChinaCassia.rows[0].valueUsd, 2374599.931);
assert.equal(egyptChinaCassia.rows[0].quantity, null);
assert.equal(egyptChinaCassia.rows[0].quantityStatus, "estimated_omitted");
assert.equal(chinaEgyptCassia.rows[0].valueUsd, 2954992);
assert.notEqual(egyptChinaCassia.rows[0].valueUsd, chinaEgyptCassia.rows[0].valueUsd);

const southAfricaIndiaCrushedCinnamon = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090620"],
  page: 1,
  perPage: 5,
});
const indiaSouthAfricaCrushedCinnamon = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090620"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaIndiaCrushedCinnamon.rows[0].product, "Cinnamon and cinnamon-tree flowers, crushed or ground");
assert.equal(southAfricaIndiaCrushedCinnamon.rows[0].valueUsd, 709877.255);
assert.equal(southAfricaIndiaCrushedCinnamon.rows[0].quantity, 226618.47);
assert.equal(indiaSouthAfricaCrushedCinnamon.rows[0].valueUsd, 661391.511);
assert.equal(indiaSouthAfricaCrushedCinnamon.rows[0].netWeightKg, 222450);
assert.notEqual(southAfricaIndiaCrushedCinnamon.rows[0].valueUsd, indiaSouthAfricaCrushedCinnamon.rows[0].valueUsd);
assert.notEqual(southAfricaIndiaCrushedCinnamon.rows[0].netWeightKg, indiaSouthAfricaCrushedCinnamon.rows[0].netWeightKg);

const madagascarIndiaCloves = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
const indiaMadagascarCloves = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
const madagascarIndiaCloves2023 = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IND",
  flow: "export",
  year: 2023,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
const madagascarIndiaCloves2025 = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IND",
  flow: "export",
  year: 2025,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
const madagascarIndiaCrushedCloves = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090720"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarIndiaCloves.rows[0].product, "Cloves, neither crushed nor ground");
assert.equal(madagascarIndiaCloves.rows[0].hsCode, "090710");
assert.equal(madagascarIndiaCloves.rows[0].valueUsd, 85759289.87);
assert.equal(madagascarIndiaCloves.rows[0].netWeightKg, 14619300);
assert.equal(indiaMadagascarCloves.rows[0].valueUsd, 112744070.216);
assert.equal(indiaMadagascarCloves.rows[0].netWeightKg, 15791648);
assert.notEqual(madagascarIndiaCloves.rows[0].valueUsd, indiaMadagascarCloves.rows[0].valueUsd);
assert.equal(madagascarIndiaCloves2023.rows[0].valueUsd, 75153453.096);
assert.equal(madagascarIndiaCloves2023.rows[0].quantity, 13905666.2);
assert.equal(madagascarIndiaCloves2023.rows[0].netWeightKg, 13940216.2);
assert.notEqual(madagascarIndiaCloves2023.rows[0].quantity, madagascarIndiaCloves2023.rows[0].netWeightKg);
assert.notEqual(madagascarIndiaCloves.rows[0].valueUsd, madagascarIndiaCloves2023.rows[0].valueUsd);
assert.equal(madagascarIndiaCloves2025.rows[0].valueUsd, 76342430.792);
assert.notEqual(madagascarIndiaCloves.rows[0].valueUsd, madagascarIndiaCloves2025.rows[0].valueUsd);
assert.equal(madagascarIndiaCrushedCloves.total, 0);

const madagascarIndonesiaCloves = queryTrade(db, {
  reporterIso3: "MDG",
  partnerIso3: "IDN",
  flow: "export",
  year: 2024,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
const indonesiaMadagascarCloves = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "MDG",
  flow: "import",
  year: 2024,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
assert.equal(madagascarIndonesiaCloves.rows[0].valueUsd, 20127963.659);
assert.equal(madagascarIndonesiaCloves.rows[0].netWeightKg, 2525000);
assert.equal(indonesiaMadagascarCloves.rows[0].valueUsd, 42897077);
assert.equal(indonesiaMadagascarCloves.rows[0].netWeightKg, 4848776);
assert.notEqual(madagascarIndonesiaCloves.rows[0].valueUsd, indonesiaMadagascarCloves.rows[0].valueUsd);

const tanzaniaIndiaCloves = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
const indiaTanzaniaCloves = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TZA",
  flow: "import",
  year: 2024,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
const tanzaniaIndiaCrushedCloves = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090720"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaIndiaCloves.rows[0].valueUsd, 6808153.506);
assert.equal(tanzaniaIndiaCloves.rows[0].netWeightKg, 1493250);
assert.equal(indiaTanzaniaCloves.rows[0].valueUsd, 10340610.463);
assert.notEqual(tanzaniaIndiaCloves.rows[0].valueUsd, indiaTanzaniaCloves.rows[0].valueUsd);
assert.equal(tanzaniaIndiaCrushedCloves.rows[0].product, "Cloves, crushed or ground");
assert.equal(tanzaniaIndiaCrushedCloves.rows[0].valueUsd, 257500);
assert.notEqual(tanzaniaIndiaCloves.rows[0].valueUsd, tanzaniaIndiaCrushedCloves.rows[0].valueUsd);

const egyptIndonesiaCloves = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IDN",
  flow: "import",
  year: 2024,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
const indonesiaEgyptCloves = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["090710"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptIndonesiaCloves.rows[0].valueUsd, 2864509.526);
assert.equal(egyptIndonesiaCloves.rows[0].quantity, null);
assert.equal(egyptIndonesiaCloves.rows[0].quantityStatus, "estimated_omitted");
assert.equal(indonesiaEgyptCloves.rows[0].valueUsd, 4113136.47);
assert.equal(indonesiaEgyptCloves.rows[0].netWeightKg, 910866.652);
assert.notEqual(egyptIndonesiaCloves.rows[0].valueUsd, indonesiaEgyptCloves.rows[0].valueUsd);

const gingerSpiceCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('090811', '090812', '091011', '091012', '091030')
  GROUP BY hs_code, year
`).all();
const gingerSpiceByYear = new Map(gingerSpiceCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(gingerSpiceByYear.get("090811:2023"), 129);
assert.equal(gingerSpiceByYear.get("090811:2024"), 89);
assert.equal(gingerSpiceByYear.get("090811:2025"), 102);
assert.equal(gingerSpiceByYear.get("090812:2023"), 108);
assert.equal(gingerSpiceByYear.get("090812:2024"), 94);
assert.equal(gingerSpiceByYear.get("090812:2025"), 96);
assert.equal(gingerSpiceByYear.get("091011:2023"), 226);
assert.equal(gingerSpiceByYear.get("091011:2024"), 221);
assert.equal(gingerSpiceByYear.get("091011:2025"), 176);
assert.equal(gingerSpiceByYear.get("091012:2023"), 218);
assert.equal(gingerSpiceByYear.get("091012:2024"), 214);
assert.equal(gingerSpiceByYear.get("091012:2025"), 183);
assert.equal(gingerSpiceByYear.get("091030:2023"), 280);
assert.equal(gingerSpiceByYear.get("091030:2024"), 228);
assert.equal(gingerSpiceByYear.get("091030:2025"), 196);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0908'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0910'").get(), undefined);

const chinaNigeriaGinger = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaGinger = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaGinger2023 = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2023,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
const chinaNigeriaGinger2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "NGA",
  flow: "import",
  year: 2023,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
const nigeriaChinaGinger2025 = queryTrade(db, {
  reporterIso3: "NGA",
  partnerIso3: "CHN",
  flow: "export",
  year: 2025,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaNigeriaGinger.rows[0].product, "Ginger, neither crushed nor ground");
assert.equal(chinaNigeriaGinger.rows[0].hsCode, "091011");
assert.equal(chinaNigeriaGinger.rows[0].valueUsd, 19102);
assert.equal(chinaNigeriaGinger.rows[0].netWeightKg, 38021);
assert.equal(nigeriaChinaGinger.total, 0);
assert.equal(nigeriaChinaGinger2023.rows[0].valueUsd, 1873605.492);
assert.equal(nigeriaChinaGinger2023.rows[0].netWeightKg, 1352650);
assert.notEqual(chinaNigeriaGinger.rows[0].valueUsd, nigeriaChinaGinger2023.rows[0].valueUsd);
assert.equal(chinaNigeriaGinger2023.rows[0].valueUsd, 7386117);
assert.notEqual(nigeriaChinaGinger2023.rows[0].valueUsd, chinaNigeriaGinger2023.rows[0].valueUsd);
assert.equal(nigeriaChinaGinger2025.total, 0);

const egyptChinaGinger = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
const chinaEgyptGinger = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptChinaGinger.rows[0].valueUsd, 6004140.814);
assert.equal(egyptChinaGinger.rows[0].quantity, null);
assert.equal(egyptChinaGinger.rows[0].quantityStatus, "estimated_omitted");
assert.equal(chinaEgyptGinger.rows[0].valueUsd, 5101344);
assert.equal(chinaEgyptGinger.rows[0].netWeightKg, 2154150);
assert.notEqual(egyptChinaGinger.rows[0].valueUsd, chinaEgyptGinger.rows[0].valueUsd);

const moroccoIndiaGinger = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoGinger = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoIndiaGinger.rows[0].valueUsd, 27632469.106);
assert.equal(moroccoIndiaGinger.rows[0].netWeightKg, 5860650);
assert.equal(indiaMoroccoGinger.rows[0].valueUsd, 17546385.223);
assert.equal(indiaMoroccoGinger.rows[0].netWeightKg, 4156430);
assert.notEqual(moroccoIndiaGinger.rows[0].valueUsd, indiaMoroccoGinger.rows[0].valueUsd);

const chinaMoroccoGinger = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
const moroccoChinaGinger = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
const chinaMoroccoCrushedGinger = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["091012"],
  page: 1,
  perPage: 5,
});
const moroccoChinaCrushedGinger = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["091012"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMoroccoGinger.rows[0].valueUsd, 6435537);
assert.equal(chinaMoroccoGinger.rows[0].netWeightKg, 2214075);
assert.equal(moroccoChinaGinger.rows[0].valueUsd, 10478489.344);
assert.notEqual(chinaMoroccoGinger.rows[0].valueUsd, moroccoChinaGinger.rows[0].valueUsd);
assert.equal(chinaMoroccoCrushedGinger.rows[0].product, "Ginger, crushed or ground");
assert.equal(chinaMoroccoCrushedGinger.rows[0].valueUsd, 776606);
assert.equal(moroccoChinaCrushedGinger.rows[0].valueUsd, 25300.632);
assert.notEqual(chinaMoroccoGinger.rows[0].valueUsd, chinaMoroccoCrushedGinger.rows[0].valueUsd);
assert.notEqual(chinaMoroccoCrushedGinger.rows[0].valueUsd, moroccoChinaCrushedGinger.rows[0].valueUsd);

const ghanaChinaGinger = queryTrade(db, {
  reporterIso3: "GHA",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["091011"],
  page: 1,
  perPage: 5,
});
assert.equal(ghanaChinaGinger.rows[0].valueUsd, 5722.478);
assert.equal(ghanaChinaGinger.rows[0].quantity, 769);
assert.equal(ghanaChinaGinger.rows[0].netWeightKg, 5402.22);
assert.notEqual(ghanaChinaGinger.rows[0].quantity, ghanaChinaGinger.rows[0].netWeightKg);

const indiaSouthAfricaTurmeric = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["091030"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaTurmeric = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["091030"],
  page: 1,
  perPage: 5,
});
const indiaSouthAfricaTurmeric2023 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2023,
  hsCodes: ["091030"],
  page: 1,
  perPage: 5,
});
const indiaSouthAfricaTurmeric2025 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2025,
  hsCodes: ["091030"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaTurmeric.rows[0].product, "Turmeric (curcuma)");
assert.equal(indiaSouthAfricaTurmeric.rows[0].valueUsd, 6688239.41);
assert.equal(indiaSouthAfricaTurmeric.rows[0].netWeightKg, 3382668);
assert.equal(southAfricaIndiaTurmeric.rows[0].valueUsd, 8024727.829);
assert.equal(southAfricaIndiaTurmeric.rows[0].netWeightKg, 3849560.04);
assert.notEqual(indiaSouthAfricaTurmeric.rows[0].valueUsd, southAfricaIndiaTurmeric.rows[0].valueUsd);
assert.equal(indiaSouthAfricaTurmeric2023.rows[0].valueUsd, 4699164.128);
assert.notEqual(indiaSouthAfricaTurmeric.rows[0].valueUsd, indiaSouthAfricaTurmeric2023.rows[0].valueUsd);
assert.equal(indiaSouthAfricaTurmeric2025.rows[0].valueUsd, 6902008.664);
assert.notEqual(indiaSouthAfricaTurmeric.rows[0].valueUsd, indiaSouthAfricaTurmeric2025.rows[0].valueUsd);

const moroccoIndiaTurmeric = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["091030"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoTurmeric = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["091030"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoIndiaTurmeric.rows[0].valueUsd, 16366797.193);
assert.equal(moroccoIndiaTurmeric.rows[0].netWeightKg, 8010087.32);
assert.equal(indiaMoroccoTurmeric.rows[0].valueUsd, 14934223.878);
assert.equal(indiaMoroccoTurmeric.rows[0].netWeightKg, 8282310);
assert.notEqual(moroccoIndiaTurmeric.rows[0].valueUsd, indiaMoroccoTurmeric.rows[0].valueUsd);
assert.notEqual(moroccoIndiaTurmeric.rows[0].valueUsd, moroccoIndiaGinger.rows[0].valueUsd);

const indiaEgyptNutmeg = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["090811"],
  page: 1,
  perPage: 5,
});
const egyptIndiaNutmeg = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090811"],
  page: 1,
  perPage: 5,
});
const indiaEgyptNutmeg2023 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2023,
  hsCodes: ["090811"],
  page: 1,
  perPage: 5,
});
const indiaEgyptNutmeg2025 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2025,
  hsCodes: ["090811"],
  page: 1,
  perPage: 5,
});
const indiaEgyptCrushedNutmeg = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["090812"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaEgyptNutmeg.rows[0].product, "Nutmeg, neither crushed nor ground");
assert.equal(indiaEgyptNutmeg.rows[0].valueUsd, 1336841.05);
assert.equal(indiaEgyptNutmeg.rows[0].netWeightKg, 200075);
assert.equal(egyptIndiaNutmeg.rows[0].valueUsd, 3275993.151);
assert.equal(egyptIndiaNutmeg.rows[0].quantity, null);
assert.equal(egyptIndiaNutmeg.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(indiaEgyptNutmeg.rows[0].valueUsd, egyptIndiaNutmeg.rows[0].valueUsd);
assert.equal(indiaEgyptNutmeg2023.rows[0].valueUsd, 370841.449);
assert.notEqual(indiaEgyptNutmeg.rows[0].valueUsd, indiaEgyptNutmeg2023.rows[0].valueUsd);
assert.equal(indiaEgyptNutmeg2025.rows[0].valueUsd, 1457681.402);
assert.notEqual(indiaEgyptNutmeg.rows[0].valueUsd, indiaEgyptNutmeg2025.rows[0].valueUsd);
assert.equal(indiaEgyptCrushedNutmeg.rows[0].product, "Nutmeg, crushed or ground");
assert.equal(indiaEgyptCrushedNutmeg.rows[0].valueUsd, 148999.523);
assert.notEqual(indiaEgyptNutmeg.rows[0].valueUsd, indiaEgyptCrushedNutmeg.rows[0].valueUsd);

const indonesiaEgyptNutmeg = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "EGY",
  flow: "export",
  year: 2024,
  hsCodes: ["090811"],
  page: 1,
  perPage: 5,
});
const egyptIndonesiaNutmeg = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "IDN",
  flow: "import",
  year: 2024,
  hsCodes: ["090811"],
  page: 1,
  perPage: 5,
});
const indonesiaIndiaNutmeg = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090811"],
  page: 1,
  perPage: 5,
});
assert.equal(indonesiaEgyptNutmeg.rows[0].valueUsd, 461321.83);
assert.equal(indonesiaEgyptNutmeg.rows[0].netWeightKg, 54437.65);
assert.equal(egyptIndonesiaNutmeg.rows[0].valueUsd, 299624.936);
assert.equal(egyptIndonesiaNutmeg.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(indonesiaEgyptNutmeg.rows[0].valueUsd, egyptIndonesiaNutmeg.rows[0].valueUsd);
assert.equal(indonesiaIndiaNutmeg.total, 0);

const maceSpiceCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('090821', '090822', '090831', '090832', '091020')
  GROUP BY hs_code, year
`).all();
const maceSpiceByYear = new Map(maceSpiceCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(maceSpiceByYear.get("090821:2023"), 40);
assert.equal(maceSpiceByYear.get("090821:2024"), 47);
assert.equal(maceSpiceByYear.get("090821:2025"), 47);
assert.equal(maceSpiceByYear.get("090822:2023"), 19);
assert.equal(maceSpiceByYear.get("090822:2024"), 26);
assert.equal(maceSpiceByYear.get("090822:2025"), 31);
assert.equal(maceSpiceByYear.get("090831:2023"), 153);
assert.equal(maceSpiceByYear.get("090831:2024"), 128);
assert.equal(maceSpiceByYear.get("090831:2025"), 116);
assert.equal(maceSpiceByYear.get("090832:2023"), 97);
assert.equal(maceSpiceByYear.get("090832:2024"), 64);
assert.equal(maceSpiceByYear.get("090832:2025"), 63);
assert.equal(maceSpiceByYear.get("091020:2023"), 95);
assert.equal(maceSpiceByYear.get("091020:2024"), 81);
assert.equal(maceSpiceByYear.get("091020:2025"), 69);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0908'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0910'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '091091'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '091099'").get(), undefined);

const indonesiaMoroccoMace = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090821"],
  page: 1,
  perPage: 5,
});
const moroccoIndonesiaMace = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IDN",
  flow: "import",
  year: 2024,
  hsCodes: ["090821"],
  page: 1,
  perPage: 5,
});
const indonesiaMoroccoMace2023 = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2023,
  hsCodes: ["090821"],
  page: 1,
  perPage: 5,
});
const indonesiaMoroccoMace2025 = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2025,
  hsCodes: ["090821"],
  page: 1,
  perPage: 5,
});
const indonesiaMoroccoCrushedMace = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090822"],
  page: 1,
  perPage: 5,
});
assert.equal(indonesiaMoroccoMace.rows[0].product, "Mace, neither crushed nor ground");
assert.equal(indonesiaMoroccoMace.rows[0].hsCode, "090821");
assert.equal(indonesiaMoroccoMace.rows[0].valueUsd, 1198906.77);
assert.equal(indonesiaMoroccoMace.rows[0].netWeightKg, 75280);
assert.equal(moroccoIndonesiaMace.rows[0].valueUsd, 980170.889);
assert.equal(moroccoIndonesiaMace.rows[0].netWeightKg, 55740);
assert.notEqual(indonesiaMoroccoMace.rows[0].valueUsd, moroccoIndonesiaMace.rows[0].valueUsd);
assert.equal(indonesiaMoroccoMace2023.rows[0].valueUsd, 1520421.76);
assert.notEqual(indonesiaMoroccoMace.rows[0].valueUsd, indonesiaMoroccoMace2023.rows[0].valueUsd);
assert.equal(indonesiaMoroccoMace2025.rows[0].valueUsd, 1562134.7);
assert.notEqual(indonesiaMoroccoMace.rows[0].valueUsd, indonesiaMoroccoMace2025.rows[0].valueUsd);
assert.equal(indonesiaMoroccoCrushedMace.total, 0);

const indiaSouthAfricaMace = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090821"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaMace = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090821"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaMace.rows[0].valueUsd, 31856.614);
assert.equal(indiaSouthAfricaMace.rows[0].netWeightKg, 1601);
assert.equal(southAfricaIndiaMace.rows[0].valueUsd, 26658.145);
assert.equal(southAfricaIndiaMace.rows[0].netWeightKg, 1698.52);
assert.notEqual(indiaSouthAfricaMace.rows[0].valueUsd, southAfricaIndiaMace.rows[0].valueUsd);

const tanzaniaBahrainCrushedMace = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "BHR",
  flow: "export",
  year: 2024,
  hsCodes: ["090822"],
  page: 1,
  perPage: 5,
});
const bahrainTanzaniaCrushedMace = queryTrade(db, {
  reporterIso3: "BHR",
  partnerIso3: "TZA",
  flow: "import",
  year: 2024,
  hsCodes: ["090822"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaBahrainCrushedMace.rows[0].product, "Mace, crushed or ground");
assert.equal(tanzaniaBahrainCrushedMace.rows[0].valueUsd, 80200);
assert.equal(tanzaniaBahrainCrushedMace.rows[0].netWeightKg, 30500);
assert.equal(bahrainTanzaniaCrushedMace.total, 0);

const indiaSouthAfricaCardamom = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaCardamom = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
const indiaSouthAfricaCardamom2023 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2023,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
const indiaSouthAfricaCardamom2025 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2025,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaCardamom.rows[0].product, "Cardamoms, neither crushed nor ground");
assert.equal(indiaSouthAfricaCardamom.rows[0].valueUsd, 998094.504);
assert.equal(indiaSouthAfricaCardamom.rows[0].netWeightKg, 67734);
assert.equal(southAfricaIndiaCardamom.rows[0].valueUsd, 928627.048);
assert.equal(southAfricaIndiaCardamom.rows[0].netWeightKg, 54704.02);
assert.notEqual(indiaSouthAfricaCardamom.rows[0].valueUsd, southAfricaIndiaCardamom.rows[0].valueUsd);
assert.equal(indiaSouthAfricaCardamom2023.rows[0].valueUsd, 390012.681);
assert.notEqual(indiaSouthAfricaCardamom.rows[0].valueUsd, indiaSouthAfricaCardamom2023.rows[0].valueUsd);
assert.equal(indiaSouthAfricaCardamom2025.rows[0].valueUsd, 1373114.629);
assert.notEqual(indiaSouthAfricaCardamom.rows[0].valueUsd, indiaSouthAfricaCardamom2025.rows[0].valueUsd);

const tanzaniaIndiaCardamom = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
const indiaTanzaniaCardamom = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "TZA",
  flow: "import",
  year: 2024,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
const tanzaniaIndiaCardamom2023 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "IND",
  flow: "export",
  year: 2023,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
const tanzaniaIndiaCardamom2025 = queryTrade(db, {
  reporterIso3: "TZA",
  partnerIso3: "IND",
  flow: "export",
  year: 2025,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
assert.equal(tanzaniaIndiaCardamom.rows[0].valueUsd, 837305.75);
assert.equal(tanzaniaIndiaCardamom.rows[0].netWeightKg, 94333);
assert.equal(indiaTanzaniaCardamom.rows[0].valueUsd, 777183.955);
assert.equal(indiaTanzaniaCardamom.rows[0].netWeightKg, 74333);
assert.notEqual(tanzaniaIndiaCardamom.rows[0].valueUsd, indiaTanzaniaCardamom.rows[0].valueUsd);
assert.equal(tanzaniaIndiaCardamom2023.rows[0].valueUsd, 35150);
assert.notEqual(tanzaniaIndiaCardamom.rows[0].valueUsd, tanzaniaIndiaCardamom2023.rows[0].valueUsd);
assert.equal(tanzaniaIndiaCardamom2025.rows[0].valueUsd, 1552071);
assert.notEqual(tanzaniaIndiaCardamom.rows[0].valueUsd, tanzaniaIndiaCardamom2025.rows[0].valueUsd);

const egyptUaeCardamom = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptUaeCardamom.rows[0].valueUsd, 717250);
assert.equal(egyptUaeCardamom.rows[0].quantity, null);
assert.equal(egyptUaeCardamom.rows[0].quantityStatus, "estimated_omitted");

const indiaMoroccoCrushedCardamom = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090832"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaCrushedCardamom = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090832"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaMoroccoCrushedCardamom.rows[0].product, "Cardamoms, crushed or ground");
assert.equal(indiaMoroccoCrushedCardamom.rows[0].valueUsd, 221764.122);
assert.equal(indiaMoroccoCrushedCardamom.rows[0].netWeightKg, 10447);
assert.equal(moroccoIndiaCrushedCardamom.rows[0].valueUsd, 123037.687);
assert.equal(moroccoIndiaCrushedCardamom.rows[0].netWeightKg, 2893.08);
assert.notEqual(indiaMoroccoCrushedCardamom.rows[0].valueUsd, moroccoIndiaCrushedCardamom.rows[0].valueUsd);
assert.notEqual(indiaSouthAfricaCardamom.rows[0].valueUsd, indiaMoroccoCrushedCardamom.rows[0].valueUsd);

const mauritiusIndiaCardamom = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090831"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritiusIndiaCardamom.rows[0].valueUsd, 767702.178);
assert.equal(mauritiusIndiaCardamom.rows[0].quantity, 30569);
assert.equal(mauritiusIndiaCardamom.rows[0].netWeightKg, 31481);
assert.notEqual(mauritiusIndiaCardamom.rows[0].quantity, mauritiusIndiaCardamom.rows[0].netWeightKg);

const mauritiusIranSaffron = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "IRN",
  flow: "import",
  year: 2024,
  hsCodes: ["091020"],
  page: 1,
  perPage: 5,
});
const iranMauritiusSaffron = queryTrade(db, {
  reporterIso3: "IRN",
  partnerIso3: "MUS",
  flow: "export",
  year: 2024,
  hsCodes: ["091020"],
  page: 1,
  perPage: 5,
});
const mauritiusIranSaffron2023 = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "IRN",
  flow: "import",
  year: 2023,
  hsCodes: ["091020"],
  page: 1,
  perPage: 5,
});
const mauritiusIranSaffron2025 = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "IRN",
  flow: "import",
  year: 2025,
  hsCodes: ["091020"],
  page: 1,
  perPage: 5,
});
const iranMauritiusSaffron2023 = queryTrade(db, {
  reporterIso3: "IRN",
  partnerIso3: "MUS",
  flow: "export",
  year: 2023,
  hsCodes: ["091020"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritiusIranSaffron.rows[0].product, "Saffron");
assert.equal(mauritiusIranSaffron.rows[0].hsCode, "091020");
assert.equal(mauritiusIranSaffron.rows[0].valueUsd, 189484.784);
assert.equal(mauritiusIranSaffron.rows[0].quantity, 1248);
assert.equal(mauritiusIranSaffron.rows[0].netWeightKg, 1073);
assert.notEqual(mauritiusIranSaffron.rows[0].quantity, mauritiusIranSaffron.rows[0].netWeightKg);
assert.equal(iranMauritiusSaffron.total, 0);
assert.equal(mauritiusIranSaffron2023.rows[0].valueUsd, 190410.187);
assert.notEqual(mauritiusIranSaffron.rows[0].valueUsd, mauritiusIranSaffron2023.rows[0].valueUsd);
assert.equal(mauritiusIranSaffron2025.rows[0].valueUsd, 178383.188);
assert.notEqual(mauritiusIranSaffron.rows[0].valueUsd, mauritiusIranSaffron2025.rows[0].valueUsd);
assert.equal(iranMauritiusSaffron2023.rows[0].valueUsd, 168998);
assert.notEqual(mauritiusIranSaffron2023.rows[0].valueUsd, iranMauritiusSaffron2023.rows[0].valueUsd);

const southAfricaIranSaffron = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IRN",
  flow: "import",
  year: 2024,
  hsCodes: ["091020"],
  page: 1,
  perPage: 5,
});
const indiaSouthAfricaSaffron = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["091020"],
  page: 1,
  perPage: 5,
});
assert.equal(southAfricaIranSaffron.rows[0].valueUsd, 14201.095);
assert.equal(southAfricaIranSaffron.rows[0].netWeightKg, 145.55);
assert.equal(indiaSouthAfricaSaffron.rows[0].valueUsd, 6111.989);
assert.equal(indiaSouthAfricaSaffron.rows[0].quantity, null);
assert.equal(indiaSouthAfricaSaffron.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(mauritiusIranSaffron.rows[0].valueUsd, indiaSouthAfricaCardamom.rows[0].valueUsd);

const indonesiaIndiaMace = queryTrade(db, {
  reporterIso3: "IDN",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090821"],
  page: 1,
  perPage: 5,
});
assert.equal(indonesiaIndiaMace.total, 0);

const capsicumSpiceCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('090421', '090422', '090921', '090922', '090931', '090932')
  GROUP BY hs_code, year
`).all();
const capsicumSpiceByYear = new Map(capsicumSpiceCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(capsicumSpiceByYear.get("090421:2023"), 236);
assert.equal(capsicumSpiceByYear.get("090421:2024"), 200);
assert.equal(capsicumSpiceByYear.get("090421:2025"), 197);
assert.equal(capsicumSpiceByYear.get("090422:2023"), 363);
assert.equal(capsicumSpiceByYear.get("090422:2024"), 318);
assert.equal(capsicumSpiceByYear.get("090422:2025"), 291);
assert.equal(capsicumSpiceByYear.get("090921:2023"), 174);
assert.equal(capsicumSpiceByYear.get("090921:2024"), 164);
assert.equal(capsicumSpiceByYear.get("090921:2025"), 140);
assert.equal(capsicumSpiceByYear.get("090922:2023"), 161);
assert.equal(capsicumSpiceByYear.get("090922:2024"), 135);
assert.equal(capsicumSpiceByYear.get("090922:2025"), 123);
assert.equal(capsicumSpiceByYear.get("090931:2023"), 212);
assert.equal(capsicumSpiceByYear.get("090931:2024"), 176);
assert.equal(capsicumSpiceByYear.get("090931:2025"), 160);
assert.equal(capsicumSpiceByYear.get("090932:2023"), 183);
assert.equal(capsicumSpiceByYear.get("090932:2024"), 153);
assert.equal(capsicumSpiceByYear.get("090932:2025"), 138);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0904'").get(), undefined);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0909'").get(), undefined);
assert.equal(db.prepare("SELECT name FROM products WHERE hs_code = '090961'").get().name, "Seeds of anise, badian, caraway, or fennel, or juniper berries, neither crushed nor ground");
assert.equal(db.prepare("SELECT name FROM products WHERE hs_code = '090962'").get().name, "Seeds of anise, badian, caraway, or fennel, or juniper berries, crushed or ground");
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '070960'").get(), undefined);

const indiaAlgeriaCapsicum = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "DZA",
  flow: "export",
  year: 2024,
  hsCodes: ["090421"],
  page: 1,
  perPage: 5,
});
const algeriaIndiaCapsicum = queryTrade(db, {
  reporterIso3: "DZA",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090421"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaAlgeriaCapsicum.rows[0].product, "Fruits of Capsicum or Pimenta, dried, neither crushed nor ground");
assert.equal(indiaAlgeriaCapsicum.rows[0].hsCode, "090421");
assert.equal(indiaAlgeriaCapsicum.rows[0].valueUsd, 814220.913);
assert.equal(indiaAlgeriaCapsicum.rows[0].netWeightKg, 311500);
assert.equal(algeriaIndiaCapsicum.rows[0].valueUsd, 863628);
assert.equal(algeriaIndiaCapsicum.rows[0].quantity, null);
assert.equal(algeriaIndiaCapsicum.rows[0].quantityStatus, "estimated_omitted");
assert.notEqual(indiaAlgeriaCapsicum.rows[0].valueUsd, algeriaIndiaCapsicum.rows[0].valueUsd);

const rwandaIndiaCapsicum = queryTrade(db, {
  reporterIso3: "RWA",
  partnerIso3: "IND",
  flow: "export",
  year: 2024,
  hsCodes: ["090421"],
  page: 1,
  perPage: 5,
});
const indiaRwandaCapsicum = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "RWA",
  flow: "import",
  year: 2024,
  hsCodes: ["090421"],
  page: 1,
  perPage: 5,
});
assert.equal(rwandaIndiaCapsicum.rows[0].valueUsd, 585364.23);
assert.equal(rwandaIndiaCapsicum.rows[0].netWeightKg, 258827.2);
assert.equal(indiaRwandaCapsicum.rows[0].valueUsd, 356076.716);
assert.equal(indiaRwandaCapsicum.rows[0].netWeightKg, 139580);
assert.notEqual(rwandaIndiaCapsicum.rows[0].valueUsd, indiaRwandaCapsicum.rows[0].valueUsd);

const chinaSouthAfricaCrushedCapsicum = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090422"],
  page: 1,
  perPage: 5,
});
const southAfricaChinaCrushedCapsicum = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["090422"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaCrushedCapsicum2023 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2023,
  hsCodes: ["090422"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaCrushedCapsicum2025 = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2025,
  hsCodes: ["090422"],
  page: 1,
  perPage: 5,
});
const chinaSouthAfricaWholeCapsicum = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090421"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaSouthAfricaCrushedCapsicum.rows[0].product, "Fruits of Capsicum or Pimenta, crushed or ground");
assert.equal(chinaSouthAfricaCrushedCapsicum.rows[0].valueUsd, 17000663);
assert.equal(chinaSouthAfricaCrushedCapsicum.rows[0].netWeightKg, 9515027);
assert.equal(southAfricaChinaCrushedCapsicum.rows[0].valueUsd, 11075064.513);
assert.equal(southAfricaChinaCrushedCapsicum.rows[0].netWeightKg, 6913336.73);
assert.notEqual(chinaSouthAfricaCrushedCapsicum.rows[0].valueUsd, southAfricaChinaCrushedCapsicum.rows[0].valueUsd);
assert.equal(chinaSouthAfricaCrushedCapsicum2023.rows[0].valueUsd, 14995611);
assert.notEqual(chinaSouthAfricaCrushedCapsicum.rows[0].valueUsd, chinaSouthAfricaCrushedCapsicum2023.rows[0].valueUsd);
assert.equal(chinaSouthAfricaCrushedCapsicum2025.rows[0].valueUsd, 14387792);
assert.notEqual(chinaSouthAfricaCrushedCapsicum.rows[0].valueUsd, chinaSouthAfricaCrushedCapsicum2025.rows[0].valueUsd);
assert.equal(chinaSouthAfricaWholeCapsicum.rows[0].valueUsd, 14757);
assert.notEqual(chinaSouthAfricaCrushedCapsicum.rows[0].valueUsd, chinaSouthAfricaWholeCapsicum.rows[0].valueUsd);

const indiaSouthAfricaCrushedCapsicum = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090422"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaCrushedCapsicum = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090422"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaCrushedCapsicum.rows[0].valueUsd, 5602389.918);
assert.equal(indiaSouthAfricaCrushedCapsicum.rows[0].netWeightKg, 1843698);
assert.equal(southAfricaIndiaCrushedCapsicum.rows[0].valueUsd, 4718822.343);
assert.equal(southAfricaIndiaCrushedCapsicum.rows[0].netWeightKg, 1596736.96);
assert.notEqual(indiaSouthAfricaCrushedCapsicum.rows[0].valueUsd, southAfricaIndiaCrushedCapsicum.rows[0].valueUsd);
assert.notEqual(indiaSouthAfricaCrushedCapsicum.rows[0].valueUsd, chinaSouthAfricaCrushedCapsicum.rows[0].valueUsd);

const moroccoJapanCoriander = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "JPN",
  flow: "export",
  year: 2024,
  hsCodes: ["090921"],
  page: 1,
  perPage: 5,
});
const japanMoroccoCoriander = queryTrade(db, {
  reporterIso3: "JPN",
  partnerIso3: "MAR",
  flow: "import",
  year: 2024,
  hsCodes: ["090921"],
  page: 1,
  perPage: 5,
});
const moroccoJapanCoriander2023 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "JPN",
  flow: "export",
  year: 2023,
  hsCodes: ["090921"],
  page: 1,
  perPage: 5,
});
const moroccoJapanCoriander2025 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "JPN",
  flow: "export",
  year: 2025,
  hsCodes: ["090921"],
  page: 1,
  perPage: 5,
});
const japanMoroccoCoriander2025 = queryTrade(db, {
  reporterIso3: "JPN",
  partnerIso3: "MAR",
  flow: "import",
  year: 2025,
  hsCodes: ["090921"],
  page: 1,
  perPage: 5,
});
const moroccoJapanCrushedCoriander = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "JPN",
  flow: "export",
  year: 2024,
  hsCodes: ["090922"],
  page: 1,
  perPage: 5,
});
assert.equal(moroccoJapanCoriander.rows[0].product, "Coriander seeds, neither crushed nor ground");
assert.equal(moroccoJapanCoriander.rows[0].valueUsd, 4607610.911);
assert.equal(moroccoJapanCoriander.rows[0].netWeightKg, 2528510);
assert.equal(japanMoroccoCoriander.rows[0].valueUsd, 4555221.1);
assert.equal(japanMoroccoCoriander.rows[0].netWeightKg, 2445055);
assert.notEqual(moroccoJapanCoriander.rows[0].valueUsd, japanMoroccoCoriander.rows[0].valueUsd);
assert.equal(moroccoJapanCoriander2023.rows[0].valueUsd, 6141675.95);
assert.notEqual(moroccoJapanCoriander.rows[0].valueUsd, moroccoJapanCoriander2023.rows[0].valueUsd);
assert.equal(moroccoJapanCoriander2025.total, 0);
assert.equal(japanMoroccoCoriander2025.rows[0].valueUsd, 4908367.683);
assert.equal(moroccoJapanCrushedCoriander.rows[0].valueUsd, 172281.54);
assert.notEqual(moroccoJapanCoriander.rows[0].valueUsd, moroccoJapanCrushedCoriander.rows[0].valueUsd);

const indiaSouthAfricaCrushedCoriander = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090922"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaCrushedCoriander = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090922"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaCrushedCoriander.rows[0].product, "Coriander seeds, crushed or ground");
assert.equal(indiaSouthAfricaCrushedCoriander.rows[0].valueUsd, 2869287.919);
assert.equal(indiaSouthAfricaCrushedCoriander.rows[0].netWeightKg, 2219942);
assert.equal(southAfricaIndiaCrushedCoriander.rows[0].valueUsd, 3495138.986);
assert.equal(southAfricaIndiaCrushedCoriander.rows[0].netWeightKg, 2561662.4);
assert.notEqual(indiaSouthAfricaCrushedCoriander.rows[0].valueUsd, southAfricaIndiaCrushedCoriander.rows[0].valueUsd);

const indiaMoroccoCumin = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaCumin = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoCumin2023 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2023,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoCumin2025 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2025,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaCumin2025 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2025,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoCrushedCumin = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090932"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaMoroccoCumin.rows[0].product, "Cumin seeds, neither crushed nor ground");
assert.equal(indiaMoroccoCumin.rows[0].hsCode, "090931");
assert.equal(indiaMoroccoCumin.rows[0].valueUsd, 26300196.221);
assert.equal(indiaMoroccoCumin.rows[0].netWeightKg, 7941925);
assert.equal(moroccoIndiaCumin.rows[0].valueUsd, 38204955.567);
assert.equal(moroccoIndiaCumin.rows[0].netWeightKg, 9960250);
assert.notEqual(indiaMoroccoCumin.rows[0].valueUsd, moroccoIndiaCumin.rows[0].valueUsd);
assert.equal(indiaMoroccoCumin2023.rows[0].valueUsd, 11574256.146);
assert.notEqual(indiaMoroccoCumin.rows[0].valueUsd, indiaMoroccoCumin2023.rows[0].valueUsd);
assert.equal(indiaMoroccoCumin2025.rows[0].valueUsd, 17840544.311);
assert.notEqual(indiaMoroccoCumin.rows[0].valueUsd, indiaMoroccoCumin2025.rows[0].valueUsd);
assert.equal(moroccoIndiaCumin2025.total, 0);
assert.equal(indiaMoroccoCrushedCumin.total, 0);

const indiaSouthAfricaCumin = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaCumin = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaCumin.rows[0].valueUsd, 2973899.507);
assert.equal(indiaSouthAfricaCumin.rows[0].netWeightKg, 906701);
assert.equal(southAfricaIndiaCumin.rows[0].valueUsd, 3216330.185);
assert.equal(southAfricaIndiaCumin.rows[0].netWeightKg, 947796.92);
assert.notEqual(indiaSouthAfricaCumin.rows[0].valueUsd, southAfricaIndiaCumin.rows[0].valueUsd);
assert.notEqual(indiaSouthAfricaCumin.rows[0].valueUsd, indiaMoroccoCumin.rows[0].valueUsd);

const indiaSouthAfricaCrushedCumin = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090932"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaCrushedCumin = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090932"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaCrushedCumin.rows[0].product, "Cumin seeds, crushed or ground");
assert.equal(indiaSouthAfricaCrushedCumin.rows[0].valueUsd, 3302957.238);
assert.equal(indiaSouthAfricaCrushedCumin.rows[0].netWeightKg, 888903);
assert.equal(southAfricaIndiaCrushedCumin.rows[0].valueUsd, 3946873.22);
assert.equal(southAfricaIndiaCrushedCumin.rows[0].netWeightKg, 964246.73);
assert.notEqual(indiaSouthAfricaCrushedCumin.rows[0].valueUsd, southAfricaIndiaCrushedCumin.rows[0].valueUsd);
assert.notEqual(indiaSouthAfricaCumin.rows[0].valueUsd, indiaSouthAfricaCrushedCumin.rows[0].valueUsd);

const egyptSaudiCrushedCumin = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "SAU",
  flow: "export",
  year: 2024,
  hsCodes: ["090932"],
  page: 1,
  perPage: 5,
});
const saudiEgyptCrushedCumin = queryTrade(db, {
  reporterIso3: "SAU",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["090932"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptSaudiCrushedCumin.rows[0].valueUsd, 1428921.5);
assert.equal(egyptSaudiCrushedCumin.rows[0].quantity, null);
assert.equal(egyptSaudiCrushedCumin.rows[0].quantityStatus, "estimated_omitted");
assert.equal(saudiEgyptCrushedCumin.rows[0].valueUsd, 574966.919);
assert.equal(saudiEgyptCrushedCumin.rows[0].netWeightKg, 145960);
assert.notEqual(egyptSaudiCrushedCumin.rows[0].valueUsd, saudiEgyptCrushedCumin.rows[0].valueUsd);

const mauritiusIndiaCumin = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritiusIndiaCumin.rows[0].valueUsd, 1760829.621);
assert.equal(mauritiusIndiaCumin.rows[0].quantity, 456895);
assert.equal(mauritiusIndiaCumin.rows[0].netWeightKg, 458473);
assert.notEqual(mauritiusIndiaCumin.rows[0].quantity, mauritiusIndiaCumin.rows[0].netWeightKg);

const indiaIndonesiaCumin = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "IDN",
  flow: "export",
  year: 2024,
  hsCodes: ["090931"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaIndonesiaCumin.total, 0);

const aniseSpiceCounts = db.prepare(`
  SELECT hs_code, year, COUNT(*) AS n
  FROM trade_flows
  WHERE hs_code IN ('090961', '090962')
  GROUP BY hs_code, year
`).all();
const aniseSpiceByYear = new Map(aniseSpiceCounts.map((row) => [`${row.hs_code}:${row.year}`, row.n]));
assert.equal(aniseSpiceByYear.get("090961:2023"), 238);
assert.equal(aniseSpiceByYear.get("090961:2024"), 218);
assert.equal(aniseSpiceByYear.get("090961:2025"), 204);
assert.equal(aniseSpiceByYear.get("090962:2023"), 150);
assert.equal(aniseSpiceByYear.get("090962:2024"), 137);
assert.equal(aniseSpiceByYear.get("090962:2025"), 121);
assert.equal(db.prepare("SELECT hs_code FROM products WHERE hs_code = '0909'").get(), undefined);

const indiaMoroccoAnise = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaAnise = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoAnise2023 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2023,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoAnise2025 = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2025,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
const moroccoIndiaAnise2025 = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "IND",
  flow: "import",
  year: 2025,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
const indiaMoroccoCrushedAnise = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090962"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaMoroccoAnise.rows[0].product, "Seeds of anise, badian, caraway, or fennel, or juniper berries, neither crushed nor ground");
assert.equal(indiaMoroccoAnise.rows[0].hsCode, "090961");
assert.equal(indiaMoroccoAnise.rows[0].valueUsd, 3019172.633);
assert.equal(indiaMoroccoAnise.rows[0].netWeightKg, 1313015);
assert.equal(moroccoIndiaAnise.rows[0].valueUsd, 3781294.712);
assert.equal(moroccoIndiaAnise.rows[0].netWeightKg, 1293694.9);
assert.notEqual(indiaMoroccoAnise.rows[0].valueUsd, moroccoIndiaAnise.rows[0].valueUsd);
assert.equal(indiaMoroccoAnise2023.rows[0].valueUsd, 1177821.034);
assert.notEqual(indiaMoroccoAnise.rows[0].valueUsd, indiaMoroccoAnise2023.rows[0].valueUsd);
assert.equal(indiaMoroccoAnise2025.rows[0].valueUsd, 1044155.96);
assert.notEqual(indiaMoroccoAnise.rows[0].valueUsd, indiaMoroccoAnise2025.rows[0].valueUsd);
assert.equal(moroccoIndiaAnise2025.total, 0);
assert.equal(indiaMoroccoCrushedAnise.total, 0);
assert.notEqual(indiaMoroccoAnise.rows[0].valueUsd, indiaMoroccoCumin.rows[0].valueUsd);

const indiaSouthAfricaAnise = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaAnise = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaAnise.rows[0].valueUsd, 684370.912);
assert.equal(indiaSouthAfricaAnise.rows[0].netWeightKg, 356836);
assert.equal(southAfricaIndiaAnise.rows[0].valueUsd, 747046.317);
assert.equal(southAfricaIndiaAnise.rows[0].netWeightKg, 369537.3);
assert.notEqual(indiaSouthAfricaAnise.rows[0].valueUsd, southAfricaIndiaAnise.rows[0].valueUsd);

const indiaSouthAfricaCrushedAnise = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "ZAF",
  flow: "export",
  year: 2024,
  hsCodes: ["090962"],
  page: 1,
  perPage: 5,
});
const southAfricaIndiaCrushedAnise = queryTrade(db, {
  reporterIso3: "ZAF",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090962"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaSouthAfricaCrushedAnise.rows[0].product, "Seeds of anise, badian, caraway, or fennel, or juniper berries, crushed or ground");
assert.equal(indiaSouthAfricaCrushedAnise.rows[0].valueUsd, 354302.782);
assert.equal(indiaSouthAfricaCrushedAnise.rows[0].netWeightKg, 166345);
assert.equal(southAfricaIndiaCrushedAnise.rows[0].valueUsd, 397056.524);
assert.equal(southAfricaIndiaCrushedAnise.rows[0].netWeightKg, 191520.85);
assert.notEqual(indiaSouthAfricaCrushedAnise.rows[0].valueUsd, southAfricaIndiaCrushedAnise.rows[0].valueUsd);
assert.notEqual(indiaSouthAfricaAnise.rows[0].valueUsd, indiaSouthAfricaCrushedAnise.rows[0].valueUsd);

const egyptUaeAnise = queryTrade(db, {
  reporterIso3: "EGY",
  partnerIso3: "ARE",
  flow: "export",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
const uaeEgyptAnise = queryTrade(db, {
  reporterIso3: "ARE",
  partnerIso3: "EGY",
  flow: "import",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
assert.equal(egyptUaeAnise.rows[0].valueUsd, 3102263.55);
assert.equal(egyptUaeAnise.rows[0].quantity, null);
assert.equal(egyptUaeAnise.rows[0].netWeightKg, null);
assert.equal(egyptUaeAnise.rows[0].quantityStatus, "estimated_omitted");
assert.equal(uaeEgyptAnise.total, 0);

const chinaMoroccoAnise = queryTrade(db, {
  reporterIso3: "CHN",
  partnerIso3: "MAR",
  flow: "export",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
const moroccoChinaAnise = queryTrade(db, {
  reporterIso3: "MAR",
  partnerIso3: "CHN",
  flow: "import",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
assert.equal(chinaMoroccoAnise.rows[0].valueUsd, 611452);
assert.equal(chinaMoroccoAnise.rows[0].netWeightKg, 171460);
assert.equal(moroccoChinaAnise.rows[0].valueUsd, 901485.649);
assert.equal(moroccoChinaAnise.rows[0].netWeightKg, 157578.19);
assert.notEqual(chinaMoroccoAnise.rows[0].valueUsd, moroccoChinaAnise.rows[0].valueUsd);

const mauritiusIndiaAnise = queryTrade(db, {
  reporterIso3: "MUS",
  partnerIso3: "IND",
  flow: "import",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
assert.equal(mauritiusIndiaAnise.rows[0].valueUsd, 120207.411);
assert.equal(mauritiusIndiaAnise.rows[0].quantity, 68791);
assert.equal(mauritiusIndiaAnise.rows[0].netWeightKg, 68786);
assert.notEqual(mauritiusIndiaAnise.rows[0].quantity, mauritiusIndiaAnise.rows[0].netWeightKg);

const indiaIndonesiaAnise = queryTrade(db, {
  reporterIso3: "IND",
  partnerIso3: "IDN",
  flow: "export",
  year: 2024,
  hsCodes: ["090961"],
  page: 1,
  perPage: 5,
});
assert.equal(indiaIndonesiaAnise.total, 0);

db.close();

console.log("observatory tests passed", {
  teaUsd: tea.rows[0].valueUsd,
  riceUsd: senegalImport.valueUsd,
  cottonUsd: cotton.rows[0].valueUsd,
  cocoaUsdPerKg: cocoa.rows[0].priceUsd,
  dapUsd: dapTrade.rows[0].valueUsd,
  ureaUsdPerMt: urea.rows[0].priceUsd,
  flows: flows.length,
  prices: prices.length,
  chinaLcuPerUsd: chinaRate.rows[0].lcuPerUsd,
  singaporeLsci: singaporeShipping.rows[0].value,
  rates: rateCount,
  logistics: logisticsCount,
  ironOreUsd: ironOre.rows[0].valueUsd,
  brentUsdPerBbl: brent.rows[0].priceUsd,
  cathodeUsd: cathodes.rows[0].valueUsd,
  chinaGoldUsd: chinaGold.rows[0].valueUsd,
  goldUsdPerOz: goldPrice.rows[0].priceUsd,
  chinaLogsUsd: chinaLogs.rows[0].valueUsd,
  cameroonLogsUsdPerM3: cameroonLogsPrice.priceUsd,
  gabonSawnwoodUsd: gabonSawn.rows[0].valueUsd,
  chinaBauxiteUsd: chinaBauxite.rows[0].valueUsd,
  chinaAluminumUsd: chinaAluminum.rows[0].valueUsd,
  aluminumUsdPerMt: aluminumPrice.rows[0].priceUsd,
  manganeseUsd: southAfricaManganese.rows[0].valueUsd,
  chromiumUsd: southAfricaChromium.rows[0].valueUsd,
  cobaltHydroxideUsd: drcHydroxide.rows[0].valueUsd,
  chinaCobaltUsd: chinaUnwroughtCobalt.rows[0].valueUsd,
  nigeriaLngUsd: nigeriaLng.rows[0].valueUsd,
  chinaLngUsd: chinaLng.rows[0].valueUsd,
  angolaLngUsd: angolaLng.rows[0].valueUsd,
  japanLngUsdPerMmbtu: japanLng.rows[0].priceUsd,
  madagascarNickelUsd: madagascarNickel.rows[0].valueUsd,
  drcTinOreUsd: drcTinOre.rows[0].valueUsd,
  chinaTinOreUsd: chinaTinOre.rows[0].valueUsd,
  nickelUsdPerMt: nickelPrice.rows[0].priceUsd,
  tinUsdPerMt: tinPrice.rows[0].priceUsd,
  zincUsdPerMt: zincPrice.rows[0].priceUsd,
  leadUsdPerMt: leadPrice.rows[0].priceUsd,
  southAfricaZincUsd: southAfricaZincOre.rows[0].valueUsd,
  moroccoLeadUsd: moroccoLead.rows[0].valueUsd,
  chinaEritreaZincUsd: chinaEritreaZinc.rows[0].valueUsd,
  botswanaDiamondUsd: botswanaRough.rows[0].valueUsd,
  indiaDiamondUsd: indiaRough.rows[0].valueUsd,
  angolaIndustrialDiamondUsd: angolaIndustrial.rows[0].valueUsd,
  tanzaniaGraphiteUsd: tanzaniaGraphite.rows[0].valueUsd,
  mozambiqueTitaniumUsd: mozambiqueTitanium.rows[0].valueUsd,
  chinaMozambiqueTitaniumUsd: chinaMozambiqueTitanium.rows[0].valueUsd,
  southAfricaZirconUsd: southAfricaZircon.rows[0].valueUsd,
  rwandaResidualUsd: rwandaResidual.rows[0].valueUsd,
  chinaNigeriaResidualUsd: chinaNigeriaResidual.rows[0].valueUsd,
  zimbabweTobaccoUsd: zimbabweTobacco.rows[0].valueUsd,
  chinaZimbabweTobaccoUsd: chinaZimbabweTobacco.rows[0].valueUsd,
  tobaccoUsdPerMt: tobaccoPrice.rows[0].priceUsd,
  chinaEthiopiaSoyUsd: chinaEthiopiaBeans.rows[0].valueUsd,
  indiaMealUsd: indiaMeal.rows[0].valueUsd,
  algeriaCrudeUsd: algeriaCrude.rows[0].valueUsd,
  soybeanUsdPerMt: soybeanPrice.rows[0].priceUsd,
  soybeanOilUsdPerMt: soybeanOilPrice.rows[0].priceUsd,
  soybeanMealUsdPerMt: soybeanMealPrice.rows[0].priceUsd,
  coconutOilUsdPerMt: coconutPrice.rows[0].priceUsd,
  palmKernelOilUsdPerMt: palmKernelPrice.rows[0].priceUsd,
  indonesiaKernelUsd: indonesiaKernel.rows[0].valueUsd,
  malaysiaKernelUsd: malaysiaCrudeKernel.rows[0].valueUsd,
  indonesiaCoconutUsd: indonesiaCoconut.rows[0].valueUsd,
  groundnutOilUsdPerMt: groundnutOilPrice.rows[0].priceUsd,
  beefUsdPerKg: beefPrice.rows[0].priceUsd,
  chickenUsdPerKg: chickenPrice.rows[0].priceUsd,
  lambUsdPerKg: lambPrice.rows[0].priceUsd,
  kenyaGoatUsd: kenyaGoat.rows[0].valueUsd,
  indiaEgyptFrozenUsd: indiaEgyptFrozen.rows[0].valueUsd,
  turkeyCongoWholeUsd: turkeyCongoWhole.rows[0].valueUsd,
  senegalCrudeUsd: senegalCrude.rows[0].valueUsd,
  chinaSudanCakeUsd: chinaSudanCake.rows[0].valueUsd,
  indiaShrimpUsd: indiaFrozen.rows[0].valueUsd,
  madagascarShrimpUsd: madagascarFrozen.rows[0].valueUsd,
  uaePreparedShrimpUsd: uaeNotAirtight.rows[0].valueUsd,
  shrimpUsdPerKg: shrimpPrice.rows[0].priceUsd,
  turkeyDjiboutiUsd: turkeyDjibouti.rows[0].valueUsd,
  senegalSunflowerUsd: senegalTurkey.rows[0].valueUsd,
  ghanaSunflowerKg: ghanaTurkey.rows[0].netWeightKg,
  sunflowerUsdPerMt: sunflowerPrice.rows[0].priceUsd,
  indiaSouthAfricaOtherUsd: indiaSouthAfricaOther.rows[0].valueUsd,
  southAfricaIndiaOtherUsd: southAfricaIndiaOther.rows[0].valueUsd,
  nigeriaIndiaOtherKg: nigeriaIndiaOther.rows[0].netWeightKg,
  egyptSaudiLightUsd: egyptSaudiImport.rows[0].valueUsd,
  turkeySomaliaFlourUsd: turkeySomaliaFlour.rows[0].valueUsd,
  chinaNigeriaScrapUsd: chinaNigeriaScrap.rows[0].valueUsd,
  kenyaChinaScrapUsd: kenyaChinaScrap.rows[0].valueUsd,
  drcChinaScrapUsd: drcChinaScrap.rows[0].valueUsd,
  turkeyDjiboutiGrainUsd: turkeyDjiboutiGrain.rows[0].valueUsd,
  ghanaFlourKg: ghanaFlour.rows[0].netWeightKg,
  chinaZambiaAnodeUsd: chinaZambiaAnodes.rows[0].valueUsd,
  zambiaChinaAnodeUsd: zambiaChinaAnodes.rows[0].valueUsd,
  indiaZambiaAnodeUsd: indiaZambiaAnodes.rows[0].valueUsd,
  drcChinaAnodeUsd: drcChinaAnodes.rows[0].valueUsd,
  saudiSudanSheepUsd: saudiSudanSheep.rows[0].valueUsd,
  kenyaOmanSheepNumber: kenyaOmanSheep.rows[0].quantity,
  omanSomaliaCattleUsd: omanSomaliaCattle.rows[0].valueUsd,
  kuwaitSomaliaSheepUsd: kuwaitSomaliaSheep.rows[0].valueUsd,
  moroccoPakistanAcidUsd: moroccoPakistanAcid.rows[0].valueUsd,
  moroccoIndiaAcidUsd: moroccoIndiaAcid.rows[0].valueUsd,
  indiaMoroccoAcidUsd: indiaMoroccoAcid.rows[0].valueUsd,
  senegalIndiaAcidUsd: senegalIndiaAcid.rows[0].valueUsd,
  tunisiaIndiaAcidUsd: tunisiaIndiaAcid.rows[0].valueUsd,
  ghanaChinaAcidKg: ghanaChinaAcid.rows[0].netWeightKg,
  moroccoUaeSulfurUsd: moroccoUaeSulfur.rows[0].valueUsd,
  moroccoKazakhstanSulfurUsd: moroccoKazakhstanSulfur.rows[0].valueUsd,
  kazakhstanMoroccoSulfurUsd: kazakhstanMoroccoSulfur.rows[0].valueUsd,
  moroccoChinaSulfuricUsd: moroccoChinaAcidSulfuric.rows[0].valueUsd,
  chinaMoroccoSulfuricUsd: chinaMoroccoAcidSulfuric.rows[0].valueUsd,
  ghanaIndiaSulfuricKg: ghanaIndiaSulfuric.rows[0].netWeightKg,
  moroccoSaudiAmmoniaUsd: moroccoSaudiAmmonia.rows[0].valueUsd,
  saudiMoroccoAmmoniaUsd: saudiMoroccoAmmonia.rows[0].valueUsd,
  moroccoQatarAmmoniaUsd: moroccoQatarAmmonia.rows[0].valueUsd,
  egyptTurkeyAnhydrousUsd: egyptTurkeyAnhydrous.rows[0].valueUsd,
  kenyaIndiaAqueousKg: kenyaIndiaAqueous.rows[0].netWeightKg,
  moroccoIndiaMapUsd: moroccoIndiaMap2024.rows[0].valueUsd,
  indiaMoroccoMapUsd: indiaMoroccoMap2023.rows[0].valueUsd,
  egyptJapanMapUsd: egyptJapanMap.rows[0].valueUsd,
  saudiSouthAfricaMapUsd: saudiSouthAfricaMap2024.rows[0].valueUsd,
  ghanaChinaMapKg: ghanaChinaMap2024.rows[0].netWeightKg,
  kenyaChinaNpkUsd: kenyaChinaNpk2025.rows[0].valueUsd,
  chinaKenyaNpkUsd: chinaKenyaNpk2025.rows[0].valueUsd,
  malawiChinaNpkUsd: malawiChinaNpk2023.rows[0].valueUsd,
  egyptJordanNpkUsd: egyptJordanNpk.rows[0].valueUsd,
  ghanaChinaNpkKg: ghanaChinaNpk2024.rows[0].netWeightKg,
  thailandTunisiaOtherUsd: thailandTunisiaOther.rows[0].valueUsd,
  tanzaniaSaudiOtherUsd: tanzaniaSaudiOther.rows[0].valueUsd,
  turkeyMoroccoOtherUsd: turkeyMoroccoOther.rows[0].valueUsd,
  moroccoTurkeyOtherUsd: moroccoTurkeyOther.rows[0].valueUsd,
  tanzaniaChinaOtherUsd: tanzaniaChinaOther2025.rows[0].valueUsd,
  malawiOmanPkUsd: malawiOmanPk.rows[0].valueUsd,
  tanzaniaSaudiResidualUsd: tanzaniaSaudiResidual.rows[0].valueUsd,
  egyptChinaResidualUsd: egyptChinaResidual.rows[0].valueUsd,
  chinaEgyptResidualUsd: chinaEgyptResidual.rows[0].valueUsd,
  zimbabweUaeResidualKg: zimbabweUaeResidual.rows[0].netWeightKg,
  turkeyMoroccoResidualKg: turkeyMoroccoResidual.rows[0].netWeightKg,
  nigeriaChinaSulphateUsd: nigeriaChinaSulphate.rows[0].valueUsd,
  chinaNigeriaSulphateUsd: chinaNigeriaSulphate.rows[0].valueUsd,
  southAfricaChinaSulphateUsd: southAfricaChinaSulphate.rows[0].valueUsd,
  ghanaChinaSulphateKg: ghanaChinaSulphate.rows[0].netWeightKg,
  saudiEgyptNitrateUsd: saudiEgyptNitrate.rows[0].valueUsd,
  egyptSaudiNitrateUsd: egyptSaudiNitrate.rows[0].valueUsd,
  zambiaGeorgiaNitrateUsd: zambiaGeorgiaNitrate.rows[0].valueUsd,
  moroccoGeorgiaNitrateUsd: moroccoGeorgiaNitrate.rows[0].valueUsd,
  southAfricaChinaSopUsd: southAfricaChinaSop.rows[0].valueUsd,
  chinaSouthAfricaSopUsd: chinaSouthAfricaSop.rows[0].valueUsd,
  egyptTurkeySopUsd: egyptTurkeySop.rows[0].valueUsd,
  zimbabweUaeSopUsd: zimbabweUaeSop.rows[0].valueUsd,
  indonesiaEgyptPepperUsd: indonesiaEgyptPepper.rows[0].valueUsd,
  egyptIndonesiaPepperUsd: egyptIndonesiaPepper.rows[0].valueUsd,
  egyptVietnamPepperUsd: egyptVietnamPepper.rows[0].valueUsd,
  southAfricaVietnamPepperUsd: southAfricaVietnamPepper.rows[0].valueUsd,
  madagascarIndiaPepperUsd: madagascarIndiaPepper.rows[0].valueUsd,
  ghanaIndiaCrushedPepperKg: ghanaIndiaCrushedPepper.rows[0].netWeightKg,
  madagascarIndonesiaVanillaUsd: madagascarIndonesiaVanilla.rows[0].valueUsd,
  indonesiaMadagascarVanillaUsd: indonesiaMadagascarVanilla.rows[0].valueUsd,
  madagascarJapanVanillaUsd: madagascarJapanVanilla.rows[0].valueUsd,
  ugandaIndiaVanillaUsd: ugandaIndiaVanilla.rows[0].valueUsd,
  madagascarVietnamCinnamonUsd: madagascarVietnamCinnamon.rows[0].valueUsd,
  sriLankaSouthAfricaCinnamonUsd: sriLankaSouthAfricaCinnamon.rows[0].valueUsd,
  chinaMoroccoCassiaUsd: chinaMoroccoCassia.rows[0].valueUsd,
  moroccoChinaCassiaUsd: moroccoChinaCassia.rows[0].valueUsd,
  egyptChinaCassiaUsd: egyptChinaCassia.rows[0].valueUsd,
  southAfricaIndiaCrushedCinnamonUsd: southAfricaIndiaCrushedCinnamon.rows[0].valueUsd,
  madagascarIndiaClovesUsd: madagascarIndiaCloves.rows[0].valueUsd,
  indiaMadagascarClovesUsd: indiaMadagascarCloves.rows[0].valueUsd,
  madagascarIndonesiaClovesUsd: madagascarIndonesiaCloves.rows[0].valueUsd,
  tanzaniaIndiaClovesUsd: tanzaniaIndiaCloves.rows[0].valueUsd,
  egyptIndonesiaClovesUsd: egyptIndonesiaCloves.rows[0].valueUsd,
  chinaNigeriaGingerUsd: chinaNigeriaGinger.rows[0].valueUsd,
  moroccoIndiaGingerUsd: moroccoIndiaGinger.rows[0].valueUsd,
  indiaSouthAfricaTurmericUsd: indiaSouthAfricaTurmeric.rows[0].valueUsd,
  moroccoIndiaTurmericUsd: moroccoIndiaTurmeric.rows[0].valueUsd,
  indiaEgyptNutmegUsd: indiaEgyptNutmeg.rows[0].valueUsd,
  indonesiaEgyptNutmegUsd: indonesiaEgyptNutmeg.rows[0].valueUsd,
  ghanaChinaGingerKg: ghanaChinaGinger.rows[0].netWeightKg,
  indonesiaMoroccoMaceUsd: indonesiaMoroccoMace.rows[0].valueUsd,
  moroccoIndonesiaMaceUsd: moroccoIndonesiaMace.rows[0].valueUsd,
  indiaSouthAfricaCardamomUsd: indiaSouthAfricaCardamom.rows[0].valueUsd,
  tanzaniaIndiaCardamomUsd: tanzaniaIndiaCardamom.rows[0].valueUsd,
  mauritiusIranSaffronUsd: mauritiusIranSaffron.rows[0].valueUsd,
  mauritiusIndiaCardamomKg: mauritiusIndiaCardamom.rows[0].netWeightKg,
  indiaAlgeriaCapsicumUsd: indiaAlgeriaCapsicum.rows[0].valueUsd,
  chinaSouthAfricaCrushedCapsicumUsd: chinaSouthAfricaCrushedCapsicum.rows[0].valueUsd,
  moroccoJapanCorianderUsd: moroccoJapanCoriander.rows[0].valueUsd,
  indiaMoroccoCuminUsd: indiaMoroccoCumin.rows[0].valueUsd,
  moroccoIndiaCuminUsd: moroccoIndiaCumin.rows[0].valueUsd,
  indiaSouthAfricaCrushedCuminUsd: indiaSouthAfricaCrushedCumin.rows[0].valueUsd,
  mauritiusIndiaCuminKg: mauritiusIndiaCumin.rows[0].netWeightKg,
  indiaMoroccoAniseUsd: indiaMoroccoAnise.rows[0].valueUsd,
  moroccoIndiaAniseUsd: moroccoIndiaAnise.rows[0].valueUsd,
  indiaSouthAfricaCrushedAniseUsd: indiaSouthAfricaCrushedAnise.rows[0].valueUsd,
  mauritiusIndiaAniseKg: mauritiusIndiaAnise.rows[0].netWeightKg,
});
