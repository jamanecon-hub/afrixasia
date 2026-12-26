import brief from "../data/brief.json" with { type: "json" };
import { findCountry, market, wdi } from "./reference.mjs";

const COMMODITY_ALIASES = {
  tea: ["tea", "teh"],
  "cashew nuts": ["cashew", "cashews", "mete", "kacang mete"],
  rice: ["rice", "beras", "padi"],
};

export function profileComplete(member) {
  return (
    String(member?.name || "").trim().length >= 2 &&
    String(member?.jobTitle || member?.title || "").trim().length >= 2 &&
    String(member?.country || "").trim().length >= 2 &&
    String(member?.sector || member?.category || "").trim().length >= 2 &&
    String(member?.bio || "").trim().length >= 20
  );
}

const PERSONAS = {
  investor: {
    id: "investor",
    label: { en: "Investor / finance", id: "Investor / keuangan", fr: "Investisseur / finance" },
    indicators: ["NY.GDP.MKTP.KD.ZG", "NY.GDP.PCAP.CD", "BX.GSR.NFSV.CD", "BM.GSR.NFSV.CD"],
    keywords: ["invest", "investor", "fund", "capital", "portfolio", "finance", "bank", "equity", "venture", "private equity", "asset", "modal", "investasi", "keuangan"],
  },
  trade: {
    id: "trade",
    label: { en: "Trade / exporter-importer", id: "Perdagangan / eksportir-importir", fr: "Commerce / exportateur-importateur" },
    indicators: ["TX.VAL.FOOD.ZS.UN", "TM.VAL.FOOD.ZS.UN", "TX.VAL.AGRI.ZS.UN", "TM.VAL.AGRI.ZS.UN"],
    keywords: ["export", "import", "trade", "buyer", "supplier", "sourcing", "shipment", "commodity", "eksport", "impor", "perdagangan", "trader"],
  },
  energy: {
    id: "energy",
    label: { en: "Energy", id: "Energi", fr: "Énergie" },
    indicators: ["NY.GDP.MKTP.KD.ZG", "NY.GDP.PCAP.CD", "SP.POP.TOTL", "BX.GSR.NFSV.CD"],
    keywords: ["energy", "power", "renewable", "solar", "electric", "energi", "listrik"],
  },
  minerals: {
    id: "minerals",
    label: { en: "Minerals / mining", id: "Mineral / pertambangan", fr: "Minerais / mines" },
    indicators: ["NY.GDP.PCAP.CD", "NY.GDP.MKTP.KD.ZG", "TX.VAL.AGRI.ZS.UN", "SP.POP.TOTL"],
    keywords: ["mineral", "mining", "mine", "copper", "cobalt", "nickel", "lithium", "gold", "tambang", "nikel", "tembaga"],
  },
  agribusiness: {
    id: "agribusiness",
    label: { en: "Agribusiness / food", id: "Agribisnis / pangan", fr: "Agroalimentaire" },
    indicators: ["TX.VAL.FOOD.ZS.UN", "TM.VAL.FOOD.ZS.UN", "TX.VAL.AGRI.ZS.UN", "TM.VAL.AGRI.ZS.UN"],
    keywords: ["agri", "food", "tea", "rice", "cocoa", "coffee", "cashew", "farm", "crop", "pangan", "teh", "beras", "kakao", "kopi", "mete"],
  },
  infrastructure: {
    id: "infrastructure",
    label: { en: "Infrastructure / logistics", id: "Infrastruktur / logistik", fr: "Infrastructure / logistique" },
    indicators: ["NY.GDP.MKTP.KD.ZG", "IT.NET.USER.ZS", "BX.GSR.NFSV.CD", "SP.POP.TOTL"],
    keywords: ["infrastructure", "port", "logistics", "rail", "construction", "shipping", "infrastruktur", "pelabuhan", "logistik"],
  },
  advisory: {
    id: "advisory",
    label: { en: "Advisory / consulting", id: "Advisory / konsultansi", fr: "Conseil" },
    indicators: ["NY.GDP.PCAP.CD", "IT.NET.USER.ZS", "BX.GSR.CCIS.CD", "SL.TLF.TOTL.IN"],
    keywords: ["consult", "advisory", "advisor", "counsel", "konsultan", "nasihat"],
  },
  policy: {
    id: "policy",
    label: { en: "Policy / research", id: "Kebijakan / riset", fr: "Politique / recherche" },
    indicators: ["SE.TER.ENRR", "SE.XPD.TOTL.GD.ZS", "NY.GDP.MKTP.KD.ZG", "SL.UEM.TOTL.ZS"],
    keywords: ["policy", "research", "government", "academic", "think tank", "university", "kebijakan", "riset", "peneliti"],
  },
};

