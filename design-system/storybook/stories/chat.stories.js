import { documentacion } from "./doc.js";
import chatJs from "../../../chat.js?raw";

export default { title: "Componentes/Chat de ayuda", parameters: { layout: "fullscreen", ...documentacion("chat") } };

function chat(abierto, pregunta) {
  const marco = document.createElement("div");
  // transform hace que el botón fijo se coloque dentro de este marco.
  marco.style.cssText = "position:relative;height:680px;transform:translateZ(0)";
  requestAnimationFrame(() => {
    document.querySelectorAll("body > .chat, body > .chat-boton").forEach((e) => e.remove());
    new Function(chatJs)();
    const panel = document.querySelector("body > .chat");
    const boton = document.querySelector("body > .chat-boton");
    marco.append(panel, boton);
    if (abierto) boton.click();
    if (pregunta) [...panel.querySelectorAll(".chat-sugeridas button")].find((b) => b.textContent === pregunta)?.click();
  });
  return marco;
}
export const Cerrado = () => chat(false);
export const Abierto = () => chat(true);
export const ConRespuesta = () => chat(true, "¿Cómo adopto?");
ConRespuesta.storyName = "Con respuesta";
