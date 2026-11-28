import assert from "node:assert/strict";
import { test } from "node:test";
import { GET, POST } from "../api/checkout.js";

test("GET marca demo si no hay STRIPE_SECRET_KEY", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const res = await GET(new Request("http://127.0.0.1/api/checkout"));
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.demo, true);
  assert.equal(data.currency, "eur");
});

test("POST cesta vacía es 400", async () => {
  const res = await POST(
    new Request("http://127.0.0.1/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [] })
    })
  );
  assert.equal(res.status, 400);
});

test("POST artículo desconocido es 400", async () => {
  const res = await POST(
    new Request("http://127.0.0.1/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [{ id: "no-existe", quantity: 1 }] })
    })
  );
  assert.equal(res.status, 400);
});

test("POST camisetas y casitas en demo redirige a éxito", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const res = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        items: [
          { id: "camiseta-oreja", quantity: 2 },
          { id: "sudadera-colonia", quantity: 1 },
          { id: "casita-oreja", quantity: 1 }
        ]
      })
    })
  );
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.demo, true);
  assert.match(data.url, /exito\.html\?demo=1/);
});

test("POST patrocinio de empresa 1000 € en demo", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const res = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [{ id: "casita-patrocinio", quantity: 1 }] })
    })
  );
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.demo, true);
});