const SECTOR_PERSONA = {
  "Food & agriculture": "agribusiness",
  "Apparel & textiles": "trade",
  "Business & IT services": "advisory",
  Workforce: "advisory",
  "Education & courses": "policy",
  "Film & media": "advisory",
  "Music & entertainment": "advisory",
  "Services (aggregate)": "trade",
  Energy: "energy",
  Minerals: "minerals",
  Infrastructure: "infrastructure",
  Finance: "investor",
};

function textBlob(member) {
  return [member.jobTitle, member.role, member.sector, member.category, member.corridor, member.bio, member.organization]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function scorePersona(member) {
  const blob = textBlob(member);
  const scores = Object.fromEntries(Object.keys(PERSONAS).map((id) => [id, 0]));
  for (const persona of Object.values(PERSONAS)) {
    for (const keyword of persona.keywords) {
      if (blob.includes(keyword)) scores[persona.id] += keyword.length > 5 ? 3 : 2;
    }
  }
  const sectorPersona = SECTOR_PERSONA[member.sector] || SECTOR_PERSONA[member.category];
  if (sectorPersona) scores[sectorPersona] += 4;
  const title = String(member.jobTitle || member.role || "").toLowerCase();
  if (/invest|fund|financ|bank|capital/.test(title)) scores.investor += 5;
  if (/export|import|trader|buyer|supplier|sourcing/.test(title)) scores.trade += 5;
  if (/consult|advis/.test(title)) scores.advisory += 5;
  if (/policy|research|analyst|professor/.test(title)) scores.policy += 5;
  if (/energy|power/.test(title)) scores.energy += 5;
  if (/mine|mineral/.test(title)) scores.minerals += 5;
  if (/agri|farm|food/.test(title)) scores.agribusiness += 5;
  if (/infra|logistic|port/.test(title)) scores.infrastructure += 5;
  const ranked = Object.entries(scores).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    if (a[0] === sectorPersona) return -1;
    if (b[0] === sectorPersona) return 1;
    return 0;
  });
  const winner = ranked[0][1] > 0 ? ranked[0][0] : "trade";
  return { id: winner, scores, ranked: ranked.map(([id, score]) => ({ id, score })) };
}

export function memberPersonaId(member) {
  return scorePersona(member || {}).id;
}

function countryOf(member) {
  return findCountry(member.country) || null;
}

const PERSONA_CORRIDORS = {
  investor: [
    ["India", "Senegal", "Rice"],
    ["Thailand", "Senegal", "Rice"],
    ["Tanzania", "India", "Cashew nuts"],
  ],
  trade: [
    ["Kenya", "Pakistan", "Tea"],
    ["India", "Senegal", "Rice"],
    ["Tanzania", "Vietnam", "Cashew nuts"],
  ],
  agribusiness: [
    ["Kenya", "Pakistan", "Tea"],
    ["Tanzania", "Vietnam", "Cashew nuts"],
    ["Tanzania", "India", "Cashew nuts"],
  ],
  policy: [
    ["Thailand", "Senegal", "Rice"],
    ["India", "Senegal", "Rice"],
  ],
  advisory: [
    ["Tanzania", "India", "Cashew nuts"],
    ["India", "Senegal", "Rice"],
  ],
  energy: [
    ["India", "Senegal", "Rice"],
    ["Kenya", "Pakistan", "Tea"],
  ],
  minerals: [
    ["Tanzania", "India", "Cashew nuts"],
    ["Kenya", "Pakistan", "Tea"],
  ],
  infrastructure: [
    ["Thailand", "Senegal", "Rice"],
    ["Tanzania", "Vietnam", "Cashew nuts"],
  ],
};

