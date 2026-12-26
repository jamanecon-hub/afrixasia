import { createHmac, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCb);
const SESSION_COOKIE = "axa_session";
const SESSION_DAYS = 30;
const VERIFY_HOURS = 24;

function sessionSecret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  if (process.env.VERCEL) {
    throw new Error("SESSION_SECRET is required on Vercel.");
  }
  return "afrixasia-local-dev-session-secret";
}

export function hashToken(token) {
  return createHmac("sha256", sessionSecret()).update(String(token)).digest("hex");
}

export function createVerificationToken() {
  return randomBytes(32).toString("hex");
}

export function createSessionId() {
  return randomBytes(24).toString("hex");
}

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = await scrypt(String(password), salt, 64);
  return `scrypt$${salt}$${Buffer.from(derived).toString("hex")}`;
}

export async function verifyPassword(password, stored) {
  const [scheme, salt, digest] = String(stored || "").split("$");
  if (scheme !== "scrypt" || !salt || !digest) return false;
  const derived = await scrypt(String(password), salt, 64);
  const left = Buffer.from(digest, "hex");
  const right = Buffer.from(derived);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function sign(value) {
  return createHmac("sha256", sessionSecret()).update(value).digest("hex");
}

export function encodeSessionCookie(sessionId) {
  const payload = `${sessionId}.${sign(sessionId)}`;
  return payload;
}

export function decodeSessionCookie(raw) {
  const value = String(raw || "");
  const index = value.lastIndexOf(".");
  if (index <= 0) return "";
  const sessionId = value.slice(0, index);
  const mac = value.slice(index + 1);
  const expected = sign(sessionId);
  const left = Buffer.from(mac);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return "";
  return sessionId;
}

export function parseCookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || "")
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const index = part.indexOf("=");
        return [decodeURIComponent(part.slice(0, index)), decodeURIComponent(part.slice(index + 1))];
      }),
  );
}

function cookieFlags(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  const secure = proto === "https" || Boolean(process.env.VERCEL);
  return `Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_DAYS * 24 * 60 * 60}${secure ? "; Secure" : ""}`;
}

export function setSessionCookie(req, res, sessionId) {
  res.setHeader("set-cookie", `${SESSION_COOKIE}=${encodeURIComponent(encodeSessionCookie(sessionId))}; ${cookieFlags(req)}`);
}

export function clearSessionCookie(req, res) {
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  const secure = proto === "https" || Boolean(process.env.VERCEL);
  res.setHeader(
    "set-cookie",
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure ? "; Secure" : ""}`,
  );
}

export function readSessionId(req) {
  return decodeSessionCookie(parseCookies(req)[SESSION_COOKIE] || "");
}

export function sessionExpiry() {
  return new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
}

export function verificationExpiry() {
  return new Date(Date.now() + VERIFY_HOURS * 60 * 60 * 1000).toISOString();
}

export function appBaseUrl(req) {
  const configured = String(process.env.APP_BASE_URL || "").replace(/\/+$/, "");
  if (configured) return configured;
  const proto = String(req.headers["x-forwarded-proto"] || (process.env.VERCEL ? "https" : "http"))
    .split(",")[0]
    .trim();
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000")
    .split(",")[0]
    .trim();
  return `${proto}://${host}`;
}

export function isProductionRuntime() {
  return Boolean(process.env.VERCEL) || process.env.NODE_ENV === "production";
}
