import { documentacion } from "./doc.js";
import casosJs from "../../../casos.js?raw";
import { conScript } from "./web.js";

export default { title: "Componentes/Ficha de gato", parameters: documentacion("ficha-gato") };

function casos(estado, abierta) {
  const s = document.createElement("section");
  s.className = "casos";
  s.dataset.estado = estado;
  s.innerHTML = '<ul class="casos-lista"></ul>';
  conScript(s, casosJs);
  if (abierta) setTimeout(() => s.querySelector(".caso-mas")?.click(), 600);
  return s;
}
export const Tratamiento = () => casos("tratamiento", false);
export const TratamientoAbierta = () => casos("tratamiento", true);
TratamientoAbierta.storyName = "Tratamiento abierta";
export const EjemploAbierta = () => {
  const s = casos("tratamiento", false);
  setTimeout(() => s.querySelectorAll(".caso-mas")[1]?.click(), 600);
  return s;
};
EjemploAbierta.storyName = "Tratamiento: ejemplo abierto";
export const AdopcionEjemplo = () => casos("adopcion", false);
AdopcionEjemplo.storyName = "Adopción (ejemplo)";
