import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const OBSERVATORY_DB_PATH = process.env.OBSERVATORY_DB
  ? path.resolve(process.env.OBSERVATORY_DB)
  : path.join(root, "data", "observatory.sqlite");

export const SOURCE_ID = "un-comtrade-preview";
export const PRICE_SOURCE_ID = "world-bank-pink-sheet";
export const WDI_SOURCE_ID = "world-bank-wdi";
export const FX_INDICATOR = "PA.NUS.FCRF";

export const PRODUCTS = [
  {
    hsCode: "03",
    name: "Fish and crustaceans",
    category: "Food & agriculture",
    parentHs: null,
    level: "chapter",
    note: "HS chapter covering fish, crustaceans, molluscs, and other aquatic invertebrates. Includes frozen shrimps and prawns under 030616 and 030617. Not prepared shrimp (160521 or 160529), not fish meal (230120), and not fish oil (150410 or 150420). A chapter total is not a species-level supply figure. Do not add this chapter to those lines.",
  },
  {
    hsCode: "070200",
    name: "Tomatoes, fresh or chilled",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Matches the curated fresh-tomato reference. Not available stock.",
  },
  {
    hsCode: "080131",
    name: "Cashew nuts, in shell",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Current HS line for in-shell cashews. The curated observatory reference cites 080130, which the Comtrade preview does not return. Shelled cashews are stored as 080132 and are not part of this line.",
  },
  {
    hsCode: "080132",
    name: "Cashew nuts, shelled",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Shelled cashews. Not included in 080131. Do not add the two lines.",
  },
  {
    hsCode: "080510",
    name: "Oranges",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Matches the curated orange reference.",
  },
  {
    hsCode: "0901",
    name: "Coffee",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "HS heading for coffee, whether or not roasted.",
  },
  {
    hsCode: "0902",
    name: "Tea",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "HS heading for tea. Matches the curated Kenya tea corridor.",
  },
  {
    hsCode: "090411",
    name: "Pepper, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Pepper of the genus Piper, neither crushed nor ground. Not crushed or ground pepper (090412), not fruits of Capsicum or Pimenta (090421 or 090422), and not vanilla (090510 or 090520). The heading 0904 is not stored. The Pink Sheet has no pepper series. Coffee and tea quotes are not this line's price. Do not add this line to 090412 or to either Capsicum line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090412",
    name: "Pepper, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Pepper of the genus Piper, crushed or ground. Not whole pepper (090411), not fruits of Capsicum or Pimenta, and not vanilla. The heading 0904 is not stored. The Pink Sheet has no pepper series. Do not add this line to 090411 or to either Capsicum line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090421",
    name: "Fruits of Capsicum or Pimenta, dried, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Dried fruits of the genus Capsicum or of the genus Pimenta, neither crushed nor ground. One customs line covers dried chilies, paprika fruit, and allspice. Not crushed or ground Capsicum or Pimenta (090422), not pepper of the genus Piper (090411 or 090412), and not fresh or chilled Capsicum (070960). The heading 0904 is not stored. The Pink Sheet has no chili or allspice series. Coffee and tea quotes are not this line's price. Do not add this line to 090422 or to either pepper line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090422",
    name: "Fruits of Capsicum or Pimenta, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Fruits of the genus Capsicum or of the genus Pimenta, crushed or ground. One customs line covers crushed or ground chilies, paprika, and allspice. Not the dried whole line (090421) and not pepper of the genus Piper. The heading 0904 is not stored. The Pink Sheet has no chili or allspice series. Do not add this line to 090421. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090510",
    name: "Vanilla, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Vanilla, neither crushed nor ground. Not crushed or ground vanilla (090520) and not pepper (090411 or 090412). The heading 0905 is not stored. The Pink Sheet has no vanilla series. Coffee and tea quotes are not this line's price. Do not add this line to 090520. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090520",
    name: "Vanilla, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Vanilla, crushed or ground. Not whole vanilla (090510) and not pepper. The heading 0905 is not stored. The Pink Sheet has no vanilla series. Do not add this line to 090510. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090611",
    name: "Cinnamon (Cinnamomum zeylanicum Blume), neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Cinnamon of Cinnamomum zeylanicum Blume, neither crushed nor ground. Not other cinnamon and cinnamon-tree flowers (090619), not crushed or ground cinnamon (090620), and not cloves, pepper, or vanilla. The heading 0906 is not stored. The Pink Sheet has no cinnamon series. Coffee and tea quotes are not this line's price. Do not add this line to 090619 or 090620. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090619",
    name: "Other cinnamon and cinnamon-tree flowers, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Other cinnamon and cinnamon-tree flowers, neither crushed nor ground. Includes cassia. Not Cinnamomum zeylanicum (090611) and not crushed or ground cinnamon (090620). The heading 0906 is not stored. The Pink Sheet has no cinnamon series. Do not add this line to 090611 or 090620. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090620",
    name: "Cinnamon and cinnamon-tree flowers, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Cinnamon and cinnamon-tree flowers, crushed or ground. Not the whole cinnamon lines (090611 or 090619) and not cloves. The heading 0906 is not stored. The Pink Sheet has no cinnamon series. Do not add this line to 090611 or 090619. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090710",
    name: "Cloves, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Cloves (whole fruit, cloves and stems), neither crushed nor ground. Not crushed or ground cloves (090720) and not cinnamon, pepper, or vanilla. The heading 0907 is not stored. The Pink Sheet has no clove series. Coffee and tea quotes are not this line's price. Do not add this line to 090720. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090720",
    name: "Cloves, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Cloves (whole fruit, cloves and stems), crushed or ground. Not whole cloves (090710) and not cinnamon. The heading 0907 is not stored. The Pink Sheet has no clove series. Do not add this line to 090710. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090811",
    name: "Nutmeg, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Nutmeg, neither crushed nor ground. Not crushed or ground nutmeg (090812), not mace (090821 or 090822), and not cardamoms (090831 or 090832). The heading 0908 is not stored. The Pink Sheet has no nutmeg series. Coffee and tea quotes are not this line's price. Do not add this line to 090812. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090812",
    name: "Nutmeg, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Nutmeg, crushed or ground. Not whole nutmeg (090811), not mace, and not cardamoms. The heading 0908 is not stored. The Pink Sheet has no nutmeg series. Do not add this line to 090811. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090821",
    name: "Mace, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Mace, neither crushed nor ground. Not crushed or ground mace (090822), not nutmeg (090811 or 090812), and not cardamoms (090831 or 090832). The heading 0908 is not stored. The Pink Sheet has no mace series. Coffee and tea quotes are not this line's price. Do not add this line to 090822 or to either nutmeg line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090822",
    name: "Mace, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Mace, crushed or ground. Not whole mace (090821), not nutmeg, and not cardamoms. The heading 0908 is not stored. The Pink Sheet has no mace series. Do not add this line to 090821. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090831",
    name: "Cardamoms, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Cardamoms, neither crushed nor ground. One customs line covers cardamoms of the genera Elettaria and Amomum. Not crushed or ground cardamoms (090832), not nutmeg, and not mace. The heading 0908 is not stored. The Pink Sheet has no cardamom series. Coffee and tea quotes are not this line's price. Do not add this line to 090832. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090832",
    name: "Cardamoms, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Cardamoms, crushed or ground. One customs line covers cardamoms of the genera Elettaria and Amomum. Not whole cardamoms (090831), not nutmeg, and not mace. The heading 0908 is not stored. The Pink Sheet has no cardamom series. Do not add this line to 090831. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "091011",
    name: "Ginger, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Ginger, neither crushed nor ground. Not crushed or ground ginger (091012), not turmeric (091030), and not saffron, thyme, bay leaves, curry, or other spices of heading 0910. The heading 0910 is not stored. The Pink Sheet has no ginger series. Coffee and tea quotes are not this line's price. Do not add this line to 091012 or 091030. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "091012",
    name: "Ginger, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Ginger, crushed or ground. Not whole ginger (091011) and not turmeric. The heading 0910 is not stored. The Pink Sheet has no ginger series. Do not add this line to 091011. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "091030",
    name: "Turmeric (curcuma)",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Turmeric (curcuma). One customs line covers turmeric whether or not crushed or ground. Not ginger (091011 or 091012) and not saffron, thyme, bay leaves, curry, or other spices of heading 0910. The heading 0910 is not stored. The Pink Sheet has no turmeric series. Coffee and tea quotes are not this line's price. Do not add this line to either ginger line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "091020",
    name: "Saffron",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Saffron. One customs line covers saffron whether or not crushed or ground. Not ginger (091011 or 091012), not turmeric (091030), and not thyme, bay leaves, curry, or other spices of heading 0910. The heading 0910 is not stored. The Pink Sheet has no saffron series. Coffee and tea quotes are not this line's price. Do not add this line to either ginger line or to turmeric. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090921",
    name: "Coriander seeds, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Seeds of coriander, neither crushed nor ground. Not crushed or ground coriander (090922), not cumin (090931 or 090932), and not seeds of anise, badian, caraway, or fennel, or juniper berries (090961 or 090962). The heading 0909 is not stored. The Pink Sheet has no coriander series. Coffee and tea quotes are not this line's price. Do not add this line to 090922, to either cumin line, or to either anise, badian, caraway, fennel, or juniper line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090922",
    name: "Coriander seeds, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Seeds of coriander, crushed or ground. Not whole coriander seeds (090921), not cumin, and not seeds of anise, badian, caraway, or fennel, or juniper berries. The heading 0909 is not stored. The Pink Sheet has no coriander series. Do not add this line to 090921. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090931",
    name: "Cumin seeds, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Seeds of cumin, neither crushed nor ground. Not crushed or ground cumin (090932), not coriander (090921 or 090922), and not seeds of anise, badian, caraway, or fennel, or juniper berries (090961 or 090962). The heading 0909 is not stored. The Pink Sheet has no cumin series. Coffee and tea quotes are not this line's price. Do not add this line to 090932, to either coriander line, or to either anise, badian, caraway, fennel, or juniper line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090932",
    name: "Cumin seeds, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Seeds of cumin, crushed or ground. Not whole cumin seeds (090931), not coriander, and not seeds of anise, badian, caraway, or fennel, or juniper berries. The heading 0909 is not stored. The Pink Sheet has no cumin series. Do not add this line to 090931. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090961",
    name: "Seeds of anise, badian, caraway, or fennel, or juniper berries, neither crushed nor ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Seeds of anise, badian, caraway, or fennel, and juniper berries, neither crushed nor ground. One customs line covers those seeds and berries, so it is not pure anise, not pure star anise, not pure caraway, not pure fennel, and not pure juniper. Not the crushed or ground line (090962), not coriander (090921 or 090922), and not cumin (090931 or 090932). The heading 0909 is not stored. The Pink Sheet has no anise, badian, caraway, fennel, or juniper series. Coffee and tea quotes are not this line's price. Do not add this line to 090962, to either coriander line, or to either cumin line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "090962",
    name: "Seeds of anise, badian, caraway, or fennel, or juniper berries, crushed or ground",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Seeds of anise, badian, caraway, or fennel, and juniper berries, crushed or ground. One customs line covers those crushed or ground seeds and berries, so it is not one spice. Not the whole line (090961), not coriander, and not cumin. The heading 0909 is not stored. The Pink Sheet has no anise, badian, caraway, fennel, or juniper series. Coffee and tea quotes are not this line's price. Do not add this line to 090961. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "1001",
    name: "Wheat and meslin",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "Wheat and meslin grain. Not wheat or meslin flour (1101). The US soft red winter and hard red winter quotes are grain prices for this heading, not a flour price. Do not add this heading to 1101.",
  },
  {
    hsCode: "1006",
    name: "Rice",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "HS heading for rice. Matches the curated rice corridors.",
  },
  {
    hsCode: "180100",
    name: "Cocoa beans",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Whole or broken cocoa beans, raw or roasted. Cocoa paste (1803), butter (1804), and powder (1805) are stored separately and are not part of this line.",
  },
  {
    hsCode: "1803",
    name: "Cocoa paste",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "HS heading 1803, wholly or partly defatted. Not part of cocoa beans 180100.",
  },
  {
    hsCode: "1804",
    name: "Cocoa butter",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "HS heading 1804. Not part of cocoa beans 180100.",
  },
  {
    hsCode: "1805",
    name: "Cocoa powder",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "HS heading 1805, not containing added sugar. Not part of cocoa beans 180100.",
  },
  {
    hsCode: "1511",
    name: "Palm oil",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "Crude and refined palm oil under heading 1511. Not crude or other palm kernel or babassu oil (151321 or 151329), and not crude or other coconut oil (151311 or 151319).",
  },
  {
    hsCode: "120740",
    name: "Sesame seeds",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Sesame seeds only. The broader oil-seed heading 1207 contains other seeds and is not stored.",
  },
  {
    hsCode: "61",
    name: "Apparel, knitted or crocheted",
    category: "Apparel & textiles",
    parentHs: null,
    level: "chapter",
    note: "HS chapter total. Includes t-shirts under 610910. Do not add the t-shirt line to this chapter.",
  },
  {
    hsCode: "610910",
    name: "T-shirts and singlets of cotton, knitted",
    category: "Apparel & textiles",
    parentHs: "61",
    level: "subheading",
    note: "Subset of HS chapter 61. Already inside the chapter total when both rows exist.",
  },
  {
    hsCode: "62",
    name: "Apparel, not knitted or crocheted",
    category: "Apparel & textiles",
    parentHs: null,
    level: "chapter",
    note: "HS chapter total for woven apparel. Not additive with chapter 61.",
  },
  {
    hsCode: "5201",
    name: "Cotton, not carded or combed",
    category: "Apparel & textiles",
    parentHs: null,
    level: "heading",
    note: "Raw cotton feeding the apparel corridor. Not yarn, fabric, or apparel chapters 61 and 62.",
  },
  {
    hsCode: "2510",
    name: "Phosphate rock",
    category: "Fertilizers",
    parentHs: null,
    level: "heading",
    note: "Natural calcium phosphates, natural aluminium calcium phosphates, and phosphatic chalk. Not phosphoric acid (280920), not manufactured DAP (310530), triple superphosphate (310311), urea, or potassium chloride. Do not add this heading to those lines.",
  },
  {
    hsCode: "310210",
    name: "Urea",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Urea, whether or not in aqueous solution. Not ammonium sulphate (310221), not ammonium nitrate (310230), not the other nitrogenous fertilizers in heading 3102, and not NPK fertilizers (310520). Not anhydrous ammonia (281410) and not ammonia in aqueous solution (281420). The heading 3102 is not stored.",
  },
  {
    hsCode: "310311",
    name: "Triple superphosphate",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Superphosphates containing 35 percent or more by weight of diphosphorus pentaoxide. Other superphosphates (310319) are not included. Not phosphoric acid (280920), not phosphate rock, and not DAP.",
  },
  {
    hsCode: "310420",
    name: "Potassium chloride",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Potassium chloride. Not potassium sulphate (310430) and not NPK fertilizers (310520). Potassium sulphate is stored separately and is not added to this line. The heading 3104 is not stored. The Pink Sheet potassium-chloride quote is linked to this line, not to potassium sulphate.",
  },
  {
    hsCode: "310530",
    name: "Diammonium phosphate",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "DAP. Not phosphoric acid (280920), not monoammonium phosphate and mixtures of MAP with DAP (310540), not NPK fertilizers (310520), and not triple superphosphate (310311). Do not add this line to 310540 or 310520.",
  },
  {
    hsCode: "280920",
    name: "Phosphoric acid and polyphosphoric acids",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Phosphoric acid and polyphosphoric acids. One customs line covers both, so it is not pure phosphoric acid. Not diphosphorus pentaoxide (280910), not sulfur (250300), not sulfuric acid or oleum (280700), not phosphate rock (2510), not triple superphosphate (310311), not diammonium phosphate (310530), and not monoammonium phosphate (310540). The heading 2809 is not stored. Customs kilograms are not contained phosphorus pentoxide. The Pink Sheet has no phosphoric-acid series. The phosphate-rock, DAP, and TSP quotes are not this line's price. Do not add this line to those fertilizer lines. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "250300",
    name: "Sulfur, other than sublimed, precipitated, or colloidal",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Sulfur of all kinds other than sublimed sulfur, precipitated sulfur, and colloidal sulfur. Not sulfuric acid or oleum (280700), not phosphoric acid (280920), not phosphate rock (2510), not triple superphosphate (310311), and not diammonium phosphate (310530). Sublimed, precipitated, and colloidal sulfur (280200) are not stored. The heading 2503 is not stored. The Pink Sheet has no sulfur series. The phosphate-rock, DAP, TSP, and urea quotes are not this line's price. Do not add this line to sulfuric acid or to those fertilizer lines. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "280700",
    name: "Sulfuric acid and oleum",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Sulfuric acid and oleum. One customs line covers both, so it is not pure sulfuric acid. Not sulfur (250300), not phosphoric acid (280920), not phosphate rock (2510), not triple superphosphate (310311), and not diammonium phosphate (310530). The heading 2807 is not stored. Customs kilograms are not contained sulfur. The Pink Sheet has no sulfuric-acid series. Do not add this line to sulfur or to those fertilizer lines. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "281410",
    name: "Anhydrous ammonia",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Anhydrous ammonia. Not ammonia in aqueous solution (281420), not urea whether or not in aqueous solution (310210), not phosphoric acid (280920), not sulfur (250300), not sulfuric acid or oleum (280700), and not monoammonium phosphate (310540). The heading 2814 is not stored. Customs kilograms are not contained nitrogen. The Pink Sheet has no ammonia series. The urea quote is linked to 310210, not to this line. Do not add this line to aqueous ammonia, to urea, or to monoammonium phosphate. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "281420",
    name: "Ammonia in aqueous solution",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Ammonia in aqueous solution. Not anhydrous ammonia (281410), not urea, including urea in aqueous solution (310210), and not monoammonium phosphate (310540). The heading 2814 is not stored. Customs kilograms are not contained nitrogen. The Pink Sheet has no ammonia series. The urea quote is not this line's price. Do not add this line to anhydrous ammonia, to urea, or to monoammonium phosphate. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310540",
    name: "Monoammonium phosphate",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Ammonium dihydrogenorthophosphate (monoammonium phosphate) and mixtures thereof with diammonium phosphate. One customs line covers MAP and those mixtures, so it is not pure MAP. Not diammonium phosphate alone (310530), not NPK fertilizers (310520), not phosphoric acid and polyphosphoric acids (280920), not anhydrous ammonia (281410), not ammonia in aqueous solution (281420), not urea (310210), not phosphate rock (2510), not triple superphosphate (310311), not sulfur (250300), and not sulfuric acid or oleum (280700). NP fertilizers containing nitrates and phosphates (310551) and other NP fertilizers (310559) are stored separately and are not added to this line. Phosphorus-potassium fertilizers (310560) and other fertilizers (310590) are stored separately and are not added to this line. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) are not stored. The heading 3105 is not stored. Customs kilograms are not contained phosphorus pentoxide and are not contained nitrogen. The Pink Sheet has no monoammonium-phosphate series. The DAP quote is linked to 310530, not to this line. Do not add this line to DAP, NPK, either NP line, phosphoric acid, or either ammonia line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310520",
    name: "NPK fertilizers",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Mineral or chemical fertilizers containing the three fertilizing elements nitrogen, phosphorus, and potassium. Not diammonium phosphate (310530), not monoammonium phosphate and mixtures of MAP with DAP (310540), not urea (310210), not potassium chloride (310420), not triple superphosphate (310311), not phosphate rock (2510), not phosphoric acid and polyphosphoric acids (280920), not anhydrous ammonia (281410), and not ammonia in aqueous solution (281420). NP fertilizers containing nitrates and phosphates (310551) and other NP fertilizers (310559) are stored separately and are not added to this line. Phosphorus-potassium fertilizers (310560) and other fertilizers (310590) are stored separately and are not added to this line. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) are not stored. The heading 3105 is not stored. Customs kilograms are not contained nitrogen, contained phosphorus pentoxide, or contained potassium oxide. The Pink Sheet has no NPK series. The DAP quote is linked to 310530, the urea quote to 310210, and the potassium chloride quote to 310420, not to this line. Do not add this line to MAP, DAP, urea, potash, or either NP line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310551",
    name: "NP fertilizers containing nitrates and phosphates",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Other mineral or chemical fertilizers containing the two fertilizing elements nitrogen and phosphorus, and containing nitrates and phosphates. Not other NP fertilizers (310559), not NPK fertilizers (310520), not monoammonium phosphate and mixtures of MAP with DAP (310540), not diammonium phosphate (310530), not urea (310210), not phosphoric acid and polyphosphoric acids (280920), not anhydrous ammonia (281410), and not ammonia in aqueous solution (281420). This line contains nitrates and phosphates. It is not NPK, because potassium is not a required fertilizing element. Phosphorus-potassium fertilizers (310560) and other fertilizers (310590) are stored separately and are not added to this line. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) are not stored. The heading 3105 is not stored. Customs kilograms are not contained nitrogen or contained phosphorus pentoxide. The Pink Sheet has no NP-fertilizer series. The DAP, urea, and potassium chloride quotes are not this line's price. Do not add this line to 310559 or to NPK. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310559",
    name: "Other NP fertilizers",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Other mineral or chemical fertilizers containing the two fertilizing elements nitrogen and phosphorus, other than those containing nitrates and phosphates. Not NP fertilizers containing nitrates and phosphates (310551), not NPK fertilizers (310520), not monoammonium phosphate and mixtures of MAP with DAP (310540), not diammonium phosphate (310530), not urea (310210), and not phosphoric acid and polyphosphoric acids (280920). This line does not contain nitrates and phosphates. It is not NPK, because potassium is not a required fertilizing element. Phosphorus-potassium fertilizers (310560) and other fertilizers (310590) are stored separately and are not added to this line. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) are not stored. The heading 3105 is not stored. Customs kilograms are not contained nitrogen or contained phosphorus pentoxide. The Pink Sheet has no NP-fertilizer series. The DAP, urea, and potassium chloride quotes are not this line's price. Do not add this line to 310551 or to NPK. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310560",
    name: "Phosphorus-potassium fertilizers",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Mineral or chemical fertilizers containing the two fertilizing elements phosphorus and potassium. Not other fertilizers (310590), not NPK fertilizers (310520), not NP fertilizers containing nitrates and phosphates (310551), not other NP fertilizers (310559), not monoammonium phosphate and mixtures of MAP with DAP (310540), not diammonium phosphate (310530), not potassium chloride (310420), and not triple superphosphate (310311). Nitrogen is not a required fertilizing element on this line. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) are not stored. The heading 3105 is not stored. A package of this fertilizer not exceeding 10 kg is classified in 310510, not here. Customs kilograms are not contained phosphorus pentoxide or contained potassium oxide. The Pink Sheet has no phosphorus-potassium series. The DAP quote stays linked to 310530, the urea quote to 310210, and the potassium chloride quote to 310420, not to this line. Do not add this line to 310590 or to NPK. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310590",
    name: "Other fertilizers",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Residual line of heading 3105. It includes nitrogen-potassium fertilizers and other fertilizers not named in the preceding subheadings, so it is not one product. Not phosphorus-potassium fertilizers (310560), not NPK fertilizers (310520), not NP fertilizers containing nitrates and phosphates (310551), not other NP fertilizers (310559), not monoammonium phosphate and mixtures of MAP with DAP (310540), and not diammonium phosphate (310530). Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg (310510) are not stored. The heading 3105 is not stored. A small package of a named fertilizer is classified in 310510, not here. Customs kilograms are not contained nitrogen, contained phosphorus pentoxide, or contained potassium oxide. The Pink Sheet has no series for this residual line. The DAP, urea, and potassium chloride quotes are not this line's price. Do not add this line to 310560 or to NPK. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310221",
    name: "Ammonium sulphate",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Ammonium sulphate. Not urea (310210), not ammonium nitrate (310230), not the other nitrogenous fertilizers in heading 3102, and not NPK fertilizers (310520). Double salts and mixtures of ammonium sulphate and ammonium nitrate (310229) are not stored. The heading 3102 is not stored. Customs kilograms are not contained nitrogen or contained sulfur. The Pink Sheet has no ammonium-sulphate series. The urea quote is linked to 310210, not to this line. Do not add this line to urea, to ammonium nitrate, or to NPK. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310230",
    name: "Ammonium nitrate",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Ammonium nitrate, whether or not in aqueous solution. Not urea (310210), not ammonium sulphate (310221), not the other nitrogenous fertilizers in heading 3102, and not NPK fertilizers (310520). Mixtures of ammonium nitrate with calcium carbonate (310240), mixtures of urea and ammonium nitrate (310280), and the other heading 3102 lines are not stored. The heading 3102 is not stored. Customs kilograms are not contained nitrogen. The Pink Sheet has no ammonium-nitrate series. The urea quote is linked to 310210, not to this line. Do not add this line to urea, to ammonium sulphate, or to NPK. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "310430",
    name: "Potassium sulphate",
    category: "Fertilizers",
    parentHs: null,
    level: "subheading",
    note: "Potassium sulphate. Not potassium chloride (310420), not other potassic fertilizers (310490), not phosphorus-potassium fertilizers (310560), and not NPK fertilizers (310520). Other potassic fertilizers and the heading 3104 are not stored. Customs kilograms are not contained potassium oxide. The Pink Sheet has no potassium-sulphate series. The potassium chloride quote is linked to 310420, not to this line. Do not add this line to potassium chloride, to phosphorus-potassium fertilizers, or to NPK. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "1005",
    name: "Maize",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "HS heading for maize (corn). Not wheat (1001) or rice (1006). A heading total is not a grade-specific supply figure.",
  },
  {
    hsCode: "1202",
    name: "Groundnuts",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "Groundnuts, not roasted or otherwise cooked, whether or not shelled. Not crude groundnut oil (150810), not other groundnut oil (150890), and not groundnut oilcake (2305). Do not add this heading to sesame (120740) or to those crush lines.",
  },
  {
    hsCode: "1701",
    name: "Cane or beet sugar",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "Solid cane or beet sugar and chemically pure sucrose. Not other sugars (1702) and not molasses (1703).",
  },
  {
    hsCode: "4001",
    name: "Natural rubber",
    category: "Agricultural raw materials",
    parentHs: null,
    level: "heading",
    note: "Natural rubber and similar natural gums in primary forms. Not synthetic rubber (4002). TSR20 and RSS3 are separate price benchmarks for this heading, not extra trade lines to add.",
  },
  {
    hsCode: "2709",
    name: "Crude petroleum",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Petroleum oils and oils from bituminous minerals, crude. Not light petroleum oils (271012), not other petroleum oils (271019), not biodiesel blends (271020), not coal (2701), and not liquefied natural gas (271111), propane (271112), butanes (271113), or gaseous natural gas (271121). The heading 2710 is not stored. Do not add this heading to either refined line.",
  },
  {
    hsCode: "271111",
    name: "Liquefied natural gas",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Liquefied natural gas. Not gaseous natural gas (271121), not propane (271112), not butanes (271113), not other liquefied petroleum gases (271119), not crude petroleum (2709), not light petroleum oils (271012), and not other petroleum oils (271019). Customs weight in kilograms is not energy content in million British thermal units. The Japan LNG quote is not this line's bilateral unit value. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "271112",
    name: "Propane, liquefied",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Liquefied propane. Not liquefied natural gas (271111), not butanes (271113), and not other liquefied petroleum gases (271119). The Pink Sheet has no propane series. Do not add this line to LNG.",
  },
  {
    hsCode: "271113",
    name: "Butanes, liquefied",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Liquefied butanes. Not propane (271112) and not liquefied natural gas (271111). The Pink Sheet has no butane series. Do not add this line to propane or LNG.",
  },
  {
    hsCode: "271121",
    name: "Natural gas, gaseous",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Natural gas in the gaseous state. Not liquefied natural gas (271111) and not other gaseous hydrocarbons (271129). A gaseous declaration is not an LNG cargo. The Japan LNG quote is not this line.",
  },
  {
    hsCode: "2701",
    name: "Coal",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Coal, briquettes, ovoids, and similar solid fuels made from coal. Not crude petroleum (2709) and not coke (2704).",
  },
  {
    hsCode: "2601",
    name: "Iron ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Iron ores and concentrates, including roasted iron pyrites. Not steel. The Pink Sheet iron-ore quote is dollars per dry metric ton of 62% Fe fines, not this heading's bilateral unit value.",
  },
  {
    hsCode: "2603",
    name: "Copper ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Copper ores and concentrates. Not unrefined copper and copper anodes (740200), not refined copper cathodes (740311), not copper waste and scrap (740400), and not the LME copper cathode quote.",
  },
  {
    hsCode: "740311",
    name: "Copper cathodes",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Cathodes and sections of cathodes of refined copper. Not copper ores (2603), not unrefined copper and copper anodes (740200), not copper waste and scrap (740400), not wire bars (740312), and not other unwrought copper. The LME quote also covers wire bar and is not this line's bilateral unit value.",
  },
  {
    hsCode: "740400",
    name: "Copper waste and scrap",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Copper waste and scrap. Not copper ores and concentrates (2603), not unrefined copper and copper anodes (740200), not refined copper cathodes (740311), and not copper wire bars (740312). The heading 7404 is not stored. Customs weight is not contained copper. The Pink Sheet copper quote is LME grade A cathodes and wire bar, linked to 740311, so it is not this line's price. Do not add this line to 2603, 740200, or 740311. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "740200",
    name: "Unrefined copper and copper anodes",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Unrefined copper and copper anodes for electrolytic refining. One customs line covers both, so it is not pure blister copper and not pure anodes. Not copper ores and concentrates (2603), not refined copper cathodes (740311), not copper wire bars (740312), not billets (740313), not other refined unwrought copper (740319), and not copper waste and scrap (740400). The heading 7402 is not stored as a separate code. Customs weight is not contained copper. The Pink Sheet copper quote is LME grade A cathodes and wire bar, linked to 740311, so it is not this line's price. Do not add this line to 2603, 740311, or 740400. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "710812",
    name: "Gold, unwrought",
    category: "Precious metals",
    parentHs: null,
    level: "subheading",
    note: "Non-monetary gold in other unwrought forms. Not powder (710811), not semi-manufactured gold (710813), and not monetary gold (710820).",
  },
  {
    hsCode: "710813",
    name: "Gold, semi-manufactured",
    category: "Precious metals",
    parentHs: null,
    level: "subheading",
    note: "Non-monetary gold in other semi-manufactured forms. Not unwrought gold (710812). Ghana's export statement is not the partner's import statement.",
  },
  {
    hsCode: "711011",
    name: "Platinum, unwrought",
    category: "Precious metals",
    parentHs: null,
    level: "subheading",
    note: "Platinum, unwrought or in powder form. Not semi-manufactured platinum (711019), not palladium (711021), and not gold.",
  },
  {
    hsCode: "711019",
    name: "Platinum, semi-manufactured",
    category: "Precious metals",
    parentHs: null,
    level: "subheading",
    note: "Platinum in other semi-manufactured forms. Not unwrought platinum (711011) and not gold.",
  },
  {
    hsCode: "710691",
    name: "Silver, unwrought",
    category: "Precious metals",
    parentHs: null,
    level: "subheading",
    note: "Unwrought silver, including silver plated with gold or platinum. Not semi-manufactured silver (710692) and not gold.",
  },
  {
    hsCode: "4403",
    name: "Wood in the rough",
    category: "Forestry",
    parentHs: null,
    level: "heading",
    note: "Logs, whether or not stripped of bark or sapwood, or roughly squared. Not sawnwood (4407), fuel wood (4401), charcoal (4402), veneer (4408), or plywood (4412). A reported volume in cubic meters is not the net weight in kilograms.",
  },
  {
    hsCode: "4407",
    name: "Sawnwood",
    category: "Forestry",
    parentHs: null,
    level: "heading",
    note: "Wood sawn or chipped lengthwise, of a thickness exceeding 6 mm. Not wood in the rough (4403) and not plywood (4412). Do not add this heading to logs.",
  },
  {
    hsCode: "2606",
    name: "Aluminum ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Bauxite and other aluminum ores and concentrates. Not alumina (281820), not unwrought aluminum (760110 or 760120), and not the LME aluminum quote.",
  },
  {
    hsCode: "760110",
    name: "Aluminum, unwrought, not alloyed",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Unwrought aluminum, not alloyed. Not aluminum alloys (760120), not bauxite (2606), and not scrap (7602). The LME quote is this grade and is not a bilateral unit value.",
  },
  {
    hsCode: "760120",
    name: "Aluminum alloys, unwrought",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Unwrought aluminum alloys. Not unalloyed aluminum (760110) and not bauxite (2606). The LME unalloyed quote is not this line.",
  },
  {
    hsCode: "2602",
    name: "Manganese ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Manganese ores and concentrates. Not ferro-manganese (7202), not manganese oxides (2820), and not chromium or cobalt ore. Customs weight is not contained manganese. The Pink Sheet has no manganese series. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "2610",
    name: "Chromium ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Chromium ores and concentrates. Not ferro-chromium (7202) and not chromium oxides (2819). Customs weight is not contained chromium. The Pink Sheet has no chromium series. Do not add this heading to manganese ore.",
  },
  {
    hsCode: "2605",
    name: "Cobalt ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Cobalt ores and concentrates. Not cobalt oxides and hydroxides (282200) and not unwrought cobalt, mattes, or powders (810520). Customs weight is not contained cobalt. The Pink Sheet has no cobalt series.",
  },
  {
    hsCode: "282200",
    name: "Cobalt oxides and hydroxides",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Cobalt oxides and hydroxides, and commercial cobalt oxides. Not cobalt ore (2605) and not unwrought cobalt, mattes, or powders (810520). The weight is the oxide or hydroxide weight, not contained metal. The DRC export statement is not China's import statement.",
  },
  {
    hsCode: "810520",
    name: "Cobalt, unwrought, mattes, and powders",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Cobalt mattes and other intermediate products of cobalt metallurgy, unwrought cobalt, and powders. Not scrap (810530), not oxides and hydroxides (282200), and not ore (2605). China's import classification is not the exporter's classification.",
  },
  {
    hsCode: "2604",
    name: "Nickel ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Nickel ores and concentrates. Not unwrought unalloyed nickel (750210), not nickel mattes (750110), not nickel oxide sinters (750120), not ferronickel (720260), and not nickel alloys (750220). Customs weight is not contained nickel. The LME nickel quote is not this heading. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "750210",
    name: "Nickel, unwrought, not alloyed",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Unwrought nickel, not alloyed. Not nickel ore (2604), not nickel alloys (750220), not ferronickel (720260), and not scrap (7503). The LME quote is cathodes of at least 99.8% purity and is not a bilateral unit value.",
  },
  {
    hsCode: "2609",
    name: "Tin ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Tin ores and concentrates. Not unwrought unalloyed tin (800110) and not tin alloys (800120). Customs weight is not contained tin. The LME tin quote is not this heading. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "800110",
    name: "Tin, unwrought, not alloyed",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Unwrought tin, not alloyed. Not tin ore (2609), not tin alloys (800120), and not scrap (8002). The LME quote is refined tin of 99.85% purity and is not a bilateral unit value.",
  },
  {
    hsCode: "2608",
    name: "Zinc ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Zinc ores and concentrates. Not unwrought zinc of at least 99.99% (790111), not unwrought zinc under 99.99% (790112), and not zinc alloys (790120). Customs weight is not contained zinc. The LME zinc quote is not this heading. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "790111",
    name: "Zinc, unwrought, at least 99.99%",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Unwrought zinc, not alloyed, containing by weight 99.99% or more of zinc. Not zinc ore (2608), not unwrought zinc under 99.99% (790112), not zinc alloys (790120), and not scrap (7902). The Pink Sheet floor is 99.95%, so the quote is broader than this line, and it is not a bilateral unit value.",
  },
  {
    hsCode: "2607",
    name: "Lead ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Lead ores and concentrates. Not refined unwrought lead (780110) and not other unwrought lead (780191, 780199). Customs weight is not contained lead. The LME lead quote is not this heading. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "780110",
    name: "Lead, unwrought, refined",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Unwrought refined lead. Not lead ore (2607), not unwrought lead with antimony as the principal other element (780191), not other unwrought lead (780199), and not scrap (7802). The LME quote is refined lead of 99.97% purity and is not a bilateral unit value.",
  },
  {
    hsCode: "710210",
    name: "Diamonds, unsorted",
    category: "Precious stones",
    parentHs: null,
    level: "subheading",
    note: "Diamonds, unsorted. Not industrial unworked diamonds (710221), not non-industrial unworked diamonds (710231), and not non-industrial worked diamonds (710239). Worked industrial diamonds (710229), synthetic diamonds (710421, 710429), and diamond powder (710510) are not stored. Quantity is carats, not kilograms. The Pink Sheet has no diamond series. Do not add this line to gold. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "710221",
    name: "Diamonds, industrial, unworked",
    category: "Precious stones",
    parentHs: null,
    level: "subheading",
    note: "Industrial diamonds, unworked or simply sawn, cleaved or bruted. Not unsorted diamonds (710210), not non-industrial unworked diamonds (710231), and not worked industrial diamonds (710229). Quantity is carats, not kilograms. The Pink Sheet has no diamond series. Do not add this line to a gem-diamond line.",
  },
  {
    hsCode: "710231",
    name: "Diamonds, non-industrial, unworked",
    category: "Precious stones",
    parentHs: null,
    level: "subheading",
    note: "Non-industrial diamonds, unworked or simply sawn, cleaved or bruted. Not unsorted diamonds (710210), not industrial unworked diamonds (710221), and not non-industrial worked diamonds (710239). Quantity is carats, not kilograms. The Pink Sheet has no diamond series. Do not add this line to gold or to a worked-diamond line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "710239",
    name: "Diamonds, non-industrial, worked",
    category: "Precious stones",
    parentHs: null,
    level: "subheading",
    note: "Non-industrial diamonds, other than unworked or simply sawn, cleaved or bruted. Not non-industrial unworked diamonds (710231) and not unsorted diamonds (710210). Quantity is carats, not kilograms. The Pink Sheet has no diamond series. Do not add this line to a rough-diamond line or to gold.",
  },
  {
    hsCode: "2504",
    name: "Natural graphite",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Natural graphite in powder, flakes, or other forms. Not synthetic graphite (3801). Customs weight is not contained carbon. Not titanium ores (2614), zirconium ores (261510), or the niobium, tantalum, and vanadium ore line (261590). The Pink Sheet has no graphite series. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "2614",
    name: "Titanium ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "heading",
    note: "Titanium ores and concentrates, including ilmenite and rutile. Not zirconium ores (261510) and not the residual niobium, tantalum, and vanadium ore line (261590). Not titanium oxides (2823), titanium dioxide pigment (320611), or unwrought titanium (8108). Customs weight is not contained titanium. The Pink Sheet has no titanium series. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "261510",
    name: "Zirconium ores and concentrates",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Zirconium ores and concentrates, including zircon. Not titanium ores (2614) and not the residual niobium, tantalum, and vanadium ore line (261590). Customs weight is not contained zirconium. The Pink Sheet has no zirconium series. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "261590",
    name: "Niobium, tantalum, or vanadium ores",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Residual customs line for niobium, tantalum, and vanadium ores and concentrates. One row can mix those metals, so it is not pure tantalum and not pure vanadium. Not zirconium ores (261510), not titanium ores (2614), and not ferro-alloys (7202). Customs weight is not contained metal. The Pink Sheet has no series for this line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "240110",
    name: "Tobacco, not stemmed or stripped",
    category: "Agricultural raw materials",
    parentHs: null,
    level: "subheading",
    note: "Unmanufactured tobacco, not stemmed or stripped. Not stemmed or stripped tobacco (240120), not tobacco refuse (240130), and not cigars, cigarettes, or other manufactured tobacco (2402, 2403). The Pink Sheet quote is a US import unit value for unmanufactured tobacco, not this line's bilateral unit value. Do not add this line to 240120. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "240120",
    name: "Tobacco, stemmed or stripped",
    category: "Agricultural raw materials",
    parentHs: null,
    level: "subheading",
    note: "Unmanufactured tobacco, partly or wholly stemmed or stripped. Not unstemmed tobacco (240110), not tobacco refuse (240130), and not cigars, cigarettes, or other manufactured tobacco (2402, 2403). The Pink Sheet quote is a US import unit value for unmanufactured tobacco, not this line's bilateral unit value. Do not add this line to 240110. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "1201",
    name: "Soybeans",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "Soya beans, whether or not broken. This extract stores heading 1201, which covers seed (120110) and other beans (120190) when the reporter files the heading. The subheadings are not stored separately. Not crude soybean oil (150710), not other soybean oil (150790), and not soybean oilcake (2304). The Pink Sheet quote is a US Gulf or Rotterdam benchmark, not a bilateral unit value. Do not add this line to the oil or the meal. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "150710",
    name: "Soybean oil, crude",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Crude soybean oil, whether or not degummed. Not other soybean oil (150790), not soybeans (1201), and not soybean oilcake (2304). Not crude groundnut oil (150810), not other groundnut oil (150890), and not palm oil (1511). The Pink Sheet quote is crude degummed soybean oil, not a bilateral unit value and not a price for 150790. Do not add this line to 150790. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "150790",
    name: "Soybean oil, other",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Soybean oil and its fractions other than crude. Not crude soybean oil (150710), not soybeans (1201), and not soybean oilcake (2304). The Pink Sheet crude-oil quote is not this line's price. Do not add this line to 150710. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "2304",
    name: "Soybean oilcake",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "Oilcake and other solid residues from extracting soybean oil, whether or not ground or in pellets. Not soybeans (1201) and not soybean oil (150710 or 150790). Customs weight is not contained protein. The Pink Sheet quote is one published meal grade, not a bilateral unit value. Do not add this line to the beans or the oil. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "151311",
    name: "Coconut oil, crude",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Crude coconut (copra) oil. Not other coconut oil (151319), not palm kernel or babassu oil (151321 or 151329), and not palm oil (1511). Not soybean oil and not groundnut oil (150810 or 150890). The Pink Sheet coconut-oil quote is CFR Europe from January 2025 and is not labeled crude, so it is not this line's price. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "151319",
    name: "Coconut oil, other",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Coconut (copra) oil and its fractions other than crude. Not crude coconut oil (151311), not palm kernel or babassu oil (151321 or 151329), and not palm oil (1511). The Pink Sheet coconut-oil quote is not this line's price. Do not add this line to 151311. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "151321",
    name: "Palm kernel or babassu oil, crude",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Crude palm kernel or babassu oil. One customs line covers both oils, so it is not pure palm kernel and not pure babassu. Not other palm kernel or babassu oil (151329), not coconut oil (151311 or 151319), and not palm oil (1511). The Pink Sheet palm-kernel quote is a Malaysia or Indonesia benchmark and excludes babassu. From November 2024 it is not labeled crude, so it is not this line's price. Do not add this line to 151329 or to palm oil. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "151329",
    name: "Palm kernel or babassu oil, other",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Palm kernel or babassu oil and its fractions other than crude. One customs line covers both oils. Not crude palm kernel or babassu oil (151321), not coconut oil, and not palm oil (1511). The Pink Sheet palm-kernel quote is not this line's price. Do not add this line to 151321. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "150810",
    name: "Groundnut oil, crude",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Crude groundnut oil and its fractions. Not other groundnut oil (150890), not groundnut oilcake (2305), and not groundnuts (1202). Not soybean oil (150710 or 150790) and not palm oil (1511). The heading 1508 is not stored. The Pink Sheet groundnut-oil quote is US crude only through November 2020, so later months are not this line's price, and the series is not linked here. Do not add this line to 150890. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "150890",
    name: "Groundnut oil, other",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Groundnut oil and its fractions other than crude. Not crude groundnut oil (150810), not groundnut oilcake (2305), and not groundnuts (1202). The Pink Sheet quote is refined from December 2020 and crude before that, so it is not linked to this line. Do not add this line to 150810. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "2305",
    name: "Groundnut oilcake",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "Oilcake and other solid residues from extracting groundnut oil, whether or not ground or in pellets. Not groundnuts (1202), not crude groundnut oil (150810), and not other groundnut oil (150890). Not soybean oilcake (2304). Customs weight is not contained protein. The Pink Sheet has no groundnut-oilcake series. Do not add this line to the nuts or the oil. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "020130",
    name: "Bovine meat, boneless, fresh or chilled",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Fresh or chilled boneless meat of bovine animals, including buffalo. Not frozen boneless bovine meat (020230), not fresh bone-in bovine meat (020120), and not bovine offal (0206). Not chicken (020712 or 020714). The heading 0201 is not stored. The Pink Sheet beef quote is a United States import price for chemical-lean manufacturing beef, and the specification changes, so it is not linked to this line. Do not add this line to 020230. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "020230",
    name: "Bovine meat, boneless, frozen",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Frozen boneless meat of bovine animals, including buffalo. Not fresh or chilled boneless bovine meat (020130), not frozen bone-in bovine meat (020220), and not bovine offal (0206). Not chicken. The heading 0202 is not stored. The Pink Sheet beef quote is not this line's price. Do not add this line to 020130. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "020712",
    name: "Chickens, whole, frozen",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Frozen meat of fowls of the species Gallus domesticus, not cut in pieces. The customs line can include edible offal presented with the uncut bird. Not frozen chicken cuts and offal (020714), not fresh whole chickens (020711), and not turkey, duck, or goose. Not bovine meat. The heading 0207 is not stored. The Pink Sheet chicken quote is a US whole-bird price through August 2021 and a Brazil frozen-chicken wholesale price from September 2021, so it is not linked to this line. Do not add this line to 020714. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "020714",
    name: "Chicken cuts and offal, frozen",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Frozen cuts and edible offal of fowls of the species Gallus domesticus. One customs line covers both cuts and offal. Not whole frozen chickens (020712) and not fresh chicken cuts (020713). Not turkey, duck, or goose, and not bovine meat. The Pink Sheet chicken quote is not this line's price. Do not add this line to 020712. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "020410",
    name: "Lamb carcasses, fresh or chilled",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Carcasses and half-carcasses of lamb, fresh or chilled. Lamb here is a young sheep. Not fresh or chilled carcasses of other sheep (020421), not frozen lamb carcasses (020430), and not bone-in cuts (020422 or 020442). Not goat meat (020450), not bovine meat, and not chicken. The heading 0204 is not stored. The Pink Sheet lamb quote changes specification, so it is not linked to this line. Do not add this line to 020421 or to 020450. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "020421",
    name: "Sheep carcasses, fresh or chilled",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Carcasses and half-carcasses of sheep, fresh or chilled, other than lamb. Not fresh or chilled lamb carcasses (020410), not frozen sheep carcasses (020441), and not cuts. Not goat meat (020450). The heading 0204 is not stored. The Pink Sheet lamb quote is not this line's price. Do not add this line to 020410. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "020442",
    name: "Sheep cuts, bone-in, frozen",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Frozen bone-in cuts of sheep, other than frozen carcasses and half-carcasses. The customs line covers lamb cuts as well as cuts of other sheep. Not frozen boneless sheep meat (020443), not fresh or chilled bone-in cuts (020422), and not carcasses (020410, 020421, 020430, or 020441). Not goat meat (020450). The Pink Sheet lamb quote is New Zealand frozen cuts only from January 2020, and a United States leg cut before that, so it is not linked to this line. Do not add this line to 020410 or 020421. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "020450",
    name: "Goat meat",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Meat of goats, fresh, chilled, or frozen. One customs line covers all three. Not meat of sheep or lamb (020410, 020421, or 020442) and not live goats (010420). The heading 0204 is not stored. The Pink Sheet has no goat-meat series. The lamb quote is not this line's price. Do not add this line to a sheep line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "010229",
    name: "Cattle, live, other than pure-bred",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Live cattle other than pure-bred breeding animals. Not pure-bred breeding cattle (010221), not live buffalo (010231 or 010239), and not bovine meat (020130 or 020230). The heading 0102 is not stored. Quantity, when reported, is a number of animals and is not the net weight in kilograms. The Pink Sheet has no live-cattle series. The beef quote is a meat price, so it is not linked to this line. Do not add this line to live sheep (010410) or live goats (010420). An export statement is not the partner's import statement.",
  },
  {
    hsCode: "010410",
    name: "Sheep, live",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Live sheep, including lambs. Not live goats (010420), not live cattle (010229), and not sheep or lamb meat (020410, 020421, or 020442). The heading 0104 is not stored. Quantity, when reported, is a number of animals and is not the net weight in kilograms. The Pink Sheet has no live-sheep series. The lamb quote is a meat price, so it is not linked to this line. Do not add this line to 010420 or to a meat line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "010420",
    name: "Goats, live",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Live goats. Not live sheep (010410), not live cattle (010229), and not goat meat (020450). The heading 0104 is not stored. Quantity, when reported, is a number of animals and is not the net weight in kilograms. The Pink Sheet has no goat series and no live-animal series. The lamb quote is not this line's price. Do not add this line to 010410 or to 020450. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "230120",
    name: "Fish, crustacean, or mollusc meal",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Flours, meals, and pellets of fish, crustaceans, molluscs, or other aquatic invertebrates, unfit for human consumption. One customs line covers all of those, so it is not pure fish meal. Not meat meal (230110) and not fishery products fit for human consumption in chapter 03. Not fish-liver oils (150410) and not other fish oil (150420). The heading 2301 is not stored. Customs weight is not contained protein. The Pink Sheet fish-meal quote is a European 64 percent protein grade and the specification changes, so it is not linked to this line. Do not add this line to chapter 03 or to a fish-oil line. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "150420",
    name: "Fish oil, other than liver oil",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Fats and oils and their fractions, of fish, other than liver oils. Not fish-liver oils (150410) and not fats and oils of marine mammals (150430). Not fish meal (230120) and not chapter 03. The heading 1504 is not stored. The Pink Sheet has no fish-oil series. The fish-meal quote is not this line's price. Do not add this line to 150410 or to 230120. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "150410",
    name: "Fish-liver oils",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Fish-liver oils and their fractions. Not other fish oil (150420) and not fats and oils of marine mammals (150430). Not fish meal (230120) and not chapter 03. The heading 1504 is not stored. The Pink Sheet has no fish-liver-oil series. The fish-meal quote is not this line's price. Do not add this line to 150420. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "030616",
    name: "Cold-water shrimps and prawns, frozen",
    category: "Food & agriculture",
    parentHs: "03",
    level: "subheading",
    note: "Frozen cold-water shrimps and prawns (Pandalus spp. and Crangon crangon). Not other frozen shrimps and prawns (030617), not live or fresh cold-water shrimps (030635), and not prepared shrimp (160521 or 160529). Already inside chapter 03 when both rows exist. The heading 0306 is not stored. The Pink Sheet column is labeled Shrimps, Mexican, and the description is US brown shrimp in frozen blocks, so the quote is not this cold-water line. Do not add this line to 030617 or to the chapter. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "030617",
    name: "Shrimps and prawns, frozen, other",
    category: "Food & agriculture",
    parentHs: "03",
    level: "subheading",
    note: "Frozen shrimps and prawns other than cold-water shrimps and prawns. Not frozen cold-water shrimps (030616), not live, fresh, or chilled shrimps (030636), and not prepared shrimp (160521 or 160529). Already inside chapter 03 when both rows exist. The heading 0306 is not stored. The Pink Sheet column is labeled Shrimps, Mexican. The description is US brown shrimp, shell-on, headless, in frozen blocks, 26 to 30 count per pound, wholesale in the United States from 2004. That is one form inside this line, and the column name does not match the description, so the quote is not linked here. Do not add this line to 030616 or to the chapter. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "160521",
    name: "Shrimps and prawns, prepared, not airtight",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Shrimps and prawns, prepared or preserved, not in airtight containers. Not the airtight line (160529) and not frozen shrimp (030616 or 030617). Not inside chapter 03. The heading 1605 is not stored. The Pink Sheet shrimp quote is frozen blocks, not a prepared product, so it is not this line's price. Do not add this line to 030617. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "160529",
    name: "Shrimps and prawns, prepared, airtight",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Shrimps and prawns, prepared or preserved, in airtight containers. Not the other prepared line (160521) and not frozen shrimp (030616 or 030617). Not inside chapter 03. The heading 1605 is not stored. The Pink Sheet quote is not this line's price. Do not add this line to 160521. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "151211",
    name: "Sunflower-seed or safflower oil, crude",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Crude sunflower-seed or safflower oil and its fractions. One customs line covers both oils, so it is not pure sunflower and not pure safflower. Not other sunflower-seed or safflower oil (151219), not cotton-seed oil (151221 or 151229), and not soybean, palm, coconut, palm-kernel, or groundnut oil. The heading 1512 is not stored. The Pink Sheet sunflower-oil quote excludes safflower. Through August 2020 it is European crude, f.o.b. Rotterdam. September 2020 through October 2024 is Dutch crude, f.o.b. Rotterdam. From November 2024 it is an EU cash quote, f.o.b. Rotterdam, and is not labeled crude, so it is not linked to this line. Do not add this line to 151219. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "151219",
    name: "Sunflower-seed or safflower oil, other",
    category: "Food & agriculture",
    parentHs: null,
    level: "subheading",
    note: "Sunflower-seed or safflower oil and its fractions other than crude. One customs line covers both oils, so it is not pure sunflower and not pure safflower. Not crude sunflower-seed or safflower oil (151211) and not cotton-seed oil (151221 or 151229). The heading 1512 is not stored. The Pink Sheet sunflower-oil quote is not this line's price. Do not add this line to 151211. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "271012",
    name: "Light petroleum oils",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Light petroleum oils and preparations, of which at least 90 percent by volume distils at 210°C. The line includes motor gasoline and other light oils. Not other petroleum oils (271019), not biodiesel blends (271020), and not crude petroleum (2709). Not liquefied natural gas, propane, butanes, or gaseous natural gas. The heading 2710 is not stored. Customs kilograms are not barrels. The Pink Sheet has no refined-petroleum series. Brent and Dubai are crude quotes, so they are not this line's price. Do not add this line to 271019 or to 2709. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "271019",
    name: "Other petroleum oils",
    category: "Minerals & energy",
    parentHs: null,
    level: "subheading",
    note: "Petroleum oils and preparations other than light oils. One customs line covers gas oil, diesel, fuel oil, kerosene, jet fuel, and lubricating oils, so it is not any one of those products. Not light petroleum oils (271012), not biodiesel blends (271020), and not crude petroleum (2709). The heading 2710 is not stored. Customs kilograms are not barrels. The Pink Sheet has no refined-petroleum series. Brent and Dubai are crude quotes, so they are not this line's price. Do not add this line to 271012 or to 2709. An export statement is not the partner's import statement.",
  },
  {
    hsCode: "1101",
    name: "Wheat or meslin flour",
    category: "Food & agriculture",
    parentHs: null,
    level: "heading",
    note: "Flour of wheat or meslin. The line includes meslin, so it is not pure wheat flour. Not wheat and meslin grain (1001), not cereal flours other than wheat or meslin (1102), not groats, meal, and pellets (1103), and not mixes and doughs (1901). The US soft red winter and hard red winter quotes are grain prices linked to 1001, not to this heading. Do not add this heading to 1001. An export statement is not the partner's import statement.",
  },
];

