import { createHmac } from "node:crypto";

function webhookUrl() {
  return String(process.env.CRM_WEBHOOK_URL || "").trim();
}

export function crmConfigured() {
  return Boolean(webhookUrl());
}

export function signCrmBody(raw) {
  const secret = String(process.env.CRM_WEBHOOK_SECRET || "");
  if (!secret) return "";
  return createHmac("sha256", secret).update(raw).digest("hex");
}

export function crmPayload(member, event = "member.verified") {
  return {
    event,
    occurredAt: new Date().toISOString(),
    source: "afrixasia.org",
    member: {
      id: member.id,
      membershipId: member.membershipId || "",
      email: member.email,
      name: member.name || "",
      organization: member.organization || "",
      jobTitle: member.jobTitle || "",
      country: member.country || "",
      region: member.region || "",
      sector: member.sector || "",
      corridor: member.corridor || "",
      bio: member.bio || "",
      authProvider: member.authProvider || "password",
      verifiedAt: member.verifiedAt || "",
    },
  };
}

export function notifyCrm(member, event = "member.verified") {
  const url = webhookUrl();
  if (!url || !member?.email) return;
  const payload = crmPayload(member, event);
  const raw = JSON.stringify(payload);
  const signature = signCrmBody(raw);
  const headers = {
    "content-type": "application/json",
    accept: "application/json",
    "user-agent": "AfriXAsia-CRM/1.0",
  };
  if (signature) headers["x-afrixasia-signature"] = signature;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  fetch(url, { method: "POST", headers, body: raw, signal: controller.signal })
    .catch((error) => {
      console.error("crm webhook", error instanceof Error ? error.message : "failed");
    })
    .finally(() => clearTimeout(timer));
}
