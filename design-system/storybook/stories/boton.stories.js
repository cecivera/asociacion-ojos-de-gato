import { documentacion } from "./doc.js";

export default {
  title: "Componentes/Botón",
  parameters: documentacion("boton"),
  argTypes: {
    variante: { control: "inline-radio", options: ["Principal", "Contorno"] },
    tamano: { control: "inline-radio", options: ["Normal", "Comprar"] },
    texto: { control: "text" },
    deshabilitado: { control: "boolean" }
  },
  args: { variante: "Principal", tamano: "Normal", texto: "Hacerme socio", deshabilitado: false },
  render: ({ variante, tamano, texto, deshabilitado }) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `btn ${variante === "Principal" ? "btn-solid" : "btn-line"}${tamano === "Comprar" ? " btn-comprar" : ""}`;
    b.textContent = texto;
    b.disabled = deshabilitado;
    return b;
  }
};

export const Principal = {};
export const Contorno = { args: { variante: "Contorno", texto: "Ver la cesta" } };
export const Comprar = { args: { tamano: "Comprar", texto: "Comprar" } };
export const Agotado = { args: { variante: "Contorno", tamano: "Comprar", texto: "Ya no hay", deshabilitado: true } };
