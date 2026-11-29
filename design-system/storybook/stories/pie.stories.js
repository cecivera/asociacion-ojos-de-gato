import inicio from "../../../index.html?raw";
import { trozo } from "./web.js";
import { documentacion } from "./doc.js";

export default { title: "Componentes/Pie", parameters: { layout: "fullscreen", ...documentacion("pie") } };

export const Completo = () => trozo(inicio, "footer.site-footer");
