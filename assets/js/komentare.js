// Komentáře pod článkem: načte je z Google Apps Scriptu a nové tam odešle.
// Komentář se zveřejní hned, takže se po odeslání rovnou přidá do seznamu.
(function () {
  var box = document.querySelector(".komentare");
  if (!box) return;
  var skript = box.dataset.skript;
  var clanek = box.dataset.clanek;
  var autor = box.dataset.autor || "Odpověď";
  var seznam = box.querySelector(".komentare-seznam");
  var form = box.querySelector(".komentar-form");
  var jmeno = form.elements.jmeno;
  var text = form.elements.text;
  var tlacitko = form.querySelector("button");
  var popisTlacitka = form.querySelector(".komentar-tlacitko");
  var zprava = form.querySelector(".komentar-zprava");
  var list = null;
  form.noValidate = true;

  try { jmeno.value = localStorage.getItem("komentar-jmeno") || ""; } catch (e) {}

  function prvek(tag, trida, obsah) {
    var el = document.createElement(tag);
    if (trida) el.className = trida;
    if (obsah != null) el.textContent = obsah;
    return el;
  }

  function datum(iso) {
    var d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleDateString("cs-CZ", { day: "numeric", month: "long", year: "numeric" });
  }

  function komentar(k) {
    var li = prvek("li", "komentar");
    var hlavicka = prvek("p", "komentar-hlavicka");
    hlavicka.appendChild(prvek("strong", null, k.jmeno));
    var d = datum(k.datum);
    if (d) hlavicka.appendChild(prvek("span", "komentar-datum", " · " + d));
    li.appendChild(hlavicka);
    li.appendChild(prvek("p", "komentar-text", k.text));
    if (k.odpoved) {
      var odpoved = prvek("div", "komentar-odpoved");
      var h = prvek("p", "komentar-hlavicka");
      h.appendChild(prvek("strong", null, autor));
      odpoved.appendChild(h);
      odpoved.appendChild(prvek("p", "komentar-text", k.odpoved));
      li.appendChild(odpoved);
    }
    return li;
  }

  function stav(t) {
    seznam.replaceChildren(prvek("p", "komentare-stav", t));
    list = null;
  }

  function pridej(k) {
    if (!list) {
      list = prvek("ul", "komentare-list");
      seznam.replaceChildren(list);
    }
    list.appendChild(komentar(k));
  }

  fetch(skript + "?clanek=" + encodeURIComponent(clanek))
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data.length) return stav("Zatím tu nic není. Napiš jako první!");
      data.forEach(pridej);
    })
    .catch(function () { stav("Komentáře se teď nepodařilo načíst."); });

  function ukazZpravu(t, jeChyba) {
    zprava.textContent = t;
    zprava.classList.toggle("chyba", !!jeChyba);
  }

  [jmeno, text].forEach(function (pole) {
    pole.addEventListener("input", function () {
      pole.removeAttribute("aria-invalid");
      if (zprava.classList.contains("chyba")) ukazZpravu("");
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.classList.contains("odesila")) return;
    jmeno.value = jmeno.value.trim();
    text.value = text.value.trim();
    if (!jmeno.value) { jmeno.setAttribute("aria-invalid", "true"); ukazZpravu("Napiš své jméno.", true); return jmeno.focus(); }
    if (!text.value) { text.setAttribute("aria-invalid", "true"); ukazZpravu("Napiš komentář.", true); return text.focus(); }

    ukazZpravu("");
    form.classList.add("odesila");
    tlacitko.disabled = true;
    popisTlacitka.textContent = "Odesílám";
    var novy = { jmeno: jmeno.value, text: text.value, datum: new Date().toISOString() };

    // Google odpověď kvůli CORS nevydá, takže úspěch = požadavek odešel
    fetch(form.action, { method: "POST", body: new URLSearchParams(new FormData(form)), mode: "no-cors" })
      .then(function () {
        pridej(novy);
        text.value = "";
        try { localStorage.setItem("komentar-jmeno", novy.jmeno); } catch (e) {}
        ukazZpravu("Díky, komentář je přidaný.");
      })
      .catch(function () {
        ukazZpravu("Nepovedlo se to odeslat, zkus to prosím znovu.", true);
      })
      .finally(function () {
        form.classList.remove("odesila");
        tlacitko.disabled = false;
        popisTlacitka.textContent = "Odeslat";
      });
  });
})();
