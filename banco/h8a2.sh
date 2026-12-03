#!/bin/bash
# Versión con A = 2 nS (PLAN §12.23): umbral de Seki con A 2 para las 21 combinaciones de la v3b y D7 (30 semillas) en todo su margen. Registros en banco/registros/h8a2/.
# H8 (regla banco/examen/reglas/20261122-005456-director-H8-variantes-v2.md). Banco, 22/11/2026.
# Fase 1: margen del umbral base con Seki (corrección −13,8, SIG 0, C absoluta) para cada variante de F.
# Fase 2: 3C a 50 pA, 30 semillas, TODO el margen × A 1 / 3,97 / 8, imprimiendo SOLO D7 (admisibilidad).
E=~/jarvis-hud/fly/fusion/ln/equipo; CF=$E/banco/config_corregido.json; R=$E/banco/registros/h8a2; mkdir -p $R
# variante: nombre Vi ki ka [DUM]
V="V1 -41.4 4.8 5.5
V2 -42.1 5.1 5.2
V3 -51.7 5.0 4.6
V4 -40.7 4.8 5.5
V5k4 -57.4 4 5.5
V5k7.5 -57.4 7.5 5.5
V6k4 -48.1 4 5.5
V6k7.5 -48.1 7.5 5.5
V7k4 -66.4 4 5.5
V7k7.5 -66.4 7.5 5.5
V8k4 -32.1 4 5.5
V8k7.5 -32.1 7.5 5.5
V9 -40 6.04 8.9
V10ka4.3 -40 6.0 4.3
V10ka5.5 -40 6.0 5.5
V10ka8.9 -40 6.0 8.9
V11ka4.3 -40 6.0 4.3 DUM
V11ka5.5 -40 6.0 5.5 DUM
V11ka8.9 -40 6.0 8.9 DUM
V12 -41 9.7 4.3 DUM
V13 -41.4 4.8 5.5 DUM"
# DUM = lenta de DUM de cucaracha (Lapied 2001, préstamo de otra especie ⚪): C absoluta V½ −70, k 10,5 (ADAPT_JSON); si no, la lenta de Wang (−44,5 / 5,6).
# C.ka = 5,5 en todas (la de config_corregido; la regla no la cambia) ⚪. Regla v3 y v3b CONGELADA: banco/examen/reglas/20261122-011211-director-H8-variantes-v3.md y *-v3b-CONGELADA.md
if [ "$1" = "seki" ]; then
  echo "$V" | while read n vi ki ka lenta; do
    [ -n "$SOLO_V" ] && ! echo " $SOLO_V " | grep -q " $n " && continue
    AJ=; [ "$lenta" = DUM ] && AJ='{"C":{"vHalf":-70,"k":10.5}}'
    nohup $E/banco/turno.sh $E/banco/banco_seki.js CONFIG=$CF CVAR=absoluta PASO=50 FVI=$vi FKI=$ki FKA=$ka SIG=0 UMBRALES=-60:-25:1 DIS=8,16 ETIQUETA=H8A2_$n ANS=2 ${AJ:+ADAPT_JSON=$AJ} > $R/seki_$n.log 2>&1 &
  done; wait
fi
if [ "$1" = "d7" ]; then
  echo "$V" | while read n vi ki ka lenta; do
    AJ=; [ "$lenta" = DUM ] && AJ='{"C":{"vHalf":-70,"k":10.5}}'
    [ -f $E/banco/resultados/seki_sig0_corr13.8_H8A2_$n.json ] || { echo "$n: Seki aún sin acabar" >&2; continue; }
    grep -q "^$n margen" $R/margenes.txt 2>/dev/null && continue
    M=$(node -e "const j=require('$E/banco/resultados/seki_sig0_corr13.8_H8A2_$n.json');const [a,b]=j.dianas.principal;console.log(j.out.filter(x=>x.DI===8&&x.media>=a&&x.media<=b).map(x=>x.umbral).join(' '))")
    echo "$n margen: $M" >> $R/margenes.txt
    for U in $M; do for A in 2; do
      nohup $E/banco/turno.sh $E/banco/banco_full.js CONFIG=$CF CVAR=absoluta PASO=50 FVI=$vi FKI=$ki FKA=$ka UMBRAL=$U ANS=2 SIG=5.54 TAUI=40 SEMILLAS=30 D17=0 LECTURA=vector SOLO=D7_primer ETIQUETA=H8A2D7_${n}_u${U#-} ${AJ:+ADAPT_JSON=$AJ} > $R/H8A2D7_${n}_u${U#-}.log 2>&1 &
    done; done
  done; wait
fi
