/** Server-side catalog. Prices in euros; Checkout converts to cents. Never trust the browser. */
export const PRODUCTS = {
  pienso: { name: "Saco de pienso 15 kg", price: 28, kind: "Comida" },
  "mini-5": { name: "Apadrinar a Mini, 5 € al mes", price: 5, kind: "Apadrinar" },
  "mini-10": { name: "Apadrinar a Mini, 10 € al mes", price: 10, kind: "Apadrinar" },
  "mini-30": { name: "Apadrinar a Mini, 30 € al mes", price: 30, kind: "Apadrinar" },
  latas: { name: "Latas Pura ave, 24 × 400 g", price: 52, kind: "Comida" },
  clinica: { name: "Tests, antibióticos y vacunas", price: 70, kind: "Veterinario" },
  donacion: {
    name: "Quiero colaborar con otra cantidad",
    kind: "Colaboración",
    openAmount: true
  },
  "casita-colonia": { name: "Casita Colonia", price: 25, kind: "Casita" },
  "casita-colonia-azul": { name: "Casita Colonia, azul", price: 25, kind: "Casita" },
  "casita-colonia-rosa": { name: "Casita Colonia, rosa", price: 25, kind: "Casita" },
  "casita-colonia-naranja": { name: "Casita Colonia, naranja", price: 25, kind: "Casita" },
  "casita-colonia-amarillo": { name: "Casita Colonia, amarillo", price: 25, kind: "Casita" },
  "casita-colonia-verde": { name: "Casita Colonia, verde", price: 25, kind: "Casita" },
  veterinario: { name: "Cura veterinaria", price: 55, kind: "Veterinario" },
  "socio-5": { name: "Socio, 5 € al mes", price: 5, kind: "Socio" },
  "socio-10": { name: "Socio, 10 € al mes", price: 10, kind: "Socio" },
  "socio-30": { name: "Socio, 30 € al mes", price: 30, kind: "Socio" },
  "socio-50": { name: "Socio, 50 € al mes", price: 50, kind: "Socio" },
  "casitas-50": {
    name: "50 casitas para calles y parques",
    price: 1250,
    kind: "Para empresas"
  },
  "casitas-75": {
    name: "75 casitas para calles y parques",
    price: 1875,
    kind: "Para empresas"
  },
  "casitas-100": {
    name: "100 casitas para calles y parques",
    price: 2500,
    kind: "Para empresas"
  },
  "casitas-150": {
    name: "150 casitas para calles y parques",
    price: 3750,
    kind: "Para empresas"
  },
  "casitas-200": {
    name: "200 casitas para calles y parques",
    price: 5000,
    kind: "Para empresas"
  },
  "casitas-250": {
    name: "250 casitas para calles y parques",
    price: 6250,
    kind: "Para empresas"
  },
  "camiseta-ojos": { name: "Camiseta Ojos de Gato", price: 18, kind: "Ropa" },
  "camiseta-oreja": { name: "Camiseta Oreja cortada", price: 18, kind: "Ropa" },
  "sudadera-colonia": { name: "Sudadera Colonia", price: 35, kind: "Ropa" },
  calcetines: { name: "Calcetines", price: 8, kind: "Ropa" },
  "casita-patrocinio": {
    name: "Patrocinio de casita (empresa)",
    price: 25,
    kind: "Patrocinio"
  }
};

export const SOLD_OUT = new Set();
