import { ficha, elegirColor } from "./web.js";
import { documentacion } from "./doc.js";

export default {
  title: "Componentes/Ficha Casita Colonia",
  parameters: documentacion("ficha-casita-colonia"),
  argTypes: { color: { control: "select", options: ["Verde", "Negro", "Azul", "Rosa", "Naranja", "Amarillo"] } },
  args: { color: "Verde" },
  render: ({ color }) => elegirColor(ficha("#casita-colonia"), color)
};

export const Verde = { args: { color: "Verde" } };
export const Negro = { args: { color: "Negro" } };
export const Azul = { args: { color: "Azul" } };
export const Rosa = { args: { color: "Rosa" } };
export const Naranja = { args: { color: "Naranja" } };
export const Amarillo = { args: { color: "Amarillo" } };
