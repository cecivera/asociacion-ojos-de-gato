import { ficha, elegirColor } from "./web.js";
import { documentacion } from "./doc.js";

export default {
  title: "Componentes/Selector de color",
  parameters: documentacion("selector-color"),
  argTypes: { color: { control: "select", options: ["Verde", "Negro", "Azul", "Rosa", "Naranja", "Amarillo"] } },
  args: { color: "Verde" },
  render: ({ color }) => {
    const marco = elegirColor(ficha("#casita-colonia"), color);
    const selector = marco.querySelector(".ficha-colores");
    const caja = document.createElement("div");
    caja.className = "tienda-cat";
    const articulo = document.createElement("article");
    articulo.id = "casita-colonia";
    articulo.append(selector);
    caja.append(articulo);
    requestAnimationFrame(() => selector.querySelector(`input[aria-label="${color}"]`).click());
    return caja;
  }
};

export const Verde = {};
export const Rosa = { args: { color: "Rosa" } };
