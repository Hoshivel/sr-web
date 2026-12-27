import assert from "node:assert/strict";
import test from "node:test";
import {
  IDENTITY_DISCOVERY_PATH,
  IDENTITY_ORIGIN,
  PREWARM_COOLDOWN_MS,
  isLoopbackHost,
  prewarmIdentity,
  resetIdentityPrewarmForTests,
} from "../src/lib/prewarm-identity.ts";

test("isLoopbackHost identifies local hosts accurately", () => {
  for (const host of ["", "localhost", "LOCALHOST", "dev.localhost", "0.0.0.0", "127.0.0.1", "127.0.0.2", "::1", "[::1]", " localhost "]) {
    assert.equal(isLoopbackHost(host), true, `expected loopback: ${host}`);
  }
  for (const host of ["sr.hoshivel.com", "play.sr.hoshivel.com", "localhost.localdomain"]) {
    assert.equal(isLoopbackHost(host), false, `expected non-loopback: ${host}`);
  }
});

test("prewarmIdentity sends a credentialed no-cors no-store GET to discovery", async () => {
  resetIdentityPrewarmForTests();
  const calls = [];
  const started = prewarmIdentity({
    host: "sr.hoshivel.com",
    now: () => 1_000,
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      return new Response("", { status: 200 });
    },
  });
  await Promise.resolve();
  assert.equal(started, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${IDENTITY_ORIGIN}${IDENTITY_DISCOVERY_PATH}`);
  assert.deepEqual(calls[0].init, {
    mode: "no-cors",
    credentials: "include",
    cache: "no-store",
  });
});

test("prewarmIdentity enforces cooldown per origin and refreshes after expiry", async () => {
  resetIdentityPrewarmForTests();
  let t = 10_000;
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    return new Response("", { status: 200 });
  };
  assert.equal(prewarmIdentity({ host: "sr.hoshivel.com", now: () => t, fetchImpl }), true);
  t += PREWARM_COOLDOWN_MS - 1;
  assert.equal(prewarmIdentity({ host: "sr.hoshivel.com", now: () => t, fetchImpl }), false);
  t += 1;
  assert.equal(prewarmIdentity({ host: "sr.hoshivel.com", now: () => t, fetchImpl }), true);
  await Promise.resolve();
  assert.equal(calls.length, 2);
});

test("prewarmIdentity skips non-Hoshivel preview hosts and loopback unless origin is explicit", async () => {
  resetIdentityPrewarmForTests();
  let calls = 0;
  for (const host of ["localhost", "preview.sr-web.pages.dev", "not-hoshivel.com", ".hoshivel.com", "foo..hoshivel.com", "sr.hoshivel.com..."]) {
    const skipped = prewarmIdentity({
      host,
      now: () => 1_000,
      fetchImpl: async () => {
        calls += 1;
        return new Response("", { status: 200 });
      },
    });
    assert.equal(skipped, false, `expected skip for ${host}`);
  }
  assert.equal(calls, 0);

  const started = prewarmIdentity({
    origin: "http://127.0.0.1:26699",
    host: "localhost",
    now: () => 1_000,
    fetchImpl: async () => {
      calls += 1;
      throw new Error("network down");
    },
  });
  assert.equal(started, true);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(calls, 1);
});

test("prewarmIdentity always respects saveData and skips 2g unless forced", async () => {
  resetIdentityPrewarmForTests();
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    return new Response("", { status: 200 });
  };
  assert.equal(
    prewarmIdentity({
      host: "sr.hoshivel.com",
      now: () => 1_000,
      fetchImpl,
      nav: { onLine: true, connection: { saveData: true } },
    }),
    false,
  );
  assert.equal(
    prewarmIdentity({
      host: "sr.hoshivel.com",
      now: () => 1_000,
      fetchImpl,
      nav: { onLine: true, connection: { saveData: true } },
      force: true,
    }),
    false,
  );
  assert.equal(
    prewarmIdentity({
      host: "sr.hoshivel.com",
      now: () => 1_000,
      fetchImpl,
      nav: { onLine: true, connection: { effectiveType: "2g" } },
    }),
    false,
  );
  assert.equal(
    prewarmIdentity({
      host: "sr.hoshivel.com",
      now: () => 1_000,
      fetchImpl,
      nav: { onLine: true, connection: { effectiveType: "2g" } },
      force: true,
    }),
    true,
  );
  await Promise.resolve();
  assert.equal(calls, 1);
});
