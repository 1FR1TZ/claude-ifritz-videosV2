#!/bin/bash
# Render completo: dois processos ao mesmo tempo (o ambiente tem 2 núcleos), em pedaços de 160 quadros. Um processo longo acumula memória e cai
# (aconteceu em 24/12/2026, com cenário grande e dois processos de ~3 GB). Um vídeo de 85 s leva de 25 a 50 min, conforme o cenário.
# uso: bash render_tudo.sh            continua de onde parou (não refaz quadro que já existe)
#      bash render_tudo.sh --limpo    apaga frames/ e começa de novo (use sempre que a imagem mudou)
# Rode em segundo plano (nohup … &) e acompanhe com: ls frames | wc -l      (um registro por pedaço em work/render_<primeiro quadro>.log)
[ "$1" = "--limpo" ] && rm -rf frames
[ -d frames/_orig ] && { echo "frames/ já passou pelo dissolve.py: use --limpo para renderizar de novo"; exit 1; }
mkdir -p frames work; rm -f work/render_*.log; find frames -name 'f*.jpg' -size -4k -delete   # quadro cortado no meio de uma queda
N=$(grep -oE "export const N *= *[0-9]+" web/story.js | grep -oE "[0-9]+$"); P=${PEDACO:-160}; T0=$(date +%s); export N P
pedaco() { local a=$1 b=$(($1 + P - 1)) t; [ $b -ge $N ] && b=$((N - 1)); for t in 1 2 3; do RESUME=1 node render.mjs frames "$a-$b" > work/render_$(printf %04d $a).log 2>&1 && return 0; sleep 3; done; return 1; }
export -f pedaco; seq 0 $P $((N - 1)) | xargs -P "${JUNTOS:-2}" -I{} bash -c 'pedaco {}'; r=$?; F=$(ls frames/f*.jpg 2>/dev/null | wc -l)
grep -hE "\[(pageerror|page|erro)\]" work/render_*.log | grep -vE "GPU stall|404" | sort | uniq -c | head
if [ $r -eq 0 ] && [ "$F" -eq "$N" ]; then echo "DONE: $F de $N quadros em $((($(date +%s) - T0) / 60)) min. Agora: python3 tools/saltos.py e bash finish.sh"
else echo "INCOMPLETO: $F de $N quadros. Rode de novo para continuar (registros em work/render_*.log)"; exit 1; fi