export const PRICE_SERIES = [
  {
    code: "cocoa",
    name: "Cocoa",
    unit: "USD/kg",
    header: "Cocoa",
    relatedHs: "180100",
    category: "Food & agriculture",
    note: "ICCO daily price, average of the first three New York and London positions. Cocoa beans, not paste, butter, or powder, and not a bilateral unit value.",
  },
  {
    code: "coffee-arabica",
    name: "Coffee, Arabica",
    unit: "USD/kg",
    header: "Coffee, Arabica",
    relatedHs: "0901",
    category: "Food & agriculture",
    note: "ICO other mild Arabicas, average New York and Bremen/Hamburg, ex-dock. One quote inside HS 0901, not a bilateral unit value.",
  },
  {
    code: "coffee-robusta",
    name: "Coffee, Robusta",
    unit: "USD/kg",
    header: "Coffee, Robusta",
    relatedHs: "0901",
    category: "Food & agriculture",
    note: "ICO Robustas, average New York and Le Havre/Marseilles, ex-dock. One quote inside HS 0901, not a bilateral unit value.",
  },
  {
    code: "tea-avg",
    name: "Tea, average of 3 auctions",
    unit: "USD/kg",
    header: "Tea, avg 3 auctions",
    relatedHs: "0902",
    category: "Food & agriculture",
    note: "Arithmetic average of the Kolkata, Colombo, and Mombasa/Nairobi quotations. Not a bilateral unit value.",
  },
  {
    code: "tea-colombo",
    name: "Tea, Colombo auctions",
    unit: "USD/kg",
    header: "Tea, Colombo",
    relatedHs: "0902",
    category: "Food & agriculture",
    note: "Sri Lankan origin, all tea, arithmetic average of weekly quotes. Not a bilateral unit value.",
  },
  {
    code: "tea-kolkata",
    name: "Tea, Kolkata auctions",
    unit: "USD/kg",
    header: "Tea, Kolkata",
    relatedHs: "0902",
    category: "Food & agriculture",
    note: "Kolkata leaf auctions, including excise duty. Not a bilateral unit value.",
  },
  {
    code: "tea-mombasa",
    name: "Tea, Mombasa auctions",
    unit: "USD/kg",
    header: "Tea, Mombasa",
    relatedHs: "0902",
    category: "Food & agriculture",
    note: "Mombasa/Nairobi auctions, African origin, all tea. Context for the Kenya tea corridor, not the Pakistan import unit value.",
  },
  {
    code: "palm-oil",
    name: "Palm oil",
    unit: "USD/mt",
    header: "Palm oil",
    relatedHs: "1511",
    category: "Food & agriculture",
    note: "World Bank palm oil series. The specification changes over time; from January 2026 it is RBD, average export price FOB. Not palm kernel oil, not coconut oil, and not a bilateral unit value.",
  },
  {
    code: "rice-thai-5",
    name: "Rice, Thai 5%",
    unit: "USD/mt",
    header: "Rice, Thai 5%",
    relatedHs: "1006",
    category: "Food & agriculture",
    note: "Thai 5% broken milled white rice, indicative export price, FOB Bangkok. Not Senegal's import unit value.",
  },
  {
    code: "rice-thai-25",
    name: "Rice, Thai 25%",
    unit: "USD/mt",
    header: "Rice, Thai 25%",
    relatedHs: "1006",
    category: "Food & agriculture",
    note: "Thai 25% broken milled rice, FOB Bangkok. Not additive with the other rice quotes.",
  },
  {
    code: "rice-thai-a1",
    name: "Rice, Thai A.1",
    unit: "USD/mt",
    header: "Rice, Thai A.1",
    relatedHs: "1006",
    category: "Food & agriculture",
    note: "Thai 100% broken A.1 Super, FOB Bangkok, from 2006. Not additive with the other rice quotes.",
  },
  {
    code: "rice-vietnamese-5",
    name: "Rice, Vietnamese 5%",
    unit: "USD/mt",
    header: "Rice, Viet Namese 5%",
    relatedHs: "1006",
    category: "Food & agriculture",
    note: "Vietnamese 5% broken milled rice, minimum export price, FOB Hanoi. Not additive with the Thai quotes.",
  },
  {
    code: "wheat-us-srw",
    name: "Wheat, US SRW",
    unit: "USD/mt",
    header: "Wheat, US SRW",
    relatedHs: "1001",
    category: "Food & agriculture",
    note: "US No. 2 soft red winter wheat, export price delivered at the US Gulf. Grain, linked to wheat and meslin (1001), not to wheat or meslin flour (1101). Not Egypt's or Algeria's import unit value, and not additive with hard red winter wheat.",
  },
  {
    code: "wheat-us-hrw",
    name: "Wheat, US HRW",
    unit: "USD/mt",
    header: "Wheat, US HRW",
    relatedHs: "1001",
    category: "Food & agriculture",
    note: "US No. 2 hard red winter wheat, Gulf export price. Grain, linked to wheat and meslin (1001), not to wheat or meslin flour (1101). Not additive with soft red winter wheat.",
  },
  {
    code: "orange",
    name: "Orange",
    unit: "USD/kg",
    header: "Orange",
    relatedHs: "080510",
    category: "Food & agriculture",
    note: "Mediterranean navel oranges, EU indicative import price, CIF Paris. Not South Africa's export unit value.",
  },
  {
    code: "cotton-a-index",
    name: "Cotton, A Index",
    unit: "USD/kg",
    header: "Cotton, A Index",
    relatedHs: "5201",
    category: "Apparel & textiles",
    note: "Cotlook A Index, middling 1-3/32 inch, Far East C/F from 2006. Not a bilateral unit value and not an apparel price.",
  },
  {
    code: "phosphate-rock",
    name: "Phosphate rock",
    unit: "USD/mt",
    header: "Phosphate rock",
    relatedHs: "2510",
    category: "Fertilizers",
    note: "Phosphate rock, f.o.b. North Africa. One published grade, not the unit value of HS 2510, not phosphoric acid (280920), and not additive with DAP, TSP, urea, or potassium chloride.",
  },
  {
    code: "dap",
    name: "Diammonium phosphate",
    unit: "USD/mt",
    header: "DAP",
    relatedHs: "310530",
    category: "Fertilizers",
    note: "Diammonium phosphate, spot, f.o.b. US Gulf. Not the unit value of HS 310530. Not phosphoric acid (280920). Not a price for monoammonium phosphate and mixtures of MAP with DAP (310540). Not a price for NPK fertilizers (310520). Not additive with TSP, phosphate rock, urea, or potassium chloride.",
  },
  {
    code: "tsp",
    name: "Triple superphosphate",
    unit: "USD/mt",
    header: "TSP",
    relatedHs: "310311",
    category: "Fertilizers",
    note: "Triple superphosphate, spot, import US Gulf. Not the unit value of HS 310311. Not phosphoric acid (280920). Not additive with DAP.",
  },
  {
    code: "urea",
    name: "Urea",
    unit: "USD/mt",
    header: "Urea",
    relatedHs: "310210",
    category: "Fertilizers",
    note: "Urea prill, spot f.o.b. Middle East from March 2022; previously f.o.b. Black Sea. Not the unit value of HS 310210. Not a price for anhydrous ammonia (281410), ammonia in aqueous solution (281420), or NPK fertilizers (310520).",
  },
  {
    code: "potassium-chloride",
    name: "Potassium chloride",
    unit: "USD/mt",
    header: "Potassium chloride **",
    relatedHs: "310420",
    category: "Fertilizers",
    note: "Muriate of potash. Brazil CFR granular spot from January 2020; previously f.o.b. Vancouver. The Pink Sheet marks the column with a footnote. Not the unit value of HS 310420. Not a price for NPK fertilizers (310520).",
  },
  {
    code: "maize",
    name: "Maize",
    unit: "USD/mt",
    header: "Maize",
    relatedHs: "1005",
    category: "Food & agriculture",
    note: "US No. 2 yellow maize, f.o.b. US Gulf ports. Not the unit value of HS 1005, and not additive with wheat or rice.",
  },
  {
    code: "groundnuts",
    name: "Groundnuts",
    unit: "USD/mt",
    header: "Groundnuts",
    relatedHs: "1202",
    category: "Food & agriculture",
    note: "US 40/50 Runners, CFR Northwest Europe from January 1999. Not the groundnut-oil quote and not the unit value of HS 1202. Not additive with the oil quote.",
  },
  {
    code: "sugar-world",
    name: "Sugar, world",
    unit: "USD/kg",
    header: "Sugar, world",
    relatedHs: "1701",
    category: "Food & agriculture",
    note: "International Sugar Agreement daily price, raw, f.o.b. and stowed at greater Caribbean ports. Not the EU or US sugar quote, and not the unit value of HS 1701.",
  },
  {
    code: "sugar-eu",
    name: "Sugar, EU",
    unit: "USD/kg",
    header: "Sugar, EU",
    relatedHs: "1701",
    category: "Food & agriculture",
    note: "European Union negotiated import price for raw unpackaged sugar from African, Caribbean and Pacific countries, c.i.f. European ports. Not the world or US quote.",
  },
  {
    code: "sugar-us",
    name: "Sugar, US",
    unit: "USD/kg",
    header: "Sugar, US",
    relatedHs: "1701",
    category: "Food & agriculture",
    note: "Nearby futures contract, c.i.f. Not the world or EU sugar quote.",
  },
  {
    code: "rubber-tsr20",
    name: "Rubber, TSR20",
    unit: "USD/kg",
    header: "Rubber, TSR20 **",
    relatedHs: "4001",
    category: "Agricultural raw materials",
    note: "Technically specified rubber, TSR 20, SGX/SICOM nearby futures contract. The Pink Sheet marks the column with a footnote. TSR20 replaces RSS3 in the Other Raw Materials index from 2018. Not the unit value of HS 4001.",
  },
  {
    code: "rubber-rss3",
    name: "Rubber, RSS3",
    unit: "USD/kg",
    header: "Rubber, RSS3",
    relatedHs: "4001",
    category: "Agricultural raw materials",
    note: "RSS3 grade, Singapore nearby contract from 2004. Not TSR20 and not the unit value of HS 4001.",
  },
  {
    code: "crude-brent",
    name: "Crude oil, Brent",
    unit: "USD/bbl",
    header: "Crude oil, Brent",
    relatedHs: "2709",
    category: "Minerals & energy",
    note: "UK Brent 38° API. A benchmark used for many West African crudes, not a bilateral unit value of HS 2709, and not additive with Dubai. The Pink Sheet average and WTI are not stored.",
  },
  {
    code: "crude-dubai",
    name: "Crude oil, Dubai",
    unit: "USD/bbl",
    header: "Crude oil, Dubai",
    relatedHs: "2709",
    category: "Minerals & energy",
    note: "Dubai Fateh 32° API. An Asian marker, not additive with Brent, and not a bilateral unit value of HS 2709.",
  },
  {
    code: "gas-us",
    name: "Natural gas, US",
    unit: "USD/mmbtu",
    header: "Natural gas, US",
    relatedHs: null,
    category: "Minerals & energy",
    note: "Henry Hub, Louisiana, spot price. US dollars per million British thermal units. Not the Europe quote, not the Japan LNG quote, and not a bilateral unit value of HS 271111. Not a price for propane (271112), butanes (271113), or gaseous natural gas (271121).",
  },
  {
    code: "gas-europe",
    name: "Natural gas, Europe",
    unit: "USD/mmbtu",
    header: "Natural gas, Europe",
    relatedHs: null,
    category: "Minerals & energy",
    note: "Netherlands Title Transfer Facility (TTF) from April 2015. From April 2010 through March 2015 the series is an average import border price plus a spot component, including the UK. From June 2000 through March 2010 the price excludes the UK. Not the US or Japan quote, and not a bilateral unit value.",
  },
  {
    code: "lng-japan",
    name: "Liquefied natural gas, Japan",
    unit: "USD/mmbtu",
    header: "Liquefied natural gas, Japan",
    relatedHs: "271111",
    category: "Minerals & energy",
    note: "Japan LNG import price, c.i.f., in US dollars per million British thermal units. The Pink Sheet says the recent two months' averages are estimates. Linked to liquefied natural gas (271111). Not gaseous natural gas (271121), not propane, and not butanes. Not the US or Europe quote, and not a bilateral unit value. The natural gas index is not stored.",
  },
  {
    code: "coal-south-african",
    name: "Coal, South African",
    unit: "USD/mt",
    header: "Coal, South African **",
    relatedHs: "2701",
    category: "Minerals & energy",
    note: "Thermal coal, f.o.b. Richards Bay, NAR 6,000 kcal/kg. The Pink Sheet marks the column with a footnote. Some months in 2022–2024 are World Bank estimates based on similar benchmarks. Australian coal is not stored. Not the unit value of HS 2701.",
  },
  {
    code: "iron-ore",
    name: "Iron ore, cfr spot",
    unit: "USD/dry mt",
    header: "Iron ore, cfr spot",
    relatedHs: "2601",
    category: "Minerals & energy",
    note: "Any-origin fines, 62% Fe, c.f.r. China, from December 2008. The workbook labels the column ($/dmtu), and the description says this spot price is US dollars per dry ton. January 2015 onward is stored as dollars per dry metric ton, not cents per dry metric ton unit and not the unit value of HS 2601.",
  },
  {
    code: "copper",
    name: "Copper",
    unit: "USD/mt",
    header: "Copper",
    relatedHs: "740311",
    category: "Minerals & energy",
    note: "LME grade A, minimum 99.9935% purity, cathodes and wire bar, settlement price. A refined-copper benchmark linked to HS 740311. It also covers wire bar, which is not in that trade line, and it is not a price for copper ores (2603), unrefined copper and copper anodes (740200), or copper waste and scrap (740400).",
  },
  {
    code: "gold",
    name: "Gold",
    unit: "USD/troy oz",
    header: "Gold",
    relatedHs: "710812",
    category: "Precious metals",
    note: "Spot average of daily rates from June 2025; previously 99.5% fine, London afternoon fixing. US dollars per troy ounce. Linked to unwrought gold (710812). Not the unit value of semi-manufactured gold (710813), and not additive with platinum or silver.",
  },
  {
    code: "platinum",
    name: "Platinum",
    unit: "USD/troy oz",
    header: "Platinum",
    relatedHs: "711011",
    category: "Precious metals",
    note: "99.95% minimum, plate or ingot, spot average of daily rates from June 2025; previously 99.9% refined, London afternoon fixing. US dollars per troy ounce. Linked to unwrought platinum (711011). Semi-manufactured platinum (711019) is a separate trade line. Not additive with gold or silver.",
  },
  {
    code: "silver",
    name: "Silver",
    unit: "USD/troy oz",
    header: "Silver",
    relatedHs: "710691",
    category: "Precious metals",
    note: "99.9% refined, London afternoon fixing. US dollars per troy ounce. Linked to unwrought silver (710691). Not semi-manufactured silver (710692), and not additive with gold or platinum.",
  },
  {
    code: "logs-cameroon",
    name: "Logs, Cameroon",
    unit: "USD/cubic meter",
    header: "Logs, Cameroon",
    relatedHs: "4403",
    category: "Forestry",
    note: "Sapele logs, high quality (loyal and marchand), 80 cm or more, f.o.b. Douala, from January 1996. US dollars per cubic meter. Linked to wood in the rough (4403). Not the Malaysian log quote, not sawnwood, and not the unit value of a bilateral flow.",
  },
  {
    code: "logs-malaysian",
    name: "Logs, Malaysian",
    unit: "USD/cubic meter",
    header: "Logs, Malaysian",
    relatedHs: "4403",
    category: "Forestry",
    note: "Meranti logs, Sarawak, sale price charged by importers in Tokyo, from February 1993. US dollars per cubic meter. A Southeast Asian benchmark for HS 4403. Not the Cameroon log quote and not a bilateral unit value.",
  },
  {
    code: "sawnwood-cameroon",
    name: "Sawnwood, Cameroon",
    unit: "USD/cubic meter",
    header: "Sawnwood, Cameroon",
    relatedHs: "4407",
    category: "Forestry",
    note: "Sapele sawnwood, width 6 inches or more, length 6 feet or more, f.a.s. Cameroonian ports. US dollars per cubic meter. Linked to sawnwood (4407). Not the Malaysian sawnwood quote, not logs, and not the unit value of a bilateral flow.",
  },
  {
    code: "sawnwood-malaysian",
    name: "Sawnwood, Malaysian",
    unit: "USD/cubic meter",
    header: "Sawnwood, Malaysian",
    relatedHs: "4407",
    category: "Forestry",
    note: "Dark red seraya or meranti, select and better quality, kiln dry, c. & f. UK ports, including the premium for certified sustainable forest from January 2005. US dollars per cubic meter. Not the Cameroon sawnwood quote and not logs.",
  },
  {
    code: "aluminum",
    name: "Aluminum",
    unit: "USD/mt",
    header: "Aluminum",
    relatedHs: "760110",
    category: "Minerals & energy",
    note: "LME unalloyed primary ingots, high grade, minimum 99.7% purity, settlement price from 2005; previously cash price. US dollars per metric ton. Linked to unwrought aluminum, not alloyed (760110). Not aluminum alloys (760120), not bauxite (2606), and not a bilateral unit value.",
  },
  {
    code: "nickel",
    name: "Nickel",
    unit: "USD/mt",
    header: "Nickel",
    relatedHs: "750210",
    category: "Minerals & energy",
    note: "LME cathodes, minimum 99.8% purity, settlement price from 2005; previously cash price. US dollars per metric ton. Linked to unwrought nickel, not alloyed (750210). Not nickel ores (2604), not ferronickel (720260), and not a bilateral unit value. Not additive with the tin quote.",
  },
  {
    code: "tin",
    name: "Tin",
    unit: "USD/mt",
    header: "Tin",
    relatedHs: "800110",
    category: "Minerals & energy",
    note: "LME refined tin, 99.85% purity, settlement price. US dollars per metric ton. Linked to unwrought tin, not alloyed (800110). Not tin ores (2609), not tin alloys (800120), and not a bilateral unit value. Not additive with the nickel quote.",
  },
  {
    code: "zinc",
    name: "Zinc",
    unit: "USD/mt",
    header: "Zinc",
    relatedHs: "790111",
    category: "Minerals & energy",
    note: "LME high grade, minimum 99.95% purity, settlement price from April 1990; previously special high grade, minimum 99.995%, cash prices. US dollars per metric ton. Linked to unwrought zinc of at least 99.99% (790111). Metal from 99.95% up to but not including 99.99% is HS 790112 and is not in that trade line. Not zinc ore (2608), not zinc alloys (790120), and not a bilateral unit value. Not additive with the lead quote.",
  },
  {
    code: "lead",
    name: "Lead",
    unit: "USD/mt",
    header: "Lead",
    relatedHs: "780110",
    category: "Minerals & energy",
    note: "LME refined lead, 99.97% purity, settlement price. US dollars per metric ton. Linked to unwrought refined lead (780110). Not lead ores (2607), not other unwrought lead (780191 or 780199), and not a bilateral unit value. Not additive with the zinc quote.",
  },
  {
    code: "tobacco-us",
    name: "Tobacco, US import unit value",
    unit: "USD/mt",
    header: "Tobacco, US import u.v.",
    relatedHs: null,
    category: "Agricultural raw materials",
    note: "Unmanufactured tobacco, any origin, general imports into the United States, f.o.b. from September 2025 and c.i.f. before that. US dollars per metric ton. Not a bilateral unit value of unstemmed tobacco (240110) or stemmed tobacco (240120). Not tobacco refuse, cigarettes, or other manufactured tobacco. A month the workbook leaves blank was not published and is not zero.",
  },
  {
    code: "soybeans",
    name: "Soybeans",
    unit: "USD/mt",
    header: "Soybeans",
    relatedHs: "1201",
    category: "Food & agriculture",
    note: "US soybeans, f.o.b. US Gulf from January 2025. From January 2021 through December 2024 the series is US Gulf yellow soybean #2, c.i.f. Rotterdam. From December 2007 through December 2020 the description sheet names US No. 2 yellow meal, c.i.f. Rotterdam, on this soybeans series, which is a different column from soybean meal. Before December 2007 it was US origin, nearest forward. US dollars per metric ton. Linked to soybeans (1201). Not crude soybean oil (150710), not other soybean oil (150790), not soybean oilcake (2304), and not a bilateral unit value. Not additive with the oil or meal quotes.",
  },
  {
    code: "soybean-oil",
    name: "Soybean oil",
    unit: "USD/mt",
    header: "Soybean oil",
    relatedHs: "150710",
    category: "Food & agriculture",
    note: "Crude degummed soybean oil. F.o.b. US Gulf from January 2025. From January 2021 through December 2024 it is Dutch crude degummed, ex-works Dutch mills. From January 1999 through December 2020 it is Dutch crude degummed, f.o.b. Northwest Europe. Before 1999 it was crude, f.o.b. ex-mill Netherlands, nearest forward. US dollars per metric ton. Linked to crude soybean oil (150710). Not other soybean oil (150790), not soybeans (1201), not soybean oilcake (2304), and not a bilateral unit value. Not additive with the bean or meal quotes.",
  },
  {
    code: "soybean-meal",
    name: "Soybean meal",
    unit: "USD/mt",
    header: "Soybean meal",
    relatedHs: "2304",
    category: "Food & agriculture",
    note: "One published meal grade. From January 2025, US soymeal, 48 percent protein, average weekly price, f.o.b. Rotterdam. From January 2021 through December 2024, Brazilian soybean pellets, 48 percent protein, c.i.f. Rotterdam. From January 1999 through December 2020, Brazilian pellets, 48 percent protein, c.i.f. Rotterdam. From 1990 through 1998, 45/46 percent, c.i.f. Rotterdam, nearest forward. Before 1990, US origin 44 percent. US dollars per metric ton. Linked to soybean oilcake (2304). Customs kilograms on that trade line are not contained protein. Not soybeans, not soybean oil, and not a bilateral unit value. Not additive with the bean or oil quotes.",
  },
  {
    code: "coconut-oil",
    name: "Coconut oil",
    unit: "USD/mt",
    header: "Coconut oil",
    relatedHs: null,
    category: "Food & agriculture",
    note: "From January 2025, CFR Europe. November 2024 is Philippines/Indonesia, bulk, c.i.f. Rotterdam. January 2021 through October 2024 is crude, c.i.f. Rotterdam. January 1999 through December 2020 is crude, c.i.f. Northwest Europe. Before 1999 it was bulk, c.i.f. Rotterdam. US dollars per metric ton. The current window is not labeled crude, so the series is not linked to crude coconut oil (151311) or to other coconut oil (151319). Not palm kernel oil, not palm oil (1511), and not a bilateral unit value. Not additive with the palm-kernel quote.",
  },
  {
    code: "palm-kernel-oil",
    name: "Palm kernel oil",
    unit: "USD/mt",
    header: "Palm kernel oil",
    relatedHs: null,
    category: "Food & agriculture",
    note: "Malaysia, c.i.f. Rotterdam from November 2024. Malaysia/Indonesia crude, c.i.f. Rotterdam from January 2021 through October 2024. August 2001 through December 2020 is crude, c.i.f. Northwest Europe. Before that, Malaysian, nearest forward. US dollars per metric ton. The current window is not labeled crude, and the quote excludes babassu, so it is not linked to crude palm kernel or babassu oil (151321) or to the other fraction (151329). Not coconut oil, not palm oil (1511), and not a bilateral unit value. Not additive with the coconut-oil quote.",
  },
  {
    code: "groundnut-oil",
    name: "Groundnut oil",
    unit: "USD/mt",
    header: "Groundnut oil **",
    relatedHs: null,
    category: "Food & agriculture",
    note: "The Pink Sheet marks the column with a footnote: a replacement series from January 2023, and a correction for February 2023. From January 2025 the quote is Indian groundnut oil, refined, ex-works. November and December 2024 are FOR Indian ports. January 2023 through October 2024 is refined, FOR ports of India. December 2020 through December 2022 is Dutch refined groundnut oil, any origin, ex-tank Rotterdam. January 1999 through November 2020 is US crude, f.o.b. South-East. Before 1999 it was any origin, c.i.f. Rotterdam. US dollars per metric ton. The stored window includes the crude months and the refined months, so the series is not linked to crude groundnut oil (150810) or to other groundnut oil (150890). Not the groundnuts quote, not soybean oil, and not a bilateral unit value.",
  },
  {
    code: "beef",
    name: "Beef",
    unit: "USD/kg",
    header: "Beef **",
    relatedHs: null,
    category: "Food & agriculture",
    note: "The Pink Sheet marks the column with a footnote: a replacement series from January 2024. From January 2024 the quote is New Zealand, 90 percent chemical lean, c.i.f. United States imported. September 2021 through December 2023 is Australian cow forequarters, 85 percent chemical lean, c.i.f. United States imported. From 1995 through August 2021 it is Australia and New Zealand mixed trimmings, 85 percent, East Coast, 7-45 day deferred delivery, f.o.b. port of entry. US dollars per kilogram. The stored window includes those specifications, so the series is not linked to fresh or chilled boneless bovine meat (020130) or to frozen boneless bovine meat (020230). Not live cattle (010229), not the chicken quote, and not a bilateral unit value.",
  },
  {
    code: "chicken",
    name: "Chicken",
    unit: "USD/kg",
    header: "Chicken **",
    relatedHs: null,
    category: "Food & agriculture",
    note: "The Pink Sheet marks the column with a footnote: the series changed from the United States to Brazil from September 2021. From September 2021 the quote is the São Paulo State consolidated average wholesale price of frozen chicken. From 2013 through August 2021 it is the Urner Barry North East weighted average for whole broiler or fryer birds, 2.5 to 3.5 pounds, USDA grade A. US dollars per kilogram. The stored window includes the whole-bird months and the later Brazil months, which are not labeled as whole birds, so the series is not linked to whole frozen chickens (020712) or to frozen chicken cuts and offal (020714). Not the beef quote, and not a bilateral unit value.",
  },
  {
    code: "lamb",
    name: "Lamb",
    unit: "USD/kg",
    header: "Lamb **",
    relatedHs: null,
    category: "Food & agriculture",
    note: "The Pink Sheet marks the column with a footnote: a replacement series from January 2020. From January 2020 the quote is New Zealand flaps, in-market frozen lamb cuts, c.i.f. China imported. August 2010 through December 2019 is United States boxed lamb cuts, leg, double, trotter-on, less than truckload pricing. Before August 2010 it is New Zealand frozen whole carcasses Prime Medium wholesale, Smithfield, London, from January 2006, and Prime Light before that. US dollars per kilogram. The stored window includes the United States leg months and the New Zealand frozen-cut months, so the series is not linked to fresh or chilled lamb carcasses (020410), fresh or chilled sheep carcasses (020421), or frozen bone-in sheep cuts (020442). Not live sheep (010410), not live goats (010420), not goat meat (020450), not the beef quote, not the chicken quote, and not a bilateral unit value.",
  },
  {
    code: "fish-meal",
    name: "Fish meal",
    unit: "USD/mt",
    header: "Fish meal",
    relatedHs: null,
    category: "Food & agriculture",
    note: "The description sheet records a replacement series from July 2026. From July 2026 the quote is herring fish meal, 64 percent protein, f.o.b. North Germany. January 2021 through June 2026 is German fish meal, Danish, 64 percent protein, f.o.b. Bremen. January 1999 through December 2020 is German fish meal, 64 percent protein, ex-works Hamburg. US dollars per metric ton. The stored window includes the Hamburg, Bremen, and North Germany months. HS 230120 also includes meal of crustaceans, molluscs, and other aquatic invertebrates, and its weight is not contained protein, so the series is not linked to that line. Not fish oil (150410 or 150420), not chapter 03, not the shrimp quote, not the soybean-meal quote, and not a bilateral unit value.",
  },
  {
    code: "shrimp",
    name: "Shrimp",
    unit: "USD/kg",
    header: "Shrimps, Mexican",
    relatedHs: null,
    category: "Food & agriculture",
    note: "The monthly column is labeled Shrimps, Mexican. The description sheet says US brown shrimp, shell-on, headless, in frozen blocks, 26 to 30 count per pound, wholesale in the United States from 2004, and New York before that. US dollars per kilogram. The stored window, January 2015 through October 2023, is the US brown specification. November 2023 through November 2026 were not published as numbers. The column name and the description do not name the same origin, and the quote is one count and form, so it is not linked to other frozen shrimps and prawns (030617), frozen cold-water shrimps (030616), or either prepared line (160521 or 160529). Not chapter 03, not the fish-meal quote, and not a bilateral unit value.",
  },
  {
    code: "sunflower-oil",
    name: "Sunflower oil",
    unit: "USD/mt",
    header: "Sunflower oil",
    relatedHs: null,
    category: "Food & agriculture",
    note: "Sunflower oil in US dollars per metric ton. February 2011 through August 2020 is European crude, f.o.b. Rotterdam. September 2020 through October 2024 is Dutch sunflower oil, crude, f.o.b. Rotterdam. From November 2024 it is an EU cash quote, f.o.b. Rotterdam, and is not labeled crude. The stored window, January 2015 through November 2026, includes those specifications. The quote excludes safflower. Each customs line includes safflower, so the quote is not linked to crude sunflower-seed or safflower oil (151211) or to other sunflower-seed or safflower oil (151219). Not cotton-seed oil, not palm oil, not soybean oil, and not a bilateral unit value.",
  },
];

