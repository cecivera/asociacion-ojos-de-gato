// Los componentes salen del HTML y el JavaScript de la web: si la web cambia, el Storybook cambia.
import tienda from "../../../shop.js?raw";

export function trozo(html, selector) {
  const el = new DOMParser().parseFromString(html, "text/html").querySelector(selector);
  if (!el) throw new Error("No está en la web: " + selector);
  return document.importNode(el, true);
}

export function caja(ancho, ...hijos) {
  const div = document.createElement("div");
  div.style.maxWidth = ancho;
  div.append(...hijos);
  return div;
}

/** Ejecuta un script de la web cuando el componente ya está en la página. */
export function conScript(el, codigo) {
  requestAnimationFrame(() => new Function(codigo)());
  return el;
}

let catalogo;
/** Ficha de la tienda tal como la pinta shop.js. */
export function ficha(selector) {
  if (!catalogo) {
    catalogo = document.createElement("div");
    catalogo.id = "catalogo";
    catalogo.hidden = true;
    document.body.append(catalogo);
    new Function(tienda)();
  }
  const original = catalogo.querySelector(selector);
  if (!original) throw new Error("La tienda no tiene la ficha " + selector);
  const copia = original.cloneNode(true);
  // Cada copia lleva su propio grupo de colores.
  const grupo = Math.random().toString(36).slice(2);
  copia.querySelectorAll("input[type=radio]").forEach((r) => (r.name += grupo));
  const marco = document.createElement("div");
  marco.className = "tienda-cat";
  marco.style.maxWidth = copia.matches(".carnet-socio") ? "480px" : "320px";
  marco.append(copia);
  return marco;
}

export function elegirColor(marco, color) {
  const input = marco.querySelector(`input[aria-label="${color}"]`);
  requestAnimationFrame(() => input && input.click());
  return marco;
}
