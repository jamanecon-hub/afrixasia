import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Footer, Header } from "../components/Chrome.jsx";
import { useLanguage } from "../i18n.jsx";

export default function LoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [email, setEmail] = useState(params.get("email") || "");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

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
      navigate("/dashboard");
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
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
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