export const LOGISTICS_SERIES = [
  {
    code: "lsci",
    indicator: "IS.SHP.GCNW.XQ",
    name: "Liner shipping connectivity index",
    unit: "index, 2004 = 100",
    note: "UNCTAD liner shipping connectivity index as republished in World Bank WDI. A higher index means a closer connection to container liner networks. Not a freight rate or a transit time. A year absent from the extract was not published.",
  },
  {
    code: "lpi-overall",
    indicator: "LP.LPI.OVRL.XQ",
    name: "Logistics performance index, overall",
    unit: "score, 1 = low to 5 = high",
    note: "World Bank survey score of customs, infrastructure, shipments, logistics services, tracking, and timeliness. The 2022 column is the survey fielded from 6 September to 5 November 2022. Not a freight rate. A missing survey year is not a score of zero, and scores are not added across economies.",
  },
];

const SCHEMA = `
CREATE TABLE IF NOT EXISTS meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sources (
  id TEXT PRIMARY KEY,
  publisher TEXT NOT NULL,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  license TEXT NOT NULL,
  license_url TEXT NOT NULL,
  retrieved_at TEXT NOT NULL,
  note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS economies (
  iso3 TEXT PRIMARY KEY,
  iso2 TEXT NOT NULL,
  name TEXT NOT NULL,
  region TEXT NOT NULL,
  comtrade_code INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS products (
  hs_code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  parent_hs TEXT,
  level TEXT NOT NULL,
  note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS trade_flows (
  reporter_iso3 TEXT NOT NULL,
  partner_iso3 TEXT NOT NULL,
  flow TEXT NOT NULL,
  hs_code TEXT NOT NULL,
  year INTEGER NOT NULL,
  value_usd REAL NOT NULL,
  quantity REAL,
  quantity_unit_code INTEGER,
  quantity_unit TEXT,
  net_weight_kg REAL,
  estimation_flag INTEGER NOT NULL,
  source_id TEXT NOT NULL,
  retrieved_at TEXT NOT NULL,
  PRIMARY KEY (reporter_iso3, partner_iso3, flow, hs_code, year)
);
CREATE TABLE IF NOT EXISTS fetches (
  query_key TEXT PRIMARY KEY,
  retrieved_at TEXT NOT NULL,
  row_count INTEGER NOT NULL,
  status TEXT NOT NULL,
  detail TEXT
);
CREATE INDEX IF NOT EXISTS trade_partner_year ON trade_flows (partner_iso3, year);
CREATE INDEX IF NOT EXISTS trade_hs_year ON trade_flows (hs_code, year);
CREATE INDEX IF NOT EXISTS trade_flow_year ON trade_flows (flow, year);
CREATE TABLE IF NOT EXISTS price_series (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  unit TEXT NOT NULL,
  related_hs TEXT,
  category TEXT NOT NULL,
  note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS commodity_prices (
  series_code TEXT NOT NULL,
  period TEXT NOT NULL,
  price_usd REAL NOT NULL,
  source_id TEXT NOT NULL,
  retrieved_at TEXT NOT NULL,
  PRIMARY KEY (series_code, period)
);
CREATE INDEX IF NOT EXISTS price_period ON commodity_prices (period);
CREATE TABLE IF NOT EXISTS exchange_rates (
  iso3 TEXT NOT NULL,
  year INTEGER NOT NULL,
  lcu_per_usd REAL NOT NULL,
  source_id TEXT NOT NULL,
  retrieved_at TEXT NOT NULL,
  PRIMARY KEY (iso3, year)
);
CREATE INDEX IF NOT EXISTS exchange_year ON exchange_rates (year);
CREATE TABLE IF NOT EXISTS logistics_series (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  unit TEXT NOT NULL,
  indicator TEXT NOT NULL,
  note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS logistics_observations (
  series_code TEXT NOT NULL,
  iso3 TEXT NOT NULL,
  year INTEGER NOT NULL,
  value REAL NOT NULL,
  source_id TEXT NOT NULL,
  retrieved_at TEXT NOT NULL,
  PRIMARY KEY (series_code, iso3, year)
);
CREATE INDEX IF NOT EXISTS logistics_iso_year ON logistics_observations (iso3, year);
`;

