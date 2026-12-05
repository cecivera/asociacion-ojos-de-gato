export default {
  title: "Fundamentos",
  parameters: {
    docs: {
      description: {
        component:
          "Color, tipografía, iconos y marca de la asociación. Esquinas rectas; solo las muestras de color son redondas. El gato dibujado lleva la oreja izquierda cortada, salvo en el logo. [Reglas de estilo](https://github.com/cecivera/asociacion-ojos-de-gato/blob/main/design-system/reglas-de-estilo.md) · [Archivo en GitHub](https://github.com/cecivera/asociacion-ojos-de-gato/blob/main/design-system/storybook/stories/fundamentos.stories.js)"
      }
    }
  }
};

const COLORES = [
  ["--ink", "Tinta", "texto, marca y acción"],
  ["--muted", "Apagado", "texto secundario y hover"],
  ["--line", "Línea", "separadores"],
  ["--soft", "Suave", "fondos suaves"],
  ["--paper", "Papel", "fondo"],
  ["--accent", "Azul", "botones, opción elegida, rótulos y fondo de Dona pienso"],
  ["--pink", "Rosa", "portada: Hazte socio"]
];

export const Color = () => {
  const estilo = getComputedStyle(document.documentElement);
  return `<div style="display:flex;flex-wrap:wrap;gap:16px">${COLORES.map(([v, n, uso]) =>
    `<div style="width:160px"><div style="height:96px;border:1px solid var(--line);background:var(${v})"></div>
     <p style="margin:8px 0 0"><strong>${n}</strong><br><code>${v}</code> ${estilo.getPropertyValue(v)}<br>${uso}</p></div>`).join("")}</div>`;
};

export const Casitas = () =>
  `<div style="display:flex;flex-wrap:wrap;gap:16px">${[["Verde", "#46ac45"], ["Negro", "#3a3836"], ["Azul", "#17415f"], ["Rosa", "#d3245c"], ["Naranja", "#f0652a"], ["Amarillo", "#f5bf2a"]]
    .map(([n, h]) => `<div style="width:120px"><div style="height:72px;background:${h}"></div><p style="margin:8px 0 0"><strong>${n}</strong><br>${h}</p></div>`).join("")}</div>`;
Casitas.storyName = "Color de casitas";

export const Tipografia = () =>
  [400, 500, 600, 700].map((p) => `<p style="font-weight:${p};font-size:2rem;margin:0 0 16px">Plus Jakarta Sans ${p}: la oreja cortada</p>`).join("") +
  `<p style="font-family:'Bricolage Grotesque';font-weight:800;font-size:2rem;margin:0">Ojos de Gato</p><p>Bricolage Grotesque 800, solo para el nombre de la cabecera</p>`;
Tipografia.storyName = "Tipografía";

const ICONOS = "building casita cat cat-oreja check circle-alert ear euro external-link hand-heart heart-handshake heart house instagram mail map-pin paw-print scissors shopping-bag stethoscope".split(" ");
export const Iconos = () =>
  `<div style="display:flex;flex-wrap:wrap;gap:16px">${ICONOS.map((n) => `<div style="width:120px;text-align:center"><img src="assets/icons/${n}.svg" width="24" height="24" alt=""><p style="font-size:.75rem">${n}</p></div>`).join("")}</div>`;

export const Marca = () =>
  `<img src="assets/sello-og-orejas.svg" width="128" height="128" alt="Sello OG con orejas"><p style="font-family:'Bricolage Grotesque';font-weight:800;font-size:2rem;margin:16px 0 0">Ojos de Gato</p>`;

export const IconoDePestana = () =>
  `<img src="assets/favicon-orejas-180.png" width="128" height="128" alt="Icono OG con orejas">
   <img src="assets/favicon-orejas-64.png" width="64" height="64" alt="Icono de pestaña, sin letras" style="margin-left:16px">
   <p><strong>Tipografía:</strong> Bricolage Grotesque 800 (ExtraBold), licencia libre SIL OFL.</p>
   <p style="max-width:32rem">«OG» con orejas, una entera y otra con la punta cortada, con las esquinas de abajo redondas. Con letras en la foto de perfil de Instagram; sin letras y sin recuadro de fondo en el icono de pestaña.</p>`;
IconoDePestana.storyName = "Icono de pestaña y sello";
