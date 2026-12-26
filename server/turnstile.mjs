export function turnstileConfigured() {
  return Boolean(process.env.TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY);
}

export function turnstileSiteKey() {
  return turnstileConfigured() ? String(process.env.TURNSTILE_SITE_KEY) : "";
}

export async function verifyTurnstile(token, ip) {
  if (!turnstileConfigured()) return { ok: true, skipped: true };
  const responseToken = String(token || "").trim();
  if (!responseToken) return { ok: false, reason: "turnstile_required" };
  try {
    const body = new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: responseToken,
    });
    if (ip) body.set("remoteip", ip);
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
    });
    const result = await response.json();
    if (result?.success) return { ok: true };
    return { ok: false, reason: "turnstile_failed" };
  } catch (error) {
    console.error("turnstile", error instanceof Error ? error.message : "failed");
    return { ok: false, reason: "turnstile_failed" };
  }
}