export function openObservatory({ readOnly = false } = {}) {
  if (readOnly && !fs.existsSync(OBSERVATORY_DB_PATH)) return null;
  if (!readOnly) fs.mkdirSync(path.dirname(OBSERVATORY_DB_PATH), { recursive: true });
  const db = new DatabaseSync(OBSERVATORY_DB_PATH, { readOnly, timeout: 10000 });
  if (!readOnly) {
    db.exec("PRAGMA journal_mode = WAL");
    db.exec("PRAGMA foreign_keys = ON");
  }
  return db;
}

export function ensureSchema(db) {
  db.exec(SCHEMA);
  const insert = db.prepare(`
    INSERT INTO products (hs_code, name, category, parent_hs, level, note)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(hs_code) DO UPDATE SET
      name = excluded.name,
      category = excluded.category,
      parent_hs = excluded.parent_hs,
      level = excluded.level,
      note = excluded.note
  `);
  for (const product of PRODUCTS) {
    insert.run(product.hsCode, product.name, product.category, product.parentHs, product.level, product.note);
  }
  db.prepare(`DELETE FROM products WHERE hs_code NOT IN (${PRODUCTS.map(() => "?").join(",")})`).run(
    ...PRODUCTS.map((product) => product.hsCode),
  );
  const insertPrice = db.prepare(`
    INSERT INTO price_series (code, name, unit, related_hs, category, note)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(code) DO UPDATE SET
      name = excluded.name,
      unit = excluded.unit,
      related_hs = excluded.related_hs,
      category = excluded.category,
      note = excluded.note
  `);
  for (const series of PRICE_SERIES) {
    insertPrice.run(series.code, series.name, series.unit, series.relatedHs, series.category, series.note);
  }
  const priceCodes = PRICE_SERIES.map((series) => series.code);
  const priceMarks = priceCodes.map(() => "?").join(",");
  db.prepare(`DELETE FROM commodity_prices WHERE series_code NOT IN (${priceMarks})`).run(...priceCodes);
  db.prepare(`DELETE FROM price_series WHERE code NOT IN (${priceMarks})`).run(...priceCodes);
  const insertLogistics = db.prepare(`
    INSERT INTO logistics_series (code, name, unit, indicator, note)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(code) DO UPDATE SET
      name = excluded.name,
      unit = excluded.unit,
      indicator = excluded.indicator,
      note = excluded.note
  `);
  for (const series of LOGISTICS_SERIES) {
    insertLogistics.run(series.code, series.name, series.unit, series.indicator, series.note);
  }
  const logisticsCodes = LOGISTICS_SERIES.map((series) => series.code);
  const logisticsMarks = logisticsCodes.map(() => "?").join(",");
  db.prepare(`DELETE FROM logistics_observations WHERE series_code NOT IN (${logisticsMarks})`).run(...logisticsCodes);
  db.prepare(`DELETE FROM logistics_series WHERE code NOT IN (${logisticsMarks})`).run(...logisticsCodes);
}

