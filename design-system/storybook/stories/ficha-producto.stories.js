import { ficha } from "./web.js";
import { documentacion } from "./doc.js";

export default { title: "Componentes/Ficha de producto", parameters: documentacion("ficha-producto") };

export const Comida = () => ficha("#pienso");
export const Veterinario = () => ficha("#veterinario");
export const Apadrinar = () => ficha("#apadrina");
export const Ropa = () => ficha("#cat-ropa article");
export const CarnetDeSocio = () => ficha("#socio");
CarnetDeSocio.storyName = "Carnet de socio";