function corridorKey(corridor) {
  return `${corridor.origin}|${corridor.target}|${corridor.product}`;
}

function corridorScore(corridor, member, personaId, home) {
  let score = 0;
  const blob = textBlob(member);
  const product = String(corridor.product || "").toLowerCase();
  const commodityPersona = personaId === "agribusiness" || personaId === "trade";
  if (home && (corridor.origin === home.name || corridor.target === home.name) && (commodityPersona || (product && blob.includes(product)))) {
    score += 8;
  }
  if (member.corridor) {
    const wanted = member.corridor.toLowerCase();
    const label = `${corridor.origin} ${corridor.target} ${corridor.product}`.toLowerCase();
    if (label.includes(wanted) || wanted.includes(corridor.origin.toLowerCase()) || wanted.includes(String(corridor.product || "").toLowerCase())) {
      score += 7;
    }
  }
  if (product && blob.includes(product)) score += 5;
  for (const [commodity, aliases] of Object.entries(COMMODITY_ALIASES)) {
    if (product.includes(commodity) && aliases.some((alias) => blob.includes(alias))) score += 6;
  }
  if (home?.region && (findCountry(corridor.origin)?.region === home.region || findCountry(corridor.target)?.region === home.region)) {
    score += 2;
  }
  const preferred = PERSONA_CORRIDORS[personaId] || [];
  if (preferred.some(([origin, target, item]) => origin === corridor.origin && target === corridor.target && item === corridor.product)) {
    score += 4;
  }
  return score;
}

function pickCorridors(member, personaId) {
  const home = countryOf(member);
  const ranked = [...market.corridors]
    .map((corridor) => ({ ...corridor, score: corridorScore(corridor, member, personaId, home) }))
    .sort((a, b) => b.score - a.score || b.valueUSD - a.valueUSD);
  const selected = [];
  for (const corridor of ranked) {
    if (corridor.score < 4) continue;
    if (!selected.some((item) => corridorKey(item) === corridorKey(corridor))) selected.push(corridor);
    if (selected.length === 3) break;
  }
  if (selected.length) return selected;
  return ranked.slice(0, 2);
}

function pickCountries(member, personaId, corridors) {
  const names = [];
  const home = countryOf(member);
  if (home) names.push(home.name);
  const blob = textBlob(member);
  for (const country of wdi.countries) {
    if (blob.includes(country.name.toLowerCase())) names.push(country.name);
  }
  for (const corridor of corridors) {
    names.push(corridor.origin, corridor.target);
  }
  if (personaId === "investor") names.push("Singapore", "Indonesia", "Nigeria", "Kenya");
  if (personaId === "agribusiness" || personaId === "trade") names.push("Kenya", "India", "Vietnam", "Tanzania");
  if (personaId === "policy") names.push("Indonesia", "South Africa", "India");
  if (personaId === "advisory") names.push("Singapore", "Indonesia", "Kenya");
  if (personaId === "energy" || personaId === "minerals") names.push("Indonesia", "Nigeria", "South Africa", "India");
  if (personaId === "infrastructure") names.push("Indonesia", "Kenya", "Singapore", "Egypt");
  if (home?.region === "Africa") names.push("Kenya", "Nigeria", "South Africa", "Senegal");
  if (home?.region === "Asia") names.push("Indonesia", "India", "Singapore", "Vietnam");
  const unique = [];
  for (const name of names) {
    const country = findCountry(name);
    if (country && !unique.includes(country.name)) unique.push(country.name);
  }
  return unique.slice(0, 4).map((name) => {
    const country = findCountry(name);
    return { name: country.name, iso2: country.iso2, iso3: country.iso3, region: country.region };
  });
}

