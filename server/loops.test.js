import { spawn } from "node:child_process";
import http from "node:http";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

const root = fileURLToPath(new URL("..", import.meta.url));

const APP_PORT = 3013;
const MOCK_PORT = 4013;
const FAIL_PORT = 4014;
const API_KEY = "loops-test-key-do-not-leak";

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function startMock(port, { hang = false, status = 200 } = {}) {
  const calls = [];
  const server = http.createServer(async (req, res) => {
    const raw = await readBody(req);
    calls.push({
      method: req.method,
      url: req.url,
      authorization: req.headers.authorization || "",
      body: raw ? JSON.parse(raw) : {},
    });
    if (hang) await delay(8000);
    json(res, status, status === 200 ? { success: true, id: "contact_test" } : { success: false, message: "nope" });
  });
  return new Promise((resolve) => {
    server.listen(port, "127.0.0.1", () => resolve({ server, calls }));
  });
}

async function waitFor(predicate, timeoutMs = 4000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (predicate()) return;
    await delay(50);
  }
  throw new Error("Timed out waiting for Loops mock calls.");
}

async function request(path, { method = "GET", body, cookie } = {}) {
  const response = await fetch(`http://127.0.0.1:${APP_PORT}${path}`, {
    method,
    headers: {
      accept: "application/json",
      ...(body ? { "content-type": "application/json" } : {}),
      ...(cookie ? { cookie } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const setCookie = response.headers.getSetCookie?.() || [];
  const text = await response.text();
  return {
    status: response.status,
    body: text ? JSON.parse(text) : {},
    cookie: setCookie.map((item) => item.split(";")[0]).join("; "),
  };
}

function stopApp(child) {
  if (!child?.pid) return;
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    try {
      child.kill("SIGTERM");
    } catch {
      /* already stopped */
    }
  }
}

function startApp(env) {
  const child = spawn("./node_modules/.bin/vite", ["--host", "127.0.0.1", "--port", String(APP_PORT), "--strictPort"], {
    cwd: root,
    env: { ...process.env, ...env },
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });
  child.stdout.on("data", (chunk) => {
    child.output = `${child.output || ""}${chunk}`;
  });
  child.stderr.on("data", (chunk) => {
    child.output = `${child.output || ""}${chunk}`;
  });
  return child;
}

async function waitForApp(child) {
  const start = Date.now();
  while (Date.now() - start < 15000) {
    if (child.exitCode != null) {
      throw new Error(`App exited before start: ${child.output || child.exitCode}`);
    }
    try {
      const response = await fetch(`http://127.0.0.1:${APP_PORT}/api/session`);
      if (response.ok) return;
    } catch {
      /* retry */
    }
    await delay(150);
  }
  throw new Error(`App did not start. ${child.output || ""}`);
}

async function signupAndVerify(email, extra = {}) {
  const signup = await request("/api/auth/signup", {
    method: "POST",
    body: {
      name: extra.name || "Loops Member",
      email,
      password: "correct-horse",
      organization: extra.organization || "Corridor Desk",
      jobTitle: extra.jobTitle || "Investment director",
      country: extra.country || "Kenya",
      sector: extra.sector || "Finance",
      corridor: extra.corridor || "Tanzania → India · Cashew nuts",
      bio: extra.bio || "I allocate private capital into East African agribusiness and need corridor context.",
    },
  });
  if (signup.status !== 200) throw new Error(`signup failed: ${JSON.stringify(signup.body)}`);
  const token = new URL(signup.body.devVerifyUrl).searchParams.get("token");
  const verified = await request("/api/auth/verify", { method: "POST", body: { token } });
  if (verified.status !== 200) throw new Error(`verify failed: ${JSON.stringify(verified.body)}`);
  return verified;
}

async function main() {
  const mock = await startMock(MOCK_PORT);
  const store = `/tmp/afx-loops-members-${Date.now()}.json`;
  const app = startApp({
    PORT: String(APP_PORT),
    MEMBER_STORE_FILE: store,
    MAIL_CAPTURE_FILE: `/tmp/afx-loops-mail-${Date.now()}.jsonl`,
    AFX_DEV_VERIFY: "1",
    SESSION_SECRET: "loops-test-secret",
    APP_BASE_URL: `http://127.0.0.1:${APP_PORT}`,
    LOOPS_API_KEY: API_KEY,
    LOOPS_API_URL: `http://127.0.0.1:${MOCK_PORT}`,
    LOOPS_USER_GROUP: "AfriXAsia Member",
    LOOPS_MAILING_LISTS: "list_id_1,list_id_2",
  });
  let failed = false;
  try {
    await waitForApp(app);
    const verified = await signupAndVerify("loops.member@example.test");
    await waitFor(() => mock.calls.length >= 2);

    const upsert = mock.calls.find((call) => call.method === "PUT" && call.url === "/api/v1/contacts/update");
    const event = mock.calls.find((call) => call.method === "POST" && call.url === "/api/v1/events/send");
    if (!upsert) throw new Error("missing contact upsert");
    if (upsert.authorization !== `Bearer ${API_KEY}`) throw new Error("missing bearer auth");
    if (upsert.body.email !== "loops.member@example.test") throw new Error("upsert email mismatch");
    if (upsert.body.source !== "afrixasia.org" || upsert.body.subscribed !== true) throw new Error("upsert flags mismatch");
    if (upsert.body.userGroup !== "AfriXAsia Member") throw new Error("userGroup mismatch");
    if (upsert.body.firstName !== "Loops" || upsert.body.lastName !== "Member") throw new Error("name split mismatch");
    if (upsert.body.persona !== "investor") throw new Error(`persona mismatch: ${upsert.body.persona}`);
    if (!upsert.body.mailingLists?.list_id_1 || !upsert.body.mailingLists?.list_id_2) throw new Error("mailingLists mismatch");
    if (!event) throw new Error("missing member_verified event");
    if (event.authorization !== `Bearer ${API_KEY}`) throw new Error("event bearer missing");
    if (event.body.eventName !== "member_verified") throw new Error("event name mismatch");
    if (event.body.eventProperties?.dashboardUrl !== `http://127.0.0.1:${APP_PORT}/dashboard`) {
      throw new Error("dashboardUrl mismatch");
    }
    if (JSON.stringify(verified.body).includes(API_KEY)) throw new Error("API key leaked in verify response");

    const beforeProfile = mock.calls.length;
    const saved = await request("/api/member/profile", {
      method: "POST",
      cookie: verified.cookie,
      body: {
        name: "Loops Member",
        organization: "Corridor Desk",
        jobTitle: "Investment director",
        country: "Kenya",
        sector: "Finance",
        corridor: "Tanzania → India · Cashew nuts",
        bio: "Updated bio for East African agribusiness allocation and Nairobi corridor screening.",
      },
    });
    if (saved.status !== 200) throw new Error(`profile save failed: ${JSON.stringify(saved.body)}`);
    await waitFor(() => mock.calls.length > beforeProfile);
    const resync = mock.calls.slice(beforeProfile).find((call) => call.method === "PUT" && call.url === "/api/v1/contacts/update");
    if (!resync) throw new Error("profile update did not re-sync Loops contact");
    if (!String(resync.body.bio || "").includes("Updated bio")) throw new Error("profile re-sync missing updated bio");
    const extraEvents = mock.calls.slice(beforeProfile).filter((call) => call.url === "/api/v1/events/send");
    if (extraEvents.length) throw new Error("profile update should not re-fire member_verified");

    stopApp(app);
    await once(app, "exit").catch(() => {});

    mock.server.close();
    const failing = await startMock(FAIL_PORT, { hang: true, status: 500 });

    const failApp = startApp({
      PORT: String(APP_PORT),
      MEMBER_STORE_FILE: `/tmp/afx-loops-fail-${Date.now()}.json`,
      MAIL_CAPTURE_FILE: `/tmp/afx-loops-fail-mail-${Date.now()}.jsonl`,
      AFX_DEV_VERIFY: "1",
      SESSION_SECRET: "loops-test-secret",
      APP_BASE_URL: `http://127.0.0.1:${APP_PORT}`,
      LOOPS_API_KEY: API_KEY,
      LOOPS_API_URL: `http://127.0.0.1:${FAIL_PORT}`,
    });
    try {
      await waitForApp(failApp);
      const started = Date.now();
      const failVerified = await signupAndVerify("loops.fail@example.test");
      const elapsed = Date.now() - started;
      if (failVerified.status !== 200 || !failVerified.body.verified) throw new Error("verify blocked by Loops failure");
      if (elapsed > 4000) throw new Error(`verify waited on Loops: ${elapsed}ms`);
      if (JSON.stringify(failVerified.body).includes(API_KEY)) throw new Error("API key leaked during Loops failure");
    } finally {
      stopApp(failApp);
      failing.server.close();
    }

    console.log("LOOPS_TEST_OK");
  } catch (error) {
    failed = true;
    console.error(error instanceof Error ? error.stack || error.message : error);
  } finally {
    stopApp(app);
    mock.server.close();
  }
  if (failed) process.exit(1);
}

await main();
