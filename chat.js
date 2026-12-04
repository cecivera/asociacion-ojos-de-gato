// Chat de ayuda: respuestas escritas por la asociación. No hay IA ni servidor, y no se guarda nada.
(function () {
  var TEMAS = [
    {
      pregunta: "¿Cómo adopto?", motivo: "Adopción",
      claves: ["adopt", "adopc", "acoger", "acogida"],
      respuesta: "Mira las fichas de los gatos que buscan casa y escríbenos con el nombre del que te interese.",
      enlaces: [["Ver en adopción", "adopcion.html"], ["Escribir", "contacto.html?motivo=Adopci%C3%B3n"]]
    },
    {
      pregunta: "¿Cómo me hago socio?", motivo: "Socios y donaciones",
      claves: ["socio", "socia", "cuota", "carnet", "teaming", "dona", "dinero", "aport"],
      respuesta: "Elige una cuota al mes (1, 5, 10, 30 o 50 €) o dona una sola vez. La cuota de 1 € va por Teaming.",
      enlaces: [["Socios y donaciones", "donar.html#socio"]]
    },
    {
      pregunta: "¿Cómo apadrino?", motivo: "Apadrinar",
      claves: ["apadrin", "padrin", "madrin", "mini", "trufa"],
      respuesta: "Ahora no hay apadrinamientos abiertos: la ficha de la tienda es un ejemplo. Puedes donar para el veterinario.",
      enlaces: [["Donar", "donar.html#donacion"], ["En tratamiento", "tratamiento.html"]]
    },
    {
      pregunta: "¿Qué es la oreja cortada?",
      claves: ["oreja", "corte", "cortad", "esteril", "castra"],
      respuesta: "Es la señal de que el gato ya está esterilizado. Se hace con el animal sedado. En nuestras colonias, las hembras suelen llevarlo a la izquierda y los machos a la derecha.",
      enlaces: [["El corte", "senal.html"]]
    },
    {
      pregunta: "¿Puedo ser voluntario?", motivo: "Voluntariado",
      claves: ["volunt", "ayudar", "echar una mano", "colabor"],
      respuesta: "Sí, si vives cerca del Parque Juan Carlos I, la Carretera de Canillas o Valdezarza y tienes tiempo y constancia.",
      enlaces: [["Escribir", "contacto.html?motivo=Voluntariado"]]
    },
    {
      pregunta: "¿Dónde están las colonias?",
      claves: ["colonia", "donde", "barrio", "zona"],
      respuesta: "Cuidamos cinco en Madrid: dos en el Parque Juan Carlos I, una por la Carretera de Canillas y dos en Valdezarza.",
      enlaces: [["Colonias", "colonias.html"]]
    },
    {
      pregunta: "¿Cómo compro?",
      claves: ["tienda", "compr", "pedido", "pag", "envio", "talla", "camiseta", "sudadera", "calcetin", "pienso", "devol"],
      respuesta: "Los productos están en la tienda. El pago online todavía no está disponible: para un pedido, una talla o un envío, escríbenos.",
      enlaces: [["Ir a la tienda", "tienda.html"], ["Escribir", "contacto.html?motivo=Otro"]]
    },
    {
      pregunta: "¿Colaboran empresas?", motivo: "Empresas",
      claves: ["empresa", "sponsor", "patrocin", "casita", "logo", "ayuntamiento"],
      respuesta: "Una empresa, un ayuntamiento o un barrio puede financiar casitas para calles y parques, con su logo.",
      enlaces: [["Para empresas", "empresas.html"]]
    }
  ];
  var SUGERIDAS = 4;

  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  function limpiar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  // Cada clave se compara con el principio de una palabra; gana el tema con más coincidencias.
  function buscar(texto) {
    var frase = " " + limpiar(texto).replace(/[^a-z0-9]+/g, " ");
    var mejor = null;
    var puntos = 0;
    TEMAS.forEach(function (tema) {
      var n = tema.claves.filter(function (c) { return frase.indexOf(" " + c) !== -1; }).length;
      if (n > puntos) { mejor = tema; puntos = n; }
    });
    return mejor;
  }

  var boton = crear("button", "chat-boton");
  boton.type = "button";
  boton.title = "Ayuda";
  boton.setAttribute("aria-label", "Abrir la ayuda");
  boton.setAttribute("aria-expanded", "false");
  boton.setAttribute("aria-controls", "chat");

  var panel = crear("section", "chat");
  panel.id = "chat";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "chat-titulo");

  var cabecera = crear("header", "chat-cabecera");
  var logo = crear("img");
  logo.src = "assets/mark.svg?v=negro";
  logo.alt = "";
  logo.width = 40;
  logo.height = 40;
  var titulos = crear("div");
  var titulo = crear("h2", "", "Ayuda");
  titulo.id = "chat-titulo";
  titulos.append(titulo, crear("p", "", "Asociación Ojos de Gato"));
  var cerrar = crear("button", "chat-cerrar");
  cerrar.type = "button";
  cerrar.setAttribute("aria-label", "Cerrar la ayuda");
  cabecera.append(logo, titulos, cerrar);

  var cuerpo = crear("div", "chat-cuerpo");
  var mensajes = crear("div", "chat-mensajes");
  mensajes.setAttribute("role", "log");
  mensajes.setAttribute("aria-live", "polite");
  mensajes.append(crear("p", "chat-suyo", "¡Hola! Aquí tienes respuestas automáticas sobre adopciones, socios, colonias y tienda. Si necesitas a una persona, escríbenos."));
  var sugeridas = crear("div", "chat-sugeridas");
  sugeridas.append(crear("p", "", "Prueba con"));
  TEMAS.slice(0, SUGERIDAS).forEach(function (tema) {
    var b = crear("button", "", tema.pregunta);
    b.type = "button";
    b.addEventListener("click", function () { preguntar(tema.pregunta, tema); });
    sugeridas.append(b);
  });
  cuerpo.append(mensajes, sugeridas);

  var form = crear("form", "chat-form");
  var campo = crear("input");
  campo.type = "text";
  campo.maxLength = 200;
  campo.placeholder = "Escribe tu consulta…";
  campo.setAttribute("aria-label", "Tu consulta");
  var enviar = crear("button", "", "→");
  enviar.type = "submit";
  enviar.setAttribute("aria-label", "Enviar");
  form.append(campo, enviar);

  var nota = crear("p", "chat-nota", "Respuestas automáticas. Esta conversación no se guarda.");

  panel.append(cabecera, cuerpo, form, nota);

  function preguntar(texto, tema) {
    var mio = crear("p", "chat-mio", texto);
    var suyo = crear("div", "chat-suyo");
    suyo.append(crear("p", "", tema ? tema.respuesta : "No tengo respuesta para eso. Escríbenos y te contesta una persona."));
    var enlaces = crear("p", "chat-enlaces");
    (tema ? tema.enlaces : [["Escribir", "contacto.html"]]).forEach(function (e) {
      var a = crear("a", "", e[0]);
      a.href = e[1];
      // Dentro de la misma página basta con saltar al ancla; el panel se cierra para verla.
      a.addEventListener("click", function () { abrir(false); });
      enlaces.append(a);
    });
    suyo.append(enlaces);
    mensajes.append(mio, suyo);
    cuerpo.scrollTop = mio.offsetTop - cuerpo.offsetTop - 16;
  }

  function abrir(si) {
    panel.hidden = !si;
    boton.setAttribute("aria-expanded", String(si));
    boton.setAttribute("aria-label", si ? "Cerrar la ayuda" : "Abrir la ayuda");
    if (si && window.matchMedia("(pointer: fine)").matches) campo.focus();
  }

  boton.addEventListener("click", function () { abrir(panel.hidden); });
  cerrar.addEventListener("click", function () { abrir(false); boton.focus(); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !panel.hidden) { abrir(false); boton.focus(); }
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var texto = campo.value.trim();
    if (!texto) return;
    campo.value = "";
    preguntar(texto, buscar(texto));
  });

  document.body.append(panel, boton);

  // En la portada de colores el botón no se ve al entrar: sale al bajar, cuando ya no la pisa.
  var portada = document.querySelector(".portada");
  if (portada) {
    var asomar = function () {
      boton.hidden = panel.hidden && portada.getBoundingClientRect().bottom > window.innerHeight - 80;
    };
    window.addEventListener("scroll", asomar, { passive: true });
    window.addEventListener("resize", asomar);
    asomar();
  }
})();
