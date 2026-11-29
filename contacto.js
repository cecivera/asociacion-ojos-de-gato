// Sin servidor de correo todavía: el formulario prepara el mensaje en el programa de quien escribe.
(function () {
  var form = document.getElementById("form-contacto");
  if (!form) return;
  // Los botones de las fichas llegan con el motivo ya elegido.
  var motivo = new URLSearchParams(location.search).get("motivo");
  if (motivo && Array.prototype.some.call(form.elements.motivo.options, function (o) { return o.text === motivo; })) {
    form.elements.motivo.value = motivo;
  }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var d = form.elements;
    var asunto = "Web: " + d.motivo.value;
    var cuerpo = d.mensaje.value + "\n\n" + d.nombre.value + "\n" + d.correo.value;
    location.href = "mailto:" + ["hola", "asociacionojosdegato.com"].join("\u0040") + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);
  });
})();
