import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { categories, market, wdi } from "../../shared/reference.mjs";
import { Footer, Header, Wordmark } from "../components/Chrome.jsx";
import TimeSeriesChart from "../components/TimeSeriesChart.jsx";
import { useLanguage } from "../i18n.jsx";

const extraSectors = ["Finance", "Energy", "Minerals", "Infrastructure"];

function personaLabel(t, persona) {
  if (!persona) return "";
  return t(persona.label.en, persona.label.id, persona.label.fr);
}

function moduleCopy(t, item) {
  const copy = {
    growth: [t("Growth and income screen", "Saringan pertumbuhan dan pendapatan", "Filtre croissance et revenu"), t("Use GDP growth and GDP per capita as a first screen for market entry, then read services trade as a proxy for commercial depth.", "Gunakan pertumbuhan PDB dan PDB per kapita sebagai saringan awal masuk pasar, lalu baca perdagangan jasa sebagai proksi kedalaman komersial.", "Utilisez la croissance du PIB et le PIB par habitant comme premier filtre, puis le commerce de services comme indicateur de profondeur commerciale.")],
    allocation: [t("Where capital conversations start", "Di mana percakapan modal dimulai", "Où commencent les conversations de capital"), t("Compare Asia and Africa counterparts on the recommended corridors before treating a headline trade value as an investable pipeline.", "Bandingkan mitra Asia dan Afrika pada koridor yang disarankan sebelum memperlakukan nilai perdagangan sebagai pipeline investasi.", "Comparez les contreparties d’Asie et d’Afrique sur les corridors recommandés avant de traiter une valeur commerciale comme un pipeline investissable.")],
    flows: [t("Documented trade corridors", "Koridor perdagangan terdokumentasi", "Corridors commerciaux documentés"), t("Start with the published origin–destination values. A missing corridor is not zero demand.", "Mulai dari nilai asal–tujuan yang dipublikasikan. Koridor yang hilang bukan permintaan nol.", "Partez des valeurs origine–destination publiées. Un corridor absent n’est pas une demande nulle.")],
    foodshare: [t("Food and agriculture shares", "Porsi pangan dan pertanian", "Parts alimentaires et agricoles"), t("Food export and import shares show how concentrated a partner is, not available stock or a live order.", "Porsi ekspor dan impor pangan menunjukkan konsentrasi mitra, bukan stok tersedia atau pesanan berjalan.", "Les parts d’export et d’import alimentaires montrent la concentration d’un partenaire, pas un stock ni une commande.")],
    harvest: [t("Crop and food references", "Referensi tanaman dan pangan", "Références agricoles et alimentaires"), t("Tea, cashew, and rice corridors in the snapshot are historical Comtrade values. Confirm grade, season, and Incoterms separately.", "Koridor teh, mete, dan beras pada snapshot adalah nilai Comtrade historis. Konfirmasikan grade, musim, dan Incoterms secara terpisah.", "Les corridors thé, cajou et riz sont des valeurs Comtrade historiques. Confirmez grade, saison et Incoterms séparément.")],
    shares: [t("Food trade intensity", "Intensitas perdagangan pangan", "Intensité du commerce alimentaire"), t("Use food export and import shares beside the corridor values when you brief a buyer or supplier.", "Gunakan porsi ekspor dan impor pangan di samping nilai koridor saat menyusun brief buyer atau supplier.", "Utilisez les parts alimentaires à côté des valeurs de corridor pour un brief acheteur ou fournisseur.")],
    context: [t("Macro context for energy work", "Konteks makro untuk kerja energi", "Contexte macro pour l’énergie"), t("The observatory snapshot does not publish a dedicated energy-price series. Use growth, income, and services trade as context.", "Snapshot observatorium tidak memuat seri harga energi khusus. Gunakan pertumbuhan, pendapatan, dan perdagangan jasa sebagai konteks.", "L’instantané ne publie pas de série de prix de l’énergie. Utilisez croissance, revenu et commerce de services comme contexte.")],
    partners: [t("Priority partner economies", "Ekonomi mitra prioritas", "Économies partenaires prioritaires"), t("Read the recommended countries as a research list, not as confirmed offtakers.", "Baca negara yang disarankan sebagai daftar riset, bukan offtaker yang sudah dikonfirmasi.", "Lisez les pays recommandés comme une liste de recherche, pas comme des acheteurs confirmés.")],
    gap: [t("Minerals coverage note", "Catatan cakupan mineral", "Note de couverture des minerais"), t("This snapshot has no country mineral-production series. Treat GDP and trade context as background, and do not infer reserves or offtake.", "Snapshot ini tidak memiliki seri produksi mineral negara. Perlakukan PDB dan perdagangan sebagai latar, jangan menyimpulkan cadangan atau offtake.", "Cet instantané n’a pas de série de production minière. Traitez PIB et commerce comme contexte, sans en déduire réserves ou offtake.")],
    digital: [t("Connectivity and services", "Konektivitas dan jasa", "Connectivité et services"), t("Internet use and services trade help frame logistics and infrastructure conversations. They are not project pipelines.", "Penggunaan internet dan perdagangan jasa membantu membingkai percakapan logistik dan infrastruktur. Itu bukan pipeline proyek.", "L’usage d’Internet et le commerce de services cadrent les échanges logistiques. Ce ne sont pas des pipelines de projets.")],
    scale: [t("Market scale", "Skala pasar", "Échelle du marché"), t("Population and GDP growth give a first sense of demand scale before a corridor visit.", "Populasi dan pertumbuhan PDB memberi gambaran awal skala permintaan sebelum kunjungan koridor.", "La population et la croissance du PIB donnent une première idée de l’échelle de la demande.")],
    brief: [t("Client briefing pack", "Paket brief klien", "Dossier de brief client"), t("Pair one corridor, two country facts, and the missing-data note before you advise a client.", "Padukan satu koridor, dua fakta negara, dan catatan data hilang sebelum menasihati klien.", "Associez un corridor, deux faits pays et la note sur les données manquantes avant de conseiller un client.")],
    ict: [t("Services and ICT context", "Konteks jasa dan TIK", "Contexte services et TIC"), t("ICT service exports help when the mandate is digital or professional services across Asia and Africa.", "Ekspor jasa TIK membantu bila mandatnya layanan digital atau profesional lintas Asia dan Afrika.", "Les exportations de services TIC aident lorsque le mandat porte sur les services numériques ou professionnels.")],
    human: [t("Human-capital indicators", "Indikator modal manusia", "Indicateurs de capital humain"), t("Tertiary enrolment, education spend, and unemployment are research context. They are not programme evaluations.", "Angka partisipasi tersier, belanja pendidikan, dan pengangguran adalah konteks riset. Itu bukan evaluasi program.", "Les inscriptions tertiaires, les dépenses d’éducation et le chômage sont un contexte de recherche, pas une évaluation de programme.")],
    coverage: [t("Coverage before comparison", "Cakupan sebelum perbandingan", "Couverture avant comparaison"), t("Check whether a country–indicator pair is reported before you write a cross-country sentence.", "Periksa apakah pasangan negara–indikator dilaporkan sebelum menulis kalimat lintas negara.", "Vérifiez qu’un couple pays–indicateur est renseigné avant d’écrire une comparaison.")],
  };
  const pair = copy[item.id];
  return pair ? { title: pair[0], body: pair[1] } : item;
}

