# Publicar un gato

Cada gato es un bloque en `casos.json`. Las fotos van en `assets/casos/` (cuadradas, sin datos de ubicación).

```json
{
  "estado": "tratamiento",
  "nombre": "Nombre del gato",
  "resumen": "Una línea que se ve siempre.",
  "historia": "El texto que aparece al pulsar «Ver más».",
  "coste": 300,
  "fotos": ["assets/casos/nombre-1.jpg"],
  "alt": "Descripción corta del gato",
  "botones": [{ "texto": "Apadrinar", "enlace": "tienda.html#apadrina" }]
}
```

- `estado`: `adopcion` o `tratamiento`.
- `coste` y `botones` son opcionales. El texto de un botón cabe en una línea.
- `"ejemplo": true` marca la ficha como ejemplo y le quita los botones. En tratamiento muestra los importes con el botón desactivado.
- Para retirar un caso, borra su bloque.

## Fichas de ejemplo

Mango, Nube, Canela y Pipo son ejemplos con fotos CC0 de Wikimedia Commons. Bórralas cuando haya gatos reales.

Publica como reales solo gatos y datos reales, y nunca datos personales de quien adopta o acoge.
