import { readRateLimit, writeRateLimit } from "./member-store.mjs";

const memory = new Map();

function now() {
  return Date.now();
}

function prune(bucket, windowMs) {
  const cutoff = now() - windowMs;
  bucket.hits = (bucket.hits || []).filter((stamp) => stamp > cutoff);
  return bucket;
}

async function load(key) {
  try {
    const stored = await readRateLimit(key);
    if (stored) return stored;
  } catch {
    /* table may be absent before migration 002 */
  }
  return memory.get(key) || { key, hits: [], cooldownUntil: 0 };
}

async function save(bucket) {
  memory.set(bucket.key, bucket);
  try {
    await writeRateLimit(bucket);
  } catch {
    /* keep the in-memory bucket */
  }
}

export function clientIp(req) {
  return String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
    .split(",")[0]
    .trim()
    .slice(0, 80);
}

export async function hitRateLimit(key, { limit, windowMs }) {
  const bucket = prune(await load(key), windowMs);
  if (bucket.hits.length >= limit) {
    const retryAfter = Math.max(1, Math.ceil((bucket.hits[0] + windowMs - now()) / 1000));
    return { ok: false, retryAfter, remaining: 0 };
  }
  bucket.hits.push(now());
  await save(bucket);
  return { ok: true, retryAfter: 0, remaining: Math.max(0, limit - bucket.hits.length) };
}

export async function peekCooldown(key) {
  const bucket = await load(key);
  const wait = Number(bucket.cooldownUntil || 0) - now();
  if (wait > 0) return { ok: false, retryAfter: Math.ceil(wait / 1000) };
  return { ok: true, retryAfter: 0 };
}

export async function setCooldown(key, cooldownMs) {
  const bucket = await load(key);
  bucket.cooldownUntil = now() + cooldownMs;
  await save(bucket);
}