function metaMap(db) {
  return Object.fromEntries(db.prepare("SELECT key, value FROM meta").all().map((row) => [row.key, row.value]));
}

export function observatoryStatus(db) {
  const meta = metaMap(db);
  const counts = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM trade_flows) AS flows,
      (SELECT COUNT(DISTINCT reporter_iso3) FROM trade_flows) AS reporters,
      (SELECT COUNT(DISTINCT partner_iso3) FROM trade_flows) AS partners,
      (SELECT COUNT(*) FROM fetches WHERE status = 'ok') AS fetchesOk,
      (SELECT COUNT(*) FROM fetches WHERE status = 'error') AS fetchesError
  `).get();
  const years = db.prepare("SELECT DISTINCT year FROM trade_flows ORDER BY year").all().map((row) => row.year);
  return {
    id: "afrixasia-observatory-trade",
    engine: "sqlite",
    file: "data/observatory.sqlite",
    retrievedAt: meta.retrieved_at || null,
    years,
    counts,
    source: db.prepare("SELECT * FROM sources WHERE id = ?").get(SOURCE_ID) || null,
    products: db.prepare(`
      SELECT hs_code AS hsCode, name, category, parent_hs AS parentHs, level, note
      FROM products ORDER BY category, hs_code
    `).all(),
    economies: db.prepare("SELECT COUNT(*) AS total FROM economies").get().total,
    prices: priceStatus(db),
    exchangeRates: exchangeStatus(db),
    logistics: logisticsStatus(db),
    limits: [
      "A missing reporter–partner–product–year was not in the extract. It is not zero trade.",
      "Export and import rows are different reporters' statements. Do not add them as one shipment.",
      "HS 610910 is inside chapter 61. Chapter totals are not additive with their lines, or with each other.",
      "HS 080132 is shelled cashew and is not part of 080131. Cocoa paste, butter, and powder are not part of cocoa beans.",
      "Phosphate rock, urea, triple superphosphate, potassium chloride, diammonium phosphate, monoammonium phosphate, and phosphoric acid are separate fertilizer lines. Do not add them. The phosphoric-acid line includes polyphosphoric acids, so it is not pure phosphoric acid. Diphosphorus pentaoxide and the heading 2809 are not stored. Customs kilograms are not contained phosphorus pentoxide. The Pink Sheet has no phosphoric-acid series. The phosphate-rock, DAP, and TSP quotes are not a phosphoric-acid price.",
      "Anhydrous ammonia and ammonia in aqueous solution are separate lines. Do not add them to each other, to urea, to phosphoric acid, to sulfur, to sulfuric acid, or to monoammonium phosphate. Anhydrous ammonia is not aqueous ammonia. Urea, whether or not in aqueous solution, is not ammonia. The heading 2814 is not stored. Customs kilograms are not contained nitrogen. The Pink Sheet has no ammonia series. The urea quote is linked to urea, not to either ammonia line.",
      "Monoammonium phosphate and mixtures of monoammonium phosphate with diammonium phosphate are one customs line. Do not add that line to diammonium phosphate, NPK fertilizers, phosphoric acid, anhydrous ammonia, aqueous ammonia, urea, phosphate rock, triple superphosphate, sulfur, or sulfuric acid. The line is not pure MAP. NP fertilizers, phosphorus-potassium fertilizers, and other fertilizers are stored separately and are not added to this line. Tablets and small packages of heading 3105, and the heading 3105 itself, are not stored. Customs kilograms are not contained phosphorus pentoxide or contained nitrogen. The Pink Sheet has no monoammonium-phosphate series. The DAP quote is linked to diammonium phosphate, not to this line.",
      "NPK fertilizers containing nitrogen, phosphorus, and potassium are a separate line. Do not add that line to monoammonium phosphate, diammonium phosphate, urea, potassium chloride, triple superphosphate, phosphate rock, phosphoric acid, anhydrous ammonia, or aqueous ammonia. The line is not MAP and not DAP. NP fertilizers, phosphorus-potassium fertilizers, and other fertilizers are stored separately and are not added to this line. The heading 3105 is not stored. Customs kilograms are not contained nitrogen, contained phosphorus pentoxide, or contained potassium oxide. The Pink Sheet has no NPK series. The DAP, urea, and potassium chloride quotes are not this line's price.",
      "Phosphorus-potassium fertilizers containing phosphorus and potassium are a separate line. Do not add that line to other fertilizers, NPK fertilizers, either NP line, monoammonium phosphate, diammonium phosphate, urea, or potassium chloride. Nitrogen is not a required fertilizing element. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg and the heading 3105 are not stored. A small package of this fertilizer is classified apart from this line and is not added to it. Customs kilograms are not contained phosphorus pentoxide or contained potassium oxide. The Pink Sheet has no phosphorus-potassium series. The DAP, urea, and potassium chloride quotes are not this line's price.",
      "Other fertilizers under 310590 are the residual line of heading 3105. The line includes nitrogen-potassium fertilizers and other fertilizers not named in the preceding subheadings, so it is not one product. Do not add it to phosphorus-potassium fertilizers, NPK fertilizers, either NP line, monoammonium phosphate, or diammonium phosphate. Goods of heading 3105 in tablets or packages of a gross weight not exceeding 10 kg and the heading 3105 are not stored. Customs kilograms are not contained nitrogen, contained phosphorus pentoxide, or contained potassium oxide. The Pink Sheet has no series for this residual line. The DAP, urea, and potassium chloride quotes are not this line's price.",
      "Ammonium sulphate, ammonium nitrate, and potassium sulphate are separate lines. Do not add them to each other, to urea, to potassium chloride, to NPK fertilizers, or to phosphorus-potassium fertilizers. Ammonium nitrate includes aqueous solution. The headings 3102 and 3104 are not stored. Other nitrogenous fertilizers and other potassic fertilizers are not stored. Customs kilograms are not contained nitrogen, contained sulfur, or contained potassium oxide. The Pink Sheet has no series for these three lines. The urea quote stays linked to urea, and the potassium chloride quote stays linked to potassium chloride.",
      "Pepper that is neither crushed nor ground, crushed or ground pepper, vanilla that is neither crushed nor ground, and crushed or ground vanilla are separate lines. Do not add them to each other, to coffee, or to tea. The headings 0904 and 0905 are not stored. Dried fruits of Capsicum or Pimenta, neither crushed nor ground, and crushed or ground fruits of Capsicum or Pimenta, are stored as separate lines and are not added to pepper. Each Capsicum line also covers Pimenta. Fresh or chilled Capsicum is not stored. The Pink Sheet has no pepper series, no vanilla series, and no chili or allspice series. Coffee and tea quotes are not these lines' prices.",
      "Coriander seeds that are neither crushed nor ground, crushed or ground coriander seeds, cumin seeds that are neither crushed nor ground, and crushed or ground cumin seeds are separate lines. Do not add them to each other, to pepper, to Capsicum, to vanilla, to coffee, or to tea. Seeds of anise, badian, caraway, or fennel, and juniper berries, that are neither crushed nor ground, and the crushed or ground line, are separate lines. Each of those lines covers anise, badian, caraway, fennel, and juniper berries, so neither line is one spice. Do not add them to each other or to coriander or cumin. The heading 0909 is not stored. The Pink Sheet has no coriander series, no cumin series, and no anise, badian, caraway, fennel, or juniper series. Coffee and tea quotes are not these lines' prices.",
      "Cinnamon of Cinnamomum zeylanicum that is neither crushed nor ground, other cinnamon and cinnamon-tree flowers that are neither crushed nor ground, crushed or ground cinnamon, cloves that are neither crushed nor ground, and crushed or ground cloves are separate lines. Do not add them to each other, to pepper, to vanilla, to coffee, or to tea. The other-cinnamon line includes cassia, so it is not true cinnamon. The headings 0906 and 0907 are not stored. The Pink Sheet has no cinnamon series and no clove series. Coffee and tea quotes are not these lines' prices.",
      "Nutmeg that is neither crushed nor ground, crushed or ground nutmeg, ginger that is neither crushed nor ground, crushed or ground ginger, and turmeric are separate lines. Do not add them to each other, to cinnamon, to cloves, to pepper, to vanilla, to coffee, or to tea. Turmeric is one customs line whether or not crushed or ground. The headings 0908 and 0910 are not stored. The Pink Sheet has no nutmeg, ginger, or turmeric series. Coffee and tea quotes are not these lines' prices.",
      "Mace that is neither crushed nor ground, crushed or ground mace, cardamoms that are neither crushed nor ground, crushed or ground cardamoms, and saffron are separate lines. Do not add them to each other, to nutmeg, to ginger, to turmeric, to cinnamon, to cloves, to pepper, to vanilla, to coffee, or to tea. Each cardamom line covers Elettaria and Amomum. Saffron is one customs line whether or not crushed or ground. The headings 0908 and 0910, mixtures of spices, and other spices of heading 0910 are not stored. The Pink Sheet has no mace, cardamom, or saffron series. Coffee and tea quotes are not these lines' prices.",
      "Maize, groundnuts, cane or beet sugar, and natural rubber are separate lines. Do not add them to rice, sesame, or each other. World, EU, and US sugar quotes are alternative benchmarks. TSR20 and RSS3 are alternative rubber benchmarks.",
      "Crude petroleum, coal, iron ore, copper ore, and copper cathodes are separate lines. Do not add crude to coal, or copper ore to copper cathodes. Brent and Dubai are alternative crude benchmarks. The copper quote is refined metal, not ore, not unrefined copper and copper anodes, and not copper waste and scrap. Iron ore is dollars per dry metric ton.",
      "Unwrought gold, semi-manufactured gold, unwrought platinum, semi-manufactured platinum, and unwrought silver are separate lines. Do not add them to each other or to copper. Gold, platinum, and silver quotes are US dollars per troy ounce and are not added together. The gold quote is linked to unwrought gold, not semi-manufactured gold.",
      "Wood in the rough and sawnwood are separate lines. Do not add them, and do not add a cubic-meter volume to the net weight. Cameroon and Malaysian log quotes are alternative benchmarks, as are the two sawnwood quotes. Log quotes are not sawnwood quotes.",
      "Bauxite, unwrought unalloyed aluminum, and unwrought aluminum alloys are separate lines. Do not add them. The aluminum quote is LME unalloyed metal, not bauxite and not alloys.",
      "Liquefied natural gas, propane, butanes, and gaseous natural gas are separate lines. Do not add them to each other or to crude petroleum. US, Europe, and Japan gas quotes are dollars per million British thermal units and are not added together. The Japan quote is linked to liquefied natural gas. Customs weight in kilograms is not energy content. The natural gas index is not stored.",
      "Manganese ore, chromium ore, cobalt ore, cobalt oxides and hydroxides, and unwrought cobalt, mattes, and powders are separate lines. Do not add them. Customs weight is not contained metal. The Pink Sheet has no series for these lines.",
      "Unsorted diamonds, industrial unworked diamonds, non-industrial unworked diamonds, and non-industrial worked diamonds are separate lines. Do not add them to each other or to gold. Quantity is carats and is not the net weight in kilograms. The Pink Sheet has no diamond series.",
      "Natural graphite, titanium ores, zirconium ores, and the residual niobium, tantalum, and vanadium ore line are separate lines. Do not add them. Customs weight is not contained carbon or contained metal. The residual line is not pure tantalum. The Pink Sheet has no series for these lines.",
      "Unstemmed tobacco and stemmed or stripped tobacco are separate lines. Do not add them. Tobacco refuse, cigars, cigarettes, and other manufactured tobacco are not stored. The tobacco quote is a US import unit value in dollars per metric ton. It is not the bilateral unit value of either line.",
      "Crude coconut oil, other coconut oil, crude palm kernel or babassu oil, and other palm kernel or babassu oil are separate lines. Do not add them to each other or to palm oil. A palm-kernel customs line includes babassu. The coconut-oil and palm-kernel quotes are dollars per metric ton and are not added together. From January 2025 the coconut quote is not labeled crude, and from November 2024 the palm-kernel quote is not labeled crude. Neither quote is linked to a customs line.",
      "Crude groundnut oil, other groundnut oil, and groundnut oilcake are separate lines. Do not add them to each other or to groundnuts. The heading 1508 is not stored. Customs weight of oilcake is not contained protein. The groundnut-oil quote is dollars per metric ton and is not added to the groundnuts quote. Through November 2020 it is US crude, and from December 2020 it is refined, so it is not linked to either customs line. The Pink Sheet has no groundnut-oilcake series.",
      "Fresh or chilled boneless bovine meat, frozen boneless bovine meat, whole frozen chickens, and frozen chicken cuts and offal are separate lines. Do not add them. Bovine lines include buffalo. The chicken-cuts line includes edible offal. The headings 0201, 0202, and 0207 are not stored. The beef quote is dollars per kilogram of chemical-lean manufacturing beef imported into the United States, and the specification changes, so it is not linked to either bovine line. The chicken quote is a US whole-bird price through August 2021 and a Brazil frozen-chicken wholesale price from September 2021, so it is not linked to either chicken line. Do not add the beef quote to the chicken quote.",
      "Fresh or chilled lamb carcasses, fresh or chilled sheep carcasses, frozen bone-in sheep cuts, and goat meat are separate lines. Do not add them. The frozen bone-in line includes lamb cuts as well as cuts of other sheep. Goat meat includes fresh, chilled, and frozen meat. The heading 0204 is not stored. Live cattle, live sheep, and live goats are stored as separate lines and are not part of these meat lines. The lamb quote is dollars per kilogram. Through December 2019 it is a United States boxed leg cut. From January 2020 it is New Zealand frozen lamb cuts, c.i.f. China. The stored window includes both, so the quote is not linked to any of these customs lines. The Pink Sheet has no goat-meat series. Do not add the lamb quote to the beef quote or the chicken quote.",
      "Live cattle other than pure-bred breeding animals, live sheep, and live goats are separate lines. Do not add them to each other or to bovine, sheep, or goat meat. Live sheep includes lambs. Live cattle does not include buffalo. Pure-bred breeding cattle, live buffalo, and the headings 0102 and 0104 are not stored. A number of animals is not a kilogram. The Pink Sheet has no live-animal series. The beef quote is not a live-cattle price, and the lamb quote is not a live-sheep price.",
      "Fish meal, fish oil other than liver oil, and fish-liver oils are separate lines. Do not add them to each other or to chapter 03. Fish meal includes meal of crustaceans, molluscs, and other aquatic invertebrates. Customs weight is not contained protein. The headings 2301 and 1504 are not stored. Meat meal and marine-mammal oil are not stored. The fish-meal quote is dollars per metric ton. Through December 2020 it is German fish meal, 64 percent protein, ex-works Hamburg. January 2021 through June 2026 is Danish fish meal, 64 percent protein, f.o.b. Bremen. From July 2026 it is herring fish meal, 64 percent protein, f.o.b. North Germany. The stored window includes those specifications, so the quote is not linked to the fish-meal customs line. The Pink Sheet has no fish-oil series. Do not add the fish-meal quote to the soybean-meal quote.",
      "Frozen cold-water shrimps and prawns, other frozen shrimps and prawns, prepared shrimp not in airtight containers, and prepared shrimp in airtight containers are separate lines. Do not add them to each other or to chapter 03. The frozen lines are already inside chapter 03. The prepared lines are not. The headings 0306 and 1605 are not stored. Live, fresh, and chilled shrimps, and dried, salted, or smoked shrimps, are not stored. The shrimp quote is dollars per kilogram. The column is labeled Shrimps, Mexican. The description is US brown shrimp, shell-on, headless, in frozen blocks, 26 to 30 count per pound, wholesale in the United States from 2004. November 2023 through November 2026 were not published as numbers. The quote is not linked to any of these customs lines. Do not add the shrimp quote to the fish-meal quote.",
      "Crude sunflower-seed or safflower oil and other sunflower-seed or safflower oil are separate lines. Do not add them to each other or to soybean oil, palm oil, coconut oil, palm kernel oil, or groundnut oil. Each customs line includes safflower, so it is not pure sunflower oil. Cotton-seed oil is not stored. The heading 1512 is not stored. The sunflower-oil quote is dollars per metric ton. Through August 2020 it is European crude, f.o.b. Rotterdam. September 2020 through October 2024 is Dutch crude, f.o.b. Rotterdam. From November 2024 it is an EU cash quote, f.o.b. Rotterdam, and is not labeled crude. The stored window includes those specifications, and the quote excludes safflower, so it is not linked to either customs line. Do not add the sunflower-oil quote to the soybean-oil quote or the palm-oil quote.",
      "Light petroleum oils and other petroleum oils are separate lines. Do not add them to each other or to crude petroleum, liquefied natural gas, propane, butanes, or gaseous natural gas. Light oils are those of which at least 90 percent by volume distils at 210°C, including motor gasoline. The other-oils line includes gas oil, diesel, fuel oil, kerosene, and lubricating oils, so it is not any one of those products. Customs kilograms are not barrels. Biodiesel blends are not stored. The heading 2710 is not stored. The Pink Sheet has no refined-petroleum series. Brent and Dubai are crude quotes, so they are not linked to either refined line.",
      "Wheat or meslin flour is separate from wheat and meslin grain. Do not add them. The flour line includes meslin, so it is not pure wheat flour. Other cereal flours, groats, meal, pellets, and mixes and doughs are not stored. The US wheat quotes are grain prices and are not the price of flour.",
      "Copper waste and scrap is separate from copper ores and from copper cathodes. Do not add them. The heading 7404 is not stored. Customs weight is not contained copper. The Pink Sheet copper quote is LME cathodes and wire bar, linked to copper cathodes, not to scrap.",
      "Unrefined copper and copper anodes are a separate line from copper ores, copper cathodes, and copper waste and scrap. Do not add them. One customs line covers unrefined copper and anodes, so it is not pure blister copper and not pure anodes. Wire bars, billets, and other refined unwrought copper are not stored. The heading 7402 is not stored as a separate code. Customs weight is not contained copper. The Pink Sheet copper quote is not this line's price.",
      "Figures are historical statistical extracts, not orders or available inventory.",
      "The USD figure on a trade row is the reported trade value. Quantity or weight flagged as estimated is omitted, not shown as a measurement.",
      "Monthly prices are World Bank nominal reference quotes. They are not the unit value of a bilateral flow. Fertilizer quotes for the same month are separate benchmarks and are not added together.",
      "Official exchange rates are annual averages of local currency units per US dollar. A missing year was not published and is not a rate of zero.",
      "The shipping index and the logistics score are not freight rates. Do not add scores across economies or treat a shared currency's identical rate as two different rates to sum.",
    ],
    tradeApi: "/api/observatory/trade",
    pricesApi: "/api/observatory/prices",
    exchangeRatesApi: "/api/observatory/exchange-rates",
    logisticsApi: "/api/observatory/logistics",
  };
}

function hasTable(db, name) {
  return Boolean(db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(name));
}

function exchangeStatus(db) {
  if (!hasTable(db, "exchange_rates")) return null;
  const span = db.prepare(`
    SELECT COUNT(*) AS points, COUNT(DISTINCT iso3) AS economies,
      MIN(year) AS firstYear, MAX(year) AS lastYear
    FROM exchange_rates
  `).get();
  return {
    ...span,
    indicator: FX_INDICATOR,
    unit: "LCU per USD, period average",
    updatedOn: metaMap(db).fx_updated_on || null,
    source: db.prepare("SELECT * FROM sources WHERE id = ?").get(WDI_SOURCE_ID) || null,
  };
}

function logisticsStatus(db) {
  if (!hasTable(db, "logistics_observations")) return null;
  return {
    updatedOn: metaMap(db).logistics_updated_on || null,
    source: db.prepare("SELECT * FROM sources WHERE id = ?").get(WDI_SOURCE_ID) || null,
    series: db.prepare(`
      SELECT
        s.code, s.name, s.unit, s.indicator, s.note,
        COUNT(o.year) AS points,
        MIN(o.year) AS firstYear,
        MAX(o.year) AS lastYear
      FROM logistics_series s
      LEFT JOIN logistics_observations o ON o.series_code = s.code
      GROUP BY s.code
      ORDER BY s.code
    `).all(),
  };
}

function priceStatus(db) {
  if (!hasTable(db, "commodity_prices")) return null;
  const span = db.prepare(`
    SELECT COUNT(*) AS points, MIN(period) AS firstPeriod, MAX(period) AS lastPeriod
    FROM commodity_prices
  `).get();
  return {
    points: span.points,
    firstPeriod: span.firstPeriod,
    lastPeriod: span.lastPeriod,
    updatedOn: metaMap(db).price_updated_on || null,
    source: db.prepare("SELECT * FROM sources WHERE id = ?").get(PRICE_SOURCE_ID) || null,
    series: db.prepare(`
      SELECT code, name, unit, related_hs AS relatedHs, category, note
      FROM price_series ORDER BY category, code
    `).all(),
  };
}

function clause(filters, sqlParts, params) {
  if (filters.reporterIso3) {
    sqlParts.push("t.reporter_iso3 = ?");
    params.push(filters.reporterIso3);
  }
  if (filters.partnerIso3) {
    sqlParts.push("t.partner_iso3 = ?");
    params.push(filters.partnerIso3);
  }
  if (filters.flow) {
    sqlParts.push("t.flow = ?");
    params.push(filters.flow);
  }
  if (filters.year) {
    sqlParts.push("t.year = ?");
    params.push(filters.year);
  }
  if (filters.category) {
    sqlParts.push("p.category = ?");
    params.push(filters.category);
  }
  if (filters.hsCodes?.length) {
    sqlParts.push(`t.hs_code IN (${filters.hsCodes.map(() => "?").join(",")})`);
    params.push(...filters.hsCodes);
  }
  if (filters.originIso3 || filters.targetIso3) {
    sqlParts.push(`(
      (t.flow = 'export' AND (? IS NULL OR t.reporter_iso3 = ?) AND (? IS NULL OR t.partner_iso3 = ?))
      OR
      (t.flow = 'import' AND (? IS NULL OR t.partner_iso3 = ?) AND (? IS NULL OR t.reporter_iso3 = ?))
    )`);
    const origin = filters.originIso3 || null;
    const target = filters.targetIso3 || null;
    params.push(origin, origin, target, target, origin, origin, target, target);
  }
}

const TRADE_SELECT = `
  SELECT
    t.reporter_iso3 AS reporterIso3,
    er.name AS reporter,
    er.iso2 AS reporterIso2,
    er.region AS reporterRegion,
    t.partner_iso3 AS partnerIso3,
    ep.name AS partner,
    ep.iso2 AS partnerIso2,
    ep.region AS partnerRegion,
    t.flow,
    t.hs_code AS hsCode,
    p.name AS product,
    p.category,
    p.parent_hs AS parentHs,
    p.level,
    t.year,
    t.value_usd AS valueUsd,
    t.quantity,
    t.quantity_unit_code AS quantityUnitCode,
    t.quantity_unit AS quantityUnit,
    t.net_weight_kg AS netWeightKg,
    t.estimation_flag AS estimationFlag,
    'reported' AS status,
    CASE
      WHEN t.quantity IS NOT NULL THEN 'reported'
      WHEN t.estimation_flag IN (2, 6) THEN 'estimated_omitted'
      ELSE 'not_reported'
    END AS quantityStatus,
    CASE
      WHEN t.net_weight_kg IS NOT NULL THEN 'reported'
      WHEN t.estimation_flag IN (4, 6) THEN 'estimated_omitted'
      ELSE 'not_reported'
    END AS weightStatus,
    t.retrieved_at AS retrievedAt,
    'United Nations Comtrade' AS source,
    'https://comtradeplus.un.org/' AS sourceUrl
  FROM trade_flows t
  JOIN economies er ON er.iso3 = t.reporter_iso3
  JOIN economies ep ON ep.iso3 = t.partner_iso3
  JOIN products p ON p.hs_code = t.hs_code
