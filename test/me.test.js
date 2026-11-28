import assert from "node:assert/strict";
import { test } from "node:test";
import { GET, handleMe } from "../api/me.js";

test("GET /api/me no cachea y no manda token", async () => {
  delete process.env.CURSOR_APP_ID;
  delete process.env.VERCEL;
  const res = await GET(new Request("http://127.0.0.1/api/me"));
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("cache-control"), "private, no-store");
  assert.equal(typeof data.verified, "boolean");
  assert.equal("token" in data, false);
  assert.equal("sub" in data, false);
});

test("GET /api/me en local simula un visor con nombre", async () => {
  delete process.env.CURSOR_APP_ID;
  delete process.env.VERCEL;
  const res = await GET(new Request("http://127.0.0.1/api/me"));
  const data = await res.json();
  assert.equal(data.verified, true);
  assert.equal(data.simulated, true);
  assert.equal(data.name, "Dev Viewer");
  assert.equal(data.email, "dev@example.com");
});

test("GET /api/me sin persona verificada si hay CURSOR_APP_ID y no hay header", async () => {
  process.env.CURSOR_APP_ID = "app_test";
  try {
    const res = await GET(new Request("http://127.0.0.1/api/me"));
    const data = await res.json();
    assert.equal(data.verified, false);
    assert.equal(data.name, "");
    assert.equal(data.email, "");
  } finally {
    delete process.env.CURSOR_APP_ID;
  }
});

test("POST /api/me no está permitido", async () => {
  const res = await handleMe(
    new Request("http://127.0.0.1/api/me", { method: "POST", body: "{}" })
  );
  assert.equal(res.status, 405);
});
