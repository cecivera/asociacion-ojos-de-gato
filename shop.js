(function () {
  var STORAGE_KEY = "odg-cart-v1";
  var CONTACT_MAIL = "ceciliapvera@gmail.com";
  var TEAMING = "https://www.teaming.net/asociacion-ojosdegato-";
  var demoMode = true;
  var payBusy = false;

  // sufijo del artículo en la cesta, nombre, muestra y final del archivo de la foto
  var COLORES = [
    ["-verde", "Verde", "#46ac45", "verde"],
    ["", "Negro", "#3a3836", ""],
    ["-azul", "Azul", "#17415f", "azul"],
    ["-rosa", "Rosa", "#d3245c", "rosa"],
    ["-naranja", "Naranja", "#f0652a", "naranja"],
    ["-amarillo", "Amarillo", "#f5bf2a", "amarilla"]
  ];
  function casitaColors(negro, prefijo) {
    return COLORES.map(function (c) {
      return { sufijo: c[0], label: c[1], hex: c[2], image: c[3] ? prefijo + c[3] + ".jpg?v=3" : negro };
    });
  }

  // El primer color de la lista es el que se ve al abrir la ficha.
  function primero(nombre, colores) {
    var sufijo = nombre === "-negro" ? "" : nombre;
    return colores.filter(function (c) { return c.sufijo === sufijo; })
      .concat(colores.filter(function (c) { return c.sufijo !== sufijo; }));
  }

  var PRODUCTS = [
    {
      id: "pienso",
      group: "comida",
      kicker: "Ownat",
      name: "Saco de pienso 15 kg",
      price: 28,
      image: "assets/ownat-saco.jpg?v=ownat-centro",
      funds: "Es la marca que compramos para los gatos a Elavet. Un saco de 15 kg cubre aproximadamente una semana en una colonia.",
      cta: "Comprar saco de pienso"
    },
    {
      id: "latas",
      group: "comida",
      kicker: "Leonardo",
      name: "Latas Pura ave, 24 × 400 g",
      price: 52,
      image: "assets/leonardo-lata.jpg?v=1",
      funds: "Comida húmeda sin cereales para los gatos de las colonias.",
      cta: "Comprar latas"
    },
    {
      id: "veterinario",
      group: "veterinario",
      kicker: "Veterinario",
      name: "Cura veterinaria",
      price: 55,
      image: "assets/vet-cura.jpg?v=vet-foto-650",
      funds: "Una consulta, vacuna o cura para un gato de las cinco colonias. Los 4.000–5.000 € al mes también cubren esto.",
      cta: "Comprar cura veterinaria"
    },
    {
      id: "clinica",
      group: "veterinario",
      kicker: "Veterinario",
      name: "Tests, antibióticos y vacunas",
      price: 70,
      image: "assets/vet-tests.jpg?v=vet-foto-650",
      funds: "Tests, antibióticos y vacunas para un gato de las colonias.",
      cta: "Comprar tests, antibióticos y vacunas"
    },
    {
      id: "socio",
      group: "socio",
      kicker: "Socio",
      name: "Cuota mensual",
      funds: "",
      optionPrefix: "",
      lots: [
        { id: "socio-5", label: "5 € al mes", name: "Socio, 5 € al mes", price: 5 },
        { id: "socio-10", label: "10 € al mes", name: "Socio, 10 € al mes", price: 10 },
        { id: "socio-30", label: "30 € al mes", name: "Socio, 30 € al mes", price: 30 },
        { id: "socio-50", label: "50 € al mes", name: "Socio, 50 € al mes", price: 50 }
      ]
    },
    {
      id: "apadrina",
      group: "apadrina",
      // Gato inventado: la ficha se ve, pero no cobra.
      ejemplo: true,
      kicker: "Apadrinar",
      name: "Apadrinar a Trufa",
      image: "assets/casos/trufa-1.jpg",
      funds: "Curioso, tranquilo y siempre puntual a la hora de comer.",
      historia: "Cada mañana Trufa se asoma a la puerta y espera su comida sin prisa.\nVive en una colonia, está esterilizado y lleva el corte en la oreja. Primero observa y, cuando coge confianza, se acerca.",
      selectLabel: "Cuota",
      button: "Apadrinar",
      optionPrefix: "",
      lots: [
        { id: "trufa-5", label: "5 € al mes", name: "Apadrinar a Trufa, 5 € al mes", price: 5 },
        { id: "trufa-10", label: "10 € al mes", name: "Apadrinar a Trufa, 10 € al mes", price: 10 },
        { id: "trufa-30", label: "30 € al mes", name: "Apadrinar a Trufa, 30 € al mes", price: 30 }
      ]
    },
    {
      id: "casita-colonia",
      group: "casitas",
      kicker: "mikeli",
      name: "Casita Colonia",
      price: 25,
      image: "assets/casita-real.jpg?v=casita-real-540",
      chips: ["Resistente", "Muy ligera", "Fácil de armar"],
      colors: casitaColors("assets/casita-real.jpg?v=casita-real-540", "assets/casita-color-"),
      funds: "Un techo seco y abrigado para un gato de la calle.",
      cta: "Comprar casita"
    },
    {
      id: "casitas-lote",
      group: "casitas",
      kicker: "Para empresas",
      name: "Casitas para calles y parques",
      image: "assets/casita-shoplane.jpg?v=tejado",
      // En la tienda sale en negro, para no repetir el verde de la ficha de al lado.
      colors: primero("-negro", casitaColors("assets/casita-shoplane.jpg?v=tejado", "assets/casita-shoplane-")),
      funds: "El logo de quien compra va en cada casa mikeli. Se colocan en aceras, solares y parques. El importe se destina a las colonias.",
      cta: "Pedir lote",
      lots: [
        { id: "casitas-50", label: "50", price: 1250, name: "50 casitas para calles y parques" },
        { id: "casitas-75", label: "75", price: 1875, name: "75 casitas para calles y parques" },
        { id: "casitas-100", label: "100", price: 2500, name: "100 casitas para calles y parques" },
        { id: "casitas-150", label: "150", price: 3750, name: "150 casitas para calles y parques" },
        { id: "casitas-200", label: "200", price: 5000, name: "200 casitas para calles y parques" },
        { id: "casitas-250", label: "250", price: 6250, name: "250 casitas para calles y parques" }
      ]
    },
    {
      id: "camiseta-ojos",
      group: "ropa",
      kicker: "Ropa",
      name: "Camiseta Ojos de Gato",
      price: 18,
      image: "assets/camiseta-logo.jpg?v=borde-fino",
      funds: "",
      cta: "Comprar"
    },
    {
      id: "camiseta-oreja",
      group: "ropa",
      kicker: "Ropa",
      name: "Camiseta Oreja cortada",
      price: 18,
      image: "assets/camiseta-logo-estampada.jpg?v=borde-fino",
      funds: "",
      cta: "Comprar"
    },
    {
      id: "sudadera-colonia",
      group: "ropa",
      kicker: "Ropa",
      name: "Sudadera Colonia",
      price: 35,
      image: "assets/sudadera-logo.jpg?v=borde-fino",
      funds: "",
      cta: "Comprar"
    },
    {
      id: "calcetines",
      group: "ropa",
      kicker: "Ropa",
      name: "Calcetines",
      price: 8,
      image: "assets/calcetines-gatitos.jpg?v=borde-fino",
      funds: "",
      cta: "Comprar"
    }
  ];

  var byId = {
    donacion: {
      id: "donacion",
      kicker: "Colaboración",
      name: "Donación",
      openAmount: true
    }
  };
  var lotById = {};
  // Cada color va a la cesta como un artículo propio, al mismo precio.
  function addColors(product, item) {
    (product.colors || []).forEach(function (color) {
      if (!color.sufijo) return;
      byId[item.id + color.sufijo] = { id: item.id + color.sufijo, image: color.image, name: item.name + ", " + color.label.toLowerCase(), price: item.price, kicker: item.kicker, funds: item.funds };
    });
  }
  PRODUCTS.forEach(function (p) {
    if (p.lots) {
      p.lots.forEach(function (lot) {
        var item = {
          id: lot.id,
          name: lot.name || (lot.label + " casitas para calles y parques"),
          price: lot.price,
          kicker: p.kicker,
          funds: p.funds,
          image: p.image
        };
        lotById[lot.id] = lot;
        if (p.ejemplo) return;
        byId[lot.id] = item;
        addColors(p, item);
      });
      return;
    }
    byId[p.id] = p;
    addColors(p, p);
  });

  var CATALOG_GROUPS = [
    { id: "casitas", title: "Casitas" },
    { id: "ropa", title: "Ropa" },
    { id: "comida", title: "Comida" },
    { id: "veterinario", title: "Veterinario" },
    { id: "socio", title: "Socios" },
    { id: "apadrina", title: "Apadrina" }
  ];

  function money(n) {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0
    }).format(n);
  }

  function readCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (!raw || typeof raw !== "object") return {};
      var out = {};
      Object.keys(raw).forEach(function (id) {
        if (id === "donacion") {
          var euros = raw[id];
          if (typeof euros === "string" && /^\d+$/.test(euros)) euros = parseInt(euros, 10);
          if (typeof euros === "number" && Number.isInteger(euros) && euros >= 1 && euros <= 500) out[id] = euros;
          return;
        }
        var n = parseInt(raw[id], 10);
        if (byId[id] && !byId[id].soldOut && byId[id].price && n > 0) out[id] = n;
      });
      return out;
    } catch (e) {
      return {};
    }
  }

  function writeCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    renderAll();
  }

  function countItems(cart) {
    return Object.keys(cart).reduce(function (sum, id) {
      return sum + (id === "donacion" ? 1 : cart[id]);
    }, 0);
  }

  function cartTotal(cart) {
    return Object.keys(cart).reduce(function (sum, id) {
      if (id === "donacion") return sum + cart[id];
      return sum + byId[id].price * cart[id];
    }, 0);
  }

  function cartItems(cart) {
    return Object.keys(cart).map(function (id) {
      if (id === "donacion") return { id: id, quantity: 1, amount: cart[id] };
      return { id: id, quantity: cart[id] };
    });
  }

  function addItem(id, qty) {
    var product = byId[id];
    if (!product || product.soldOut || product.openAmount || !product.price) return;
    var n = parseInt(qty, 10);
    if (!n || n < 1) n = 1;
    if (n > 20) n = 20;
    var cart = readCart();
    var next = (cart[id] || 0) + n;
    cart[id] = next > 20 ? 20 : next;
    writeCart(cart);
  }

  function setQty(id, qty) {
    if (id === "donacion") return;
    var cart = readCart();
    var n = parseInt(qty, 10);
    if (!byId[id] || byId[id].soldOut || byId[id].openAmount || !byId[id].price) return;
    if (!n || n < 1) delete cart[id];
    else cart[id] = n;
    writeCart(cart);
  }

  function removeItem(id) {
    var cart = readCart();
    delete cart[id];
    writeCart(cart);
  }

  function productImage(p) {
    var color = p.colors && p.colors[0];
    if (color) return '<figure class="casa-photo"><img src="' + color.image + '" width="480" height="360" alt=""></figure>';
    if (!p.image) return '<figure class="casa-photo casa-photo-vacia" aria-hidden="true"></figure>';
    return '<figure class="casa-photo"><img src="' + p.image + '" width="480" height="360" alt=""></figure>';
  }

  function qtySelect() {
    var html = '<label class="qty-pick"><span>Cantidad</span><select data-qty>';
    var i;
    for (i = 1; i <= 10; i++) html += '<option value="' + i + '">' + i + "</option>";
    return html + "</select></label>";
  }

  function chipsHtml(p) {
    if (!p.chips || !p.chips.length) return "";
    return '<ul class="ficha-chips">' + p.chips.map(function (chip) {
      return "<li>" + chip + "</li>";
    }).join("") + "</ul>";
  }

  function historiaHtml(p) {
    if (!p.historia) return "";
    var id = p.id + "-historia";
    return '<button class="caso-mas" type="button" data-historia aria-expanded="false" aria-controls="' + id + '">Ver más</button>' +
      '<div class="caso-detalle" id="' + id + '" hidden><p>' + p.historia + "</p></div>";
  }

  function buyRow(selectHtml, buttonHtml) {
    return '<div class="compra-row">' + selectHtml + buttonHtml + "</div>";
  }

  function renderCounts() {
    var n = countItems(readCart());
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      if (n > 0) {
        el.hidden = false;
        el.textContent = String(n);
      } else {
        el.hidden = true;
        el.textContent = "";
      }
    });
  }

  function colorHtml(p) {
    if (!p.colors) return "";
    return '<fieldset class="ficha-colores"><legend>Color</legend>' +
      p.colors.map(function (color, i) {
        return '<label title="' + color.label + '"><input type="radio" name="color-' + p.id + '" value="' + color.sufijo + '"' +
          (i === 0 ? " checked" : "") + ' aria-label="' + color.label + '"><span style="background:' + color.hex + '"></span></label>';
      }).join("") + "</fieldset>";
  }

  function colorSuffix(card) {
    var input = card && card.querySelector(".ficha-colores input:checked");
    return input ? input.value : "";
  }

  // El botón de pago directo lleva el lote y el color elegidos.
  function updatePayOne(card) {
    var pay = card.querySelector("[data-pay-one]");
    var lot = card.querySelector("select[data-lote]");
    if (pay && lot) pay.setAttribute("data-pay-one", lot.value + colorSuffix(card));
  }

  function pickColor(input) {
    var card = input.closest("article");
    var product = card && PRODUCTS.filter(function (p) { return p.id === card.id; })[0];
    var color = product && product.colors.filter(function (c) { return c.sufijo === input.value; })[0];
    if (!color) return;
    var img = card.querySelector(".casa-photo img");
    if (img) img.src = color.image;
    var add = card.querySelector("[data-add]");
    if (add) add.setAttribute("data-add", product.id + color.sufijo);
    updatePayOne(card);
  }

  // En «Para empresas» la ficha viene escrita en el HTML: se le añade el selector.
  function addStaticColors() {
    var card = document.querySelector(".pack-catalog #casitas-lote");
    var product = PRODUCTS.filter(function (p) { return p.id === "casitas-lote"; })[0];
    var row = card && card.querySelector(".compra-row");
    if (row && product) row.insertAdjacentHTML("beforebegin", colorHtml({ id: product.id, colors: primero("-verde", product.colors) }));
  }

  function cardHtml(p) {
    if (p.lots) {
      var options = p.lots.map(function (lot, i) {
        var prefix = p.optionPrefix != null ? p.optionPrefix : "";
        return '<option value="' + lot.id + '"' + (i === 0 ? " selected" : "") + ">" + prefix + lot.label + "</option>";
      }).join("");
      return (
        '<article class="casa product" id="' + p.id + '">' +
        productImage(p) +
        '<div class="casa-body">' +
        (p.ejemplo ? '<span class="caso-etiqueta">Ejemplo</span>' : "") +
        '<div class="ficha-head"><h3>' + p.name + '</h3><p class="casa-price" data-lote-precio>' + money(p.lots[0].price) + "</p></div>" +
        (p.funds ? '<p class="casa-story">' + p.funds + "</p>" : "") +
        historiaHtml(p) +
        chipsHtml(p) +
        colorHtml(p) +
        buyRow(
          '<label class="qty-pick"><span>' + (p.selectLabel || "Cantidad") + '</span><select data-lote>' + options + "</select></label>",
          '<button class="btn btn-solid btn-comprar" type="button" data-add-lote' + (p.ejemplo ? " disabled" : "") + ">" + (p.button || "Comprar") + "</button>"
        ) +
        "</div></article>"
      );
    }
    var sold = p.soldOut
      ? '<button class="btn btn-line btn-comprar" type="button" disabled>Ya no hay</button>'
      : '<button class="btn btn-solid btn-comprar" type="button" data-add="' + p.id + (p.colors ? p.colors[0].sufijo : "") + '">Comprar</button>';
    return (
      '<article class="casa product' + (p.soldOut ? " is-sold" : "") + '" id="' + p.id + '">' +
      productImage(p) +
      '<div class="casa-body">' +
      '<div class="ficha-head"><h3>' + p.name + '</h3><p class="casa-price">' + money(p.price) + "</p></div>" +
      (p.funds ? '<p class="casa-story">' + p.funds + "</p>" : "") +
      chipsHtml(p) +
      colorHtml(p) +
      (p.soldOut
        ? '<p class="casa-sold-note">Ya no hay</p>' + sold
        : buyRow(qtySelect(), sold)) +
      "</div></article>"
    );
  }

  function carnetHtml(p) {
    var options = p.lots.map(function (lot) {
      return '<option value="' + lot.id + '">' + lot.label + "</option>";
    }).join("");
    return '<article class="casa product carnet-socio" id="socio">' +
      '<div class="carnet-banner"><p>¿Te gustan los gatos?<br>Únete al club.</p>' +
      '<span class="carnet" aria-hidden="true"><img src="assets/sello-og.svg" width="64" height="64" alt="">' +
      "<span><strong>Ojos de Gato</strong>Club de socios</span></span></div>" +
      buyRow(
        '<label class="qty-pick"><span>Cuota</span><select data-lote>' + options + "</select></label>",
        '<button class="btn btn-solid btn-comprar" type="button" data-add-lote>Hacerme socio</button>'
      ) +
      "</article>";
  }

  function renderCatalog() {
    var root = document.getElementById("catalogo");
    if (!root) return;
    root.innerHTML = CATALOG_GROUPS.map(function (group) {
      var items = PRODUCTS.filter(function (p) { return p.group === group.id && p.shop !== false; });
      if (!items.length && group.id !== "ropa") return "";
      var body = group.id === "socio"
        ? items.map(carnetHtml).join("")
        : items.length
        ? '<div class="catalog">' + items.map(cardHtml).join("") + "</div>"
        : '<p class="tienda-cat-vacia">Todavía no hay ropa.</p>';
      return (
        '<section class="tienda-cat" id="cat-' + group.id + '" aria-labelledby="cat-' + group.id + '-title">' +
        '<h3 id="cat-' + group.id + '-title">' + group.title + "</h3>" +
        body +
        "</section>"
      );
    }).join("");
    // Las fichas se pintan después de cargar: hay que ir al ancla ahora.
    var destino = location.hash && document.getElementById(location.hash.slice(1));
    if (destino && root.contains(destino)) destino.scrollIntoView();
  }

  function renderCart() {
    var list = document.getElementById("cesta-lista");
    var body = document.getElementById("cesta-cuerpo");
    var empty = document.getElementById("cesta-vacia");
    var totalEl = document.getElementById("cesta-total");
    if (!list) return;

    var cart = readCart();
    var ids = Object.keys(cart);
    list.innerHTML = "";

    if (!ids.length) {
      if (empty) empty.hidden = false;
      if (totalEl) totalEl.textContent = money(0);
      if (body) body.hidden = true;
      return;
    }

    if (empty) empty.hidden = true;
    if (body) body.hidden = false;
    // La cuota mensual no se puede pagar junto a otras cosas.
    var aviso = document.querySelector("[data-aviso-socio]");
    var cuota = ids.filter(function (id) { return id.indexOf("socio-") === 0; }).length;
    if (aviso) aviso.hidden = !(cuota && cuota < ids.length);

    ids.forEach(function (id) {
      var p = byId[id];
      var qty = cart[id];
      var li = document.createElement("li");
      li.className = "cesta-linea";
      var color = p.colors && p.colors[0];
      var src = color ? color.image : p.image;
      var foto = src ? '<img class="cesta-foto" src="' + src + '" width="96" height="96" alt="">' : '<span class="cesta-foto" aria-hidden="true"></span>';
      if (id === "donacion") {
        li.innerHTML = foto +
          '<div class="cesta-info"><strong>' + p.name + "</strong><span>" + p.kicker + "</span></div>" +
          '<div class="qty">' +
          '<button type="button" data-donar-paso="-5" aria-label="Donar 5 € menos">−</button>' +
          '<span aria-live="polite">' + money(qty) + "</span>" +
          '<button type="button" data-donar-paso="5" aria-label="Donar 5 € más">+</button>' +
          "</div>" +
          '<p class="cesta-linea-total">' + money(qty) + "</p>" +
          '<button class="cesta-quitar" type="button" data-remove="' + id + '">Quitar</button>';
      } else {
        li.innerHTML = foto +
          '<div class="cesta-info"><strong>' + p.name + "</strong><span>" +
          money(p.price) + " · " + p.kicker + "</span></div>" +
          '<div class="qty">' +
          '<button type="button" data-dec="' + id + '" aria-label="Quitar uno de ' + p.name + '">−</button>' +
          '<span aria-live="polite">' + qty + "</span>" +
          '<button type="button" data-inc="' + id + '" aria-label="Añadir uno de ' + p.name + '">+</button>' +
          "</div>" +
          '<p class="cesta-linea-total">' + money(p.price * qty) + "</p>" +
          '<button class="cesta-quitar" type="button" data-remove="' + id + '">Quitar</button>';
      }
      list.appendChild(li);
    });

    if (totalEl) totalEl.textContent = money(cartTotal(cart));
  }

  function setPayError(message) {
    var err = document.querySelector("[data-pay-error]");
    if (!err) return;
    if (message) {
      err.hidden = false;
      err.textContent = message;
    } else {
      err.hidden = true;
      err.textContent = "";
    }
  }

  function readJson(res) {
    return res.text().then(function (text) {
      if (!text) return {};
      try { return JSON.parse(text); } catch (e) { return {}; }
    });
  }

  function paintPayMode() {
    document.querySelectorAll("[data-cart-pay]").forEach(function (btn) {
      btn.textContent = "Pagar";
    });
    document.querySelectorAll("[data-pay-demo]").forEach(function (el) {
      el.hidden = true;
    });
  }

  function loadPayStatus() {
    return fetch("/api/checkout")
      .then(readJson)
      .then(function (data) {
        demoMode = Boolean(data && data.demo);
      })
      .catch(function () {
        demoMode = true;
      });
  }

  function startCheckout() {
    setPayError("");
  }

  function firstName(name) {
    var trimmed = String(name || "").trim();
    if (!trimmed) return "";
    return trimmed.split(/\s+/)[0];
  }

  function paintUser(me) {
    var verified = Boolean(me && me.verified && me.name);
    var shortName = verified ? firstName(me.name) : "";
    document.querySelectorAll("[data-user-name], [data-user-label]").forEach(function (el) {
      if (shortName) {
        el.hidden = false;
        el.textContent = shortName;
      } else {
        el.hidden = true;
        el.textContent = "";
      }
    });
    document.querySelectorAll(".nav-user, .bar-user").forEach(function (el) {
      el.setAttribute("aria-label", verified ? "Cuenta de " + me.name : "Cuenta");
    });

    var greetName = document.querySelector("[data-cuenta-name]");
    var signed = document.querySelector("[data-cuenta-in]");
    // Solo una sesión verificada cambia la página; si no, manda auth.js.
    if (!verified) return;
    if (greetName) greetName.textContent = me.name;
    if (signed) signed.hidden = false;
    var forms = document.querySelector("[data-cuenta-forms]");
    if (forms) forms.hidden = true;
  }

  function isDemoSession(data) {
    if (!data) return false;
    var name = String(data.name || "").trim().toLowerCase();
    var email = String(data.email || "").trim().toLowerCase();
    if (name === "prueba gmail" || name === "prueba google" || name === "prueba facebook" || name === "prueba apple") return true;
    if (email.endsWith("@example.com")) return true;
    return false;
  }

  function readSession() {
    try {
      var raw = localStorage.getItem("odg-session-v1");
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || typeof data.name !== "string" || !data.name.trim()) return null;
      if (typeof data.email !== "string" || !data.email.trim()) return null;
      if (isDemoSession(data)) {
        localStorage.removeItem("odg-session-v1");
        return null;
      }
      return data;
    } catch (e) {
      return null;
    }
  }

  function loadMe() {
    var session = readSession();
    paintUser(session ? { verified: true, name: session.name } : { verified: false });
    return Promise.resolve();
  }

  function renderBar() {
    var bar = document.querySelector("[data-barra-cesta]");
    if (!bar) return;
    var cart = readCart();
    var n = countItems(cart);
    bar.hidden = !n;
    document.body.classList.toggle("con-barra", n > 0);
    if (n) bar.querySelector("[data-barra-texto]").textContent = n + (n === 1 ? " artículo · " : " artículos · ") + money(cartTotal(cart));
  }

  function renderAll() {
    renderBar();
    renderCounts();
    renderCart();
  }

  // «cesta.html?donar=10» llega con la donación ya puesta en la cesta.
  function donarDesdeEnlace() {
    var pedido = /[?&]donar=(\d{1,3})(&|$)/.exec(location.search);
    if (!pedido || !document.getElementById("cesta-lista")) return;
    var euros = Number(pedido[1]);
    var cart = readCart();
    if (euros >= 1 && euros <= 500) {
      cart.donacion = euros;
      writeCart(cart);
    }
    // Se quita de la dirección: recargar no vuelve a añadirla.
    history.replaceState(null, "", location.pathname);
  }

  // «cesta.html?comprar=pienso» llega con el saco ya en la cesta.
  function comprarDesdeEnlace() {
    if (!/[?&]comprar=pienso(&|$)/.test(location.search) || !document.getElementById("cesta-lista")) return;
    var cart = readCart();
    cart.pienso = (cart.pienso || 0) + 1;
    writeCart(cart);
    history.replaceState(null, "", location.pathname);
  }

  function onReady() {
    renderCatalog();
    addStaticColors();
    donarDesdeEnlace();
    comprarDesdeEnlace();
    renderAll();
    paintPayMode();
    loadPayStatus();
    loadMe();
    document.addEventListener("odg-session", loadMe);

    document.addEventListener("change", function (event) {
      var color = event.target.closest(".ficha-colores input");
      if (color) {
        pickColor(color);
        return;
      }
      var select = event.target.closest("select[data-lote]");
      if (!select) return;
      var lot = lotById[select.value];
      var card = select.closest("article");
      if (!lot || !card) return;
      var price = card.querySelector("[data-lote-precio]");
      if (price) price.textContent = money(lot.price);
      updatePayOne(card);
    });

    document.addEventListener("click", function (event) {
      var mas = event.target.closest("[data-historia]");
      if (mas) {
        var detalle = document.getElementById(mas.getAttribute("aria-controls"));
        detalle.hidden = !detalle.hidden;
        mas.setAttribute("aria-expanded", String(!detalle.hidden));
        mas.textContent = detalle.hidden ? "Ver más" : "Ver menos";
        return;
      }
      var loteAdd = event.target.closest("[data-add-lote]");
      if (loteAdd) {
        var loteCard = loteAdd.closest("article");
        var loteSelect = loteCard && loteCard.querySelector("select[data-lote]");
        var loteId = loteSelect && loteSelect.value;
        if (!loteId || !lotById[loteId]) return;
        var loteLabel = loteAdd.textContent;
        addItem(loteId + colorSuffix(loteCard));
        loteAdd.textContent = "Ya está";
        window.setTimeout(function () {
          if (loteAdd.isConnected) loteAdd.textContent = loteLabel;
        }, 1400);
        return;
      }
      var add = event.target.closest("[data-add]");
      if (add) {
        var original = add.textContent;
        var qtyPick = add.closest("article") && add.closest("article").querySelector("select[data-qty]");
        addItem(add.getAttribute("data-add"), qtyPick ? qtyPick.value : 1);
        add.textContent = "Ya está";
        window.setTimeout(function () {
          if (add.isConnected) add.textContent = original;
        }, 1400);
        return;
      }
      var paso = event.target.closest("[data-donar-paso]");
      if (paso) {
        var donado = readCart();
        donado.donacion = Math.min(500, Math.max(5, (donado.donacion || 0) + Number(paso.getAttribute("data-donar-paso"))));
        writeCart(donado);
        return;
      }
      var inc = event.target.closest("[data-inc]");
      if (inc) {
        var incId = inc.getAttribute("data-inc");
        setQty(incId, (readCart()[incId] || 0) + 1);
        return;
      }
      var dec = event.target.closest("[data-dec]");
      if (dec) {
        var decId = dec.getAttribute("data-dec");
        setQty(decId, (readCart()[decId] || 0) - 1);
        return;
      }
      var remove = event.target.closest("[data-remove]");
      if (remove) {
        removeItem(remove.getAttribute("data-remove"));
        return;
      }
      var pay = event.target.closest("[data-cart-pay]");
      if (pay) {
        startCheckout(cartItems(readCart()), pay);
        return;
      }
      var one = event.target.closest("[data-pay-one]");
      if (one) {
        startCheckout([{ id: one.getAttribute("data-pay-one"), quantity: 1 }], one);
      }
    });

    var sponsorForm = document.getElementById("sponsor-contact-form");
    if (sponsorForm) {
      sponsorForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var nombre = (sponsorForm.elements.namedItem("nombre") || {}).value || "";
        var empresa = (sponsorForm.elements.namedItem("empresa") || {}).value || "";
        var correo = (sponsorForm.elements.namedItem("correo") || {}).value || "";
        var telefono = (sponsorForm.elements.namedItem("telefono") || {}).value || "";
        var mensaje = (sponsorForm.elements.namedItem("mensaje") || {}).value || "";
        var body = [
          "Nombre: " + nombre.trim(),
          "Empresa: " + empresa.trim(),
          "Correo: " + correo.trim(),
          "Teléfono: " + (telefono.trim() || "—"),
          "",
          mensaje.trim() || "Sin mensaje. Pedimos propuestas de patrocinio."
        ].join("\n");
        window.location.href =
          "mailto:" + CONTACT_MAIL +
          "?subject=" + encodeURIComponent("Sponsor: " + empresa.trim()) +
          "&body=" + encodeURIComponent(body);
      });
    }

    var teaming = document.getElementById("pedido-teaming");
    if (teaming) teaming.href = TEAMING;

    // Primero se elige (producto u otra cantidad) y después se añade a la cesta.
    document.querySelectorAll("form[data-elige]").forEach(function (form) {
      var otra = form.elements.namedItem("euros");
      var button = form.querySelector("button[type=submit]");
      var aviso = form.querySelector(".elige-aviso");
      var opciones = form.querySelectorAll("input[type=radio]");
      form.addEventListener("input", function (event) {
        aviso.textContent = "";
        if (event.target === otra) opciones.forEach(function (o) { o.checked = false; });
        else otra.value = "";
      });
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var elegida = form.querySelector("input[type=radio]:checked");
        var raw = String(otra.value || "").trim();
        if (elegida) {
          addItem(elegida.value, 1);
        } else if (raw || otra.validity.badInput) {
          var n = /^\d+$/.test(raw) ? parseInt(raw, 10) : NaN;
          if (!n || n < 1 || n > 500) {
            aviso.textContent = "Escribe un importe entero entre 1 y 500 €.";
            return;
          }
          var cart = readCart();
          cart.donacion = n;
          writeCart(cart);
        } else {
          aviso.textContent = "Elige primero una opción.";
          return;
        }
        aviso.innerHTML = 'Añadido. <a href="cesta.html">Ver la cesta</a>';
      });
    });

    document.querySelectorAll("form[data-otra-cantidad]").forEach(function (form) {
      var input = form.elements.namedItem("euros");
      if (input) {
        input.addEventListener("input", function () { input.setCustomValidity(""); });
      }
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var raw = String((input && input.value) || "").trim();
        var n = /^\d+$/.test(raw) ? parseInt(raw, 10) : NaN;
        if (!n || n < 1 || n > 500) {
          if (input) {
            input.setCustomValidity("Escribe un importe entero entre 1 y 500 €.");
            input.reportValidity();
          }
          return;
        }
        if (input) input.setCustomValidity("");
        var cart = readCart();
        cart.donacion = n;
        writeCart(cart);
        var button = form.querySelector("button");
        if (!button) return;
        var original = button.textContent;
        button.textContent = "Ya está";
        window.setTimeout(function () {
          if (button.isConnected) button.textContent = original;
        }, 1400);
      });
    });
  }

  function wireNav() {
    var bar = document.querySelector("header.bar");
    var btn = document.querySelector(".nav-toggle");
    var nav = document.getElementById("menu");
    if (!bar || !btn) return;

    function setOpen(open) {
      bar.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Cerrar las secciones" : "Abrir las secciones");
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!bar.classList.contains("is-open"));
    });
    document.addEventListener("click", function (e) {
      if (!bar.classList.contains("is-open")) return;
      if (bar.contains(e.target)) return;
      setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    if (nav) {
      nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) setOpen(false);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      wireNav();
      onReady();
    });
  } else {
    wireNav();
    onReady();
  }
})();
