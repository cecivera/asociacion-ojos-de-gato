# ojos de gato

Landing de la asociación **Ojos de Gato**: colonias de gatos callejeros en Madrid. La página explica el corte recto de una oreja como señal de esterilización (izquierda en hembras, derecha en machos, en estas colonias) y recoge avisos. La tienda está en `tienda.html`: pienso, transporte, casitas de Carlos, camisetas y sudaderas.

El pago de la tienda es **Stripe Checkout en euros**. En España funciona con Visa, Mastercard, Apple Pay y Google Pay. Bizum no está aún. Teaming (1 € al mes) es una donación aparte. No hay PayPal en la cabecera ni formulario de tarjeta en la página: el botón **Pagar** redirige a Stripe.

La dirección visual toma de [WADA / Cossette, 2022](https://www.rebrand.gallery/rebrand/wada) el cuadrado, las dos barras, las minúsculas y una paleta de “campo de juego” (césped, tierra, asfalto). No copia el logo.

## Local

El servidor estático y el endpoint `POST /api/checkout` salen del mismo proceso, en el puerto **47231**:

```bash
node server.js
```

Abre `http://127.0.0.1:47231/`.

Sin `STRIPE_SECRET_KEY` el botón sigue diciendo Pagar, etiquetado como **demo / no se cobra**, y redirige a `exito.html?demo=1`. Con la clave, crea una Checkout Session real.

```bash
STRIPE_SECRET_KEY=sk_test_… node server.js
```

Variable de entorno: **`STRIPE_SECRET_KEY`**. No la subas al git. La clave publicable no hace falta: el cobro es en Stripe Checkout hospedado.

```bash
npm test
```