`;

export function queryTrade(db, filters) {
  const where = [];
  const params = [];
  clause(filters, where, params);
  const sqlWhere = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const total = db.prepare(`
    SELECT COUNT(*) AS total
    FROM trade_flows t
    JOIN products p ON p.hs_code = t.hs_code
    ${sqlWhere}
  `).get(...params).total;
  const page = filters.page;
  const perPage = filters.perPage;
  const rows = db.prepare(`
    ${TRADE_SELECT}
    ${sqlWhere}
    ORDER BY t.year DESC, t.value_usd DESC, t.reporter_iso3, t.partner_iso3, t.hs_code
    LIMIT ? OFFSET ?
  `).all(...params, perPage, (page - 1) * perPage);
  return { total, page, perPage, pages: Math.max(1, Math.ceil(total / perPage)), rows };
}

const PRICE_SELECT = `
  SELECT
    p.series_code AS seriesCode,
    s.name,
    s.category,
    s.related_hs AS relatedHs,
    p.period,
    p.price_usd AS priceUsd,
    s.unit,
    'reported' AS status,
    p.retrieved_at AS retrievedAt,
    'World Bank Commodity Markets' AS source,
    'https://www.worldbank.org/en/research/commodity-markets' AS sourceUrl
  FROM commodity_prices p
  JOIN price_series s ON s.code = p.series_code
