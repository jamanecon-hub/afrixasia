import fs from "node:fs";
import nodemailer from "nodemailer";
import { LINKEDIN_URL, TELEGRAM_URL } from "../shared/card-pdf.mjs";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rows(member) {
  const organization = member.organization || "Individual member";
  const pairs = [
    ["Nama / Name", member.name],
    ["Organisasi / Organization", organization],
    ["Jabatan / Title", member.jobTitle],
    ["Peran / Role", member.role],
    ["Negara / Country", member.country],
    ["Email", member.email],
    ["Telepon / Phone", member.phone],
    ["Website", member.website],
    ["Minat / Interest", member.interest?.statement || member.title],
    ["Sektor / Sector", member.sector || member.category],
    ["Koridor / Corridor", member.corridor],
    ["Bio", member.bio],
    ["Asal / Origin", member.originCountry],
    ["Tujuan / Target", member.targetCountry],
    ["Penawaran / Offer", member.description],
    ["Kapasitas / Capacity", member.quantity],
    ["Sertifikasi / Certifications", member.capabilities?.certifications],
    ["Lead time", member.capabilities?.leadTime],
    ["Tujuan pembelian / Purchase purpose", member.buyerPurpose],
    ["Anggaran / Budget", member.buyerBudget],
    ["Kriteria / Criteria", member.buyerCriteria],
    ["Model bisnis / Business model", member.supplierBusinessType],
    ["Minimum order", member.supplierMOQ],
    ["Pengalaman / Experience", member.supplierExperience],
    ["ID membership", member.membershipId],
  ];
  return pairs.filter(([, value]) => String(value || "").trim());
}

function welcomeMessage(member) {
  const name = member.name || "member";
  const lines = rows(member);
  const text = [
    `Hello ${name},`,
    "",
    "Welcome to AfriXAsia membership. Your email is verified and your member desk is open.",
    `Membership ID: ${member.membershipId || "pending"}`,
    "",
    "Your profile:",
    ...lines.map(([label, value]) => `${label}: ${value}`),
    "",
    `Questions: jaman@afrixasia.org`,
    `Telegram: ${TELEGRAM_URL}`,
    `LinkedIn: ${LINKEDIN_URL}`,
    "",
    "AfriXAsia · Asia · Africa",
    "https://afrixasia.org/dashboard",
  ].join("\n");
  const html = `<p>Hello ${escapeHtml(name)},</p>
<p>Welcome to AfriXAsia membership. Your email is verified and your member desk is open.</p>
<p><strong>Membership ID:</strong> ${escapeHtml(member.membershipId || "pending")}</p>
<p><strong>Your profile</strong></p>
<table>${lines
    .map(([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#5c6b7c">${escapeHtml(label)}</td><td>${escapeHtml(value)}</td></tr>`)
    .join("")}</table>
<p>Write to <a href="mailto:jaman@afrixasia.org">jaman@afrixasia.org</a> if you need the secretariat.</p>
<p><a href="${TELEGRAM_URL}">Join the AfriXAsia Telegram group</a></p>
<p><a href="${LINKEDIN_URL}">Follow AfriXAsia on LinkedIn</a></p>
<p>AfriXAsia · Asia · Africa</p>`;
  return { text, html, subject: `Welcome to AfriXAsia membership, ${name}` };
}

function verificationMessage(member, verifyUrl) {
  const name = member.name || "member";
  const text = [
    `Hello ${name},`,
    "",
    "Confirm your AfriXAsia membership by opening this link:",
    verifyUrl,
    "",
    "The link expires in 24 hours. If you did not create this account, ignore this email.",
    "",
    "AfriXAsia · Asia · Africa",
    "Contact: jaman@afrixasia.org",
  ].join("\n");
  const html = `<p>Hello ${escapeHtml(name)},</p>
