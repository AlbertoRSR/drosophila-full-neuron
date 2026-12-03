#!/bin/bash
# Relanza (22/11 04:00, banco) las corridas «pob» de H12 que faltan, listadas en banco/h12_pob_faltan.txt («combinación A»),
# con un máximo de 20 turno.sh vivos a la vez (antes se lanzaron 560 de golpe y el servidor no lo aguanta). Misma orden que banco/h12.sh pob.
E=~/jarvis-hud/fly/fusion/ln/equipo; CF=$E/banco/config_corregido.json; R=$E/banco/registros/h12
uno() { n=$1; A=$2; read _ vi ki ka aj P g < <(grep "^$n " $E/banco/h12_combos.txt)
  X=(FVI=$vi FKI=$ki FKA=$ka ADAPT_JSON=$aj); [ "$P" != "-" ] && X+=(SODIOP=$P); [ "$g" != "-" ] && X+=(DMV=$g)
  U0=$([ ${n#*_V11} != $n ] && echo -40 || echo -43)
  $E/banco/turno.sh $E/banco/pob.js CONFIG=$CF CVAR=absoluta PASO=50 UMBRAL=$U0 ANS=$A PARTE=decide "${X[@]}" ETIQUETA=$n > $R/pob_${n}_a$A.log 2>&1; }
export -f uno; export E CF R
xargs -P 20 -L 1 bash -c 'uno "$0" "$1"' < ${1:-$E/banco/h12_pob_faltan.txt}
