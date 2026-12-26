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

function editorialShell({ preheader, eyebrow, title, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f5f7f9;color:#17212d;font-family:Georgia,'Times New Roman',serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f7f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #d9dfee;">
          <tr>
            <td style="background:#080d16;padding:28px 32px;">
              <p style="margin:0;letter-spacing:2.4px;font-size:11px;color:#62d643;font-family:Arial,Helvetica,sans-serif;">AFRIXASIA INSTITUTE</p>
              <p style="margin:10px 0 0;color:#f5f7fc;font-size:13px;font-family:Arial,Helvetica,sans-serif;">Asia · Africa market intelligence</p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 12px;letter-spacing:1.8px;font-size:11px;color:#2843cd;font-family:Arial,Helvetica,sans-serif;">${escapeHtml(eyebrow)}</p>
              <h1 style="margin:0 0 18px;font-size:28px;line-height:1.25;font-weight:500;color:#080d16;">${escapeHtml(title)}</h1>
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px 28px;border-top:1px solid #e6ebf3;color:#58677a;font-size:12px;line-height:1.7;font-family:Arial,Helvetica,sans-serif;">
              AfriXAsia Secretariat · <a href="mailto:jaman@afrixasia.org" style="color:#2843bd;">jaman@afrixasia.org</a><br>
              <a href="${TELEGRAM_URL}" style="color:#2843bd;">Telegram</a> · <a href="${LINKEDIN_URL}" style="color:#2843bd;">LinkedIn</a> · <a href="https://afrixasia.org" style="color:#2843bd;">afrixasia.org</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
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
    `Open your desk: https://afrixasia.org/dashboard`,
    `Questions: jaman@afrixasia.org`,
    `Telegram: ${TELEGRAM_URL}`,
    `LinkedIn: ${LINKEDIN_URL}`,
    "",
    "AfriXAsia · Asia · Africa",
  ].join("\n");
  const profileRows = lines
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#58677a;font-family:Arial,Helvetica,sans-serif;font-size:13px;vertical-align:top;width:42%;">${escapeHtml(label)}</td><td style="padding:8px 0;color:#17212d;font-family:Arial,Helvetica,sans-serif;font-size:13px;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const html = editorialShell({
    preheader: `Your AfriXAsia member desk is open, ${name}.`,
    eyebrow: "MEMBERSHIP CONFIRMED",
    title: `Welcome, ${name}.`,
    bodyHtml: `<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:#17212d;">Your email is verified. The member desk is assembled from your role, country, sector, and bio. Market figures on that desk are historical references, not live inventory or orders.</p>
<p style="margin:0 0 20px;font-family:Arial,Helvetica,sans-serif;font-size:14px;"><strong>Membership ID:</strong> ${escapeHtml(member.membershipId || "pending")}</p>
<p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;letter-spacing:1.2px;color:#2843cd;">YOUR PROFILE</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${profileRows}</table>
<p style="margin:24px 0 0;"><a href="https://afrixasia.org/dashboard" style="display:inline-block;background:#62d643;color:#0b210a;text-decoration:none;padding:12px 18px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;">Open your member desk</a></p>
<p style="margin:20px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:#58677a;">Write to <a href="mailto:jaman@afrixasia.org" style="color:#2843bd;">jaman@afrixasia.org</a> if you need the secretariat. The membership card is attached when a PDF could be prepared.</p>`,
  });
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
  const html = editorialShell({
    preheader: "Confirm your AfriXAsia membership. The link expires in 24 hours.",
    eyebrow: "EMAIL VERIFICATION",
    title: `Confirm your membership, ${name}.`,
    bodyHtml: `<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:#17212d;">Open the link below to confirm this AfriXAsia membership and enter your member desk. The dashboard stays closed until the address is confirmed.</p>
<p style="margin:0 0 20px;"><a href="${escapeHtml(verifyUrl)}" style="display:inline-block;background:#62d643;color:#0b210a;text-decoration:none;padding:12px 18px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;">Confirm membership</a></p>
<p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:#58677a;">If the button does not open, copy this address into your browser:</p>
<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;word-break:break-all;"><a href="${escapeHtml(verifyUrl)}" style="color:#2843bd;">${escapeHtml(verifyUrl)}</a></p>
<p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:#58677a;">The link expires in 24 hours. If you did not create this account, ignore this email.</p>`,
  });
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

function pdfAttachment(pdf, filename) {
  if (!pdf) return undefined;
  return {
    filename,
    contentBase64: Buffer.from(pdf).toString("base64"),
    contentType: "application/pdf",
  };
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

async function sendWithPostmark({ to, subject, text, html, pdf, filename, reply }) {
  const payload = {
    From: fromHeader(),
    To: to,
    ReplyTo: reply,
    Subject: subject,
    TextBody: text,
    HtmlBody: html,
    MessageStream: process.env.POSTMARK_MESSAGE_STREAM || "outbound",
  };
  const attachment = pdfAttachment(pdf, filename);
  if (attachment) {
    payload.Attachments = [
      {
        Name: attachment.filename,
        Content: attachment.contentBase64,
        ContentType: attachment.contentType,
      },
    ];
  }
  const response = await fetch("https://api.postmarkapp.com/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "x-postmark-server-token": process.env.POSTMARK_SERVER_TOKEN,
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    let detail = "";
    try {
      const body = await response.json();
      detail = body?.Message || body?.ErrorCode || "";
    } catch {
      detail = "";
    }
    console.error("postmark mail", response.status, publicDetail(detail));
    return mailFailure(detail);
  }
  return { sent: true, channel: "postmark" };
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
  if (process.env.POSTMARK_SERVER_TOKEN) {
    return sendWithPostmark({ to, subject, text, html, pdf, filename, reply });
  }
  if (process.env.RESEND_API_KEY) return sendWithResend({ to, subject, text, html, pdf, filename, reply });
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
