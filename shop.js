(function () {
  var STORAGE_KEY = "odg-cart-v1";
  var CONTACT_MAIL = "ceciliapvera@gmail.com";
  var TEAMING = "https://www.teaming.net/asociacion-ojosdegato-";
  var hasCasitasJpg = false;
  var demoMode = true;
  var payBusy = false;

  var PRODUCTS = [
    {
      id: "pienso",
      kicker: "Comida",
      name: "Saco de pienso 15 kg",
      price: 28,
      funds: "Cubre más o menos una semana de comida en una colonia de Valdezarza, Canillas o el Parque Juan Carlos I.",
      cta: "Añadir saco"
    },
    {
      id: "transporte",
      kicker: "Traslado",
      name: "Pack de transporte",
      price: 40,
      funds: "Gasolina, jaula y el viaje de ida y vuelta al veterinario. Sin esto, un gato herido no sale de la colonia.",
      cta: "Añadir pack"
    },
    {
      id: "casita-oreja",
      kicker: "Carlos",
      name: "Casita Oreja",
      price: 85,
      image: "assets/casita-oreja.svg",
      funds: "La construye Carlos: una plaza, techo a un agua, entrada baja. El dinero entra en pienso, traslados y veterinario.",
      cta: "Pedir casita"
    },
    {
      id: "casita-colonia",
      kicker: "Carlos",
      name: "Casita Colonia",
      price: 120,
      image: "assets/casita-colonia.svg",
      funds: "Dos estancias, para dormir y para el plato. Carlos confirma el plazo; el pago se hace con tarjeta en euros.",
      cta: "Pedir casita"
    },
    {
      id: "casitas-100",
      kicker: "Para empresas",
      name: "100 casitas para calles y parques",
      price: 10000,
      image: "assets/casita-colonia.svg",
      funds: "Cien casitas de Carlos para aceras, solares y parques. El logo de quien compra va en cada una. El dinero entra en las colonias.",
      cta: "Añadir lote de 100"
    },
    {
      id: "casitas-200",
      kicker: "Para empresas",
      name: "200 casitas para calles y parques",
      price: 20000,
      image: "assets/casita-colonia.svg",
      funds: "Doscientas casitas, con vuestro logo, para calles y parques. Carlos las construye; el lote se paga con tarjeta en euros.",
      cta: "Añadir lote de 200"
    },
    {
      id: "casitas-500",
      kicker: "Para empresas",
      name: "500 casitas para calles y parques",
      price: 50000,
      image: "assets/casita-colonia.svg",
      funds: "Quinientas casitas para un barrio o un parque entero. El logo del comprador va en cada casa. El dinero cubre pienso, traslados y veterinario.",
      cta: "Añadir lote de 500"
    },
    {
      id: "veterinario",
      kicker: "Veterinario",
      name: "Cura veterinaria",
      price: 55,
      funds: "Una consulta, vacuna o tratamiento para un gato de las cinco colonias. Los ~3.000 € al mes también cubren esto.",
      cta: "Añadir cura"
    },
    {
      id: "camiseta-oreja",
      kicker: "Merch",
      name: "Camiseta Oreja cortada",
      price: 22,
      image: "assets/camiseta-oreja.svg",
      funds: "Algodón, tallas S a XL. El corte recto de la oreja, impreso al pecho. Lo que sobra del coste es pienso.",
      cta: "Añadir camiseta"
    },
    {
      id: "camiseta-ojos",
      kicker: "Merch",
      name: "Camiseta Ojos de Gato",
      price: 22,
      image: "assets/camiseta-ojos.svg",
      funds: "Algodón oscuro, tallas S a XL. Los dos ojos de la marca. El margen va a las colonias.",
      cta: "Añadir camiseta"
    },
    {
      id: "sudadera-colonia",
      kicker: "Merch",
      name: "Sudadera Colonia",
      price: 42,
      image: "assets/sudadera-colonia.svg",
      funds: "Felpa con capucha, oliva. Cada sudadera paga varios días de comida en una colonia.",
      cta: "Añadir sudadera"
    },
    {
      id: "casita-invierno",
      kicker: "Carlos",
      name: "Casita Invierno",
      price: 90,
      image: "assets/casita-invierno.svg",
      funds: "Esta ya está en Valdezarza. Si quieres una igual, escríbenos y Carlos te dice plazo el año que viene.",
      cta: "Agotado",
      soldOut: true
    }
  ];

  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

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
    return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
  }

  function cartTotal(cart) {
    return Object.keys(cart).reduce(function (sum, id) {
      return sum + byId[id].price * cart[id];
    }, 0);
  }

  function cartItems(cart) {
    return Object.keys(cart).map(function (id) {
      return { id: id, quantity: cart[id] };
    });
  }

  function addItem(id) {
    var product = byId[id];
    if (!product || product.soldOut || !product.price) return;
    var cart = readCart();
    cart[id] = (cart[id] || 0) + 1;
    writeCart(cart);
  }

  function setQty(id, qty) {
    var cart = readCart();
    var n = parseInt(qty, 10);
    if (!byId[id] || byId[id].soldOut || !byId[id].price) return;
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
    if (!p.image) return "";
    var src = hasCasitasJpg && p.id.indexOf("casita") !== -1 ? "assets/casitas.jpg" : p.image;
    return '<figure class="casa-photo"><img src="' + src + '" width="480" height="360" alt=""></figure>';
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

  function renderCatalog() {
    var root = document.getElementById("catalogo");
    if (!root) return;
    root.innerHTML = PRODUCTS.map(function (p) {
      var sold = p.soldOut
        ? '<p class="casa-sold-note">Agotado</p><button class="btn btn-line" type="button" disabled>Agotado</button>'
        : '<button class="btn btn-solid" type="button" data-add="' + p.id + '">' + p.cta + "</button>";
      return (
        '<article class="casa product' + (p.soldOut ? " is-sold" : "") + '" id="' + p.id + '">' +
        productImage(p) +
        '<p class="casa-status">' + (p.soldOut ? "Agotado" : p.kicker) + "</p>" +
        "<h3>" + p.name + "</h3>" +
        '<p class="casa-price">' + money(p.price) + "</p>" +
        '<p class="casa-story">' + p.funds + "</p>" +
        sold +
        "</article>"
      );
    }).join("");
  }

  function renderCart() {
    var list = document.getElementById("cesta-lista");
    var empty = document.getElementById("cesta-vacia");
    var totalEl = document.getElementById("cesta-total");
    var checkout = document.getElementById("pedido");
    if (!list) return;

    var cart = readCart();
    var ids = Object.keys(cart);
    list.innerHTML = "";

    if (!ids.length) {
      if (empty) empty.hidden = false;
      if (totalEl) totalEl.textContent = money(0);
      if (checkout) checkout.hidden = true;
      return;
    }

    if (empty) empty.hidden = true;
    if (checkout) checkout.hidden = false;

    ids.forEach(function (id) {
      var p = byId[id];
      var qty = cart[id];
      var li = document.createElement("li");
      li.className = "cesta-linea";
      li.innerHTML =
        '<div class="cesta-info"><strong>' + p.name + "</strong><span>" +
        money(p.price) + " · " + p.kicker + "</span></div>" +
        '<div class="qty">' +
        '<button type="button" data-dec="' + id + '" aria-label="Quitar uno de ' + p.name + '">−</button>' +
        '<span aria-live="polite">' + qty + "</span>" +
        '<button type="button" data-inc="' + id + '" aria-label="Añadir uno de ' + p.name + '">+</button>' +
        "</div>" +
        '<p class="cesta-linea-total">' + money(p.price * qty) + "</p>" +
        '<button class="cesta-quitar" type="button" data-remove="' + id + '">Quitar</button>';
      list.appendChild(li);
    });

    if (totalEl) totalEl.textContent = money(cartTotal(cart));
  }

  function orderText(cart, fields) {
    var lines = ["Pedido tienda Ojos de Gato", ""];
    if (fields.nombre) lines.push("Nombre: " + fields.nombre);
    if (fields.contacto) lines.push("Contacto: " + fields.contacto);
    if (fields.nota) lines.push("Nota: " + fields.nota);
    lines.push("", "Artículos:");
    Object.keys(cart).forEach(function (id) {
      var p = byId[id];
      lines.push("- " + cart[id] + " × " + p.name + " — " + money(p.price * cart[id]));
    });
    lines.push("", "Total: " + money(cartTotal(cart)));
    lines.push("", "Pago con tarjeta en euros (Stripe). Bizum no está aún.");
    return lines.join("\n");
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

  function paintPayMode() {
    document.querySelectorAll("[data-cart-pay]").forEach(function (btn) {
      btn.textContent = demoMode ? "Pagar (demo, no se cobra)" : "Pagar con tarjeta";
    });
    document.querySelectorAll("[data-pay-one]").forEach(function (btn) {
      var live = btn.getAttribute("data-pay-label");
      var demo = btn.getAttribute("data-pay-label-demo");
      if (live) btn.textContent = demoMode && demo ? demo : live;
    });
    document.querySelectorAll("[data-pay-demo]").forEach(function (el) {
      el.hidden = !demoMode;
    });
  }

  function loadPayStatus() {
    return fetch("/api/checkout")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        demoMode = Boolean(data.demo);
        paintPayMode();
      })
      .catch(function () {
        demoMode = true;
        paintPayMode();
      });
  }

  function startCheckout(items, button) {
    if (payBusy) return;
    if (!items.length) {
      setPayError("La cesta está vacía.");
      return;
    }
    setPayError("");
    payBusy = true;
    if (button) button.disabled = true;
    fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: items })
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        if (!result.ok || !result.data.url) {
          throw new Error(result.data.error || "No se pudo abrir el pago.");
        }
        window.location.href = result.data.url;
      })
      .catch(function (err) {
        payBusy = false;
        if (button) button.disabled = false;
        setPayError(err.message || "No se pudo abrir el pago.");
      });
  }

  function renderAll() {
    renderCounts();
    renderCart();
  }

  function onReady() {
    renderCatalog();
    renderAll();
    paintPayMode();
    loadPayStatus();

    var probe = new Image();
    probe.onload = function () {
      hasCasitasJpg = true;
      renderCatalog();
      document.querySelectorAll("[data-casita-img]").forEach(function (img) {
        img.src = "assets/casitas.jpg";
      });
    };
    probe.src = "assets/casitas.jpg";

    document.addEventListener("click", function (event) {
      var add = event.target.closest("[data-add]");
      if (add) {
        var original = add.textContent;
        addItem(add.getAttribute("data-add"));
        add.textContent = "Añadido";
        window.setTimeout(function () {
          if (add.isConnected) add.textContent = original;
        }, 1400);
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

    var form = document.getElementById("pedido-form");
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var cart = readCart();
        if (!countItems(cart)) {
          var empty = document.getElementById("cesta-vacia");
          if (empty) empty.focus();
          return;
        }
        var fields = {
          nombre: (form.elements.namedItem("nombre") || {}).value || "",
          contacto: (form.elements.namedItem("contacto") || {}).value || "",
          nota: (form.elements.namedItem("nota") || {}).value || ""
        };
        var body = orderText(cart, fields);
        var mailto =
          "mailto:" + CONTACT_MAIL +
          "?subject=" + encodeURIComponent("Pedido tienda Ojos de Gato") +
          "&body=" + encodeURIComponent(body);
        var preview = document.getElementById("pedido-preview");
        if (preview) {
          preview.hidden = false;
          preview.value = body;
        }
        window.location.href = mailto;
      });
    }

    var teaming = document.getElementById("pedido-teaming");
    if (teaming) teaming.href = TEAMING;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
})();
