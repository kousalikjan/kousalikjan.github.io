// Jednoduchý lightbox: klik na fotku ji zvětší, šipky/swipe/ťuknutí na půlku fotky listují všemi fotkami článku.
(function () {
  const odkazy = Array.from(document.querySelectorAll("a[data-lightbox]"));
  if (!odkazy.length) return;

  const lb = document.createElement("div");
  lb.className = "lb";
  lb.innerHTML =
    '<span class="lb-pocet"></span>' +
    '<button class="lb-zavrit" aria-label="Zavřít">×</button>' +
    '<button class="lb-predchozi" aria-label="Předchozí">‹</button>' +
    '<img alt="">' +
    '<div class="lb-popisek"></div>' +
    '<button class="lb-dalsi" aria-label="Další">›</button>';
  document.body.appendChild(lb);

  const img = lb.querySelector("img");
  const popisek = lb.querySelector(".lb-popisek");
  const pocet = lb.querySelector(".lb-pocet");
  let aktualni = 0;

  function ukaz(i) {
    aktualni = (i + odkazy.length) % odkazy.length;
    const a = odkazy[aktualni];
    img.src = a.href;
    popisek.textContent = a.dataset.popisek || "";
    pocet.textContent = odkazy.length > 1 ? aktualni + 1 + " / " + odkazy.length : "";
    // přednačtení další fotky
    const dalsi = odkazy[(aktualni + 1) % odkazy.length];
    if (dalsi) new Image().src = dalsi.href;
  }

  function otevri(i) {
    ukaz(i);
    lb.classList.add("otevreno");
    document.body.style.overflow = "hidden";
  }

  function zavri() {
    lb.classList.remove("otevreno");
    document.body.style.overflow = "";
  }

  odkazy.forEach((a, i) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      otevri(i);
    })
  );

  lb.querySelector(".lb-zavrit").addEventListener("click", zavri);
  lb.querySelector(".lb-predchozi").addEventListener("click", () => ukaz(aktualni - 1));
  lb.querySelector(".lb-dalsi").addEventListener("click", () => ukaz(aktualni + 1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) zavri();
  });
  // ťuknutí na levou / pravou polovinu fotky = předchozí / další
  img.addEventListener("click", (e) => {
    if (odkazy.length < 2) return;
    const r = img.getBoundingClientRect();
    ukaz(aktualni + (e.clientX < r.left + r.width / 2 ? -1 : 1));
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("otevreno")) return;
    if (e.key === "Escape") zavri();
    if (e.key === "ArrowLeft") ukaz(aktualni - 1);
    if (e.key === "ArrowRight") ukaz(aktualni + 1);
  });

  // swipe na mobilu
  let startX = null;
  lb.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) ukaz(aktualni + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
