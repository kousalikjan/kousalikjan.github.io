---
title: "Ukázkový článek"
date: 2026-11-21
popis: "Krátké shrnutí, které se ukáže na kartičce na úvodní stránce."
cover: obalka.jpg
stitky: ["ukázka"]
# Popisky fotek v galerii (ukážou se po rozkliknutí fotky)
resources:
  - src: "galerie/01-rano.jpg"
    title: "Ráno v mlze"
---

Tohle je ukázkový článek, na kterém je vidět, jak všechno funguje. Až napíšeš první vlastní, tuhle složku klidně smaž.

Text se píše normálně, odstavce odděluješ prázdným řádkem. **Tučně**, *kurzívou*, [odkaz](https://cs.wikipedia.org).

## Nadpis sekce

Fotku do textu vložíš takhle – text v hranatých závorkách se zobrazí jako popisek:

![Cestou na vyhlídku](cesta.jpg)

> Citát nebo poznámka z deníku vypadá takhle.

---

## Galerie

Na konec (nebo kamkoli do textu) dáš galerii. Tahle ukazuje fotky z podsložky `galerie/`:

{{< galerie "galerie/*" >}}

Klikni na fotku a listuj šipkami (na mobilu swipem).
