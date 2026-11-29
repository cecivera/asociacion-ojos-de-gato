// Pinta los casos publicados en casos.json según la página (adopción o tratamiento).
(function () {
  var seccion = document.querySelector(".casos");
  if (!seccion) return;
  var estado = seccion.getAttribute("data-estado");
  var lista = seccion.querySelector(".casos-lista");
  var vacio = {
    adopcion: ["Ahora mismo no hay gatos publicados en adopción.", "Escríbenos para adoptar", "contacto.html"],
    tratamiento: ["Ahora mismo no hay casos publicados.", "Donar para el veterinario", "donar.html#donacion"]
  }[estado];
  var accion = {
    adopcion: ["Quiero adoptar", "contacto.html"],
    tratamiento: ["Ir a la cesta", "tienda.html?donar=25#cesta"]
  }[estado];

  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }
  function boton(texto, destino) {
    var a = crear("a", "caso-boton", texto);
    a.href = destino;
    return a;
  }
  function sinCasos() {
    var li = crear("li", "casos-vacio");
    li.append(crear("p", "", vacio[0]), boton(vacio[1], vacio[2]));
    lista.replaceChildren(li);
  }
  // Importes para donar desde la ficha: el elegido llega puesto a la cesta.
  function importes(enlace, nombre) {
    var caja = crear("fieldset", "dona-cuotas caso-importes");
    caja.append(crear("legend", "", "Elige un importe"));
    var otra = crear("input", "caso-otra");
    otra.type = "number";
    otra.inputMode = "numeric";
    otra.min = "1";
    otra.max = "500";
    otra.step = "1";
    otra.placeholder = "Otra €";
    otra.setAttribute("aria-label", "Otra cantidad en euros, de 1 a 500");
    function poner(euros) { enlace.href = "tienda.html?donar=" + euros + "#cesta"; }
    var opciones = [5, 25, 50].map(function (euros) {
      var etiqueta = crear("label");
      var opcion = crear("input");
      opcion.type = "radio";
      opcion.name = nombre;
      opcion.value = String(euros);
      opcion.checked = euros === 25;
      opcion.addEventListener("change", function () {
        otra.value = "";
        otra.setCustomValidity("");
        poner(euros);
      });
      etiqueta.append(opcion, crear("span", "", euros + " €"));
      caja.append(etiqueta);
      return opcion;
    });
    otra.addEventListener("input", function () {
      otra.setCustomValidity("");
      opciones.forEach(function (o) { o.checked = !otra.value && o.value === "25"; });
      poner(otra.value || 25);
    });
    // Un importe fuera de rango no pasa a la cesta: se avisa en el propio campo.
    enlace.addEventListener("click", function (event) {
      if (otra.validity.valid) return;
      event.preventDefault();
      otra.setCustomValidity("Escribe un importe entero entre 1 y 500 €.");
      otra.reportValidity();
    });
    caja.append(otra);
    poner(25);
    return caja;
  }
  function galeria(caso, fotos) {
    var caja = crear("div", "caso-galeria");
    var pista = crear("div", "caso-pista");
    fotos.forEach(function (foto, i) {
      var img = crear("img");
      img.src = foto;
      img.alt = (caso.alt || caso.nombre) + (fotos.length > 1 ? " (foto " + (i + 1) + " de " + fotos.length + ")" : "");
      img.loading = "lazy";
      img.hidden = i > 0;
      pista.append(img);
    });
    caja.append(pista);
    if (fotos.length < 2) return caja;

    var actual = 0;
    var puntos = crear("div", "caso-puntos");
    function ver(n) {
      actual = (n + fotos.length) % fotos.length;
      pista.querySelectorAll("img").forEach(function (img, i) { img.hidden = i !== actual; });
      Array.prototype.forEach.call(puntos.children, function (p, i) { p.setAttribute("aria-current", String(i === actual)); });
    }
    [["caso-antes", "‹", "Foto anterior", -1], ["caso-despues", "›", "Foto siguiente", 1]].forEach(function (f) {
      var b = crear("button", "caso-flecha " + f[0], f[1]);
      b.type = "button";
      b.setAttribute("aria-label", f[2] + " de " + caso.nombre);
      b.addEventListener("click", function () { ver(actual + f[3]); });
      pista.append(b);
    });
    fotos.forEach(function (_, i) {
      var punto = crear("button", "caso-punto");
      punto.type = "button";
      punto.setAttribute("aria-label", "Ver foto " + (i + 1));
      punto.addEventListener("click", function () { ver(i); });
      puntos.append(punto);
    });
    caja.append(puntos);
    ver(0);
    return caja;
  }
  function tarjeta(caso, indice) {
    var li = crear("li", "caso");
    var fotos = caso.fotos || (caso.foto ? [caso.foto] : []);
    if (fotos.length) li.append(galeria(caso, fotos));
    var cuerpo = crear("div", "caso-cuerpo");
    if (caso.ejemplo) cuerpo.append(crear("span", "caso-etiqueta", "Ejemplo"));
    cuerpo.append(crear("h2", "", caso.nombre));
    if (caso.resumen) cuerpo.append(crear("p", "caso-resumen", caso.resumen));

    var detalle = crear("div", "caso-detalle");
    detalle.id = "caso-" + estado + "-" + indice;
    detalle.hidden = true;
    detalle.append(crear("p", "", caso.historia));
    if (caso.coste) detalle.append(crear("p", "caso-coste", "Coste estimado del tratamiento: " + caso.coste.toLocaleString("es-ES", { useGrouping: "always" }) + " €"));
    // Las fichas de ejemplo no piden nada; un caso puede traer sus propios botones.
    var acciones = caso.ejemplo ? [] : (caso.botones || [{ texto: accion[0], enlace: accion[1] }]);
    acciones.filter(function (x) { return /^(https:\/\/|[a-z-]+\.html)/.test(x.enlace); }).forEach(function (x, i) {
      var enlace = boton(x.texto, x.enlace);
      if (i > 0) enlace.classList.add("caso-boton-linea");
      if (x.enlace.indexOf("?donar=") > -1) detalle.append(importes(enlace, detalle.id + "-importe"));
      detalle.append(enlace);
    });

    // Un ejemplo en tratamiento enseña cómo se ayuda, con el botón desactivado: no cobra.
    if (caso.ejemplo && estado === "tratamiento") {
      var apagado = crear("button", "caso-boton", accion[0]);
      apagado.type = "button";
      apagado.disabled = true;
      detalle.append(importes(apagado, detalle.id + "-importe"), apagado);
    }

    var mas = crear("button", "caso-mas", "Ver más");
    mas.type = "button";
    mas.setAttribute("aria-expanded", "false");
    mas.setAttribute("aria-controls", detalle.id);
    mas.addEventListener("click", function () {
      detalle.hidden = !detalle.hidden;
      mas.setAttribute("aria-expanded", String(!detalle.hidden));
      mas.textContent = detalle.hidden ? "Ver más" : "Ver menos";
    });
    cuerpo.append(mas, detalle);
    li.append(cuerpo);
    return li;
  }

  fetch("casos.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (casos) {
      var propios = casos.filter(function (c) { return c.estado === estado && c.nombre; });
      if (!propios.length) return sinCasos();
      lista.replaceChildren.apply(lista, propios.map(tarjeta));
    })
    .catch(sinCasos);
})();
