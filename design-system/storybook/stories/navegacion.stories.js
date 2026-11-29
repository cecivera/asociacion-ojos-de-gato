import inicio from "../../../index.html?raw";
import { trozo } from "./web.js";

export default { title: "Componentes/Navegación", parameters: { layout: "fullscreen" } };

export const Cabecera = {
  argTypes: { menuAbierto: { control: "boolean" } },
  args: { menuAbierto: false },
  render: ({ menuAbierto }) => {
    const bar = trozo(inicio, "header.bar");
    bar.classList.toggle("is-open", menuAbierto);
    bar.querySelector(".nav-toggle").addEventListener("click", () => bar.classList.toggle("is-open"));
    const marco = document.createElement("div");
    marco.style.minHeight = "560px";
    marco.append(bar);
    return marco;
  }
};
export const MenuAbierto = { ...Cabecera, name: "Menú abierto", args: { menuAbierto: true } };
export const Pie = () => trozo(inicio, "footer.site-footer");
