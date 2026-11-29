import { ficha } from "./web.js";
import { documentacion } from "./doc.js";

export default { title: "Componentes/Ficha de producto", parameters: documentacion("ficha-producto") };

export const Comida = () => ficha("#pienso");
export const Veterinario = () => ficha("#veterinario");
export const Apadrinar = () => ficha("#apadrina");
export const ApadrinarAbierta = () => {
  const marco = ficha("#apadrina");
  const mas = marco.querySelector("[data-historia]");
  // La copia se abre aquí: su historia es la que lleva dentro, no la del catálogo oculto.
  mas.setAttribute("aria-expanded", "true");
  mas.textContent = "Ver menos";
  marco.querySelector(".caso-detalle").hidden = false;
  return marco;
};
ApadrinarAbierta.storyName = "Apadrinar abierta";
export const Ropa = () => ficha("#cat-ropa article");
export const CarnetDeSocio = () => ficha("#socio");
CarnetDeSocio.storyName = "Carnet de socio";
