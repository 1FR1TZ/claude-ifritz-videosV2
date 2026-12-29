#!/bin/bash
# refaz só alguns quadros de uma pasta já renderizada: bash tools/_troca.sh <pasta> <escala> "a-b" "c-d"  (dois trechos ao mesmo tempo)
D=$1; S=$2; rm -rf $D.n1 $D.n2; SCALE=$S NOHUD=1 node render.mjs $D.n1 "$3" > $D.1.log 2>&1 &
D=$1; S=$2; [ -n "$4" ] && SCALE=$S NOHUD=1 node render.mjs $D.n2 "$4" > $D.2.log 2>&1 & wait; grep -h "DONE\|erro" $1.1.log $1.2.log; cp $1.n1/f*.jpg $1/; [ -d $1.n2 ] && cp $1.n2/f*.jpg $1/; rm -rf $1.n1 $1.n2; ls $1 | wc -l
