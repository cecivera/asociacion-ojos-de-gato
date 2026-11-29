import donar from "../../../donar.html?raw";
import contacto from "../../../contacto.html?raw";
import cuenta from "../../../cuenta.html?raw";
import donarJs from "../../../donar.js?raw";
import { trozo, caja, conScript } from "./web.js";

export default { title: "Componentes/Formularios" };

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

export const Contacto = () => caja("560px", trozo(contacto, "#form-contacto"));

function acceso(pestana) {
  const el = trozo(cuenta, ".acceso-panel");
  const abrir = (id) => {
    el.querySelectorAll("[role=tab]").forEach((t) => {
      const si = t.id === "tab-" + id;
      t.setAttribute("aria-selected", String(si));
      t.classList.toggle("btn-solid", si);
      t.classList.toggle("btn-line", !si);
    });
    el.querySelectorAll("[role=tabpanel]").forEach((p) => (p.hidden = p.id !== "panel-" + id));
  };
  el.querySelectorAll("[role=tab]").forEach((t) => t.addEventListener("click", () => abrir(t.id.replace("tab-", ""))));
  abrir(pestana);
  // El panel va en «.acceso» para heredar sus estilos, sin la columna de la foto.
  el.style.cssText = "width:100%;max-width:none";
  const marco = caja("480px", el);
  marco.className = "acceso";
  marco.style.display = "block";
  return marco;
}
export const IniciarSesion = () => acceso("login");
IniciarSesion.storyName = "Iniciar sesión";
export const CrearCuenta = () => acceso("register");
CrearCuenta.storyName = "Crear cuenta";
