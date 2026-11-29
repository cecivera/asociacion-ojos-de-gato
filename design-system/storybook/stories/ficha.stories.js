import { ficha, elegirColor } from "./web.js";

export default { title: "Componentes/Ficha de producto" };

export const Comida = () => ficha("#pienso");
export const Veterinario = () => ficha("#veterinario");
export const Apadrinar = () => ficha("#apadrina");
export const Ropa = () => ficha("#cat-ropa article");
export const CarnetDeSocio = () => ficha("#socio");
CarnetDeSocio.storyName = "Carnet de socio";

export const CasitaColonia = {
  name: "Casita Colonia",
  argTypes: { color: { control: "select", options: ["Verde", "Negro", "Azul", "Rosa", "Naranja", "Amarillo"] } },
  args: { color: "Verde" },
  render: ({ color }) => elegirColor(ficha("#casita-colonia"), color)
};
export const CasitasLote = {
  ...CasitaColonia,
  name: "Casitas para empresas",
  render: ({ color }) => elegirColor(ficha("#casitas-lote"), color)
};
