import assert from "node:assert/strict";
import { test } from "node:test";
import { GET, POST } from "../api/checkout.js";
import { PRODUCTS } from "../products.js";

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

test("POST pienso y casita en demo redirige a éxito", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const res = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        items: [
          { id: "pienso", quantity: 2 },
          { id: "casita-colonia", quantity: 1 }
        ]
      })
    })
  );
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.demo, true);
  assert.match(data.url, /exito\.html\?demo=1/);
});

test("POST patrocinio de una casita a 25 € en demo", async () => {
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

test("la ropa tiene nombre y precio", () => {
  assert.equal(PRODUCTS["camiseta-ojos"].price, 18);
  assert.equal(PRODUCTS["camiseta-oreja"].price, 18);
  assert.equal(PRODUCTS["sudadera-colonia"].price, 35);
  assert.equal(PRODUCTS.calcetines.name, "Calcetines");
  assert.equal(PRODUCTS.calcetines.price, 8);
});

test("Casita Colonia cuesta 25 euros", () => {
  assert.equal(PRODUCTS["casita-colonia"].name, "Casita Colonia");
  assert.equal(PRODUCTS["casita-colonia"].price, 25);
  assert.equal(PRODUCTS["casita-oreja"], undefined);
});

test("los lotes de casitas tienen nombre y precio", () => {
  assert.equal(PRODUCTS["casitas-50"].price, 1250);
  assert.equal(PRODUCTS["casitas-75"].price, 1875);
  assert.equal(PRODUCTS["casitas-100"].price, 2500);
  assert.equal(PRODUCTS["casitas-150"].price, 3750);
  assert.equal(PRODUCTS["casitas-200"].price, 5000);
  assert.equal(PRODUCTS["casitas-250"].price, 6250);
  assert.equal(PRODUCTS["casitas-500"], undefined);
  assert.equal(PRODUCTS["casita-colonia"].price, 25);
  assert.ok(Object.values(PRODUCTS).filter((p) => p.kind === "Casita").every((p) => p.price <= 25));
});

test("POST no redirige a un Host ajeno", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  delete process.env.PUBLIC_URL;
  delete process.env.APP_URL;
  const res = await POST(
    new Request("http://evil.example/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [{ id: "pienso", quantity: 1 }] })
    })
  );
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.demo, true);
  assert.equal(data.url.includes("evil.example"), false);
  assert.match(data.url, /127\.0\.0\.1:47231\/exito\.html/);
});

test("POST fusiona cantidades del mismo producto y respeta el tope", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const tooMany = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        items: [
          { id: "pienso", quantity: 20 },
          { id: "pienso", quantity: 1 }
        ]
      })
    })
  );
  assert.equal(tooMany.status, 400);

  const ok = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        items: [
          { id: "pienso", quantity: 10 },
          { id: "pienso", quantity: 10 }
        ]
      })
    })
  );
  const data = await ok.json();
  assert.equal(ok.status, 200);
  assert.equal(data.demo, true);
});

test("la clínica sustituye al traslado y cuesta 70 euros", () => {
  assert.equal(PRODUCTS.transporte, undefined);
  assert.equal(PRODUCTS.clinica.name, "Tests, antibióticos y vacunas");
  assert.equal(PRODUCTS.clinica.price, 70);
  assert.equal(PRODUCTS.clinica.kind, "Veterinario");
});

test("POST donación de 5 € en demo redirige a éxito", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const res = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [{ id: "donacion", quantity: 1, amount: 5 }] })
    })
  );
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.demo, true);
  assert.match(data.url, /exito\.html\?demo=1/);
});

test("POST donación de 0 o 5000 €, o sin importe, se rechaza", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  for (const amount of [0, 5000]) {
    const res = await POST(
      new Request("http://127.0.0.1:47231/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ items: [{ id: "donacion", quantity: 1, amount }] })
      })
    );
    assert.equal(res.status, 400);
  }
  const missing = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [{ id: "donacion", quantity: 1 }] })
    })
  );
  assert.equal(missing.status, 400);
});

test("las cuotas de socio son 5, 10, 30 y 50 euros", () => {
  assert.equal(PRODUCTS["socio-5"].price, 5);
  assert.equal(PRODUCTS["socio-10"].price, 10);
  assert.equal(PRODUCTS["socio-30"].price, 30);
  assert.equal(PRODUCTS["socio-50"].price, 50);
  assert.equal(PRODUCTS["socio-20"], undefined);
});

test("POST cuota de socio de 30 € en demo redirige a éxito", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const res = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [{ id: "socio-30", quantity: 1 }] })
    })
  );
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.demo, true);
  assert.match(data.url, /exito\.html\?demo=1/);
});

test("socio-30 cuesta 30 euros", () => {
  assert.equal(PRODUCTS["socio-5"].name, "Socio, 5 € al mes");
  assert.equal(PRODUCTS["socio-5"].price, 5);
  assert.equal(PRODUCTS["socio-5"].kind, "Socio");
  assert.equal(PRODUCTS["socio-10"].name, "Socio, 10 € al mes");
  assert.equal(PRODUCTS["socio-10"].price, 10);
  assert.equal(PRODUCTS["socio-30"].name, "Socio, 30 € al mes");
  assert.equal(PRODUCTS["socio-30"].price, 30);
  assert.equal(PRODUCTS["socio-30"].kind, "Socio");
  assert.equal(PRODUCTS["socio-50"].name, "Socio, 50 € al mes");
  assert.equal(PRODUCTS["socio-50"].price, 50);
});

test("POST socio-10 en demo redirige a éxito", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const res = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [{ id: "socio-10", quantity: 1 }] })
    })
  );
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.demo, true);
  assert.match(data.url, /exito\.html\?demo=1/);
});

test("POST cuota mensual mezclada con otro artículo es 400", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const res = await POST(
    new Request("http://127.0.0.1:47231/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        items: [
          { id: "socio-30", quantity: 1 },
          { id: "pienso", quantity: 1 }
        ]
      })
    })
  );
  const data = await res.json();
  assert.equal(res.status, 400);
  assert.equal(data.error, "La cuota mensual se paga sola, sin otros artículos.");
});

test("POST lotes de 50 a 250 casitas en demo", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  for (const id of ["casitas-50", "casitas-75", "casitas-100", "casitas-150", "casitas-200", "casitas-250"]) {
    const res = await POST(
      new Request("http://127.0.0.1:47231/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ items: [{ id, quantity: 1 }] })
      })
    );
    const data = await res.json();
    assert.equal(res.status, 200);
    assert.equal(data.demo, true);
    assert.match(data.url, /exito\.html\?demo=1/);
  }
});

test("cada color de la casita se puede pedir a 25 €", () => {
  for (const color of ["azul", "rosa", "naranja", "amarillo", "verde"]) {
    assert.equal(PRODUCTS["casita-colonia-" + color].price, 25);
  }
});

test("los lotes también se piden por color, al mismo precio", () => {
  assert.equal(PRODUCTS["casitas-50-verde"].price, 1250);
  assert.equal(PRODUCTS["casitas-250-rosa"].price, 6250);
});

