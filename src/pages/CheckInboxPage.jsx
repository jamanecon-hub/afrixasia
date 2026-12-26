import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Footer, Header } from "../components/Chrome.jsx";
import { useLanguage } from "../i18n.jsx";

export default function CheckInboxPage() {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  const email = params.get("email") || (() => {
    try {
      return sessionStorage.getItem("afrixasia-pending-email") || "";
    } catch {
      return "";
    }
  })();
  const devUrl = params.get("dev") || "";
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  async function resend() {
    setSaving(true);
    setStatus("");
    try {
      const response = await fetch("/api/auth/resend", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ email }),
      });
      const body = await response.json();
      if (response.status === 429) {
        throw new Error(
          body.error ||
            t("Wait 60 seconds before requesting another verification email.", "Tunggu 60 detik sebelum meminta email verifikasi lagi.", "Attendez 60 secondes avant de redemander un e-mail de vérification."),
        );
      }
      if (!response.ok) throw new Error(body.error || "Resend failed.");
      setStatus(
        body.mail?.sent
          ? t("A new verification email is on its way.", "Email verifikasi baru sedang dikirim.", "Un nouvel e-mail de vérification est en route.")
          : t("Verification was prepared. If outbound email is not connected, ask the secretariat to check delivery.", "Verifikasi disiapkan. Jika email keluar belum terhubung, minta sekretariat memeriksa pengiriman.", "La vérification est prête. Si l’envoi n’est pas connecté, demandez au secrétariat de vérifier."),
      );
    } catch (err) {
      setStatus(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Header active="daftar" />
      <main>
        <section className="membership-welcome">
          <span className="eyebrow">AFRIXASIA MEMBER</span>
          <h2>{t("Check your inbox.", "Periksa kotak masuk Anda.", "Consultez votre boîte de réception.")}</h2>
          <p>
            {t(
              `We sent a verification link to ${email || "your email"}. Open it to confirm membership and enter your dashboard.`,
              `Kami mengirim tautan verifikasi ke ${email || "email Anda"}. Buka tautan itu untuk mengonfirmasi membership dan masuk ke dashboard.`,
              `Nous avons envoyé un lien de vérification à ${email || "votre e-mail"}. Ouvrez-le pour confirmer l’adhésion et ouvrir le tableau de bord.`,
            )}
          </p>
          <p>
            {t(
              "The member dashboard stays closed until that link is used.",
              "Dashboard anggota tetap tertutup sampai tautan itu digunakan.",
              "Le tableau de bord reste fermé tant que ce lien n’est pas utilisé.",
            )}
          </p>
          {devUrl && (
            <p className="notice">
              {t("Local verification link:", "Tautan verifikasi lokal:", "Lien de vérification local :")}{" "}
              <a href={devUrl}>{devUrl}</a>
            </p>
          )}
          {status && <p className="notice">{status}</p>}
          <div className="form-actions">
            <button className="circle-gold-btn" type="button" disabled={saving || !email} onClick={resend}>
              {saving ? t("Sending…", "Mengirim…", "Envoi…") : t("Resend verification email", "Kirim ulang email verifikasi", "Renvoyer l’e-mail de vérification")}
            </button>
            <Link className="btn" to="/masuk">
              {t("Back to sign-in", "Kembali ke masuk", "Retour à la connexion")}
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
