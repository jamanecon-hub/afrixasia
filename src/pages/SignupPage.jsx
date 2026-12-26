import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categories, market, wdi } from "../../shared/reference.mjs";
import { Footer, Header, Wordmark } from "../components/Chrome.jsx";
import { OAuthButtons, TurnstileField, useAuthCapabilities } from "../components/MemberAuthExtras.jsx";
import { useLanguage } from "../i18n.jsx";

const extraSectors = ["Finance", "Energy", "Minerals", "Infrastructure"];

const empty = {
  name: "",
  email: "",
  password: "",
  organization: "",
  jobTitle: "",
  country: "",
  sector: "Food & agriculture",
  corridor: "",
  bio: "",
};

export default function SignupPage() {
  const { t, sector } = useLanguage();
  const navigate = useNavigate();
  const capabilities = useAuthCapabilities();
  const [form, setForm] = useState(empty);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ ...form, turnstileToken }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || t("Registration was not saved.", "Pendaftaran belum tersimpan.", "L’inscription n’a pas été enregistrée."));
      try {
        sessionStorage.setItem("afrixasia-pending-email", form.email);
      } catch {
        /* ignore */
      }
      const params = new URLSearchParams({ email: form.email });
      if (body.devVerifyUrl) params.set("dev", body.devVerifyUrl);
      navigate(`/cek-email?${params.toString()}`);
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
        <section className="circle-hero member-auth-hero">
          <div className="circle-hero-copy">
            <span className="circle-overline">AFRIXASIA · MEMBERSHIP</span>
            <h1>{t("Join as a member.\nOpen your desk.", "Daftar sebagai anggota.\nBuka meja Anda.", "Adhérez.\nOuvrez votre bureau.")}</h1>
            <p>
              {t(
                "Create an AfriXAsia membership with your name, work, country, and a short bio. We send a verification email; the member dashboard opens after you confirm.",
                "Buat membership AfriXAsia dengan nama, pekerjaan, negara, dan bio singkat. Kami mengirim email verifikasi; dashboard anggota terbuka setelah Anda konfirmasi.",
                "Créez une adhésion AfriXAsia avec votre nom, votre fonction, votre pays et une courte biographie. Un e-mail de vérification est envoyé ; le tableau de bord s’ouvre après confirmation.",
              )}
            </p>
            <p className="circle-hero-foot">
              <span>{t("Password stays on the account", "Kata sandi tetap di akun", "Le mot de passe reste sur le compte")}</span>
              <span>{t("Dashboard waits for email confirmation", "Dashboard menunggu konfirmasi email", "Le tableau de bord attend la confirmation")}</span>
            </p>
          </div>
          <div className="circle-art" aria-hidden="true">
            <div className="membership-card">
              <div className="membership-card-top">
                <Wordmark />
                <span>MEMBER</span>
              </div>
              <div className="card-emblem">
                <Wordmark symbol />
              </div>
              <div className="membership-card-bottom">
                <b>{t("Your desk follows your brief.", "Meja Anda mengikuti brief Anda.", "Votre bureau suit votre note.")}</b>
                <span>ASIA · AFRICA</span>
              </div>
            </div>
          </div>
        </section>

        <div className="member-application membership-path">
          <div className="application-heading">
            <span className="eyebrow">AFRIXASIA MEMBER</span>
            <h1>{t("Member sign-up", "Pendaftaran anggota", "Inscription membre")}</h1>
            <p>
              {t(
                "Already a member?",
                "Sudah menjadi anggota?",
                "Déjà membre ?",
              )}{" "}
              <Link to="/masuk">{t("Sign in", "Masuk", "Connexion")}</Link>
            </p>
          </div>
          <form className="membership-form" onSubmit={onSubmit}>
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
            <OAuthButtons next="/lengkapi-profil" />
            <datalist id="member-countries">
              {wdi.countries.map((country) => (
                <option key={country.iso3} value={country.name} />
              ))}
            </datalist>
            <datalist id="member-corridors">
              {market.corridors.map((item) => (
                <option key={`${item.origin}-${item.target}-${item.product}`} value={`${item.origin} → ${item.target} · ${item.product}`} />
              ))}
            </datalist>
            <div className="form-grid">
              <label>
                {t("Full name", "Nama lengkap", "Nom complet")}
                <small>{t("Required", "Wajib diisi", "Obligatoire")}</small>
                <input required minLength={2} maxLength={120} autoComplete="name" value={form.name} onChange={(event) => set("name", event.target.value)} />
              </label>
              <label>
                {t("Email", "Email", "E-mail")}
                <small>{t("Required", "Wajib diisi", "Obligatoire")}</small>
                <input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={(event) => set("email", event.target.value)} />
              </label>
              <label>
                {t("Password", "Kata sandi", "Mot de passe")}
                <small>{t("At least 8 characters", "Minimal 8 karakter", "Au moins 8 caractères")}</small>
                <input required type="password" minLength={8} autoComplete="new-password" value={form.password} onChange={(event) => set("password", event.target.value)} />
              </label>
              <label>
                {t("Organization", "Organisasi", "Organisation")}
                <small>{t("Optional", "Opsional", "Facultatif")}</small>
                <input maxLength={160} autoComplete="organization" value={form.organization} onChange={(event) => set("organization", event.target.value)} />
              </label>
              <label>
                {t("Role / title", "Peran / jabatan", "Rôle / fonction")}
                <small>{t("Required", "Wajib diisi", "Obligatoire")}</small>
                <input required minLength={2} maxLength={120} value={form.jobTitle} onChange={(event) => set("jobTitle", event.target.value)} />
              </label>
              <label>
                {t("Country / region", "Negara / kawasan", "Pays / région")}
                <small>{t("Required", "Wajib diisi", "Obligatoire")}</small>
                <input required minLength={2} maxLength={80} list="member-countries" value={form.country} onChange={(event) => set("country", event.target.value)} />
              </label>
              <label>
                {t("Primary focus sector", "Sektor fokus utama", "Secteur principal")}
                <small>{t("Required", "Wajib diisi", "Obligatoire")}</small>
                <select required value={form.sector} onChange={(event) => set("sector", event.target.value)}>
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
                <small>{t("Optional", "Opsional", "Facultatif")}</small>
                <input maxLength={120} list="member-corridors" value={form.corridor} onChange={(event) => set("corridor", event.target.value)} />
              </label>
              <label className="form-full">
                {t("Profile bio / goals", "Bio profil / tujuan", "Biographie / objectifs")}
                <small>{t("Required · used to tailor your dashboard", "Wajib · dipakai untuk menyesuaikan dashboard", "Obligatoire · sert à adapter le tableau de bord")}</small>
                <textarea required minLength={20} maxLength={2000} rows={5} value={form.bio} onChange={(event) => set("bio", event.target.value)} />
              </label>
            </div>
            <TurnstileField siteKey={capabilities.turnstileSiteKey} onToken={setTurnstileToken} />
            <div className="member-form-nav">
              <button className="circle-gold-btn" disabled={saving || (capabilities.turnstileSiteKey && !turnstileToken)} type="submit">
                {saving ? t("Saving…", "Menyimpan…", "Enregistrement…") : t("Create membership", "Buat membership", "Créer l’adhésion")} ↗
              </button>
            </div>
          </form>
        </div>
        <Footer />
      </main>
    </>
  );
}
