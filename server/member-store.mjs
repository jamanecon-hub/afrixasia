import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const seedMembersPath = path.join(root, "data", "members.json");

function supabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function localStorePath() {
  if (process.env.MEMBER_STORE_FILE) return path.resolve(process.env.MEMBER_STORE_FILE);
  if (process.env.MEMBERS_FILE) return path.resolve(process.env.MEMBERS_FILE);
  if (process.env.RAILWAY_VOLUME_MOUNT_PATH) {
    return path.join(process.env.RAILWAY_VOLUME_MOUNT_PATH, "member-store.json");
  }
  if (process.env.VERCEL) return "/tmp/member-store.json";
  return path.join(root, "data", "member-store.json");
}

function emptyStore() {
  return { members: [], tokens: [], sessions: [], rateLimits: [] };
}

function readLocal() {
  const file = localStorePath();
  try {
    if (!fs.existsSync(file)) {
      const seeded = emptyStore();
      if (fs.existsSync(seedMembersPath)) {
        const seed = JSON.parse(fs.readFileSync(seedMembersPath, "utf8"));
        if (Array.isArray(seed)) seeded.members = seed;
      }
      return seeded;
    }
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    if (Array.isArray(parsed)) return { members: parsed, tokens: [], sessions: [], rateLimits: [] };
    return {
      members: Array.isArray(parsed.members) ? parsed.members : [],
      tokens: Array.isArray(parsed.tokens) ? parsed.tokens : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      rateLimits: Array.isArray(parsed.rateLimits) ? parsed.rateLimits : [],
    };
  } catch {
    return emptyStore();
  }
}

