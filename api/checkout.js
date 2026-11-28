import { PRODUCTS, SOLD_OUT } from "../products.js";
import { getIdentity } from "../cursor/identity.js";

const MAX_QTY = 20;
const MAX_LINES = 20;
const LOCAL_ORIGIN = "http://127.0.0.1:47231";
const PUBLISHED_ORIGIN = "https://asociacion-ojos-de-gato.apps.grok.bot";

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

function originFromEnv(name) {
  const raw = String(process.env[name] || "").trim().replace(/\/$/, "");
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.origin;
  } catch {
    return "";
  }
}

function isAllowedOrigin(origin) {
  try {
    const url = new URL(origin);
    const host = url.hostname.toLowerCase();
    if (host === "127.0.0.1" || host === "localhost") return true;
    if (host === "asociacion-ojos-de-gato.apps.grok.bot") return true;
    return false;
  } catch {
    return false;
  }
}

/** Never build Stripe redirect URLs from an untrusted Host header. */
export function originFrom(request) {
  const fromEnv = originFromEnv("PUBLIC_URL") || originFromEnv("APP_URL");
  if (fromEnv && isAllowedOrigin(fromEnv)) return fromEnv;
  if (fromEnv && fromEnv.startsWith("https://")) return fromEnv;
  try {
    const fromRequest = new URL(request.url).origin;
    if (isAllowedOrigin(fromRequest)) return fromRequest;
  } catch {
    /* ignore malformed request URLs */
  }
  return isDemo() ? LOCAL_ORIGIN : PUBLISHED_ORIGIN;
}

function eurosEnteros(value) {
  if (typeof value === "number" && Number.isInteger(value)) return value;
  if (typeof value === "string" && /^-?\d+$/.test(value.trim())) {
    return Number.parseInt(value, 10);
  }
  return null;
}

function parseItems(body) {
  const raw = Array.isArray(body?.items) ? body.items : [];
  if (!raw.length) {
    return { error: "La cesta está vacía." };
  }
  if (raw.length > MAX_LINES) {
    return { error: "Demasiados artículos en el pedido." };
  }
  const merged = new Map();
  let donation = null;
  for (const row of raw) {
    const id = typeof row?.id === "string" ? row.id : "";
    const quantity = Number.parseInt(row?.quantity, 10);
    if (!PRODUCTS[id] || SOLD_OUT.has(id)) {
      return { error: "Hay un artículo que ya no se puede comprar." };
    }
    if (!Number.isFinite(quantity) || quantity < 1) {
      return { error: "La cantidad no es válida." };
    }
    if (PRODUCTS[id].openAmount) {
      if (quantity !== 1 || donation != null) {
        return { error: "La cantidad no es válida." };
      }
      const amount = eurosEnteros(row?.amount);
      if (amount == null || amount < 1 || amount > 500) {
        return { error: "El importe tiene que ser un número entero entre 1 y 500 €." };
      }
      donation = amount;
      continue;
    }
    if (row != null && Object.prototype.hasOwnProperty.call(row, "amount")) {
      return { error: "El importe no se puede cambiar." };
    }
    const next = (merged.get(id) || 0) + quantity;
    if (next > MAX_QTY) {
      return { error: "La cantidad no es válida." };
    }
    merged.set(id, next);
  }
  const items = [];
  for (const [id, quantity] of merged) {
    items.push({ id, quantity, product: PRODUCTS[id] });
  }
  if (donation != null) {
    items.push({
      id: "donacion",
      quantity: 1,
      amount: donation,
      product: { ...PRODUCTS.donacion, price: donation }
    });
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
  if (!isDemo()) {
    const identity = await getIdentity(request);
    if (!identity.verified || identity.kind === "key") {
      return json({ error: "Inicia sesión para pagar." }, 401);
    }
  }

  const parsed = parseItems(await readJson(request));
  if (parsed.error) return json({ error: parsed.error }, 400);

  const hasSocio = parsed.items.some((item) => item.id.startsWith("socio-"));
  const hasOther = parsed.items.some((item) => !item.id.startsWith("socio-"));
  if (hasSocio && hasOther) {
    return json({ error: "La cuota mensual se paga sola, sin otros artículos." }, 400);
  }
  const mode = hasSocio ? "subscription" : "payment";

  const origin = originFrom(request);
  if (isDemo()) {
    return json({
      demo: true,
      url: origin + "/exito.html?demo=1"
    });
  }

  const params = new URLSearchParams();
  params.set("mode", mode);
  params.set("locale", "es");
  if (mode === "payment") params.set("submit_type", "pay");
  params.set("billing_address_collection", "auto");
  params.set("success_url", origin + "/exito.html?session_id={CHECKOUT_SESSION_ID}");
  params.set("cancel_url", origin + "/cancelado.html");
  params.append("payment_method_types[0]", "card");
  if (mode === "payment") {
    params.append("shipping_address_collection[allowed_countries][0]", "ES");
  }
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
    if (item.id.startsWith("socio-")) {
      params.set(`line_items[${i}][price_data][recurring][interval]`, "month");
    }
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
        : "Stripe no pudo abrir el pago.";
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
