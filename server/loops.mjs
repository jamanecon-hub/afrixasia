import { memberPersonaId } from "../shared/member-persona.mjs";

const DEFAULT_BASE = "https://app.loops.so";
const TIMEOUT_MS = 5000;
const DEFAULT_GROUP = "AfriXAsia Member";

function apiKey() {
  return String(process.env.LOOPS_API_KEY || "").trim();
}

function apiBase() {
  return String(process.env.LOOPS_API_URL || DEFAULT_BASE).replace(/\/+$/, "");
}

function userGroup() {
  const value = String(process.env.LOOPS_USER_GROUP || DEFAULT_GROUP).trim();
  return value || DEFAULT_GROUP;
}

export function loopsConfigured() {
  return Boolean(apiKey());
}

export function parseMailingLists(raw = process.env.LOOPS_MAILING_LISTS) {
  const value = String(raw || "").trim();
  if (!value) return null;
  if (value.startsWith("{")) {
    try {
      const parsed = JSON.parse(value);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        const lists = {};
        for (const [id, subscribed] of Object.entries(parsed)) {
          if (id) lists[id] = Boolean(subscribed);
        }
        return Object.keys(lists).length ? lists : null;
      }
    } catch {
      return null;
    }
  }
  const lists = {};
  for (const id of value.split(",").map((item) => item.trim()).filter(Boolean)) {
    lists[id] = true;
  }
  return Object.keys(lists).length ? lists : null;
}

function splitName(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return {
    firstName: parts[0] || "",
    lastName: parts.slice(1).join(" "),
  };
}

function clip(value, max) {
  return String(value || "").trim().slice(0, max);
}

function dashboardUrl() {
  const base = String(process.env.APP_BASE_URL || "https://afrixasia.org").replace(/\/+$/, "");
  return `${base}/dashboard`;
}

function redact(value) {
  const key = apiKey();
  let text = String(value || "");
  if (key) text = text.split(key).join("loops_key_redacted");
  return text.replace(/Bearer\s+\S+/gi, "Bearer redacted").replace(/\s+/g, " ").trim().slice(0, 180);
}

export function loopsContactPayload(member) {
  const { firstName, lastName } = splitName(member.name);
  const payload = {
    email: member.email,
    firstName,
    lastName,
    source: "afrixasia.org",
    subscribed: true,
    userGroup: userGroup(),
    userId: member.membershipId || member.id || "",
    organization: clip(member.organization, 160),
    jobTitle: clip(member.jobTitle || member.title, 120),
    country: clip(member.country, 80),
    region: clip(member.region, 40),
    sector: clip(member.sector || member.category, 80),
    corridor: clip(member.corridor, 120),
    membershipId: clip(member.membershipId, 40),
    persona: memberPersonaId(member),
    bio: clip(member.bio, 500),
  };
  const mailingLists = parseMailingLists();
  if (mailingLists) payload.mailingLists = mailingLists;
  return payload;
}

export function loopsVerifiedEventPayload(member) {
  return {
    email: member.email,
    userId: member.membershipId || member.id || "",
    eventName: "member_verified",
    eventProperties: {
      membershipId: clip(member.membershipId, 40),
      country: clip(member.country, 80),
      region: clip(member.region, 40),
      sector: clip(member.sector || member.category, 80),
      corridor: clip(member.corridor, 120),
      persona: memberPersonaId(member),
      dashboardUrl: dashboardUrl(),
    },
  };
}

async function loopsFetch(path, method, body, extraHeaders = {}) {
  if (!loopsConfigured()) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${apiBase()}${path}`, {
      method,
      headers: {
        authorization: `Bearer ${apiKey()}`,
        "content-type": "application/json",
        accept: "application/json",
        ...extraHeaders,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.error("loops", method, path, response.status);
    }
  } catch (error) {
    console.error("loops", redact(error instanceof Error ? error.message : "failed"));
  } finally {
    clearTimeout(timer);
  }
}

export function syncLoopsContact(member) {
  if (!loopsConfigured() || !member?.email || !member.emailVerified) return;
  void loopsFetch("/api/v1/contacts/update", "PUT", loopsContactPayload(member));
}

export function syncLoopsVerified(member) {
  if (!loopsConfigured() || !member?.email) return;
  const contact = loopsContactPayload(member);
  const event = loopsVerifiedEventPayload(member);
  const idempotency = `member_verified:${member.membershipId || member.id || member.email}`.slice(0, 100);
  void (async () => {
    await loopsFetch("/api/v1/contacts/update", "PUT", contact);
    await loopsFetch("/api/v1/events/send", "POST", event, { "idempotency-key": idempotency });
  })();
}
