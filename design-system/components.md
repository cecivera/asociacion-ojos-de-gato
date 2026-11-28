# Componentes

Notas de uso extraídas de `index.html` + `styles.css`. Paleta: oliva `#867f4a` sobre papel blanco `#ffffff`.

## Marca

- **Isotipo** (`marca/mark.svg`): gato con la oreja izquierda en corte recto, rotado ~17°. Relleno oliva, ojos en papel cálido `#f5f1eb`. Favicon y wordmark.
- **Lockup** (`marca/logo.svg`): isotipo + «ASOCIACIÓN» en versales oliva + «Ojos de Gato».
- **mikeli**: marca de las casitas (kicker en las fichas), no el nombre de la asociación.

En la cabecera de la web el lockup es HTML (no el SVG): `Asociación` en 0.6rem / 700 / 0.16em, `Ojos de Gato` en ~1rem / 700.

## Botones

| Clase | Uso | Estado |
| --- | --- | --- |
| `.btn.btn-solid` | Acción principal (Hazte Teaming) | Fondo tinta `#2a2218`; hover oliva `#867f4a` |
| `.btn.btn-line` | Acción secundaria (PayPal, anclas) | Contorno tinta; hover `#efe8de` |

Altura mínima 44px. En ≥560px se alinean en fila.

## Pestañas

Fila de botones (`.tabs`), alineada a la izquierda. No es otro botón: la pestaña activa es `.btn.btn-solid` y las demás son `.btn.btn-line`.

En la cuenta hay dos niveles:

1. **Iniciar sesión** | **Crear cuenta**
2. Bajo la activa: **Google** | **Facebook** | **Apple**. Solo se ve un panel, con el logo del proveedor y el botón «Continuar con …».

Debajo queda el correo: «o usa tu correo electrónico», correo, contraseña y enviar. Los botones de Google, Facebook y Apple son una prueba: no abren la cuenta del proveedor. Dejan una sesión local (Prueba Google, Prueba Facebook o Prueba Apple).

## Navegación

Cabecera `.bar`: wordmark a la izquierda, `Madrid` + anclas (`El corte`, `Colonias`, `Donar`) a la derecha. Enlace skip al contenido.

## Texto

- **Kicker** `.kicker`: 0.75rem, 700, 0.14em, mayúsculas, color oliva.
- **Títulos** `h1`–`h3`: Plus Jakarta 700, tracking -0.03em.
- **Entradilla** `.entradilla`: párrafo de arranque bajo el titular, máximo 38rem.

## Listas

- `.notes`: numeración oliva 01–04 (el corte).
- `.steps` y `.vias`: tres columnas en ≥800px; borde superior tinta 2px.

## Foto hero

`.hero-photo` a lo ancho, foto entera (`object-fit: contain`), sin recortar las orejas.
