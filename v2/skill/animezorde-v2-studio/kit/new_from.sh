#!/bin/bash
# Cria um projeto novo a partir do último vídeo FINALIZADO do v2 (o "motor vivo"): copia tudo menos quadros, prévias, saídas, entrega,
# work e áudios, preserva os links (node_modules, web/assets) e atualiza as ferramentas do kit. Projeto do modelo antigo é recusado.
# uso: bash kit/new_from.sh ~/shorts-v2/<ultimo_finalizado> ~/shorts-v2/<slug_novo>
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"; SRC="$1"; DST="$2"
[ -d "$SRC/web" ] && [ -n "$DST" ] || { echo "uso: new_from.sh <projeto_finalizado> <projeto_novo>"; exit 1; }
[ -e "$DST" ] && { echo "$DST já existe"; exit 1; }
[ -f "$SRC/web/figura.js" ] && ! grep -qE "\bperson\(" "$SRC"/web/*.js || { echo "$SRC é do modelo antigo (v1). Vídeo do v2 nasce de outro vídeo do v2 ou de: bash $KIT/setup.sh $DST"; exit 1; }
mkdir -p "$DST"
for f in "$SRC"/* "$SRC"/.[!.]*; do
  [ -e "$f" ] || [ -L "$f" ] || continue
  case "$(basename "$f")" in frames*|meia*|previa*|entrega|stills|out|final|work|guardado|baixa|t|t[0-9]*|trecho.txt|voice*|*.wav|*.mp3|*.log|__pycache__|_orig|_antes|web_*) continue;; esac
  cp -a "$f" "$DST"/
done
rm -f "$DST"/web/cruza.js   # o que o tools/cruza.mjs mede é de cada vídeo: herdado, ele mede as coisas do vídeo anterior
bash "$KIT"/update_tools.sh "$DST"
echo "projeto novo: $DST (troque web/story.js, os cenários de web/world.js, os cartões e roupas da história, o audio.py e o roteiro.txt; escreva um web/cruza.js para este vídeo)"
