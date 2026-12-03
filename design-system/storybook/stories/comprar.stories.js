import { documentacion } from "./doc.js";
import inicio from "../../../index.html?raw";
import tienda from "../../../shop.js?raw";
import { trozo, conScript, caja } from "./web.js";

export default { title: "Componentes/Comprar", parameters: documentacion("comprar") };

/** El bloque tal como está en la portada, con su script. */
function comprar({ opcion, otra, ancho = "944px" } = {}) {
  const seccion = trozo(inicio, "#donacion").closest("form");
  const bloque = document.createElement("section");
  bloque.className = "compras";
  bloque.innerHTML = "<h2>Comprar</h2>";
  bloque.append(seccion);
  if (opcion) seccion.querySelector(`input[value="${opcion}"]`).setAttribute("checked", "");
  if (otra) seccion.querySelector(".elige-otra").setAttribute("value", otra);
  return conScript(caja(ancho, bloque), tienda);
}

export const SinElegir = () => comprar();
SinElegir.storyName = "Sin elegir";
export const Elegida = () => comprar({ opcion: "pienso" });
export const Otra = () => comprar({ otra: "40" });
Otra.storyName = "Otra cantidad";
export const Movil = () => comprar({ ancho: "360px" });
Movil.storyName = "Móvil";
