import contacto from "../../../contacto.html?raw";
import { trozo, caja } from "./web.js";
import { documentacion } from "./doc.js";

export default { title: "Componentes/Formulario de contacto", parameters: documentacion("contacto") };

export const Vacio = () => caja("560px", trozo(contacto, "#form-contacto"));
Vacio.storyName = "Vacío";