function latestFact(iso3, code) {
  const definition = wdi.indicators.find((item) => item.code === code);
  const row = wdi.latest.find((item) => item.country === iso3 && item.indicator === code);
  if (!definition) return null;
  return {
    code,
    name: definition.name,
    unit: definition.unit,
    country: iso3,
    year: row?.year ?? null,
    value: row?.value ?? null,
    missing: !row || row.value == null,
  };
}

function seriesFor(iso3, code) {
  return wdi.latest
    .filter((item) => item.country === iso3 && item.indicator === code)
    .concat(
      // latest is one row; series comes from observations at request time if needed
      [],
    )
    .map((item) => ({ year: item.year, value: item.value, country: item.country, indicator: item.indicator }));
}

function marketEvidence(member, personaId, countries) {
  const names = new Set(countries.map((item) => item.name));
  const blob = textBlob(member);
  const category =
    personaId === "agribusiness" || member.sector === "Food & agriculture"
      ? "Food & agriculture"
      : member.sector && market.records.some((row) => row.category === member.sector)
        ? member.sector
        : "";
  return market.records
    .filter((row) => names.has(row.country) || (category && row.category === category) || blob.includes(String(row.product || "").toLowerCase()))
    .filter((row) => row.value != null)
    .slice(0, 6)
    .map((row) => ({
      id: row.id,
      country: row.country,
      product: row.product,
      category: row.category,
      summary: row.summary,
      value: row.value,
      unit: row.unit,
      period: row.period,
      source: row.source,
      sourceUrl: row.sourceUrl,
    }));
}

function modulesFor(personaId, member) {
  const first = member.name?.split(" ")[0] || "member";
  const packs = {
    investor: [
      { id: "growth", title: "Growth and income screen", body: `Use GDP growth and GDP per capita as a first screen for ${first}'s market entry, then read services trade as a proxy for commercial depth.` },
      { id: "allocation", title: "Where capital conversations start", body: "Compare Asia and Africa counterparts on the recommended corridors before treating a headline trade value as an investable pipeline." },
    ],
    trade: [
      { id: "flows", title: "Documented trade corridors", body: "Start with the published origin–destination values. A missing corridor is not zero demand." },
      { id: "foodshare", title: "Food and agriculture shares", body: "Food export and import shares show how concentrated a partner is, not available stock or a live order." },
    ],
    agribusiness: [
      { id: "harvest", title: "Crop and food references", body: "Tea, cashew, and rice corridors in the snapshot are historical Comtrade values. Confirm grade, season, and Incoterms separately." },
      { id: "shares", title: "Food trade intensity", body: "Use food export and import shares beside the corridor values when you brief a buyer or supplier." },
    ],
    energy: [
      { id: "context", title: "Macro context for energy work", body: "The observatory snapshot does not publish a dedicated energy-price series. Use growth, income, and services trade as context, and keep fuel claims off this desk." },
      { id: "partners", title: "Priority partner economies", body: "Read the recommended countries as a research list, not as confirmed offtakers." },
    ],
    minerals: [
      { id: "gap", title: "Minerals coverage note", body: "This snapshot has no country mineral-production series. Treat GDP and trade context as background, and do not infer reserves or offtake." },
      { id: "partners", title: "Industrial counterparts", body: "Priority countries are selected from your profile and the published corridors, then checked against available WDI rows." },
    ],
    infrastructure: [
      { id: "digital", title: "Connectivity and services", body: "Internet use and services trade help frame logistics and infrastructure conversations. They are not project pipelines." },
      { id: "scale", title: "Market scale", body: "Population and GDP growth give a first sense of demand scale before a corridor visit." },
    ],
    advisory: [
      { id: "brief", title: "Client briefing pack", body: "Pair one corridor, two country facts, and the missing-data note before you advise a client." },
      { id: "ict", title: "Services and ICT context", body: "ICT service exports help when the mandate is digital or professional services across Asia and Africa." },
    ],
    policy: [
      { id: "human", title: "Human-capital indicators", body: "Tertiary enrolment, education spend, and unemployment are research context. They are not programme evaluations." },
      { id: "coverage", title: "Coverage before comparison", body: "Check whether a country–indicator pair is reported before you write a cross-country sentence." },
    ],
  };
  return packs[personaId] || packs.trade;
}

