#!/bin/bash
# Render completo em duas metades ao mesmo tempo (o ambiente tem 2 núcleos): ~1 s por quadro em cada metade, ~20 min para 68 s de vídeo.
# uso: bash render_tudo.sh            continua de onde parou (não refaz quadro que já existe)
#      bash render_tudo.sh --limpo    apaga frames/ e começa de novo (use sempre que a imagem mudou)
# Rode em segundo plano (nohup … &) e acompanhe work/render_a.log e work/render_b.log.
[ "$1" = "--limpo" ] && rm -rf frames
[ -d frames/_orig ] && { echo "frames/ já passou pelo dissolve.py: use --limpo para renderizar de novo"; exit 1; }
mkdir -p frames work; N=$(grep -oE "export const N *= *[0-9]+" web/story.js | grep -oE "[0-9]+$"); M=$((N / 2)); T0=$(date +%s)
RESUME=1 node render.mjs frames "0-$((M - 1))" > work/render_a.log 2>&1 & A=$!
RESUME=1 node render.mjs frames "$M-$((N - 1))" > work/render_b.log 2>&1 & B=$!
wait $A; ra=$?; wait $B; rb=$?; F=$(ls frames/f*.jpg 2>/dev/null | wc -l)
grep -hE "\[(pageerror|page|erro)\]" work/render_a.log work/render_b.log | grep -vE "GPU stall|404" | sort | uniq -c | head
if [ $ra -eq 0 ] && [ $rb -eq 0 ] && [ "$F" -eq "$N" ]; then echo "DONE: $F de $N quadros em $((($(date +%s) - T0) / 60)) min. Agora: python3 tools/dissolve.py"
else echo "INCOMPLETO: $F de $N quadros. Rode de novo para continuar (logs em work/render_a.log e work/render_b.log)"; exit 1; fi
