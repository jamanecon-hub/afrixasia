import { useEffect, useState } from "react";

const verifyRequests = new Map();

function verifyToken(token) {
  if (!verifyRequests.has(token)) {
    verifyRequests.set(
      token,
      fetch("/api/auth/verify", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ token }),
      }).then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "Verification failed.");
        return body;
      }),
    );
  }
  return verifyRequests.get(token);
}
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Footer, Header } from "../components/Chrome.jsx";
import { useLanguage } from "../i18n.jsx";

export default function VerifyEmailPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const [error, setError] = useState("");

  useEffect(() => {
    let cancel = false;
    if (!token) {
      setError(t("This verification link is missing a token.", "Tautan verifikasi ini tidak memiliki token.", "Ce lien de vérification n’a pas de jeton."));
      return undefined;
    }
    verifyToken(token)
      .then((body) => {
        if (!cancel) navigate(body.redirect || "/dashboard?welcome=1", { replace: true });
      })
      .catch((err) => {
        if (!cancel) setError(err.message);
      });
    return () => {
      cancel = true;
    };
  }, [token, navigate, t]);

  return (
    <>
      <Header active="daftar" />
      <main>
        <section className="membership-welcome">
          <span className="eyebrow">AFRIXASIA MEMBER</span>
          <h2>{error ? t("Verification did not complete.", "Verifikasi belum selesai.", "La vérification n’est pas terminée.") : t("Confirming your membership…", "Mengonfirmasi membership Anda…", "Confirmation de votre adhésion…")}</h2>
          {error ? (
            <>
              <p>{error}</p>
              <div className="form-actions">
                <Link className="btn" to="/cek-email">
                  {t("Request a new link", "Minta tautan baru", "Demander un nouveau lien")}
                </Link>
                <Link className="btn" to="/masuk">
                  {t("Sign in", "Masuk", "Connexion")}
                </Link>
              </div>
            </>
          ) : (
            <p>{t("Please wait while we open your member dashboard.", "Mohon tunggu, dashboard anggota sedang dibuka.", "Veuillez patienter pendant l’ouverture du tableau de bord.")}</p>
          )}
        </section>
        <Footer />
      </main>
    </>
  );
}
