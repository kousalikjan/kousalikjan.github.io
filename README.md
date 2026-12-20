# conejdál

Osobní blog postavený na [Hugo](https://gohugo.io). Po `git push` do větve `main` se sám sestaví a nasadí na GitHub Pages.

## Nový článek

```bash
hugo new clanky/japonsko-2026      # vytvoří content/clanky/japonsko-2026/index.md
```

1. Fotky nakopíruj do složky `content/clanky/japonsko-2026/`.
2. Piš do `index.md`. Náhled spustíš příkazem `hugo server -D` a otevřeš http://localhost:1313. Stránka se při uložení sama obnoví.
3. Až bude článek hotový, změň `draft: true` na `draft: false`. Koncepty se na web nedostanou.
4. Spusť `./scripts/zmensi-fotky.sh`, potom `git add . && git commit -m "Japonsko" && git push`.

### Co se dá psát v článku

| Chci | Napíšu |
|---|---|
| Fotku do textu s popiskem | `![Popisek pod fotkou](fotka.jpg)` |
| Galerii ze všech fotek ve složce | `{{< galerie >}}` |
| Galerii jen z podsložky `galerie/` | `{{< galerie "galerie/*" >}}` |
| Popisek k fotce v galerii | v hlavičce `resources:` → `- src: "galerie/fotka.jpg"` a `title: "Popisek"` (viz ukázkový článek) |
| Obálku článku (velká fotka nahoře + kartička) | v hlavičce `cover: fotka.jpg` |
| Štítky | v hlavičce `stitky: ["Japonsko", "Asie"]` |
| Text na kartičku na úvodu | v hlavičce `popis: "..."` |

Fotky v galerii jsou seřazené podle názvu souboru. Pořadí určíš číslováním, třeba `01-tokio.jpg`, `02-kjóto.jpg`.

Úvodní text o sobě je v `content/_index.md`. Profilovou fotku ulož vedle něj jako `foto.jpg`.

## Fotky

Hugo samo vyrábí náhledy a zmenšené verze pro web. Originály ale zůstávají v gitu, proto je před commitem zmenši skriptem `./scripts/zmensi-fotky.sh` (potřebuje `sudo apt install imagemagick`). Skript taky **odstraní z fotek GPS polohu** a ostatní metadata.

## Statistiky návštěvnosti

1. Zaregistruj se zdarma na https://www.goatcounter.com a zvol si název, např. `mujblog`.
2. V `hugo.toml` nastav `goatcounter = "mujblog"`.
3. Statistiky pak uvidíš na `https://mujblog.goatcounter.com`.

GoatCounter nepoužívá cookies, takže web nepotřebuje cookie lištu.

## Design

Barvy, písmo a šířky se nastavují v proměnných na začátku `assets/css/main.css`.

## Vlastní doména (později)

V repozitáři na GitHubu otevři *Settings → Pages → Custom domain* a zadej doménu. U registrátora domény pak nastav DNS podle [návodu GitHubu](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
