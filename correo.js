// La dirección no está escrita en el HTML para dificultar que la recojan los robots de spam.
(function () {
  document.querySelectorAll("a.correo[data-usuario]").forEach(function (a) {
    var direccion = a.getAttribute("data-usuario") + "\u0040" + a.getAttribute("data-dominio");
    a.textContent = direccion;
    a.href = "mailto:" + direccion;
  });
})();
