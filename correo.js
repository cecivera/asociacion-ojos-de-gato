// La dirección no está en el HTML y solo se muestra al pulsar, para dificultar el spam.
(function () {
  document.querySelectorAll("a.correo[data-usuario]").forEach(function (a) {
    a.addEventListener("click", function (event) {
      if (a.href.indexOf("mailto:") === 0) return;
      event.preventDefault();
      var direccion = a.getAttribute("data-usuario") + "\u0040" + a.getAttribute("data-dominio");
      a.textContent = direccion;
      a.href = "mailto:" + direccion;
    });
  });
})();
