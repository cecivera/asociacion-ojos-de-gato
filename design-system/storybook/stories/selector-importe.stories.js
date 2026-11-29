import { documentacion } from "./doc.js";
import casosJs from "../../../casos.js?raw";
import { conScript, caja } from "./web.js";

export default { title: "Componentes/Selector de importe", parameters: documentacion("selector-importe") };

/** El selector tal como lo pinta casos.js, con su botón. */
function selector(elegido) {
  const s = document.createElement("section");
  s.className = "casos";
  s.dataset.estado = "tratamiento";
  s.innerHTML = '<ul class="casos-lista"></ul>';
  const marco = caja("344px", s);
  conScript(s, casosJs);
  const espera = setInterval(() => {
    const importes = s.querySelector(".caso-importes");
    if (!importes) return;
    clearInterval(espera);
    const boton = importes.nextElementSibling;
    if (elegido === "otra") {
      const otra = importes.querySelector(".caso-otra");
      otra.value = "120";
      otra.dispatchEvent(new Event("input"));
    } else {
      importes.querySelector(`input[value="${elegido}"]`).click();
    }
    // .casos .caso mantiene los estilos fuera de la ficha completa.
    const solo = document.createElement("div");
    solo.className = "caso";
    solo.style.border = "0";
    solo.append(importes, boton);
    s.replaceChildren(solo);
    s.style.padding = "0";
  }, 100);
  return marco;
}
export const Veinticinco = () => selector("25");
Veinticinco.storyName = "25 € (por defecto)";
export const Cinco = () => selector("5");
Cinco.storyName = "5 €";
export const Cincuenta = () => selector("50");
Cincuenta.storyName = "50 €";
export const Otra = () => selector("otra");
Otra.storyName = "Otra cantidad";
