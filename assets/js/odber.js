// Přihlášení k odběru v patičce: odešle e-mail na pozadí do Google Apps Scriptu
// a místo formuláře ukáže poděkování. Čtenář zůstává na stránce.
(function () {
  var form = document.querySelector(".odber");
  if (!form) return;
  var input = form.querySelector('input[type="email"]');
  var tlacitko = form.querySelector("button");
  var chyba = form.querySelector(".odber-chyba");
  var text = form.querySelector(".odber-text");
  form.noValidate = true;

  function ukazChybu(zprava) {
    chyba.textContent = zprava;
    form.classList.toggle("ma-chybu", !!zprava);
    input.setAttribute("aria-invalid", zprava ? "true" : "false");
  }

  // chyba zmizí, jakmile ji člověk začne opravovat
  input.addEventListener("input", function () {
    if (form.classList.contains("ma-chybu")) ukazChybu("");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.classList.contains("odesila")) return;

    input.value = input.value.trim();
    if (!input.value) { ukazChybu("Napiš sem svůj email."); return input.focus(); }
    if (!input.checkValidity() || !/@[^@\s]+\.[^@\s]+$/.test(input.value)) {
      ukazChybu("Tohle nevypadá jako email, zkontroluj ho prosím.");
      return input.focus();
    }

    ukazChybu("");
    form.classList.add("odesila");
    tlacitko.disabled = true;
    input.readOnly = true;
    text.textContent = "Odesílám";
    var data = new URLSearchParams(new FormData(form));
    data.append("stranka", location.pathname);

    // Google odpověď kvůli CORS nevydá, takže úspěch = požadavek odešel
    fetch(form.action, { method: "POST", body: data, mode: "no-cors" })
      .then(function () {
        var diky = document.createElement("p");
        diky.className = "odber-diky";
        diky.setAttribute("role", "status");
        diky.textContent = "Díky, ozvu se!";
        form.replaceWith(diky);
      })
      .catch(function () {
        form.classList.remove("odesila");
        tlacitko.disabled = false;
        input.readOnly = false;
        text.textContent = "Odebírat";
        ukazChybu("Nepovedlo se to odeslat, zkus to prosím znovu.");
      });
  });
})();