<p>Confirm your AfriXAsia membership by opening this link:</p>
<p><a href="${escapeHtml(verifyUrl)}">${escapeHtml(verifyUrl)}</a></p>
<p>The link expires in 24 hours. If you did not create this account, ignore this email.</p>
<p>AfriXAsia · Asia · Africa<br>Contact: <a href="mailto:jaman@afrixasia.org">jaman@afrixasia.org</a></p>`;
  return { text, html, subject: "Confirm your AfriXAsia membership" };
}

const DEFAULT_FROM = "AfriXAsia Secretariat <secretariat@afrixasia.org>";
const DEFAULT_REPLY = "jaman@afrixasia.org";

function plunkBase() {
  const raw = String(process.env.PLUNK_API_URL || "https://next-api.useplunk.com").replace(/\/+$/, "");
  return raw.endsWith("/v1") ? raw.slice(0, -3) : raw;
}

function fromHeader() {
  return process.env.MAIL_FROM || DEFAULT_FROM;
}

function addressOnly(value) {
  const parsed = parseFrom(value);
  return typeof parsed === "string" ? parsed : parsed.email;
}

function replyAddress() {
  return String(process.env.MAIL_REPLY || DEFAULT_REPLY).trim();
}

function copyAddress() {
  if (process.env.MAIL_COPY === "") return "";
  return String(process.env.MAIL_COPY || addressOnly(fromHeader())).trim();
}

function sameAddress(left, right) {
  return String(left || "").trim().toLowerCase() === String(right || "").trim().toLowerCase();
}

function publicDetail(detail) {
  return String(detail || "")
    .replace(/sk_[A-Za-z0-9._-]+/g, "sk_redacted")
    .replace(/pk_[A-Za-z0-9._-]+/g, "pk_redacted")
    .replace(/re_[A-Za-z0-9._-]+/g, "re_redacted")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

function parseFrom(value) {
  const raw = String(value || "").trim();
  const match = /^(.*)<([^>]+)>$/.exec(raw);
  if (!match) return raw;
  const name = match[1].trim().replace(/^"|"$/g, "");
  const email = match[2].trim();
  return name ? { name, email } : email;
}

function mailFailure(detail) {
  const text = publicDetail(detail);
  return text ? { sent: false, reason: "mail_failed", detail: text } : { sent: false, reason: "mail_failed" };
}

function captureMail(entry) {
  const file = process.env.MAIL_CAPTURE_FILE;
  if (!file) return;
  fs.appendFileSync(file, `${JSON.stringify({ ...entry, at: new Date().toISOString() })}\n`);
}

async function plunkSend({ to, subject, html, pdf, filename, reply }) {
  const attachments = pdf
    ? [
        {
          filename,
          content: Buffer.from(pdf).toString("base64"),
          contentType: "application/pdf",
        },
      ]
    : undefined;
  const response = await fetch(`${plunkBase()}/v1/send`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.PLUNK_SECRET_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      to,
      subject,
      body: html,
      from: parseFrom(fromHeader()),
      reply,
      attachments,
    }),
  });
  if (response.ok) return { ok: true };
  let detail = "";
  try {
    const body = await response.json();
    detail = body?.error?.message || body?.message || "";
  } catch {
    detail = "";
  }
  console.error("plunk mail", response.status, publicDetail(detail));
  return { ok: false, detail };
}

async function sendWithResend({ to, subject, text, html, pdf, filename, reply }) {
  const payload = {
    from: fromHeader(),
    to: [to],
    reply_to: reply,
    subject,
    text,
    html,
  };
  if (pdf) {
    payload.attachments = [{ filename, content: Buffer.from(pdf).toString("base64") }];
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) return { sent: false, reason: "mail_failed" };
  return { sent: true, channel: "resend" };
}

async function sendWithSmtp({ to, subject, text, html, pdf, filename, reply }) {
  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS || "" } : undefined,
  });
  const mail = {
    from: fromHeader(),
    to,
    replyTo: reply,
    subject,
    text,
    html,
  };
  if (pdf) {
    mail.attachments = [{ filename, content: Buffer.from(pdf), contentType: "application/pdf" }];
  }
  await transport.sendMail(mail);
  return { sent: true, channel: "smtp" };
}

async function deliver({ to, name, subject, text, html, pdf, filename }) {
  captureMail({ to, subject, text, html, verifyUrl: /https?:\/\/\S+verify-email\?token=\S+/.exec(text)?.[0] || "" });
  const reply = replyAddress();
  if (process.env.PLUNK_SECRET_KEY) {
    const sent = await plunkSend({
      to: { email: to, name },
      subject,
      html,
      pdf,
      filename,
      reply,
    });
    if (!sent.ok) return mailFailure(sent.detail);
    return { sent: true, channel: "plunk" };
  }
  if (process.env.RESEND_API_KEY) return sendWithResend({ to, subject, text, html, pdf, filename, reply });
  if (process.env.SMTP_HOST) return sendWithSmtp({ to, subject, text, html, pdf, filename, reply });
  return { sent: false, reason: "mail_not_configured" };
}

export async function sendWelcomeEmail(member, pdf) {
  const mail = welcomeMessage(member);
  const filename = `AfriXAsia-${member.membershipId || "card"}.pdf`;
  try {
    return await deliver({
      to: member.email,
      name: member.name,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      pdf,
      filename,
    });
  } catch (error) {
    console.error("welcome mail", error instanceof Error ? error.message : "failed");
    return { sent: false, reason: "mail_failed" };
  }
}

export async function sendVerificationEmail(member, verifyUrl) {
  const mail = verificationMessage(member, verifyUrl);
  try {
    return await deliver({
      to: member.email,
      name: member.name,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    });
  } catch (error) {
    console.error("verification mail", error instanceof Error ? error.message : "failed");
    return { sent: false, reason: "mail_failed" };
  }
}

export { copyAddress, sameAddress };
