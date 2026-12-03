# Cómo se guardan los cambios con git (misión 2)

`equipo/` está bajo git desde el 26/11/2026 (primer commit `96febe0`, «estado al empezar la misión 2»).
**Ya no se hacen copias `.bak` dentro de `equipo/`**: git guarda cada versión.

## Hacer un commit (uno por cambio)

```bash
cd ~/jarvis-hud/fly/fusion/ln/equipo
git add <archivos que has cambiado>          # nunca «git add -A» a ciegas: mira antes «git status»
git commit -F - <<'MSG'
<rol>: qué has cambiado y por qué

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_012pDLckd1P2DzYcLVrfSWKv
MSG
```

- La primera línea empieza por tu rol (`banco:`, `tecnico:`…) y dice QUÉ y POR QUÉ en ≤ 72 caracteres.
- El pie (las dos últimas líneas) va SIEMPRE, tal cual.
- Autor ya configurado en el repo (sin `--global`): «Equipo Full» <equipo-full@localhost>. No pongas el correo de Alberto.
- Si dos agentes commitean a la vez y git dice `index.lock`, espera unos segundos y repite (no borres el lock si hay otro git vivo).

## Consultas útiles

- `git status` · qué está cambiado y sin guardar.
- `git log --oneline -20` · últimos commits.
- `git diff <archivo>` · qué ha cambiado.
- `git show <hash>:<ruta>` · ver una versión antigua (en vez de buscar un `.bak`).
- `git rev-parse --short HEAD` · el commit actual (lo guarda el manifiesto de cada corrida).

## Lo que NO entra en git (`.gitignore`)

`banco/resultados/` (enorme: cada resultado se identifica por su manifiesto `*.manifiesto.json`),
`descargas/`, `.sync/`, `remoto/cola|en_curso|hechos/`, `archivo/copias/`, `*.bak-*`, `__pycache__/`, `.claude/`.
Nada de secretos. Archivos > 20 MB: no se añaden (ponlos en `.gitignore`).

## No se hace

- `git push` (no hay remoto), `git reset --hard`, `git clean`, reescribir la historia ni `--force`.

## Manifiesto de cada corrida (desde el 26/11, técnico)

Cada `banco/turno.sh` (en el PC o con `REMOTO=0` en el servidor) deja `banco/manifiestos/<id>.json` con: commit de git y
archivos sin commitear, script (ruta, sha256 y su texto si no coincide con el commit), todos los parámetros (`VAR=valor`),
semillas, corriente y duración del escalón (si se pasan por variable), hora, segundos, equipo, código de salida y archivos
devueltos. `banco/manifiestos/indice.jsonl`: una línea por corrida (id → archivos escritos). Si una corrida pisa un archivo
de otra, sale un aviso «SOBRESCRIBE».
- Cada script recibe `CORRIDA=<id>`: úsalo en el nombre de salida (`x4_${CAND}_s${SEMILLA}_${CORRIDA}.json`) para que sea único.
- Si el script usa valores por defecto, que los declare con una línea en stdout:
  `MANIFIESTO {"semillas":[...],"corriente_pA":50,"duracion_escalon_s":3}` (se guarda en «declarado»).
- Para repetir una corrida: `git show <commit>:<script>` (o el «texto» del manifiesto) + los mismos parámetros.
