import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories, market, wdi } from "../../shared/reference.mjs";
import { Footer, Header } from "../components/Chrome.jsx";
import { useLanguage } from "../i18n.jsx";

const extraSectors = ["Finance", "Energy", "Minerals", "Infrastructure"];

export default function CompleteProfilePage() {
  const { t, sector } = useLanguage();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/session")
      .then((response) => response.json())
      .then((body) => {
        if (!body.verified) {
          navigate(body.email ? `/cek-email?email=${encodeURIComponent(body.email)}` : "/masuk");
          return;
        }
        if (!body.needsProfile) {
          navigate("/dashboard");
          return;
        }
        setForm({
          name: body.member?.name || "",
          organization: body.member?.organization || "",
          jobTitle: body.member?.jobTitle || "",
          country: body.member?.country || "",
          sector: body.member?.sector || "Food & agriculture",
          corridor: body.member?.corridor || "",
          bio: body.member?.bio || "",
        });
      })
      .catch(() => navigate("/masuk"));
  }, [navigate]);

  async function onSubmit(event) {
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
      navigate("/dashboard?welcome=1");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Header active="daftar" />
      <main>
        <div className="member-application membership-path">
          <div className="application-heading">
            <span className="eyebrow">AFRIXASIA MEMBER</span>
            <h1>{t("Complete your member desk.", "Lengkapi meja anggota Anda.", "Complétez votre bureau membre.")}</h1>
            <p>
              {t(
                "Your identity is verified. Add the role, country, sector, and bio used to tailor corridors, country notes, and next actions.",
                "Identitas Anda terverifikasi. Tambahkan peran, negara, sektor, dan bio yang dipakai untuk menyesuaikan koridor, catatan negara, dan langkah berikutnya.",
                "Votre identité est vérifiée. Ajoutez la fonction, le pays, le secteur et la biographie utilisés pour adapter corridors, notes pays et prochaines actions.",
              )}
            </p>
          </div>
          {form && (
            <form className="membership-form" onSubmit={onSubmit}>
              {error && (
                <div className="form-error" role="alert">
                  {error}
                </div>
              )}
              <datalist id="complete-countries">
                {wdi.countries.map((country) => (
                  <option key={country.iso3} value={country.name} />
                ))}
              </datalist>
              <datalist id="complete-corridors">
                {market.corridors.map((item) => (
                  <option key={`${item.origin}-${item.target}-${item.product}`} value={`${item.origin} → ${item.target} · ${item.product}`} />
                ))}
              </datalist>
              <div className="form-grid">
                <label>
                  {t("Full name", "Nama lengkap", "Nom complet")}
                  <input required minLength={2} maxLength={120} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
                </label>
                <label>
                  {t("Organization", "Organisasi", "Organisation")}
                  <input maxLength={160} value={form.organization} onChange={(event) => setForm({ ...form, organization: event.target.value })} />
                </label>
                <label>
                  {t("Role / title", "Peran / jabatan", "Rôle / fonction")}
                  <input required minLength={2} maxLength={120} value={form.jobTitle} onChange={(event) => setForm({ ...form, jobTitle: event.target.value })} />
                </label>
                <label>
                  {t("Country / region", "Negara / kawasan", "Pays / région")}
                  <input required minLength={2} maxLength={80} list="complete-countries" value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} />
                </label>
                <label>
                  {t("Primary focus sector", "Sektor fokus utama", "Secteur principal")}
                  <select required value={form.sector} onChange={(event) => setForm({ ...form, sector: event.target.value })}>
                    {[...categories, ...extraSectors].map((item) => (
                      <option key={item} value={item}>
                        {categories.includes(item)
                          ? sector(item)
                          : t(
                              item,
                              { Finance: "Keuangan", Energy: "Energi", Minerals: "Mineral", Infrastructure: "Infrastruktur" }[item] || item,
                              { Finance: "Finance", Energy: "Énergie", Minerals: "Minerais", Infrastructure: "Infrastructure" }[item] || item,
                            )}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {t("Primary corridor", "Koridor utama", "Corridor principal")}
                  <input maxLength={120} list="complete-corridors" value={form.corridor} onChange={(event) => setForm({ ...form, corridor: event.target.value })} />
                </label>
                <label className="form-full">
                  {t("Profile bio / goals", "Bio profil / tujuan", "Biographie / objectifs")}
                  <textarea required minLength={20} maxLength={2000} rows={5} value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} />
                </label>
              </div>
              <div className="member-form-nav">
                <button className="circle-gold-btn" disabled={saving} type="submit">
                  {saving ? t("Saving…", "Menyimpan…", "Enregistrement…") : t("Open my desk", "Buka meja saya", "Ouvrir mon bureau")} ↗
                </button>
              </div>
            </form>
          )}
        </div>
        <Footer />
      </main>
    </>
  );
}
