import { randomBytes } from "node:crypto";
import { findCountry } from "../shared/reference.mjs";
import { buildMemberDashboard, profileComplete } from "../shared/member-persona.mjs";
import { membershipCardPdf } from "../shared/card-pdf.mjs";
import {
  appBaseUrl,
  clearOauthCookie,
  clearSessionCookie,
  createOauthState,
  createSessionId,
  createVerificationToken,
  hashPassword,
  hashToken,
  isProductionRuntime,
  readOauthCookie,
  readOauthState,
  readSessionId,
  sessionExpiry,
  setOauthCookie,
  setSessionCookie,
  verificationExpiry,
  verifyPassword,
} from "./member-auth.mjs";
import {
  consumeVerificationToken,
  deleteMember,
  deleteSession,
  findMemberByEmail,
  findMemberById,
  findSession,
  listMembers,
  saveMember,
  saveSession,
  saveVerificationToken,
  storageMode,
} from "./member-store.mjs";
import { sendVerificationEmail, sendWelcomeEmail } from "./welcome-mail.mjs";
import { clientIp, hitRateLimit, peekCooldown, setCooldown } from "./rate-limit.mjs";
import { turnstileConfigured, turnstileSiteKey, verifyTurnstile } from "./turnstile.mjs";
import { notifyCrm } from "./crm-webhook.mjs";
import { syncLoopsContact, syncLoopsVerified } from "./loops.mjs";
import { exchangeOauthCode, oauthAuthorizeUrl, oauthConfigured, oauthProviders } from "./oauth.mjs";