function briefingMatches(member, countries) {
  const names = new Set(countries.map((item) => item.name.toLowerCase()));
  const blob = textBlob(member);
  const news = Array.isArray(brief.news) ? brief.news : [];
  return news
    .map((item) => {
      const countriesHit = (item.countries || []).filter((name) => names.has(String(name).toLowerCase()) || blob.includes(String(name).toLowerCase()));
      const title = String(item.title || "").toLowerCase();
      const keywordHit = blob.split(/\s+/).filter((word) => word.length > 4 && title.includes(word)).length;
      return { item, score: countriesHit.length * 3 + keywordHit };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ item }) => ({
      title: item.title,
      url: item.url,
      source: item.source,
      date: item.date,
      countries: item.countries || [],
      region: item.region || "",
    }));
}

function commodityMatches(member, corridors) {
  const blob = textBlob(member);
  const hits = [];
  for (const corridor of corridors) {
    const product = String(corridor.product || "");
    const aliases = COMMODITY_ALIASES[product.toLowerCase()] || [product.toLowerCase()];
    if (aliases.some((alias) => blob.includes(alias)) || blob.includes(product.toLowerCase())) {
      hits.push({ product, origin: corridor.origin, target: corridor.target, period: corridor.period });
    }
  }
  return hits;
}

function actionsFor(personaId, countries, corridors, member) {
  const country = countries[0]?.name || "a partner economy";
  const corridor = corridors[0];
  const corridorLabel = corridor ? `${corridor.origin} → ${corridor.target} · ${corridor.product}` : "a published corridor";
  const common = [
    {
      href: `/negara/${countries[0]?.iso3 || "IDN"}`,
      label: {
        en: `Open the ${country} country dossier`,
        id: `Buka dossier negara ${country}`,
        fr: `Ouvrir le dossier pays ${country}`,
      },
    },
    {
      href: "/daily-brief",
      label: { en: "Read the current media brief", id: "Baca media brief terkini", fr: "Lire le brief média actuel" },
    },
    {
      href: "/daftar/circle",
      label: { en: "Publish an optional Circle listing", id: "Publikasikan listing Circle opsional", fr: "Publier une fiche Circle facultative" },
    },
  ];
  const extra = {
    investor: [{ href: "/open-data", label: { en: "Compare GDP growth on Economic Analysis", id: "Bandingkan pertumbuhan PDB di Analisis Ekonomi", fr: "Comparer la croissance du PIB" } }],
    trade: [{ href: "/koridor", label: { en: `Review ${corridorLabel}`, id: `Tinjau ${corridorLabel}`, fr: `Examiner ${corridorLabel}` } }],
    agribusiness: [{ href: "/data-pasar", label: { en: "Filter food and agriculture references", id: "Saring referensi pangan dan pertanian", fr: "Filtrer les références alimentaires" } }],
    energy: [{ href: "/metodologi", label: { en: "Read what this snapshot does not measure", id: "Baca apa yang tidak diukur snapshot ini", fr: "Lire ce que cet instantané ne mesure pas" } }],
    minerals: [{ href: "/kualitas-data", label: { en: "Check coverage before citing a minerals claim", id: "Periksa cakupan sebelum mengutip klaim mineral", fr: "Vérifier la couverture avant de citer les minerais" } }],
    infrastructure: [{ href: "/layanan", label: { en: "See AfriXAsia infrastructure and advisory services", id: "Lihat layanan infrastruktur dan advisory AfriXAsia", fr: "Voir les services infrastructure et conseil" } }],
    advisory: [{ href: "/api-docs", label: { en: "Use the public API in a client note", id: "Pakai API publik dalam catatan klien", fr: "Utiliser l’API publique dans une note client" } }],
    policy: [{ href: "/metodologi", label: { en: "Cite the methodology with any comparison", id: "Cantumkan metodologi pada setiap perbandingan", fr: "Citer la méthodologie avec toute comparaison" } }],
  };
  const regionAction =
    member?.region === "Africa" || findCountry(member?.country)?.region === "Africa"
      ? [{ href: "/koridor", label: { en: "Trace Asia demand for African supply", id: "Telusuri permintaan Asia untuk pasokan Afrika", fr: "Suivre la demande asiatique pour l’offre africaine" } }]
      : [{ href: "/koridor", label: { en: "Trace African demand for Asian supply", id: "Telusuri permintaan Afrika untuk pasokan Asia", fr: "Suivre la demande africaine pour l’offre asiatique" } }];
  return [...(extra[personaId] || extra.trade), ...regionAction, ...common].slice(0, 5);
}

