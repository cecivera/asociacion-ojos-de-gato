# Sistema de diseño — Ojos de Gato

Iconos, marca, fuentes y tokens de color de la asociación. Extraídos de la web (`styles.css`) para no dejar solo un volcado de archivos.

## Figma

| Archivo | Contenido | En el repositorio |
| --- | --- | --- |
| [OG — icons](https://www.figma.com/design/4bW9ViPmg7yKE36xjoZrnP/OG-%E2%80%94-icons?node-id=1-7) | 16 iconos Lucide, 24 × 24, trazo negro | `icons/` y `../assets/icons/` |
| [Ojos de Gato — Componentes](https://www.figma.com/design/3M5BNWBGlBxlj3wG83nrfR/Ojos-de-Gato-%E2%80%94-Componentes?node-id=0-1) | Fundamentos, iconos y componentes con las mismas variantes que el Storybook | `storybook/stories/` |

## Color

| Token | Hex | Uso |
| --- | --- | --- |
| `--ink` | `#000000` | Texto y marca |
| `--accent` | `#0057B8` | Botones principales y «Comprar», cifras, contador, pestaña activa. El logo nunca va en azul |
| `--pink` | `#FD7CD2` | Fondo de «Hazte socio» en la portada, texto negro. Nunca botones ni letras rosas |
| `--blue-bright` | `#2E6AF6` | Fondo de «Dona pienso» en la portada, texto blanco |
| `--muted` | `#5f5f5f` | Texto secundario y hover |
| `--line` | `#e5e5e5` | Bordes |
| `--soft` | `#f5f5f5` | Fondos suaves |
| `--paper` | `#ffffff` | Fondo |

Archivos: `tokens.css`, `tokens.json`.

## Tipografía

**Plus Jakarta Sans** 400 / 500 / 600 / 700 (woff2 en `fonts/`). Fallback: `system-ui, sans-serif`.

**Bricolage Grotesque** 800, solo para el nombre «Ojos de Gato» de la cabecera.

## Marca

- `marca/mark.svg` — isotipo (yin-yang con un gato, en blanco y negro)
- `marca/logo.svg` — lockup horizontal
- `marca/casita-*.svg` — pictogramas de colonia / invierno / oreja

## Iconos

Trazo negro `#000000` de 1,5 px (en `icons/trazo-1/` y `icons/trazo-2/`, los otros grosores), set Lucide recortado a lo que usa la asociación (colonias, donar, veterinario, oreja):

- `building.svg` (para empresas)
- `casita.svg` (nuestra casita, en Colonias)
- `cat.svg`
- `check.svg`
- `circle-alert.svg`
- `ear.svg`
- `euro.svg`
- `external-link.svg`
- `hand-heart.svg`
- `heart-handshake.svg`
- `heart.svg`
- `house.svg`
- `mail.svg`
- `map-pin.svg`
- `paw-print.svg`
- `scissors.svg`
- `shopping-bag.svg`
- `stethoscope.svg`

## Componentes

Ver `components.md`: botones sólido/línea, pestañas, kickers, listas numeradas, cabecera.

## Storybook

Componentes y fundamentos de la web, generados desde sus propios archivos.

```sh
cd design-system/storybook
npm install
npm run storybook
```

Se abre en http://localhost:6006. No se publica con la web.

