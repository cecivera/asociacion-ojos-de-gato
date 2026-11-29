(function () {
  var SESSION_KEY = "odg-session-v1";
  var PROVIDERS = {
    google: { name: "Prueba Google", email: "prueba.google@example.com" },
    facebook: { name: "Prueba Facebook", email: "prueba.facebook@example.com" },
    apple: { name: "Prueba Apple", email: "prueba.apple@example.com" }
  };

  function isDemo(data) {
    if (!data) return false;
    var name = String(data.name || "").trim().toLowerCase();
    var email = String(data.email || "").trim().toLowerCase();
    if (name === "prueba gmail" || name === "prueba google" || name === "prueba facebook" || name === "prueba apple") return true;
    if (email.endsWith("@example.com")) return true;
    return false;
  }

  function readSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || typeof data.name !== "string" || !String(data.name).trim()) return null;
      if (isDemo(data)) {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      return data;
    } catch (e) {
      return null;
    }
  }

  function showForms(visible) {
    var forms = document.querySelector("[data-cuenta-forms]");
    if (!forms) return;
    forms.hidden = !visible;
  }

  function paintGreeting() {
    var session = readSession();
    var name = session ? String(session.name).trim() : "";
    var greetName = document.querySelector("[data-cuenta-name]");
    var signed = document.querySelector("[data-cuenta-in]");
    if (greetName) greetName.textContent = name;
    if (signed) signed.hidden = !name;
    showForms(!name);
  }

  function writeSession(session) {
    if (isDemo(session)) {
      localStorage.removeItem(SESSION_KEY);
      paintGreeting();
      document.dispatchEvent(new Event("odg-session"));
      return;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      name: session.name,
      email: session.email
    }));
    paintGreeting();
    document.dispatchEvent(new Event("odg-session"));
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    paintGreeting();
    document.dispatchEvent(new Event("odg-session"));
  }

  function emailOf(value) {
    return String(value || "").trim().toLowerCase();
  }

  function onEmail(form) {
    var nameField = form.elements.namedItem("nombre");
    var typed = nameField ? String(nameField.value || "").trim() : "";
    var emailField = form.elements.namedItem("correo");
    var email = emailOf(emailField && emailField.value);
    var local = email.split("@")[0];
    var name = typed || local;
    if (!name || !email) return;
    writeSession({ name: name, email: email });
  }

  function selectTab(tab) {
    var list = tab.closest("[role='tablist']");
    if (!list) return;
    Array.prototype.forEach.call(list.querySelectorAll("[role='tab']"), function (item) {
      var on = item === tab;
      item.setAttribute("aria-selected", on ? "true" : "false");
      item.tabIndex = on ? 0 : -1;
      item.classList.toggle("btn-solid", on);
      item.classList.toggle("btn-line", !on);
      var panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
  }

  function onReady() {
    paintGreeting();
    var logout = document.querySelector("[data-logout]");
    if (logout) {
      logout.addEventListener("click", function () {
        clearSession();
      });
    }

    document.querySelectorAll("[data-cuenta-forms] [role='tab']").forEach(function (tab) {
      tab.addEventListener("click", function () {
        selectTab(tab);
      });
      tab.addEventListener("keydown", function (event) {
        var list = tab.closest("[role='tablist']");
        if (!list) return;
        var tabs = Array.prototype.slice.call(list.querySelectorAll("[role='tab']"));
        var index = tabs.indexOf(tab);
        var next = -1;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        selectTab(tabs[next]);
        tabs[next].focus();
      });
    });

    document.querySelectorAll("form[data-auth]").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        onEmail(form);
      });
    });

    document.querySelectorAll("[data-auth-provider]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.preventDefault();
        var provider = PROVIDERS[button.getAttribute("data-auth-provider")];
        if (!provider) return;
        writeSession(provider);
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onReady);
  else onReady();
})();
