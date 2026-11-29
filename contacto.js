// Sin servidor de correo todavía: el formulario prepara el mensaje en el programa de quien escribe.
(function () {
  var form = document.getElementById("form-contacto");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var d = form.elements;
    var asunto = "Web: " + d.motivo.value;
    var cuerpo = d.mensaje.value + "\n\n" + d.nombre.value + "\n" + d.correo.value;
    location.href = "mailto:hola@asociacionojosdegato.com?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);
  });
})();
