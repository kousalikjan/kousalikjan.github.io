#!/usr/bin/env bash
# Zmenší fotky v content/ na max. 2500 px, otočí je podle EXIFu a odstraní
# metadata (včetně GPS polohy!). Spusť před commitem:  ./scripts/zmensi-fotky.sh
# Potřebuje ImageMagick:  sudo apt install imagemagick
set -euo pipefail
cd "$(dirname "$0")/.."

if ! command -v mogrify >/dev/null; then
  echo "Chybí ImageMagick – nainstaluj: sudo apt install imagemagick" >&2
  exit 1
fi

# Fotky z iPhonu (HEIC) převede na JPG
find content -type f \( -iname '*.heic' -o -iname '*.heif' \) -print0 |
  while IFS= read -r -d '' f; do
    echo "převádím $f"
    convert "$f" -auto-orient -strip -resize '2500x2500>' -quality 85 "${f%.*}.jpg" && rm "$f"
  done

# Zmenší jen fotky, které jsou větší než 2500 px nebo ještě mají metadata
find content -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) -print0 |
  while IFS= read -r -d '' f; do
    rozmery=$(identify -format '%w %h' "$f[0]")
    exif=$(identify -format '%[EXIF:*]' "$f[0]" 2>/dev/null || true)
    read -r w h <<<"$rozmery"
    if (( w > 2500 || h > 2500 )) || [[ -n "$exif" ]]; then
      echo "upravuji $f (${w}×${h})"
      mogrify -auto-orient -strip -resize '2500x2500>' -quality 85 "$f"
    fi
  done

echo "Hotovo."
