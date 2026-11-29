import donar from "../../../donar.html?raw";
import donarJs from "../../../donar.js?raw";
import { trozo, caja, conScript } from "./web.js";
import { documentacion } from "./doc.js";

export default { title: "Componentes/Caja socio y donación", parameters: documentacion("caja-socio") };

function dona(modo) {
  const el = trozo(donar, ".dona");
  conScript(el, donarJs);
  setTimeout(() => el.querySelector(`[data-modo="${modo}"]`)?.click(), 50);
  return caja("420px", el);
}
export const SocioCadaMes = () => dona("mes");
SocioCadaMes.storyName = "Socio: cada mes";
export const DonacionUnica = () => dona("una");
DonacionUnica.storyName = "Donación: una sola vez";
