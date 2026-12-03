#!/bin/bash
# Turno del banco. Uso: turno.sh <script.js> [VAR=valor ...]
# 1) Si el PC de Alberto está conectado (app de Jarvis abierta), la simulación se hace ALLÍ (mucho más rápido y varias a la vez):
#    se puede lanzar varias turno.sh en paralelo. Los archivos que el script escriba en equipo/banco/ vuelven solos al servidor.
# 2) Si no lo está, SE ESPERA a que vuelva, sin límite (decisión de Alberto, 22/11: «si pierdo la conexión, que esperen a mi ordenador»).
# REMOTO=0 fuerza el servidor: SOLO para scripts ligeros (< 1 min, sin simular la neurona), una a la vez.
# LÍMITE: como mucho 24 trabajos esperando al PC a la vez (cada espera es un proceso en un servidor de 1,8 GB): lanzar en tandas de ≤ 16.
# Si el PC desaparece, se le espera 15 min antes de pasar al servidor (antes eran 3 min y 191 trabajos a la vez llenaron la memoria el 22/11).
S="$1"; shift
if [ "${REMOTO:-1}" != "0" ]; then
  python3 ~/jarvis-hud/fly/fusion/ln/equipo/remoto/remoto.py correr "$S" "$@"; c=$?
  [ $c -ne 75 ] && exit $c
fi
L=~/jarvis-hud/fly/fusion/ln/equipo/banco/.cerrojo; ENVS=(); for kv in "$@"; do ENVS+=(-E "$kv"); done
# Manifiesto de la corrida en el servidor (técnico, 26/11, misión 2): banco/manifiestos/<id>.json (commit, script, parámetros…)
MF=~/jarvis-hud/fly/fusion/ln/equipo/banco/manifiesto.py; ID=$(python3 "$MF" id); ENVS+=(-E "CORRIDA=$ID")
python3 "$MF" antes "$ID" "$S" "$@" "CORRIDA=$ID" || echo "[turno] aviso: manifiesto no escrito" >&2
SAL=$(mktemp); T0=$(date +%s)
flock "$L" systemd-run --user --wait --pipe -q "${ENVS[@]}" -p MemoryMax=750M -p MemorySwapMax=0 -p Nice=19 -p OOMScoreAdjust=1000 ~/.local/opt/node/bin/node "$(readlink -f "$S")" | tee "$SAL"
c=${PIPESTATUS[0]}
python3 "$MF" despues "$ID" "$c" "$(( $(date +%s) - T0 ))" "$SAL" || echo "[turno] aviso: manifiesto no completado" >&2
rm -f "$SAL"; exit $c
