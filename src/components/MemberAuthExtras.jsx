import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n.jsx";

export function useAuthCapabilities() {
  const [capabilities, setCapabilities] = useState({ google: false, linkedin: false, turnstileSiteKey: "" });
  useEffect(() => {
    let cancel = false;
    fetch("/api/session")
      .then((response) => response.json())
      .then((body) => {
        if (cancel) return;
        setCapabilities({
          google: Boolean(body.providers?.google),
          linkedin: Boolean(body.providers?.linkedin),
          turnstileSiteKey: body.providers?.turnstileSiteKey || "",
        });
      })
      .catch(() => {
        if (!cancel) setCapabilities({ google: false, linkedin: false, turnstileSiteKey: "" });
      });
    return () => {
      cancel = true;
    };
  }, []);
  return capabilities;
}

export function OAuthButtons({ next = "/dashboard" }) {
  const { t } = useLanguage();
  const capabilities = useAuthCapabilities();
  if (!capabilities.google && !capabilities.linkedin) return null;
  const nextQuery = `?next=${encodeURIComponent(next)}`;
  return (
    <div className="member-oauth">
      <p className="member-oauth-label">{t("Continue with a verified work identity", "Lanjut dengan identitas kerja terverifikasi", "Continuer avec une identité professionnelle vérifiée")}</p>
      <div className="member-oauth-actions">
        {capabilities.google && (
          <a className="btn" href={`/api/auth/oauth/google/start${nextQuery}`}>
            {t("Continue with Google", "Lanjut dengan Google", "Continuer avec Google")}
          </a>
        )}
        {capabilities.linkedin && (
          <a className="btn" href={`/api/auth/oauth/linkedin/start${nextQuery}`}>
            {t("Continue with LinkedIn", "Lanjut dengan LinkedIn", "Continuer avec LinkedIn")}
          </a>
        )}
      </div>
      <p className="member-oauth-or">{t("or use email and password", "atau gunakan email dan kata sandi", "ou utilisez l’e-mail et le mot de passe")}</p>
    </div>
  );
}

export function TurnstileField({ siteKey, onToken }) {
  const host = useRef(null);
  const widgetId = useRef(null);

  useEffect(() => {
    if (!siteKey || !host.current) return undefined;
    let cancelled = false;

    function renderWidget() {
      if (cancelled || !window.turnstile || !host.current) return;
      if (widgetId.current != null) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
      widgetId.current = window.turnstile.render(host.current, {
        sitekey: siteKey,
        callback: (token) => onToken(token),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    }

    if (window.turnstile) {
      renderWidget();
    } else {
      const existing = document.querySelector("script[data-afrixasia-turnstile]");
      if (!existing) {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.dataset.afrixasiaTurnstile = "1";
        script.onload = renderWidget;
        document.head.appendChild(script);
      } else {
        existing.addEventListener("load", renderWidget);
      }
    }

    return () => {
      cancelled = true;
      if (widgetId.current != null && window.turnstile) window.turnstile.remove(widgetId.current);
    };
  }, [siteKey, onToken]);

  if (!siteKey) return null;
  return <div className="member-turnstile" ref={host} />;
}
