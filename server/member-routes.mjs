import { randomBytes } from "node:crypto";
import { findCountry } from "../shared/reference.mjs";
import { buildMemberDashboard } from "../shared/member-persona.mjs";
import { membershipCardPdf } from "../shared/card-pdf.mjs";
import {
  appBaseUrl,
  clearSessionCookie,
  createSessionId,
  createVerificationToken,
  hashPassword,
  hashToken,
  isProductionRuntime,
  readSessionId,
  sessionExpiry,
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
    createdAt: member.createdAt,
    updatedAt: member.updatedAt,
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

export async function handleMemberRoute(req, res, url, { send, readForm }) {
  if (url.pathname === "/api/auth/signup" && req.method === "POST") {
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
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    await saveMember(member);
    const { mail, verifyUrl } = await issueVerification(member, req);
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
    const { mail, verifyUrl } = await issueVerification(member, req);
    send(res, 200, {
      ok: true,
      email,
      mail: mailPublic(mail),
      devVerifyUrl: localVerifyHint(verifyUrl),
    });
    return true;
  }

  if ((url.pathname === "/api/auth/verify" && (req.method === "POST" || req.method === "GET"))) {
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
    member.emailVerified = true;
    member.verifiedAt = member.verifiedAt || new Date().toISOString();
    let welcomeMail = { sent: false, reason: "already_sent" };
    if (!member.welcomeSentAt) {
      try {
        welcomeMail = await sendWelcomeEmail(member, membershipCardPdf(member));
      } catch {
        welcomeMail = { sent: false, reason: "mail_failed" };
      }
      if (welcomeMail.sent) member.welcomeSentAt = new Date().toISOString();
    }
    await saveMember(member);
    await issueSession(req, res, member);
    send(res, 200, {
      verified: true,
      member: publicAccount(member),
      welcomeMail: mailPublic(welcomeMail),
      redirect: "/dashboard?welcome=1",
    });
    return true;
  }

  if (url.pathname === "/api/auth/login" && req.method === "POST") {
    const body = await readForm(req);
    const email = clip(body.email, 200).toLowerCase();
    const password = String(body.password || "");
    const member = validEmail(email) ? await findMemberByEmail(email) : null;
    if (!member?.passwordHash || !(await verifyPassword(password, member.passwordHash))) {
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
    const name = clip(body.name ?? member.name, 120);
    const organization = clip(body.organization ?? member.organization, 160);
    const jobTitle = clip(body.jobTitle ?? member.jobTitle, 120);
    const country = clip(body.country ?? member.country, 80);
    const sector = clip(body.sector ?? member.sector, 80);
    const corridor = clip(body.corridor ?? member.corridor, 120);
    const bio = clip(body.bio ?? member.bio, 2000);
    if (name.length < 2 || country.length < 2 || jobTitle.length < 2 || sector.length < 2 || bio.length < 20) {
      send(res, 400, { code: "missing_fields", error: "Name, title, country, sector, and a short bio are required." });
      return true;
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
