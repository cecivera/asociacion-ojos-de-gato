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
    tratamiento: ["Donar", "donar.html#donacion"]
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
  function tarjeta(caso) {
    var li = crear("li", "caso");
    if (caso.foto) {
      var img = crear("img");
      img.src = caso.foto;
      img.alt = caso.alt || caso.nombre;
      img.loading = "lazy";
      li.append(img);
    }
    var cuerpo = crear("div", "caso-cuerpo");
    cuerpo.append(crear("h2", "", caso.nombre), crear("p", "", caso.historia));
    cuerpo.append(boton(accion[0], accion[1]));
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
