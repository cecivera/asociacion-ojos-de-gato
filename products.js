/** Server-side catalog. Prices in euros; Checkout converts to cents. Never trust the browser. */
export const PRODUCTS = {
  pienso: { name: "Saco de pienso 15 kg", price: 28, kind: "Comida" },
  transporte: { name: "Pack de transporte", price: 40, kind: "Traslado" },
  "casita-oreja": { name: "Casita Oreja", price: 85, kind: "Casita" },
  "casita-colonia": { name: "Casita Colonia", price: 120, kind: "Casita" },
  veterinario: { name: "Cura veterinaria", price: 55, kind: "Veterinario" },
  "camiseta-oreja": { name: "Camiseta Oreja cortada", price: 22, kind: "Camiseta" },
  "camiseta-ojos": { name: "Camiseta Ojos de Gato", price: 22, kind: "Camiseta" },
  "sudadera-colonia": { name: "Sudadera Colonia", price: 42, kind: "Sudadera" },
  "sudadera-madrid": { name: "Sudadera Madrid", price: 42, kind: "Sudadera" },
  "casita-patrocinio": {
    name: "Patrocinio de casita (empresa)",
    price: 1000,
    kind: "Patrocinio"
  }
};

export const SOLD_OUT = new Set(["casita-invierno"]);