`;

export function queryPrices(db, filters) {
  if (!hasTable(db, "commodity_prices")) return null;
  const where = [];
  const params = [];
  if (filters.codes?.length) {
    where.push(`p.series_code IN (${filters.codes.map(() => "?").join(",")})`);
    params.push(...filters.codes);
  }
  if (filters.hsCode) {
    where.push("s.related_hs = ?");
    params.push(filters.hsCode);
  }
  if (filters.from) {
    where.push("p.period >= ?");
    params.push(filters.from);
  }
  if (filters.to) {
    where.push("p.period <= ?");
    params.push(filters.to);
  }
  const sqlWhere = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const total = db.prepare(`
    SELECT COUNT(*) AS total
    FROM commodity_prices p
    JOIN price_series s ON s.code = p.series_code
    ${sqlWhere}
  `).get(...params).total;
  const page = filters.page;
  const perPage = filters.perPage;
  const rows = db.prepare(`
    ${PRICE_SELECT}
    ${sqlWhere}
    ORDER BY p.period DESC, p.series_code
    LIMIT ? OFFSET ?
  `).all(...params, perPage, (page - 1) * perPage);
  return { total, page, perPage, pages: Math.max(1, Math.ceil(total / perPage)), rows };
}

export function knownHs(db, code) {
  return db.prepare("SELECT hs_code FROM products WHERE hs_code = ?").get(code) || null;
}

const EXCHANGE_SELECT = `
  SELECT
    r.iso3,
    e.iso2,
    e.name,
    e.region,
    r.year,
    r.lcu_per_usd AS lcuPerUsd,
    'LCU per USD, period average' AS unit,
    'reported' AS status,
    r.retrieved_at AS retrievedAt,
    'World Bank WDI' AS source,
    'https://data.worldbank.org/indicator/PA.NUS.FCRF' AS sourceUrl
  FROM exchange_rates r
  JOIN economies e ON e.iso3 = r.iso3
