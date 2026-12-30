# Osobní stránka - blog
- Chtěl bych vlastní stránku, kam si budu moct psát poznámky a články z mého cestování
- Psát chci asi v markdownu, ale nechám si poradit
- Hostovat budu poté chtít někde zdarma, třeba Gitlab Pages nebo tak
- Určitě budu chtít mít funkci galerie u těch článků
- Bylo by fajn nějaký lehký monitoring, ať vím, jestli na tu stránku vůbec někdo chodí
- Lehký, příjemný, světlý design a font, ať se to dobře čte a je to příjemné
- Upravovat a psát můžu klidně potom na noťasu přímo tady a jen dát commit a push, budu chtít pipeline na automaticky build při pushi.
## Technická rozhodnutí
- Hugo (extended, verze shodná s `.github/workflows/web.yml`), vlastní šablona přímo v `layouts/` (nová struktura: `_partials`, `_shortcodes`, `_markup`), žádné téma
- Název webu „conejdál“, doména `conejdal.cz` (DNS u Wedosu: A/AAAA na GitHub Pages, `www` CNAME na `kousalikjan.github.io`, ověřená na GitHubu, Enforce HTTPS)
- Hosting: GitHub Pages přes GitHub Actions (push na `main`), baseURL se nastavuje při buildu
- Články = page bundles v `content/clanky/<nazev>/index.md` + fotky vedle; galerie shortcode `galerie`, lightbox ve vanilla JS
- Taxonomie jen štítky (`stitky`), jen čeština
- Statistiky: GoatCounter (`params.goatcounter` v hugo.toml), písmo Literata přes Bunny Fonts
- Odběr: formulář v patičce (`_partials/odber.html`, `assets/js/odber.js`), e-maily do Google Tabulky přes Apps Script (`params.skript`, kód v `scripts/apps-script.gs`), rozesílání ručně přes Resend Broadcasts z conejdal.cz (v DNS jsou kvůli Resendu záznamy `send`, `resend._domainkey` a `_dmarc` – nemazat)
- Komentáře: pod článkem (`_partials/komentare.html`, `assets/js/komentare.js`), list „Komentáře“ ve stejné tabulce přes stejný Apps Script; zveřejní se hned, mazání = smazat řádek, odpověď = sloupec „Moje odpověď“ (1 úroveň, jméno z `params.autor`); bez e-mailu; vypnutí v článku `komentare: false`
- Design: maximálně jednoduchý, bez složitých menu; žádná kurzíva ani efektní animace v UI
- Patička: jen formulář k odběru (bez copyrightu); na článcích jen jedna oddělovací čára
- Favicon: palma z Lucide (ISC) ve `static/favicon.svg` + `static/apple-touch-icon.png`
## Pravidla práce
- Nikdy necommitovat ani nepushovat bez výslovného pokynu
- Před každým commitem/pushem spustit `./scripts/zmensi-fotky.sh` (ImageMagick z Homebrew) a zkontrolovat `git status`
- Rozpracované články (`draft: true`, necommitnuté složky v `content/clanky/`) do commitu nepřidávat, pokud o to výslovně neřekne