function clip(value, max) {
  return String(value ?? "").trim().slice(0, max);
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function publicAccount(member) {
  if (!member) return null;
  return {
    id: member.id,
    email: member.email,
    name: member.name,
    organization: member.organization || "",
    jobTitle: member.jobTitle || "",
    country: member.country || "",
    region: member.region || "",
    sector: member.sector || member.category || "",
    corridor: member.corridor || "",
    bio: member.bio || "",
    membershipId: member.membershipId || "",
    publicKey: member.publicKey || "",
    profilePath: member.publicKey ? `/anggota/${member.publicKey}` : "",
    emailVerified: Boolean(member.emailVerified),
    cardToken: member.emailVerified ? member.cardToken || "" : "",
    role: member.role || "",
    category: member.category || member.sector || "",
    title: member.title || member.jobTitle || "",
    description: member.description || member.bio || "",
    authProvider: member.authProvider || (member.passwordHash ? "password" : ""),
    avatarUrl: member.avatarUrl || "",
    needsProfile: Boolean(member.emailVerified) && !profileComplete(member),
    createdAt: member.createdAt,
    updatedAt: member.updatedAt,
  };
}

export function authCapabilities() {
  return {
    providers: {
      ...oauthProviders(),
      turnstileSiteKey: turnstileSiteKey(),
    },
    turnstile: turnstileConfigured(),
  };
}

async function issueSession(req, res, member) {
  const id = createSessionId();
  await saveSession({ id, memberId: member.id, expiresAt: sessionExpiry() });
  setSessionCookie(req, res, id);
  return id;
}

export async function currentMember(req) {
  const sessionId = readSessionId(req);
  if (!sessionId) return { sessionId: "", member: null };
  const session = await findSession(sessionId);
  if (!session) return { sessionId, member: null };
  const member = await findMemberById(session.memberId);
  return { sessionId, member };
}

async function issueVerification(member, req) {
  const token = createVerificationToken();
  await saveVerificationToken({
    memberId: member.id,
    tokenHash: hashToken(token),
    expiresAt: verificationExpiry(),
  });
  const verifyUrl = `${appBaseUrl(req)}/verify-email?token=${encodeURIComponent(token)}`;
  const mail = await sendVerificationEmail(member, verifyUrl);
  member.lastVerificationSentAt = new Date().toISOString();
  await saveMember(member);
  return { mail, verifyUrl };
}

function mailPublic(mail) {
  return {
    sent: Boolean(mail?.sent),
    reason: mail?.reason || (mail?.sent ? undefined : "mail_not_configured"),
    channel: mail?.channel,
  };
}

function localVerifyHint(verifyUrl) {
  if (isProductionRuntime()) return undefined;
  if (process.env.MAIL_CAPTURE_FILE || process.env.AFX_DEV_VERIFY === "1") return verifyUrl;
  return undefined;
}

function sendLimited(res, send, retryAfter, error) {
  res.setHeader("retry-after", String(retryAfter || 60));
  send(res, 429, { code: "rate_limited", error, retryAfter });
}

function redirect(res, location) {
  res.statusCode = 302;
  res.setHeader("location", location);
  res.setHeader("cache-control", "no-store");
  res.end();
}

async function sendWelcomeOnce(member) {
  let welcomeMail = { sent: false, reason: "already_sent" };
  if (!member.welcomeSentAt) {
    try {
      welcomeMail = await sendWelcomeEmail(member, membershipCardPdf(member));
    } catch {
      welcomeMail = { sent: false, reason: "mail_failed" };
    }
    if (welcomeMail.sent) member.welcomeSentAt = new Date().toISOString();
  }
  return welcomeMail;
}

function notifyCrmOnce(member, event) {
  if (member.crmNotifiedAt) return;
  member.crmNotifiedAt = new Date().toISOString();
  notifyCrm(member, event);
}

function notifyLoopsVerifiedOnce(member) {
  if (!member?.emailVerified) return;
  if (member.loopsEventSentAt) {
    syncLoopsContact(member);
    return;
  }
  member.loopsEventSentAt = new Date().toISOString();
  syncLoopsVerified(member);
}

function notifyLoopsProfile(member) {
  if (!member?.emailVerified) return;
  if (!member.loopsEventSentAt) {
    notifyLoopsVerifiedOnce(member);
    return;
  }
  syncLoopsContact(member);
}

function applyProfileFields(member, body) {
  const name = clip(body.name ?? member.name, 120);
  const organization = clip(body.organization ?? member.organization, 160);
  const jobTitle = clip(body.jobTitle ?? member.jobTitle, 120);
  const country = clip(body.country ?? member.country, 80);
  const sector = clip(body.sector ?? member.sector, 80);
  const corridor = clip(body.corridor ?? member.corridor, 120);
  const bio = clip(body.bio ?? member.bio, 2000);
  if (name.length < 2 || country.length < 2 || jobTitle.length < 2 || sector.length < 2 || bio.length < 20) {
    return { error: "Name, title, country, sector, and a short bio are required." };
  }
  const countryRow = findCountry(country);
  member.name = name;
  member.organization = organization;
  member.jobTitle = jobTitle;
  member.country = countryRow?.name || country;
  member.region = countryRow?.region || member.region || "";
  member.sector = sector;
  member.corridor = corridor;
  member.bio = bio;
  member.title = member.title || jobTitle;
  return { member };
}

async function finishOauth(req, res, identity) {
  const existing = await findMemberByEmail(identity.email);
  const members = await listMembers();
  const now = new Date().toISOString();
  const publicKey = existing?.publicKey || `axa-${randomBytes(5).toString("hex")}`;
  const membershipId =
    existing?.membershipId || `AXA-${new Date().getFullYear()}-${String(members.length + 1).padStart(4, "0")}`;
  const firstVerification = !existing?.emailVerified;
  const member = {
    ...(existing || {}),
    id: existing?.id || publicKey,
    publicKey,
    membershipId,
    email: identity.email,
    passwordHash: existing?.passwordHash || "",
    emailVerified: true,
    verifiedAt: existing?.verifiedAt || now,
    name: existing?.name || identity.name,
    organization: existing?.organization || "",
    jobTitle: existing?.jobTitle || "",
    country: existing?.country || "",
    region: existing?.region || "",
    sector: existing?.sector || existing?.category || "",
    category: existing?.category || existing?.sector || "",
    corridor: existing?.corridor || "",
    bio: existing?.bio || "",
    title: existing?.title || existing?.jobTitle || identity.name,
    description: existing?.description || existing?.bio || "",
    cardToken: existing?.cardToken || randomBytes(18).toString("hex"),
    publishConsent: existing?.publishConsent === true,
    authProvider: identity.provider,
    avatarUrl: identity.avatarUrl || existing?.avatarUrl || "",
    oauthSub: identity.sub || existing?.oauthSub || "",
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  await sendWelcomeOnce(member);
  if (profileComplete(member)) notifyCrmOnce(member, firstVerification ? "member.verified" : "member.oauth");
  if (profileComplete(member) && firstVerification) notifyLoopsVerifiedOnce(member);
  await saveMember(member);
  await issueSession(req, res, member);
  return member;
}

export async function handleMemberRoute(req, res, url, { send, readForm }) {
  if (url.pathname === "/api/auth/capabilities" && req.method === "GET") {
    send(res, 200, authCapabilities());
    return true;
  }

  const oauthStart = /^\/api\/auth\/oauth\/(google|linkedin)\/start$/.exec(url.pathname);
  if (oauthStart && req.method === "GET") {
    const provider = oauthStart[1];
    if (!oauthConfigured(provider)) {
      redirect(res, `/masuk?oauth=unconfigured`);
      return true;
    }
    const nextPath = clip(url.searchParams.get("next"), 180) || "/dashboard";
    const state = createOauthState(provider, nextPath.startsWith("/") ? nextPath : "/dashboard");
    setOauthCookie(req, res, state);
    redirect(res, oauthAuthorizeUrl(req, provider, state));
    return true;
  }

  const oauthCallback = /^\/api\/auth\/oauth\/(google|linkedin)\/callback$/.exec(url.pathname);
  if (oauthCallback && req.method === "GET") {
    const provider = oauthCallback[1];
    const error = clip(url.searchParams.get("error"), 80);
    const code = clip(url.searchParams.get("code"), 400);
    const state = clip(url.searchParams.get("state"), 500);
    const cookieState = readOauthCookie(req);
    clearOauthCookie(req, res);
    const parsed = readOauthState(state);
    if (error || !oauthConfigured(provider) || !code || !parsed || parsed.provider !== provider || parsed.raw !== cookieState) {
      redirect(res, `/masuk?oauth=failed`);
      return true;
    }
    try {
      const identity = await exchangeOauthCode(req, provider, code);
      const member = await finishOauth(req, res, identity);
      redirect(res, profileComplete(member) ? "/dashboard?welcome=1" : "/lengkapi-profil");
    } catch (caught) {
      console.error("oauth callback", caught instanceof Error ? caught.message : "failed");
      redirect(res, `/masuk?oauth=failed`);
    }
    return true;
  }

  if (url.pathname === "/api/auth/signup" && req.method === "POST") {
    const ip = clientIp(req);
    const ipLimit = await hitRateLimit(`signup:ip:${ip}`, { limit: 8, windowMs: 15 * 60 * 1000 });
    if (!ipLimit.ok) {
      sendLimited(res, send, ipLimit.retryAfter, "Too many sign-up attempts. Wait a few minutes and try again.");
      return true;
    }
    const body = await readForm(req);
    const email = clip(body.email, 200).toLowerCase();
    const password = String(body.password || "");
    const name = clip(body.name, 120);
    const organization = clip(body.organization, 160);
    const jobTitle = clip(body.jobTitle || body.title, 120);
    const country = clip(body.country, 80);
    const sector = clip(body.sector || body.category, 80);
    const corridor = clip(body.corridor, 120);
    const bio = clip(body.bio, 2000);
    if (validEmail(email)) {
      const emailLimit = await hitRateLimit(`signup:email:${email}`, { limit: 3, windowMs: 60 * 60 * 1000 });
      if (!emailLimit.ok) {
        sendLimited(res, send, emailLimit.retryAfter, "This email has reached the sign-up limit. Try again later.");
        return true;
      }
    }
    const turnstile = await verifyTurnstile(body.turnstileToken || body["cf-turnstile-response"], ip);
    if (!turnstile.ok) {
      send(res, 400, { code: turnstile.reason, error: "Complete the anti-bot check before creating a membership." });
      return true;
    }
    if (!validEmail(email)) {
      send(res, 400, { code: "need_email", error: "A valid email is required." });
      return true;
    }
    if (password.length < 8) {
      send(res, 400, { code: "weak_password", error: "Use a password of at least 8 characters." });
      return true;
    }
    if (name.length < 2 || country.length < 2 || jobTitle.length < 2 || sector.length < 2 || bio.length < 20) {
      send(res, 400, { code: "missing_fields", error: "Name, title, country, sector, and a short bio are required." });
      return true;
    }
    const existing = await findMemberByEmail(email);
    if (existing?.passwordHash) {
      send(res, 409, { code: "email_taken", error: "This email already has a membership. Sign in instead." });
      return true;
    }
    const members = await listMembers();
    const now = new Date().toISOString();
    const countryRow = findCountry(country);
    const publicKey = existing?.publicKey || `axa-${randomBytes(5).toString("hex")}`;
    const membershipId =
      existing?.membershipId || `AXA-${new Date().getFullYear()}-${String(members.length + 1).padStart(4, "0")}`;
    const member = {
      ...(existing || {}),
      id: existing?.id || publicKey,
      publicKey,
      membershipId,
      email,
      passwordHash: await hashPassword(password),
      emailVerified: false,
      verifiedAt: "",
      name,
      organization,
      jobTitle,
      country: countryRow?.name || country,
      region: countryRow?.region || clip(body.region, 40),
      sector,
      category: existing?.category || sector,
      corridor,
      bio,
      title: existing?.title || jobTitle,
      description: existing?.description || bio,
      cardToken: existing?.cardToken || randomBytes(18).toString("hex"),
      publishConsent: existing?.publishConsent === true,
      authProvider: existing?.authProvider || "password",
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    await saveMember(member);
    const { mail, verifyUrl } = await issueVerification(member, req);
    await setCooldown(`resend:email:${email}`, 60 * 1000);
    send(res, 200, {
      pendingVerification: true,
      email,
      membershipId,
      mail: mailPublic(mail),
      storage: storageMode(),
      devVerifyUrl: localVerifyHint(verifyUrl),
    });
    return true;
  }

  if (url.pathname === "/api/auth/resend" && req.method === "POST") {
    const body = await readForm(req);
    const email = clip(body.email, 200).toLowerCase();
    const member = validEmail(email) ? await findMemberByEmail(email) : null;
    if (!member || member.emailVerified) {
      send(res, 200, { ok: true, mail: { sent: false, reason: "not_pending" } });
      return true;
    }
    const cooldown = await peekCooldown(`resend:email:${email}`);
    const lastSent = Date.parse(member.lastVerificationSentAt || "") || 0;
    const localWait = lastSent ? Math.ceil((lastSent + 60 * 1000 - Date.now()) / 1000) : 0;
    if (!cooldown.ok || localWait > 0) {
      sendLimited(res, send, Math.max(cooldown.retryAfter, localWait, 1), "Wait 60 seconds before requesting another verification email.");
      return true;
    }
    const hourly = await hitRateLimit(`resend:email:${email}`, { limit: 6, windowMs: 60 * 60 * 1000 });
    if (!hourly.ok) {
      sendLimited(res, send, hourly.retryAfter, "Too many verification emails for this address. Try again later.");
      return true;
    }
    const { mail, verifyUrl } = await issueVerification(member, req);
    await setCooldown(`resend:email:${email}`, 60 * 1000);
    send(res, 200, {
      ok: true,
      email,
      mail: mailPublic(mail),
      retryAfter: 60,
      devVerifyUrl: localVerifyHint(verifyUrl),
    });
    return true;
  }

  if (url.pathname === "/api/auth/verify" && (req.method === "POST" || req.method === "GET")) {
    const body = req.method === "POST" ? await readForm(req) : {};
    const token = clip(body.token || url.searchParams.get("token"), 200);
    if (!token) {
      send(res, 400, { code: "bad_token", error: "A verification token is required." });
      return true;
    }
    const consumed = await consumeVerificationToken(hashToken(token));
    if (!consumed) {
      send(res, 400, { code: "bad_token", error: "This verification link is invalid or has expired." });
      return true;
    }
    const member = await findMemberById(consumed.memberId);
    if (!member) {
      send(res, 404, { code: "missing_member", error: "Member not found." });
      return true;
    }
    if (consumed.alreadyUsed && !member.emailVerified) {
      send(res, 400, { code: "bad_token", error: "This verification link is invalid or has expired." });
      return true;
    }
    const firstVerification = !member.emailVerified;
    member.emailVerified = true;
    member.verifiedAt = member.verifiedAt || new Date().toISOString();
    const welcomeMail = await sendWelcomeOnce(member);
    if (firstVerification) notifyCrmOnce(member, "member.verified");
    if (firstVerification) notifyLoopsVerifiedOnce(member);
    await saveMember(member);
    await issueSession(req, res, member);
    send(res, 200, {
      verified: true,
      member: publicAccount(member),
      welcomeMail: mailPublic(welcomeMail),
      redirect: profileComplete(member) ? "/dashboard?welcome=1" : "/lengkapi-profil",
    });
    return true;
  }

  if (url.pathname === "/api/auth/login" && req.method === "POST") {
    const ip = clientIp(req);
    const ipLimit = await hitRateLimit(`login:ip:${ip}`, { limit: 12, windowMs: 15 * 60 * 1000 });
    if (!ipLimit.ok) {
      sendLimited(res, send, ipLimit.retryAfter, "Too many sign-in attempts. Wait a few minutes and try again.");
      return true;
    }
    const body = await readForm(req);
    const email = clip(body.email, 200).toLowerCase();
    const password = String(body.password || "");
    if (validEmail(email)) {
      const emailLimit = await hitRateLimit(`login:email:${email}`, { limit: 8, windowMs: 15 * 60 * 1000 });
      if (!emailLimit.ok) {
        sendLimited(res, send, emailLimit.retryAfter, "Too many sign-in attempts for this email. Wait a few minutes and try again.");
        return true;
      }
    }
    const member = validEmail(email) ? await findMemberByEmail(email) : null;
    if (!member?.passwordHash) {
      send(res, 401, {
        code: member?.authProvider ? "use_oauth" : "bad_login",
        error: member?.authProvider
          ? "This membership uses Google or LinkedIn. Continue with that provider."
          : "Email or password is incorrect.",
      });
      return true;
    }
    if (!(await verifyPassword(password, member.passwordHash))) {
      send(res, 401, { code: "bad_login", error: "Email or password is incorrect." });
      return true;
    }
    if (!member.emailVerified) {
      send(res, 403, {
        code: "unverified",
        error: "Verify your email before opening the member dashboard.",
        email: member.email,
        pendingVerification: true,
      });
      return true;
    }
    await issueSession(req, res, member);
    send(res, 200, { ok: true, member: publicAccount(member) });
    return true;
  }

  if (url.pathname === "/api/auth/logout" && req.method === "POST") {
    const sessionId = readSessionId(req);
    if (sessionId) await deleteSession(sessionId);
    clearSessionCookie(req, res);
    send(res, 200, { ok: true });
    return true;
  }

  if (url.pathname === "/api/dashboard" && req.method === "GET") {
    const { member } = await currentMember(req);
    if (!member) {
      send(res, 401, { code: "need_session", error: "Sign in to open the member dashboard." });
      return true;
    }
    if (!member.emailVerified) {
      send(res, 403, { code: "unverified", error: "Verify your email before opening the member dashboard.", email: member.email });
      return true;
    }
    if (!profileComplete(member)) {
      send(res, 409, { code: "need_profile", error: "Complete your profile before opening the member dashboard.", redirect: "/lengkapi-profil" });
      return true;
    }
    const observations = (await import("../data/observations.json", { with: { type: "json" } })).default;
    send(res, 200, {
      member: publicAccount(member),
      dashboard: buildMemberDashboard(member, observations),
    });
    return true;
  }

  if (url.pathname === "/api/member/profile" && req.method === "POST") {
    const { member } = await currentMember(req);
    if (!member) {
      send(res, 401, { code: "need_session", error: "Sign in to update your profile." });
      return true;
    }
    if (!member.emailVerified) {
      send(res, 403, { code: "unverified", error: "Verify your email before editing the member profile." });
      return true;
    }
    const body = await readForm(req);
    const applied = applyProfileFields(member, body);
    if (applied.error) {
      send(res, 400, { code: "missing_fields", error: applied.error });
      return true;
    }
    const firstOnboarding = !member.crmNotifiedAt;
    if (firstOnboarding) notifyCrmOnce(member, member.authProvider && member.authProvider !== "password" ? "member.oauth" : "member.verified");
    notifyLoopsProfile(member);
    await saveMember(member);
    const observations = (await import("../data/observations.json", { with: { type: "json" } })).default;
    send(res, 200, {
      saved: true,
      member: publicAccount(member),
      dashboard: buildMemberDashboard(member, observations),
    });
    return true;
  }

  if (url.pathname === "/api/member/delete" && req.method === "POST") {
    const { member, sessionId } = await currentMember(req);
    if (!member) {
      send(res, 401, { code: "need_session", error: "Sign in before deleting a membership." });
      return true;
    }
    await deleteMember(member.id);
    if (sessionId) await deleteSession(sessionId);
    clearSessionCookie(req, res);
    send(res, 200, { deleted: true });
    return true;
  }

  return false;
}

export { publicAccount };
