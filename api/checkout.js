import { PRODUCTS, SOLD_OUT } from "../products.js";

const MAX_QTY = 20;
const MAX_LINES = 20;

function secretKey() {
  return String(process.env.STRIPE_SECRET_KEY || "").trim();
}

function isDemo() {
  return !secretKey();
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "private, no-store"
    }
  });
}

function originFrom(request) {
  const env = String(process.env.PUBLIC_URL || process.env.APP_URL || "").replace(/\/$/, "");
  if (env) return env;
  try {
    return new URL(request.url).origin;
  } catch {
    return "http://127.0.0.1:47231";
  }
}

function parseItems(body) {
  const raw = Array.isArray(body?.items) ? body.items : [];
  if (!raw.length) {
    return { error: "La cesta está vacía." };
  }
  if (raw.length > MAX_LINES) {
    return { error: "Demasiados artículos en el pedido." };
  }
  const items = [];
  for (const row of raw) {
    const id = typeof row?.id === "string" ? row.id : "";
    const quantity = Number.parseInt(row?.quantity, 10);
    if (!PRODUCTS[id] || SOLD_OUT.has(id)) {
      return { error: "Hay un artículo que ya no se puede comprar." };
    }
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > MAX_QTY) {
      return { error: "La cantidad no es válida." };
    }
    items.push({ id, quantity, product: PRODUCTS[id] });
  }
  return { items };
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

export async function GET() {
  return json({
    demo: isDemo(),
    currency: "eur",
    locale: "es",
    methods: ["card", "apple_pay", "google_pay"]
  });
}

export async function POST(request) {
  const parsed = parseItems(await readJson(request));
  if (parsed.error) return json({ error: parsed.error }, 400);

  const origin = originFrom(request);
  if (isDemo()) {
    return json({
      demo: true,
      url: origin + "/exito.html?demo=1"
    });
  }

  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("locale", "es");
  params.set("submit_type", "pay");
  params.set("billing_address_collection", "auto");
  params.set("success_url", origin + "/exito.html?session_id={CHECKOUT_SESSION_ID}");
  params.set("cancel_url", origin + "/cancelado.html");
  params.append("payment_method_types[0]", "card");
  params.append("shipping_address_collection[allowed_countries][0]", "ES");
  params.set("metadata[origen]", "tienda-ojos-de-gato");

  parsed.items.forEach((item, i) => {
    params.set(`line_items[${i}][quantity]`, String(item.quantity));
    params.set(`line_items[${i}][price_data][currency]`, "eur");
    params.set(`line_items[${i}][price_data][unit_amount]`, String(item.product.price * 100));
    params.set(`line_items[${i}][price_data][product_data][name]`, item.product.name);
    params.set(
      `line_items[${i}][price_data][product_data][description]`,
      item.product.kind + " · Asociación Ojos de Gato"
    );
  });

  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      authorization: "Bearer " + secretKey(),
      "content-type": "application/x-www-form-urlencoded"
    },
    body: params
  });
  const session = await stripeRes.json().catch(() => ({}));
  if (!stripeRes.ok || !session.url) {
    const message =
      typeof session.error?.message === "string"
        ? session.error.message
        : "Stripe no pudo abrir el pago. Revisa STRIPE_SECRET_KEY.";
    return json({ error: message }, 502);
  }
  return json({ url: session.url, demo: false });
}

export async function handleCheckout(request) {
  if (request.method === "GET" || request.method === "HEAD") return GET(request);
  if (request.method === "POST") return POST(request);
  return json({ error: "Método no permitido." }, 405);
}

export default handleCheckout;
