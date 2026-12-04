// Una sola caja de donación: cambia entre cuota mensual y aportación única.
(function () {
  var caja = document.querySelector(".dona");
  if (!caja) return;
  var socio = caja.querySelector("[data-socio]");
  var teaming = caja.querySelector("[data-teaming]");

  function modo(nombre) {
    caja.querySelectorAll("[data-modo]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-modo") === nombre));
    });
    caja.querySelectorAll("[data-panel]").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== nombre;
    });
  }

  function cuota() {
    var valor = caja.querySelector("input[name='cuota']:checked").value;
    // 1 € al mes se gestiona en Teaming; el resto entra en la cesta.
    teaming.hidden = valor !== "1";
    socio.hidden = valor === "1";
    socio.setAttribute("data-add", "socio-" + valor);
  }

  caja.querySelectorAll("[data-modo]").forEach(function (b) {
    b.addEventListener("click", function () { modo(b.getAttribute("data-modo")); });
  });
  caja.addEventListener("change", function (event) {
    if (event.target.name === "cuota") cuota();
  });
  // En la página de socio, elegir cuota lleva directo a la cesta.
  if (socio.hasAttribute("data-ir-cesta")) {
    socio.addEventListener("click", function () {
      window.setTimeout(function () { location.href = "tienda.html#cesta"; }, 0);
    });
  }
  if (location.hash === "#donacion") modo("una");
  cuota();
})();
