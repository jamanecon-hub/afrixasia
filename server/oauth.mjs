import { appBaseUrl } from "./member-auth.mjs";

const PROVIDERS = {
  google: {
    id: "google",
    clientId: () => process.env.GOOGLE_CLIENT_ID || "",
    clientSecret: () => process.env.GOOGLE_CLIENT_SECRET || "",
    authorize: "https://accounts.google.com/o/oauth2/v2/auth",
    token: "https://oauth2.googleapis.com/token",
    userinfo: "https://openidconnect.googleapis.com/v1/userinfo",
    scope: "openid email profile",
  },
  linkedin: {
    id: "linkedin",
    clientId: () => process.env.LINKEDIN_CLIENT_ID || "",
    clientSecret: () => process.env.LINKEDIN_CLIENT_SECRET || "",
    authorize: "https://www.linkedin.com/oauth/v2/authorization",
    token: "https://www.linkedin.com/oauth/v2/accessToken",
    userinfo: "https://api.linkedin.com/v2/userinfo",
    scope: "openid profile email",
  },
};

export function oauthConfigured(provider) {
  const config = PROVIDERS[provider];
  return Boolean(config?.clientId() && config?.clientSecret());
}

export function oauthProviders() {
  return {
    google: oauthConfigured("google"),
    linkedin: oauthConfigured("linkedin"),
  };
}

export function oauthCallbackUrl(req, provider) {
  return `${appBaseUrl(req)}/api/auth/oauth/${provider}/callback`;
}

export function oauthAuthorizeUrl(req, provider, state) {
  const config = PROVIDERS[provider];
  if (!config || !oauthConfigured(provider)) return "";
  const params = new URLSearchParams({
    client_id: config.clientId(),
    redirect_uri: oauthCallbackUrl(req, provider),
    response_type: "code",
    scope: config.scope,
    state,
  });
  if (provider === "google") {
    params.set("access_type", "online");
    params.set("prompt", "select_account");
  }
  return `${config.authorize}?${params.toString()}`;
}

async function readJson(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return { error: text.slice(0, 180) };
  }
}

export async function exchangeOauthCode(req, provider, code) {
  const config = PROVIDERS[provider];
  if (!config || !oauthConfigured(provider)) {
    throw new Error("OAuth provider is not configured.");
  }
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: oauthCallbackUrl(req, provider),
    client_id: config.clientId(),
    client_secret: config.clientSecret(),
  });
  const tokenResponse = await fetch(config.token, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
    body,
  });
  const token = await readJson(tokenResponse);
  if (!tokenResponse.ok || !token.access_token) {
    throw new Error("OAuth token exchange failed.");
  }
  const profileResponse = await fetch(config.userinfo, {
    headers: { authorization: `Bearer ${token.access_token}`, accept: "application/json" },
  });
  const profile = await readJson(profileResponse);
  if (!profileResponse.ok) throw new Error("OAuth profile lookup failed.");
  const email = String(profile.email || "").trim().toLowerCase();
  const verified = profile.email_verified === true || profile.email_verified === "true";
  if (!email || !verified) {
    throw new Error("The identity provider did not return a verified email.");
  }
  return {
    provider,
    sub: String(profile.sub || profile.id || ""),
    email,
    name: String(profile.name || [profile.given_name, profile.family_name].filter(Boolean).join(" ") || email.split("@")[0]),
    avatarUrl: String(profile.picture || ""),
    emailVerified: true,
  };
}

export { PROVIDERS };
