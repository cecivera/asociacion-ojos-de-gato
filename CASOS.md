# Publicar un gato

Cada gato es un bloque en `casos.json`. Las fotos van en `assets/casos/`.

```json
[
  {
    "estado": "tratamiento",
    "nombre": "Nombre del gato",
    "resumen": "Una línea que se ve siempre.",
    "historia": "El texto que aparece al pulsar «Ver más».",
    "coste": 300,
    "fotos": ["assets/casos/nombre-1.jpg", "assets/casos/nombre-2.jpg"],
    "alt": "Descripción corta del gato"
  }
]
```

- `estado`: `adopcion` o `tratamiento`.
- `coste` es opcional, en euros y sin puntos.
- `boton` es opcional: `{"texto": "…", "enlace": "https://…"}` sustituye al botón de la página.
- Para retirar un caso, borra su bloque.

Publica solo gatos y datos reales, y nunca datos personales de quien adopta o acoge.