export default function DashboardPage() {
  const { t, sector, formatValue } = useLanguage();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const welcome = params.get("welcome") === "1";
  const [payload, setPayload] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(null);

  async function load() {
    const response = await fetch("/api/dashboard");
    const body = await response.json();
    if (response.status === 401) {
      navigate("/masuk");
      return;
    }
    if (response.status === 403) {
      navigate(`/cek-email?email=${encodeURIComponent(body.email || "")}`);
      return;
    }
    if (response.status === 409 && body.code === "need_profile") {
      navigate("/lengkapi-profil");
      return;
    }
    if (!response.ok) throw new Error(body.error || "Dashboard unavailable.");
    setPayload(body);
    setForm({
      name: body.member.name || "",
      organization: body.member.organization || "",
      jobTitle: body.member.jobTitle || "",
      country: body.member.country || "",
      sector: body.member.sector || "Food & agriculture",
      corridor: body.member.corridor || "",
      bio: body.member.bio || "",
    });
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, []);

  async function saveProfile(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/member/profile", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(form),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Profile was not saved.");
      setPayload({ member: body.member, dashboard: body.dashboard });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST", headers: { accept: "application/json" } });
    navigate("/masuk");
  }

  if (!payload && !error) {
    return (
      <>
        <Header active="daftar" />
        <main>
          <p role="status">{t("Opening your member desk…", "Membuka meja anggota…", "Ouverture de votre bureau membre…")}</p>
        </main>
      </>
    );
  }

  const member = payload?.member;
  const dashboard = payload?.dashboard;
  const labels = Object.fromEntries((dashboard?.chart.countries || []).map((country) => [country.iso3, country.name]));
  const chartRows = (dashboard?.chart.rows || []).map((row) => ({ ...row, country: row.country }));

  return (
    <>
      <Header active="daftar" />
      {member && (
        <div className="account-strip">
          <span>
            {member.name} · {member.membershipId} · {member.email}
          </span>
          <div>
            <Link to="/daftar/circle">{t("Circle listing", "Listing Circle", "Fiche Circle")}</Link>
            <button className="btn" type="button" onClick={signOut}>
              {t("Sign out", "Keluar", "Déconnexion")}
            </button>
          </div>
        </div>
      )}
      <main className="member-dashboard">
        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}
        {dashboard && member && (
          <>
            <section className="dashboard-hero">
              <div>
                <span className="eyebrow">AFRIXASIA MEMBER · {personaLabel(t, dashboard.persona)}</span>
                <h1>
                  {welcome
                    ? t(`Welcome to AfriXAsia membership, ${member.name}.`, `Selamat bergabung di membership AfriXAsia, ${member.name}.`, `Bienvenue dans l’adhésion AfriXAsia, ${member.name}.`)
                    : t(`Your desk, ${member.name}.`, `Meja Anda, ${member.name}.`, `Votre bureau, ${member.name}.`)}
                </h1>
                <p>
                  {personaLabel(t, dashboard.persona)} · {categories.includes(member.sector) ? sector(member.sector) : member.sector} · {member.country}
                </p>
                <p>
                  {t(
                    "This desk is assembled from your role, country, sector, and bio. Update the profile below and the recommendations change with it.",
                    "Meja ini disusun dari peran, negara, sektor, dan bio Anda. Perbarui profil di bawah, rekomendasi ikut berubah.",
                    "Ce bureau est composé à partir de votre fonction, pays, secteur et biographie. Mettez le profil à jour et les recommandations suivent.",
                  )}
                </p>
              </div>
              <article className="vcard vcard-front dashboard-card">
                <div>
                  <Wordmark />
                  <span className="vcard-kicker">AFRIXASIA MEMBER</span>
                </div>
                <div>
                  <h3>{member.name}</h3>
                  <p>{member.organization || t("Individual member", "Anggota individu", "Membre individuel")}</p>
                </div>
                <span>
                  {member.membershipId} · {member.country}
                </span>
              </article>
            </section>

            {welcome && (
              <p className="notice">
                {t(
                  "Your email is verified. A welcome greeting was prepared for your membership; if outbound email is connected, it was sent to your inbox.",
                  "Email Anda terverifikasi. Sapaan selamat datang disiapkan untuk membership Anda; jika email keluar terhubung, pesan itu dikirim ke kotak masuk.",
                  "Votre e-mail est vérifié. Un message de bienvenue a été préparé ; s’il l’envoi est connecté, il a été adressé à votre boîte.",
                )}
              </p>
            )}

            <div className="sectionhead">
              <h2>{t("Recommended corridors", "Koridor yang disarankan", "Corridors recommandés")}</h2>
              <span>
                {t(
                  "Market figures are historical references, not live inventory or orders. A missing row is not zero demand.",
                  "Angka pasar adalah referensi historis, bukan inventori atau pesanan berjalan. Baris yang hilang bukan permintaan nol.",
                  "Les chiffres de marché sont des références historiques, pas un stock ni des commandes. Une ligne absente n’est pas une demande nulle.",
                )}
              </span>
            </div>
            <div className="dashboard-corridors">
              {dashboard.corridors.map((corridor) => (
                <article key={`${corridor.origin}-${corridor.target}-${corridor.product}`}>
                  <span className="eyebrow">
                    {corridor.origin} → {corridor.target}
                  </span>
                  <h3>{corridor.product}</h3>
                  <p>
                    {formatValue(corridor.valueUSD, "USD", true)} USD · {corridor.period} · HS {corridor.hsCode}
                  </p>
                  <a href={corridor.sourceUrl} target="_blank" rel="noreferrer">
                    {t("Source", "Sumber", "Source")} ↗
                  </a>
                </article>
              ))}
            </div>

            <div className="sectionhead">
              <h2>{t("Priority countries", "Negara prioritas", "Pays prioritaires")}</h2>
            </div>
            <div className="dashboard-countries">
              {dashboard.countries.map((country) => (
                <Link key={country.iso3} to={`/negara/${country.iso3}`}>
                  <b>{country.name}</b>
                  <span>{country.region}</span>
                </Link>
              ))}
            </div>

            <div className="sectionhead">
              <h2>{dashboard.chart.indicatorName}</h2>
              <span>{dashboard.chart.unit}</span>
            </div>
            <TimeSeriesChart rows={chartRows} labels={labels} unit={dashboard.chart.unit} />

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{t("Country", "Negara", "Pays")}</th>
                    <th>{t("Indicator", "Indikator", "Indicateur")}</th>
                    <th>{t("Latest", "Terkini", "Dernier")}</th>
                    <th>{t("Year", "Tahun", "Année")}</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard.facts.map((fact) => (
                    <tr key={`${fact.country}-${fact.code}`}>
                      <td>{dashboard.countries.find((country) => country.iso3 === fact.country)?.name || fact.country}</td>
                      <td>{fact.name}</td>
                      <td>{fact.missing ? t("Not reported", "Tidak dilaporkan", "Non renseigné") : formatValue(fact.value, fact.unit)}</td>
                      <td>{fact.year || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="sectionhead">
              <h2>{t("Intelligence for this profile", "Intelijen untuk profil ini", "Renseignement pour ce profil")}</h2>
            </div>
            <div className="dashboard-modules">
              {dashboard.modules.map((item) => {
                const copy = moduleCopy(t, item);
                return (
                  <article key={item.id}>
                    <h3>{copy.title}</h3>
                    <p>{copy.body}</p>
                  </article>
                );
              })}
            </div>

            {dashboard.evidence.length > 0 && (
              <>
                <div className="sectionhead">
                  <h2>{t("Reference records", "Rekaman referensi", "Fiches de référence")}</h2>
                </div>
                <div className="dashboard-evidence">
                  {dashboard.evidence.map((row) => (
                    <article key={row.id}>
                      <span className="eyebrow">
                        {row.country} · {sector(row.category) || row.category}
                      </span>
                      <h3>{row.product}</h3>
                      <p>{row.summary}</p>
                    </article>
                  ))}
                </div>
              </>
            )}

            {dashboard.commodities?.length > 0 && (
              <>
                <div className="sectionhead">
                  <h2>{t("Commodity matches from your bio", "Kecocokan komoditas dari bio Anda", "Correspondances de produits tirées de votre bio")}</h2>
                </div>
                <div className="dashboard-countries">
                  {dashboard.commodities.map((item) => (
                    <span key={`${item.origin}-${item.target}-${item.product}`}>
                      <b>{item.product}</b>
                      <span>
                        {item.origin} → {item.target} · {item.period}
                      </span>
                    </span>
                  ))}
                </div>
              </>
            )}

            {dashboard.briefings?.length > 0 && (
              <>
                <div className="sectionhead">
                  <h2>{t("Briefing matches", "Kecocokan briefing", "Correspondances du brief")}</h2>
                  <span>
                    {t(
                      "Headlines are RSS references. Open the source before citing them.",
                      "Judul adalah referensi RSS. Buka sumber sebelum mengutip.",
                      "Les titres sont des références RSS. Ouvrez la source avant de les citer.",
                    )}
                  </span>
                </div>
                <div className="dashboard-evidence">
                  {dashboard.briefings.map((item) => (
                    <article key={item.url}>
                      <span className="eyebrow">
                        {(item.countries || []).join(" · ") || item.region || item.source}
                      </span>
                      <h3>{item.title}</h3>
                      <a href={item.url} target="_blank" rel="noreferrer">
                        {item.source} ↗
                      </a>
                    </article>
                  ))}
                </div>
              </>
            )}

            <div className="sectionhead">
              <h2>{t("Suggested next actions", "Langkah berikutnya", "Prochaines actions")}</h2>
            </div>
            <ol className="dashboard-actions">
              {dashboard.actions.map((action) => (
                <li key={action.href}>
                  <Link to={action.href}>
                    {typeof action.label === "string" ? action.label : t(action.label.en, action.label.id, action.label.fr)}
                  </Link>
                </li>
              ))}
            </ol>

            <div className="form-actions">
              {member.cardToken && (
                <a className="btn" href={`/api/membership-card?token=${encodeURIComponent(member.cardToken)}`}>
                  {t("Download membership card", "Unduh kartu membership", "Télécharger la carte")}
                </a>
              )}
              <Link className="btn" to="/daftar/circle">
                {t("Optional Circle listing", "Listing Circle opsional", "Fiche Circle facultative")}
              </Link>
            </div>

            <section className="membership-form dashboard-editor">
              <div className="sectionhead">
                <h2>{t("Profile and bio", "Profil dan bio", "Profil et biographie")}</h2>
              </div>
              <form onSubmit={saveProfile}>
                <datalist id="dashboard-countries">
                  {wdi.countries.map((country) => (
                    <option key={country.iso3} value={country.name} />
                  ))}
                </datalist>
                <datalist id="dashboard-corridors">
                  {market.corridors.map((item) => (
                    <option key={`${item.origin}-${item.target}-${item.product}`} value={`${item.origin} → ${item.target} · ${item.product}`} />
                  ))}
                </datalist>
                <div className="form-grid">
                  <label>
                    {t("Full name", "Nama lengkap", "Nom complet")}
                    <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
                  </label>
                  <label>
                    {t("Organization", "Organisasi", "Organisation")}
                    <input value={form.organization} onChange={(event) => setForm({ ...form, organization: event.target.value })} />
                  </label>
                  <label>
                    {t("Role / title", "Peran / jabatan", "Rôle / fonction")}
                    <input required value={form.jobTitle} onChange={(event) => setForm({ ...form, jobTitle: event.target.value })} />
                  </label>
                  <label>
                    {t("Country / region", "Negara / kawasan", "Pays / région")}
                    <input required list="dashboard-countries" value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} />
                  </label>
                  <label>
                    {t("Primary focus sector", "Sektor fokus utama", "Secteur principal")}
                    <select value={form.sector} onChange={(event) => setForm({ ...form, sector: event.target.value })}>
                      {[...categories, ...extraSectors].map((item) => (
                        <option key={item} value={item}>
                          {categories.includes(item) ? sector(item) : t(item, { Finance: "Keuangan", Energy: "Energi", Minerals: "Mineral", Infrastructure: "Infrastruktur" }[item] || item, { Finance: "Finance", Energy: "Énergie", Minerals: "Minerais", Infrastructure: "Infrastructure" }[item] || item)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t("Primary corridor", "Koridor utama", "Corridor principal")}
                    <input list="dashboard-corridors" value={form.corridor} onChange={(event) => setForm({ ...form, corridor: event.target.value })} />
                  </label>
                  <label className="form-full">
                    {t("Profile bio / goals", "Bio profil / tujuan", "Biographie / objectifs")}
                    <textarea required minLength={20} rows={5} value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} />
                  </label>
                </div>
                <div className="member-form-nav">
                  <button className="circle-gold-btn" disabled={saving} type="submit">
                    {saving ? t("Saving…", "Menyimpan…", "Enregistrement…") : t("Update dashboard", "Perbarui dashboard", "Mettre à jour le bureau")}
                  </button>
                </div>
              </form>
            </section>
          </>
        )}
        <Footer />
      </main>
    </>
  );
}