function writeLocal(store) {
  const file = localStorePath();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(store, null, 2)}\n`);
}

function memberFromRow(row) {
  if (!row) return null;
  const profile = row.profile && typeof row.profile === "object" ? row.profile : {};
  return {
    ...profile,
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash || "",
    emailVerified: Boolean(row.email_verified),
    verifiedAt: row.verified_at || "",
    name: row.name,
    organization: row.organization || "",
    jobTitle: row.job_title || "",
    country: row.country || "",
    region: row.region || "",
    sector: row.sector || profile.category || "",
    corridor: row.corridor || "",
    bio: row.bio || "",
    membershipId: row.membership_id || profile.membershipId || "",
    publicKey: row.public_key || profile.publicKey || "",
    cardToken: row.card_token || profile.cardToken || "",
    welcomeSentAt: row.welcome_sent_at || "",
    authProvider: row.auth_provider || profile.authProvider || "",
    avatarUrl: row.avatar_url || profile.avatarUrl || "",
    oauthSub: row.oauth_sub || profile.oauthSub || "",
    lastVerificationSentAt: profile.lastVerificationSentAt || "",
    crmNotifiedAt: profile.crmNotifiedAt || "",
    loopsEventSentAt: profile.loopsEventSentAt || "",
    createdAt: row.created_at || profile.createdAt,
    updatedAt: row.updated_at || profile.updatedAt,
  };
}

function missingColumn(error) {
  return /column|schema cache|Could not find/i.test(String(error?.message || error || ""));
}

function rowFromMember(member) {
  const {
    passwordHash,
    emailVerified,
    verifiedAt,
    jobTitle,
    region,
    sector,
    corridor,
    bio,
    welcomeSentAt,
    authProvider,
    avatarUrl,
    oauthSub,
    lastVerificationSentAt,
    crmNotifiedAt,
    loopsEventSentAt,
    ...profile
  } = member;
  const packed = {
    ...profile,
    authProvider: authProvider || profile.authProvider || "",
    avatarUrl: avatarUrl || profile.avatarUrl || "",
    oauthSub: oauthSub || profile.oauthSub || "",
    lastVerificationSentAt: lastVerificationSentAt || profile.lastVerificationSentAt || "",
    crmNotifiedAt: crmNotifiedAt || profile.crmNotifiedAt || "",
    loopsEventSentAt: loopsEventSentAt || profile.loopsEventSentAt || "",
  };
  return {
    id: member.id,
    email: member.email,
    password_hash: passwordHash || null,
    email_verified: Boolean(emailVerified),
    verified_at: verifiedAt || null,
    name: member.name,
    organization: member.organization || "",
    job_title: jobTitle || "",
    country: member.country || "",
    region: region || "",
    sector: sector || member.category || "",
    corridor: corridor || "",
    bio: bio || "",
    membership_id: member.membershipId || null,
    public_key: member.publicKey || null,
    card_token: member.cardToken || null,
    welcome_sent_at: welcomeSentAt || null,
    auth_provider: packed.authProvider || null,
    avatar_url: packed.avatarUrl || null,
    oauth_sub: packed.oauthSub || null,
    profile: packed,
    created_at: member.createdAt || new Date().toISOString(),
    updated_at: member.updatedAt || new Date().toISOString(),
  };
}

function legacyRow(row) {
  const { auth_provider, avatar_url, oauth_sub, ...rest } = row;
  return rest;
}

async function writeMemberRow(member, { update }) {
  const row = rowFromMember(member);
  try {
    if (update) {
      return await sb(`members?id=eq.${encodeURIComponent(member.id)}`, { method: "PATCH", body: row });
    }
    return await sb("members", { method: "POST", body: row });
  } catch (error) {
    if (!missingColumn(error)) throw error;
    const fallback = legacyRow(row);
    if (update) {
      return await sb(`members?id=eq.${encodeURIComponent(member.id)}`, { method: "PATCH", body: fallback });
    }
    return await sb("members", { method: "POST", body: fallback });
  }
}

async function sb(pathname, { method = "GET", body, prefer } = {}) {
  const base = String(process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const response = await fetch(`${base}/rest/v1/${pathname}`, {
    method,
    headers: {
      apikey: key,
      authorization: `Bearer ${key}`,
      "content-type": "application/json",
      prefer: prefer || "return=representation",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }
  if (!response.ok) {
    const detail = typeof data === "object" ? data?.message || data?.error || JSON.stringify(data) : text;
    throw new Error(`Supabase ${method} ${pathname} failed: ${response.status} ${detail}`.slice(0, 240));
  }
  return data;
}

export function storageMode() {
  return supabaseConfigured() ? "supabase" : "local";
}

export async function listMembers() {
  if (!supabaseConfigured()) return readLocal().members;
  const rows = await sb("members?select=*&order=created_at.asc");
  return (rows || []).map(memberFromRow);
}

export async function findMemberByEmail(email) {
  const needle = String(email || "").trim().toLowerCase();
  if (!needle) return null;
  if (!supabaseConfigured()) {
    return readLocal().members.find((item) => String(item.email || "").toLowerCase() === needle) || null;
  }
  const rows = await sb(`members?email=eq.${encodeURIComponent(needle)}&select=*`);
  return memberFromRow(rows?.[0]);
}

export async function findMemberById(id) {
  if (!id) return null;
  if (!supabaseConfigured()) return readLocal().members.find((item) => item.id === id) || null;
  const rows = await sb(`members?id=eq.${encodeURIComponent(id)}&select=*`);
  return memberFromRow(rows?.[0]);
}

export async function saveMember(member) {
  const next = { ...member, updatedAt: new Date().toISOString() };
  if (!supabaseConfigured()) {
    const store = readLocal();
    const index = store.members.findIndex((item) => item.id === next.id || item.email === next.email);
    if (index >= 0) store.members[index] = next;
    else store.members.push(next);
    writeLocal(store);
    return next;
  }
  const existing = await findMemberById(next.id);
  if (existing) {
    const rows = await writeMemberRow(next, { update: true });
    return memberFromRow(rows?.[0]) || next;
  }
  const rows = await writeMemberRow(next, { update: false });
  return memberFromRow(rows?.[0]) || next;
}

export async function deleteMember(id) {
  if (!supabaseConfigured()) {
    const store = readLocal();
    store.members = store.members.filter((item) => item.id !== id);
    store.tokens = store.tokens.filter((item) => item.memberId !== id);
    store.sessions = store.sessions.filter((item) => item.memberId !== id);
    writeLocal(store);
    return;
  }
  await sb(`members?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", prefer: "return=minimal" });
}

export async function saveVerificationToken({ memberId, tokenHash, expiresAt }) {
  const record = {
    id: tokenHash.slice(0, 24),
    memberId,
    tokenHash,
    expiresAt,
    usedAt: "",
    createdAt: new Date().toISOString(),
  };
  if (!supabaseConfigured()) {
    const store = readLocal();
    store.tokens = store.tokens.filter((item) => item.memberId !== memberId);
    store.tokens.push(record);
    writeLocal(store);
    return record;
  }
  await sb(`member_verification_tokens?member_id=eq.${encodeURIComponent(memberId)}`, {
    method: "DELETE",
    prefer: "return=minimal",
  });
  const rows = await sb("member_verification_tokens", {
    method: "POST",
    body: {
      member_id: memberId,
      token_hash: tokenHash,
      expires_at: expiresAt,
    },
  });
  return rows?.[0] || record;
}

