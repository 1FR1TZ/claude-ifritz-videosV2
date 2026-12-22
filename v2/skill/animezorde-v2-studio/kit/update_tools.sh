#!/bin/bash
# Traz para um projeto do v2 o motor e as ferramentas atuais do kit, sem tocar no que é do vídeo: story.js, world.js, cartões da história,
# audio.py, roteiro e work/. O new_from.sh já chama este script.
# uso: bash kit/update_tools.sh ~/shorts-v2/<slug>
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"; DST="$1"
[ -d "$DST/web" ] || { echo "uso: update_tools.sh <pasta do projeto>"; exit 1; }
[ -f "$DST/web/figura.js" ] || { echo "$DST é do modelo antigo (v1): o kit do v2 não serve para ele"; exit 1; }
cp "$KIT"/{captions.py,mix.py,timing.py,sheet.py,render.mjs,finish.sh,render_tudo.sh} "$DST"/
mkdir -p "$DST"/{tools,work,out,stills,fonts} && cp "$KIT"/tools/* "$DST"/tools/ && cp "$KIT"/fonts/* "$DST"/fonts/
cp "$KIT"/web/{prova.html,prova.js,efeitos.html,anim.js,fx.js,imagens.js} "$DST"/web/   # folhas e bibliotecas
# motor genérico: o kit é a versão mais nova (as melhorias de cada vídeo voltam para ele no "finalizar"). A versão do projeto, se for
# diferente, fica guardada em web/_antes/. Roupa nova de um vídeo mora no arquivo de cartões dele (Object.assign(E, {...})), não no boneco.js.
mkdir -p "$DST"/web/_antes; trocados=""
for f in toonbase.js boneco.js figura.js engine.js main.js camera.js kit.js; do
  if [ -f "$DST/web/$f" ] && ! cmp -s "$KIT/web/$f" "$DST/web/$f"; then cp "$DST/web/$f" "$DST/web/_antes/$f"; trocados="$trocados $f"; fi
  cp "$KIT/web/$f" "$DST"/web/
done
rmdir "$DST"/web/_antes 2>/dev/null || echo "motor atualizado pelo kit:$trocados (versões anteriores em web/_antes/: confira se havia algo do vídeo que ainda não voltou para o kit)"
echo "ferramentas atualizadas em $DST"
