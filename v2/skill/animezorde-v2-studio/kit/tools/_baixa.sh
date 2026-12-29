#!/bin/bash
# prévia pequena e rápida: bash tools/_baixa.sh <pasta> <escala> <primeiro> <último>
D=$1; S=$2; A=$3; B=$4; M=$(( (A+B)/2 )); rm -rf $D; mkdir -p $D
SCALE=$S NOHUD=1 node render.mjs $D "$A-$M" > $D.1.log 2>&1 &
SCALE=$S NOHUD=1 node render.mjs $D "$((M+1))-$B" > $D.2.log 2>&1 & wait; grep -h "DONE\|erro" $D.1.log $D.2.log; ls $D | wc -l
