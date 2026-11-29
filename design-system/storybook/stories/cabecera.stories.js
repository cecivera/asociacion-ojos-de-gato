import inicio from "../../../index.html?raw";
import { trozo } from "./web.js";
import { documentacion } from "./doc.js";

export default {
  title: "Componentes/Cabecera",
  parameters: { layout: "fullscreen", ...documentacion("cabecera") },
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

export const Cerrado = { name: "Menú cerrado" };
export const Abierto = { name: "Menú abierto", args: { menuAbierto: true } };
