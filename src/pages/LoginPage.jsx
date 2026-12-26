import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Footer, Header } from "../components/Chrome.jsx";
import { OAuthButtons } from "../components/MemberAuthExtras.jsx";
import { useLanguage } from "../i18n.jsx";

export default function LoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [email, setEmail] = useState(params.get("email") || "");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const oauthError =
    params.get("oauth") === "failed"
      ? t("The Google or LinkedIn sign-in did not complete. Try again or use email and password.", "Masuk Google atau LinkedIn belum selesai. Coba lagi atau gunakan email dan kata sandi.", "La connexion Google ou LinkedIn n’a pas abouti. Réessayez ou utilisez l’e-mail et le mot de passe.")
      : params.get("oauth") === "unconfigured"
        ? t("That sign-in provider is not configured on this site.", "Penyedia masuk itu belum dikonfigurasi di situs ini.", "Ce fournisseur de connexion n’est pas configuré sur ce site.")
        : "";

  async function onSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const body = await response.json();
      if (response.status === 403 && body.code === "unverified") {
        try {
          sessionStorage.setItem("afrixasia-pending-email", body.email || email);
        } catch {
          /* ignore */
        }
        navigate(`/cek-email?email=${encodeURIComponent(body.email || email)}`);
        return;
      }
      if (!response.ok) throw new Error(body.error || t("Sign-in failed.", "Masuk gagal.", "La connexion a échoué."));
      navigate(body.member?.needsProfile ? "/lengkapi-profil" : "/dashboard");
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
            <h1>{t("Member sign-in", "Masuk anggota", "Connexion membre")}</h1>
            <p>
              {t("New to AfriXAsia?", "Belum menjadi anggota?", "Pas encore membre ?")}{" "}
              <Link to="/daftar">{t("Create a membership", "Buat membership", "Créer une adhésion")}</Link>
            </p>
          </div>
          <form className="membership-form" onSubmit={onSubmit}>
            {(error || oauthError) && (
              <div className="form-error" role="alert">
                {error || oauthError}
              </div>
            )}
            <OAuthButtons next="/dashboard" />
            <div className="form-grid">
              <label>
                {t("Email", "Email", "E-mail")}
                <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
              </label>
              <label>
                {t("Password", "Kata sandi", "Mot de passe")}
                <input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
              </label>
            </div>
            <div className="member-form-nav">
              <button className="circle-gold-btn" disabled={saving} type="submit">
                {saving ? t("Signing in…", "Masuk…", "Connexion…") : t("Sign in", "Masuk", "Connexion")} ↗
              </button>
            </div>
          </form>
        </div>
        <Footer />
      </main>
    </>
  );
}
