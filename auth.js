(function () {
  var SESSION_KEY = "odg-session-v1";
  var ACCOUNTS_KEY = "odg-accounts-v1";

  function config() {
    var raw = window.ODG_SUPABASE || {};
    var url = String(raw.url || "").trim().replace(/\/$/, "");
    var key = String(raw.key || "").trim();
    if (!url || !key) return null;
    return { url: url, key: key };
  }

  function readAccounts() {
    try {
      var raw = localStorage.getItem(ACCOUNTS_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function writeSession(session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      name: session.name,
      email: session.email
    }));
    document.dispatchEvent(new Event("odg-session"));
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    document.dispatchEvent(new Event("odg-session"));
  }

  function emailOf(value) {
    return String(value || "").trim().toLowerCase();
  }

  function hashPass(email, password) {
    var data = new TextEncoder().encode(email + "\n" + password);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
    });
  }

  function showMsg(form, text) {
    var msg = form.querySelector("[data-auth-msg]");
    if (!msg) return;
    msg.hidden = !text;
    msg.textContent = text || "";
  }

  function fields(form) {
    return {
      name: String((form.elements.namedItem("nombre") || {}).value || "").trim(),
      email: emailOf((form.elements.namedItem("correo") || {}).value),
      password: String((form.elements.namedItem("clave") || {}).value || "")
    };
  }

  function localRegister(data) {
    var accounts = readAccounts();
    if (accounts.some(function (row) { return row.email === data.email; })) {
      return Promise.reject(new Error("Ya hay una cuenta con este correo."));
    }
    return hashPass(data.email, data.password).then(function (pass) {
      accounts.push({ email: data.email, name: data.name, pass: pass });
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      writeSession({ name: data.name, email: data.email });
    });
  }

  function localLogin(data) {
    var accounts = readAccounts();
    var row = accounts.find(function (item) { return item.email === data.email; });
    if (!row) return Promise.reject(new Error("Correo o contraseña incorrectos."));
    return hashPass(data.email, data.password).then(function (pass) {
      if (pass !== row.pass) throw new Error("Correo o contraseña incorrectos.");
      writeSession({ name: row.name, email: row.email });
    });
  }

  function remoteError(body) {
    var code = String(body.error_code || body.error || body.msg || body.error_description || body.message || "");
    var low = code.toLowerCase();
    if (low.indexOf("already") !== -1 || low.indexOf("registered") !== -1 || low.indexOf("exists") !== -1) {
      return "Ya hay una cuenta con este correo.";
    }
    if (low.indexOf("invalid") !== -1 || low.indexOf("credentials") !== -1) {
      return "Correo o contraseña incorrectos.";
    }
    if (low.indexOf("password") !== -1) return "La contraseña no vale. Usa al menos 8 caracteres.";
    return "No se ha podido entrar. Prueba otra vez.";
  }

  function remote(path, data) {
    var cfg = config();
    return fetch(cfg.url + path, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: cfg.key,
        authorization: "Bearer " + cfg.key
      },
      body: JSON.stringify(data)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (body) {
        if (!res.ok) throw new Error(remoteError(body || {}));
        return body || {};
      });
    });
  }

  function nameFrom(user, fallback) {
    var meta = user && user.user_metadata ? user.user_metadata : {};
    return String(meta.name || fallback || "").trim();
  }

  function remoteRegister(data) {
    return remote("/auth/v1/signup", {
      email: data.email,
      password: data.password,
      data: { name: data.name }
    }).then(function (body) {
      if (body.access_token || (body.session && body.session.access_token)) {
        writeSession({ name: data.name, email: data.email });
        return;
      }
      throw new Error("Revisa el correo para confirmar la cuenta. Luego inicia sesión.");
    });
  }

  function remoteLogin(data) {
    return remote("/auth/v1/token?grant_type=password", {
      email: data.email,
      password: data.password
    }).then(function (body) {
      var user = body.user || {};
      writeSession({
        name: nameFrom(user, data.email.split("@")[0]),
        email: user.email || data.email
      });
    });
  }

  function onSubmit(form, mode) {
    var data = fields(form);
    if (!data.email || data.email.indexOf("@") === -1) {
      showMsg(form, "Escribe un correo.");
      return;
    }
    if (data.password.length < 8) {
      showMsg(form, "La contraseña necesita al menos 8 caracteres.");
      return;
    }
    if (mode === "register" && data.name.length < 2) {
      if (form.elements.namedItem("nombre")) {
        showMsg(form, "Escribe tu nombre.");
        return;
      }
      data.name = data.email.split("@")[0] || data.email;
    }
    var button = form.querySelector("button");
    if (button) button.disabled = true;
    showMsg(form, "");
    var remoteOn = Boolean(config());
    var task = mode === "register"
      ? (remoteOn ? remoteRegister(data) : localRegister(data))
      : (remoteOn ? remoteLogin(data) : localLogin(data));
    task.then(function () {
      form.reset();
    }).catch(function (err) {
      showMsg(form, err && err.message ? err.message : "No se ha podido entrar. Prueba otra vez.");
    }).then(function () {
      if (button) button.disabled = false;
    });
  }

  function onReady() {
    var localNote = document.querySelector("[data-auth-local]");
    if (localNote) localNote.hidden = Boolean(config());

    document.querySelectorAll("form[data-auth]").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        onSubmit(form, form.getAttribute("data-auth"));
      });
    });

    var logout = document.querySelector("[data-logout]");
    if (logout) {
      logout.addEventListener("click", function () {
        clearSession();
      });
    }

    var providers = {
      google: { name: "Prueba Google", email: "prueba@gmail.com" },
      facebook: { name: "Prueba Facebook", email: "prueba@facebook.com" },
      apple: { name: "Prueba Apple", email: "prueba@apple.com" }
    };

    function selectTab(tab) {
      var list = tab.closest("[role='tablist']");
      if (!list) return;
      list.querySelectorAll("[role='tab']").forEach(function (item) {
        var on = item === tab;
        item.classList.toggle("btn-solid", on);
        item.classList.toggle("btn-line", !on);
        item.setAttribute("aria-selected", on ? "true" : "false");
        item.tabIndex = on ? 0 : -1;
        var panelId = item.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.hidden = !on;
      });
    }

    document.querySelectorAll("[role='tablist']").forEach(function (list) {
      list.addEventListener("click", function (event) {
        var tab = event.target.closest("[role='tab']");
        if (!tab || !list.contains(tab)) return;
        selectTab(tab);
      });
      list.addEventListener("keydown", function (event) {
        var tabs = Array.prototype.slice.call(list.querySelectorAll("[role='tab']"));
        var index = tabs.indexOf(document.activeElement);
        if (index < 0) return;
        var next = index;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        selectTab(tabs[next]);
        tabs[next].focus();
      });
    });

    document.querySelectorAll("[data-auth-provider]").forEach(function (button) {
      button.addEventListener("click", function () {
        var provider = providers[button.getAttribute("data-auth-provider")];
        if (!provider) return;
        writeSession({ name: provider.name, email: provider.email });
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onReady);
  else onReady();
})();
