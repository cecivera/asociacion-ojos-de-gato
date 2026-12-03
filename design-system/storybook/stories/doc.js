// El mismo texto documenta cada componente aquí y en Figma.
import datos from "../docs/componentes.json";

export const REPO = "https://github.com/cecivera/asociacion-ojos-de-gato/blob/main/";
const FIGMA = "https://www.figma.com/design/3M5BNWBGlBxlj3wG83nrfR/Ojos-de-Gato-Componentes?node-id=";
const NODOS = {
  boton: "58-18", "ficha-producto": "58-41", "ficha-casita-colonia": "58-26", "ficha-casitas-empresas": "58-34",
  "selector-color": "59-259", cabecera: "58-45", pie: "58-47", "caja-socio": "58-51", contacto: "58-53",
  acceso: "62-14", "ficha-gato": "58-62", chat: "58-67", "boton-ayuda": "59-173",
  "selector-importe": "73-62", "linea-donacion": "73-64", comprar: "101-172"
};

export function documentacion(clave) {
  const d = datos[clave];
  const lista = (titulo, filas) => `### ${titulo}\n\n${filas.map((f) => "- " + f).join("\n")}\n`;
  const codigo = [`design-system/storybook/stories/${d.archivo}`, ...d.codigo].map((f) => `[${f}](${REPO}${f})`);
  return {
    docs: {
      description: {
        component: [
          d.resumen + "\n",
          lista("Cuándo usarlo", d.uso),
          lista("Variantes", d.variantes),
          lista("Comportamiento", d.comportamiento),
          lista("Accesibilidad", d.accesibilidad),
          lista("Código y diseño", [...codigo, `[Componente en Figma](${FIGMA}${NODOS[clave]})`])
        ].join("\n")
      }
    }
  };
}