export async function readVerificationToken(tokenHash) {
  if (!tokenHash) return null;
  if (!supabaseConfigured()) {
    return readLocal().tokens.find((item) => item.tokenHash === tokenHash) || null;
  }
  const rows = await sb(`member_verification_tokens?token_hash=eq.${encodeURIComponent(tokenHash)}&select=*`);
  const token = rows?.[0];
  if (!token) return null;
  return {
    memberId: token.member_id,
    tokenHash: token.token_hash,
    expiresAt: token.expires_at,
    usedAt: token.used_at || "",
  };
}

export async function consumeVerificationToken(tokenHash) {
  const now = Date.now();
  const token = await readVerificationToken(tokenHash);
  if (!token || Date.parse(token.expiresAt) < now) return null;
  if (token.usedAt) return { ...token, alreadyUsed: true };
  if (!supabaseConfigured()) {
    const store = readLocal();
    const current = store.tokens.find((item) => item.tokenHash === tokenHash);
    if (!current) return null;
    current.usedAt = new Date().toISOString();
    writeLocal(store);
    return { ...token, alreadyUsed: false };
  }
  await sb(`member_verification_tokens?token_hash=eq.${encodeURIComponent(tokenHash)}`, {
    method: "PATCH",
    body: { used_at: new Date().toISOString() },
  });
  return { ...token, alreadyUsed: false };
}

export async function saveSession({ id, memberId, expiresAt }) {
  const record = { id, memberId, expiresAt, createdAt: new Date().toISOString() };
  if (!supabaseConfigured()) {
    const store = readLocal();
    store.sessions = store.sessions.filter((item) => Date.parse(item.expiresAt) > Date.now());
    store.sessions.push(record);
    writeLocal(store);
    return record;
  }
  await sb("member_sessions", {
    method: "POST",
    body: { id, member_id: memberId, expires_at: expiresAt },
  });
  return record;
}

export async function findSession(id) {
  if (!id) return null;
  if (!supabaseConfigured()) {
    const session = readLocal().sessions.find((item) => item.id === id);
    if (!session || Date.parse(session.expiresAt) < Date.now()) return null;
    return session;
  }
  const rows = await sb(`member_sessions?id=eq.${encodeURIComponent(id)}&select=*`);
  const row = rows?.[0];
  if (!row || Date.parse(row.expires_at) < Date.now()) return null;
  return { id: row.id, memberId: row.member_id, expiresAt: row.expires_at };
}

export async function deleteSession(id) {
  if (!id) return;
  if (!supabaseConfigured()) {
    const store = readLocal();
    store.sessions = store.sessions.filter((item) => item.id !== id);
    writeLocal(store);
    return;
  }
  await sb(`member_sessions?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", prefer: "return=minimal" });
}

export async function readRateLimit(key) {
  if (!key) return null;
  if (!supabaseConfigured()) {
    return readLocal().rateLimits.find((item) => item.key === key) || null;
  }
  try {
    const rows = await sb(`member_rate_limits?key=eq.${encodeURIComponent(key)}&select=*`);
    const row = rows?.[0];
    if (!row) return null;
    return {
      key: row.key,
      hits: Array.isArray(row.hits) ? row.hits : [],
      cooldownUntil: row.cooldown_until ? Date.parse(row.cooldown_until) : 0,
    };
  } catch (error) {
    if (missingColumn(error) || /member_rate_limits|relation|does not exist/i.test(String(error.message || ""))) {
      return null;
    }
    throw error;
  }
}

export async function writeRateLimit(bucket) {
  if (!bucket?.key) return bucket;
  if (!supabaseConfigured()) {
    const store = readLocal();
    store.rateLimits = (store.rateLimits || []).filter((item) => item.key !== bucket.key);
    store.rateLimits.push({
      key: bucket.key,
      hits: bucket.hits || [],
      cooldownUntil: bucket.cooldownUntil || 0,
    });
    writeLocal(store);
    return bucket;
  }
  try {
    await sb("member_rate_limits?on_conflict=key", {
      method: "POST",
      prefer: "resolution=merge-duplicates,return=minimal",
      body: {
        key: bucket.key,
        hits: bucket.hits || [],
        cooldown_until: bucket.cooldownUntil ? new Date(bucket.cooldownUntil).toISOString() : null,
        updated_at: new Date().toISOString(),
      },
    });
  } catch (error) {
    if (missingColumn(error) || /member_rate_limits|relation|does not exist/i.test(String(error.message || ""))) {
      return bucket;
    }
    throw error;
  }
  return bucket;
}

export async function replaceMembers(members) {
  if (!supabaseConfigured()) {
    const store = readLocal();
    store.members = members;
    writeLocal(store);
    return members;
  }
  for (const member of members) await saveMember(member);
  return members;
}
