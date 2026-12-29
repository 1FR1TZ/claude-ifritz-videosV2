#!/bin/bash
# Cria um projeto de vídeo do ANIMEZORDE V2. Ele já nasce com o VÍDEO APROVADO COMO MODELO montado (22/12/2026), pronto para renderizar:
# serve para ver o padrão funcionando e como ponto de partida do vídeo novo.
# uso: bash kit/setup.sh ~/shorts-v2/<slug> [pasta_dos_kits_kenney]
#   kits Kenney:  v2/assets/kenney do repositório, ou ~/shorts-v2/assets; sem eles, vão os modelos usados nos vídeos já feitos
#   fontes (no kit, todas OFL): Libre Franklin Black (legenda), Anton e Poppins Bold (capas), Potta One (placa pintada a pincel)
# Precisa de: Node 22+, Python 3 (numpy, scipy, soundfile, pillow, opencv-python), ffmpeg com libass, Playwright e Chrome/Chromium.
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"
DST="$1"; [ -z "$DST" ] && { echo "uso: setup.sh <pasta_do_projeto> [kits_kenney]"; exit 1; }
[ -e "$DST/web" ] && { echo "$DST já tem um projeto"; exit 1; }
V2="$(cd "$KIT/../../.." && pwd)"   # no repositório, esta skill mora em v2/skill/animezorde-v2-studio/
ASSETS="${2:-$V2/assets/kenney}"; [ -d "$ASSETS" ] || ASSETS="$HOME/shorts-v2/assets"
mkdir -p "$DST"/{work,frames,stills,out,final,fonts}; DST="$(cd "$DST" && pwd)"
cp -r "$KIT"/web "$KIT"/tools "$KIT"/vozes "$DST"/
cp "$KIT"/*.py "$KIT"/*.mjs "$KIT"/finish.sh "$KIT"/render_tudo.sh "$DST"/
cp "$KIT"/fonts/* "$DST"/fonts/
mkdir -p "$HOME"/shorts-v2/_cenas && cp -n "$KIT"/cenas/*.npz "$HOME"/shorts-v2/_cenas/ 2>/dev/null || true   # planos dos vídeos já finalizados (dup_scenes.py)
mkdir -p "$DST"/web/fontes && cp "$KIT"/fonts/{Poppins-Bold.ttf,Anton-Regular.ttf,PottaOne.woff2} "$DST"/web/fontes/   # texto desenhado nas telas de celular (web/telas.js) e nas placas
cp "$KIT"/RODADAS_modelo.md "$DST"/work/RODADAS.md
if [ -d "$ASSETS/kenney-nature" ]; then ln -sfn "$(cd "$ASSETS" && pwd)" "$DST"/web/assets
else mkdir -p "$DST"/web/assets && tar xzf "$KIT"/assets-min.tar.gz -C "$DST"/web/assets; echo "aviso: kits Kenney completos não encontrados; o projeto ficou só com os modelos usados nos vídeos já feitos"; fi
# dados do vídeo aprovado: roteiro, voz-guia, tempos e quebras de legenda
cp "$KIT"/exemplo/roteiro.txt "$DST"/roteiro.txt; cp "$KIT"/exemplo/{voz,phrases,legenda_fixa}.json "$DST"/work/
ffmpeg -y -v error -i "$KIT"/exemplo/voz_guia.ogg -ac 1 -ar 48000 "$DST"/voice.wav
cd "$DST"
# Playwright: aproveita a instalação de um projeto anterior ou a global; senão, npm
tem() { node --input-type=module -e "import 'playwright'" 2>/dev/null; }
if ! tem; then for nm in "$HOME"/shorts-v2/*/node_modules "$(npm root -g 2>/dev/null)"; do
  if [ -d "$nm/playwright" ] && [ "$(readlink -f "$nm")" != "$DST/node_modules" ]; then ln -sfn "$(readlink -f "$nm")" node_modules; break; fi; done; fi
if ! tem; then rm -f node_modules; npm i -s playwright >/dev/null 2>&1 || true; tem || echo "instale o Playwright: npm i playwright && npx playwright install chromium"; fi
python3 -c "import numpy, scipy, soundfile, PIL, cv2" 2>/dev/null || echo "instale: pip install --break-system-packages numpy scipy soundfile pillow opencv-python"
echo "projeto pronto: $DST"
echo "Ele já é o vídeo aprovado como modelo. Conferir o visual: SCALE=0.5 node render.mjs stills/ver \"30,700,1010\" && python3 sheet.py stills/ver stills/ver.jpg"
echo "Vídeo novo: troque web/story.js, web/world.js, web/arroz.js (cartões da história), audio.py e roteiro.txt, e apague work/voz.json, work/phrases.json e work/legenda_fixa.json."