export function buildMemberDashboard(member, observations = []) {
  const persona = scorePersona(member);
  const definition = PERSONAS[persona.id];
  const corridors = pickCorridors(member, persona.id);
  const countries = pickCountries(member, persona.id, corridors);
  const indicators = definition.indicators.map((code) => {
    const meta = wdi.indicators.find((item) => item.code === code);
    return { code, name: meta?.name || code, unit: meta?.unit || "" };
  });
  const facts = countries.flatMap((country) => definition.indicators.map((code) => latestFact(country.iso3, code)).filter(Boolean));
  const chartIndicator = definition.indicators[0];
  const chartCountries = countries.slice(0, 3);
  const chartRows = observations.filter(
    (row) => chartCountries.some((country) => country.iso3 === row.country) && row.indicator === chartIndicator && row.value != null,
  );
  const home = countryOf(member);
  return {
    persona: {
      id: persona.id,
      label: definition.label,
      scores: persona.ranked,
    },
    greeting: {
      name: member.name,
      membershipId: member.membershipId,
      focus: `${definition.label.en} · ${member.sector || "Africa–Asia markets"} · ${member.country || "region not set"}`,
    },
    summary: {
      title: member.jobTitle || "",
      organization: member.organization || "",
      country: member.country || "",
      region: member.region || home?.region || "",
      sector: member.sector || "",
      corridor: member.corridor || "",
      bio: member.bio || "",
    },
    corridors,
    countries,
    indicators,
    facts,
    chart: {
      indicator: chartIndicator,
      indicatorName: wdi.indicators.find((item) => item.code === chartIndicator)?.name || chartIndicator,
      unit: wdi.indicators.find((item) => item.code === chartIndicator)?.unit || "",
      countries: chartCountries,
      rows: chartRows,
    },
    evidence: marketEvidence(member, persona.id, countries),
    modules: modulesFor(persona.id, member),
    actions: actionsFor(persona.id, countries, corridors, member),
    briefings: briefingMatches(member, countries),
    commodities: commodityMatches(member, corridors),
    match: {
      persona: persona.id,
      region: member.region || home?.region || "",
      sector: member.sector || "",
      corridor: member.corridor || "",
      keywords: textBlob(member)
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 4)
        .slice(0, 8),
    },
    note: "Market figures are historical references, not live inventory or orders. A missing row is not zero demand.",
  };
}

export { PERSONAS, seriesFor };
