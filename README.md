# Asociación Ojos de Gato

## Español

Web de la asociación **Ojos de Gato**: colonias de gatos callejeros en Madrid. **mikeli** es la marca de las casitas, no el nombre de la asociación.

La página pública usa un tono serio y neutro. Los hechos del CER y los nombres de producto se quedan claros.

La página explica el **CER** (Captura, Esterilización, Retorno) y el corte recto de una oreja como señal de que el gato ya está esterilizado: en estas colonias, izquierda en hembras y derecha en machos. Un mordisco o un desgarro no cuentan.

También incluye:

- **Tienda** (`tienda.html`): pienso, veterinario, tests y casas **mikeli**. Lotes de **50, 75, 100, 150, 200 y 250 casitas** para calles y parques, con el logo de quien las compra. Ropa: camiseta Ojos de Gato y camiseta Oreja cortada (18 €), sudadera Colonia (35 €) y calcetines (8 €).
- **Para empresas**: lotes de casitas a 25 € la unidad (100, 200 o 500) y el logo de quien las financia.
- **Donaciones**: Teaming (1 € al mes), comida, traslados y veterinario (~3.000 € al mes entre cinco colonias).
- **Voluntariado**: si vives cerca (Parque Juan Carlos I, Carretera de Canillas, Valdezarza), tienes tiempo y constancia.

El pago de la tienda es **Stripe Checkout en euros** (Visa, Mastercard, Apple Pay, Google Pay). Bizum no está aún. No hay PayPal en la cabecera ni formulario de tarjeta en la página: **Pagar** abre Stripe.

### Marca

La asociación es **Ojos de Gato**. **mikeli** (minúsculas) es solo la marca de las casitas. Oliva `#867f4a`, fondo blanco, Plus Jakarta Sans. Isotipo de gato con oreja cortada, ojos almendrados e inclinación a la izquierda.

| Qué | Dónde |
| --- | --- |
| Página | `index.html`, `senal.html`, `colonias.html`, `empresas.html`, `donar.html`, `styles.css` |
| Tienda | `tienda.html`, `shop.js`, `products.js` (las casitas se piden aquí, no en el menú) |
| Marca y foto | `assets/mark.svg`, `assets/logo.svg`, `assets/gato-hero.jpg` (orejas enteras) |
| Fuentes | `assets/fonts/` |
| Sistema de diseño | `design-system/` (iconos, tokens, componentes) |

### Local

```bash
node server.js
```

Abre `http://127.0.0.1:47231/`.

Sin `STRIPE_SECRET_KEY` el pago es **demo** (no cobra). Con la clave, crea una sesión real de Stripe. No subas secretos al git.

```bash
npm test
```

### OpenArt (imágenes y vídeo)

El botón **New MCP** de Cursor a veces no abre el formulario. No hace falta: el repo ya trae `.cursor/mcp.json` con OpenArt.

1. Abre el proyecto en Cursor (escritorio).
2. Ajustes → **Tools & MCP**. Debe aparecer **OpenArt**.
3. **Connect** / **Sign In** y entra con tu cuenta de OpenArt.
4. Si no aparece, crea o edita `~/.cursor/mcp.json` y pega:

```json
{
  "mcpServers": {
    "OpenArt": {
      "url": "https://mcp.openart.ai/mcp"
    }
  }
}
```

Guarda, reinicia Cursor, y pulsa **Connect**. No hay API key.

También: [openart.ai/mcp/cursor](https://openart.ai/mcp/cursor/) → **Connect Your Cursor**.

---

## English

Website for **Ojos de Gato**, a Madrid non-profit caring for street-cat colonies. **mikeli** is the house brand, not the association name.

Public copy is serious, neutral Spanish. CER/TNR facts and product names stay plain.

The page explains **TNR** (Trap, Neuter, Return) and the straight ear-tip cut as the mark that a cat is already sterilised: in these colonies, left ear for females, right ear for males. Bites or tears do not count.

It also includes:

- **Shop** (`tienda.html`): kibble, vet care and **mikeli** houses, t-shirts and hoodies. Packs of **100, 200 and 500 houses** for streets and parks, with the buyer’s logo.
- **For companies**: house sponsorship (about €1,000; the amount can change) and logo packs.
- **Donations**: Teaming (€1/month), food, transport and vet bills (~€3,000/month across five colonies).
- **Volunteers**: if you live nearby (Parque Juan Carlos I, Carretera de Canillas, Valdezarza), have time and can be consistent.

Shop checkout is **Stripe Checkout in euros** (Visa, Mastercard, Apple Pay, Google Pay). Bizum is not available yet. There is no PayPal in the header and no card form on the page: **Pay** opens Stripe.

### Brand

The association is **Ojos de Gato**. **mikeli** (lowercase) is only the cat-house brand. Olive `#867f4a`, white page, Plus Jakarta Sans. Cat mark with a clipped ear, almond eyes, slight tilt to the left.

| What | Where |
| --- | --- |
| Site | `index.html`, `styles.css` |
| Shop | `tienda.html`, `shop.js`, `products.js` |
| Mark and photo | `assets/mark.svg`, `assets/logo.svg`, `assets/gato-hero.jpg` (full ears) |
| Fonts | `assets/fonts/` |
| Design system | `design-system/` (icons, tokens, components) |

### Local

```bash
node server.js
```

Open `http://127.0.0.1:47231/`.

Without `STRIPE_SECRET_KEY` checkout is **demo** (no charge). With the key, Stripe creates a real session. Do not commit secrets.

```bash
npm test
```

### OpenArt (images and video)

Cursor’s **New MCP** button sometimes does nothing. This repo already includes `.cursor/mcp.json` for OpenArt.

1. Open the project in the Cursor desktop app.
2. Settings → **Tools & MCP**. **OpenArt** should appear.
3. Click **Connect** and sign in with your OpenArt account.
4. If it does not appear, edit `~/.cursor/mcp.json` and paste:

```json
{
  "mcpServers": {
    "OpenArt": {
      "url": "https://mcp.openart.ai/mcp"
    }
  }
}
```

Save, restart Cursor, then **Connect**. No API key.

Or use [openart.ai/mcp/cursor](https://openart.ai/mcp/cursor/) → **Connect Your Cursor**.
