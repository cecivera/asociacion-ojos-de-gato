import { getIdentity } from "../cursor/identity.js";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "private, no-store"
    }
  });
}

function publicMe(identity) {
  if (!identity?.verified || identity.kind === "key") {
    return {
      verified: false,
      name: "",
      email: "",
      simulated: Boolean(identity?.simulated)
    };
  }
  return {
    verified: true,
    name: identity.name || "",
    email: identity.email || "",
    simulated: Boolean(identity.simulated)
  };
}

export async function GET(request) {
  const identity = await getIdentity(request);
  return json(publicMe(identity));
}

export async function handleMe(request) {
  if (request.method === "GET" || request.method === "HEAD") return GET(request);
  return json({ error: "Método no permitido." }, 405);
}

export default handleMe;
