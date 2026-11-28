# Componentes

Notas de uso extraídas de `index.html` + `styles.css`. Paleta: oliva `#867f4a` sobre papel blanco `#ffffff`.

## Marca

- **Isotipo** (`marca/mark.svg`): gato con la oreja izquierda en corte recto, rotado ~17°. Relleno oliva, ojos en papel cálido `#f5f1eb`. Favicon y wordmark.
- **Lockup** (`marca/logo.svg`): isotipo + «ASOCIACIÓN» en versales oliva + «Ojos de Gato».
- **mikelli**: marca de las casitas (kicker en las fichas), no el nombre de la asociación.

En la cabecera de la web el lockup es HTML (no el SVG): `Asociación` en 0.6rem / 700 / 0.16em, `Ojos de Gato` en ~1rem / 700.

## Botones

| Clase | Uso | Estado |
| --- | --- | --- |
| `.btn.btn-solid` | Acción principal (Hazte Teaming) | Fondo tinta `#2a2218`; hover oliva `#867f4a` |
| `.btn.btn-line` | Acción secundaria (PayPal, anclas) | Contorno tinta; hover `#efe8de` |

Altura mínima 44px. En ≥560px se alinean en fila.

## Navegación

Cabecera `.bar`: wordmark a la izquierda, `Madrid` + anclas (`La señal`, `Colonias`, `Donar`) a la derecha. Enlace skip al contenido.

## Texto

- **Kicker** `.kicker`: 0.75rem, 700, 0.14em, mayúsculas, color oliva.
- **Títulos** `h1`–`h3`: Plus Jakarta 700, tracking -0.03em.
- **Entradilla** `.entradilla`: párrafo de arranque bajo el titular, máximo 38rem.

## Listas

- `.notes`: numeración oliva 01–04 (la señal).
- `.steps` y `.vias`: tres columnas en ≥800px; borde superior tinta 2px.

## Foto hero

`.hero-photo` a lo ancho, foto entera (`object-fit: contain`), sin recortar las orejas.
