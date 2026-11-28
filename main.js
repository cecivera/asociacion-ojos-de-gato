const form = document.querySelector("#aviso");
const status = form.querySelector(".form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  status.textContent =
    "Apuntado aquí, en esta página. Todavía no hay un buzón: el aviso no se ha enviado a nadie.";
});