`;

export function queryExchangeRates(db, filters) {
  if (!hasTable(db, "exchange_rates")) return null;
  const where = [];
  const params = [];
  if (filters.iso3) {
    where.push("r.iso3 = ?");
    params.push(filters.iso3);
  }
  if (filters.year) {
    where.push("r.year = ?");
    params.push(filters.year);
  }
  if (filters.from) {
    where.push("r.year >= ?");
    params.push(filters.from);
  }
  if (filters.to) {
    where.push("r.year <= ?");
    params.push(filters.to);
  }
  const sqlWhere = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const total = db.prepare(`SELECT COUNT(*) AS total FROM exchange_rates r ${sqlWhere}`).get(...params).total;
  const rows = db.prepare(`
    ${EXCHANGE_SELECT}
    ${sqlWhere}
    ORDER BY r.year DESC, e.name
    LIMIT ? OFFSET ?
  `).all(...params, filters.perPage, (filters.page - 1) * filters.perPage);
  return { total, page: filters.page, perPage: filters.perPage, pages: Math.max(1, Math.ceil(total / filters.perPage)), rows };
}

const LOGISTICS_SELECT = `
  SELECT
    o.iso3,
    e.iso2,
    e.name,
    e.region,
    o.series_code AS seriesCode,
    s.name AS series,
    s.indicator,
    o.year,
    o.value,
    s.unit,
    'reported' AS status,
    o.retrieved_at AS retrievedAt,
    'World Bank WDI' AS source,
    'https://data.worldbank.org/' AS sourceUrl
  FROM logistics_observations o
  JOIN logistics_series s ON s.code = o.series_code
  JOIN economies e ON e.iso3 = o.iso3
`;

export function queryLogistics(db, filters) {
  if (!hasTable(db, "logistics_observations")) return null;
  const where = [];
  const params = [];
  if (filters.iso3) {
    where.push("o.iso3 = ?");
    params.push(filters.iso3);
  }
  if (filters.codes?.length) {
    where.push(`o.series_code IN (${filters.codes.map(() => "?").join(",")})`);
    params.push(...filters.codes);
  }
  if (filters.year) {
    where.push("o.year = ?");
    params.push(filters.year);
  }
  if (filters.from) {
    where.push("o.year >= ?");
    params.push(filters.from);
  }
  if (filters.to) {
    where.push("o.year <= ?");
    params.push(filters.to);
  }
  const sqlWhere = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const total = db.prepare(`
    SELECT COUNT(*) AS total FROM logistics_observations o ${sqlWhere}
  `).get(...params).total;
  const rows = db.prepare(`
    ${LOGISTICS_SELECT}
    ${sqlWhere}
    ORDER BY o.year DESC, o.series_code, e.name
    LIMIT ? OFFSET ?
  `).all(...params, filters.perPage, (filters.page - 1) * filters.perPage);
  return { total, page: filters.page, perPage: filters.perPage, pages: Math.max(1, Math.ceil(total / filters.perPage)), rows };
}

export function knownPriceSeries(db, code) {
  if (!hasTable(db, "price_series")) return null;
  return db.prepare("SELECT code FROM price_series WHERE code = ?").get(code) || null;
}

export function knownLogisticsSeries(db, code) {
  if (!hasTable(db, "logistics_series")) return null;
  return db.prepare("SELECT code FROM logistics_series WHERE code = ?").get(code) || null;
}

export function knownCategory(db, category) {
  return db.prepare("SELECT 1 AS ok FROM products WHERE category = ? LIMIT 1").get(category) || null;
}
