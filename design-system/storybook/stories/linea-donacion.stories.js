import tiendaHtml from "../../../tienda.html?raw";
import tiendaJs from "../../../shop.js?raw";
import { trozo, caja, conScript } from "./web.js";
import { documentacion } from "./doc.js";

export default { title: "Componentes/Línea de donación", parameters: documentacion("linea-donacion") };

export const EnLaCesta = () => {
  // La misma clave que usa la cesta de la web.
  const clave = tiendaJs.match(/STORAGE_KEY = "([^"]+)"/)[1];
  localStorage.setItem(clave, JSON.stringify({ donacion: 25 }));
  return conScript(caja("420px", trozo(tiendaHtml, "#cesta")), tiendaJs);
};
EnLaCesta.storyName = "En la cesta";
