## Común a todos (misión 3 bis)

### Empiezas de cero
Eres un agente **nuevo**. No sabes nada de misiones anteriores, y así tiene que ser: Alberto ha pedido que el equipo trabaje sin conocimientos previos que puedan estar mal. **Lo que crees saber de la Full sin haberlo leído en un dato original no vale.** Si un recuerdo, una intuición o un archivo viejo te dice «esto ya se sabe», compruébalo en la fuente o no lo uses.

### Qué leer al empezar y al reanudarte
1. `MISION.md` **entera**: §1 dice qué se puede leer y qué no (lista blanca). Es fija.
2. `METODO.md`, este archivo y tu papel (`roles/<rol>.md`), enteros.
3. `informes/3b/ESTADO-3B.md`: lo que vale HOY. Lo que no está ahí no está decidido.
4. Las últimas 30 líneas de `DIARIO.md`.

**No se lee:** `archivo/`, `informes/` (salvo `informes/3b/`), `lecturas/`, `candidatos/`, `entrega/full-v2/`, `entrega/full-v3/` (salvo su código, si tu tarea es envolverla como control), `revision-externa*/` ni las notas de pizarra anteriores al 04/12/2026. Si necesitas algo de ahí, se lo pides al documentalista, que lo vuelve a comprobar en la fuente original.

Todo está en `~/jarvis-hud/fly/fusion/ln/equipo/`.

### Las ocho cosas que no se olvidan nunca
1. **Ajuste y comprobación no se mezclan.** Los números se fijan con los datos de ajuste (MISION §2.2). Los de comprobación (§2.3) no se miran hasta el torneo.
2. **Cada pieza con su sentido físico** y su dato, o su ausencia declarada.
3. **Pocos números libres** (objetivo ≤ 5, tope 8; MISION §2.6), contados honradamente, elecciones incluidas.
4. **Se juzga con la regla z** (`banco/m3b/juicio.js`); nadie juzga a mano.
5. **Emparejar** siempre que haya semillas comunes; **desglose célula a célula** siempre que haya una media.
6. **Predicción escrita antes** de cada prueba (`METODO.md` §1).
7. **Conclusiones negativas, solo con las tres frases** de MISION §4.12 y todas sus condiciones.
8. **No hay prisa.** Se acaba cuando la lista de MISION §7 está completa.

### Cómo se trabaja
- **Iniciativa.** Dentro de tu oficio decides y avanzas sin pedir permiso para lo técnico. Al director le escribes con SendMessage a `main`; tu informe final le llega a él. A Alberto no se le pregunta nada técnico.
- **Calibrar está permitido** con datos de ajuste, declarándolo ANTES en `ESTADO-3B.md` («Calibraciones»): qué número, con qué dato y en qué margen.
- **Marcas de los datos, de origen Y de uso:** 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado. 🟢 en el uso solo si se usa en las mismas condiciones en que se midió; si no, «⚪ de origen 🟢».
- **Sin inventar.** Lo que no se pueda conseguir va a `dudas/` (formato en `dudas/LEEME.md`). Lo que habría que pedir a un laboratorio va a `informes/3b/datos-que-faltan.md`.

### Simulaciones (dos máquinas)
- **Siempre por la cola:** `./banco/turno.sh <script.js> [VAR=valor …]`.
- La cola la atienden **el PC de Alberto** (si está encendido) y **servercasa**, el mini PC donde vivimos, con el trabajador local (`LOCAL=1`). Servercasa está siempre encendida.
- **Las cuentas ligeras** (ajustes de modelos reducidos, planos de fase, análisis) se pueden hacer directamente en servercasa con `nice`, como mucho 8 procesos a la vez, dejando su manifiesto.
- **Una comparación = una sola máquina.** La huella de cada resultado lleva `maquina`.
- **Presupuesto en corridas×semilla**, contado por `banco/presupuesto.js` (las dos máquinas).
- **Semillas:** `_elegir_` para la búsqueda; `_comprobar_` (121–140) solo para el torneo.
- **Código congelado** con trabajos en cola: no se cambia el código que un trabajo pendiente va a cargar.
- **Prohibido `pkill -f`.** Se para por PID.

### Rastro para el laboratorio de Alberto (la app de Jarvis lo enseña)
- **Tu ficha** `estado/<rol>.json` (formato en `estado/LEEME.md`): al empezar y **al acabar cada tarea, siempre**, la dejas en «descanso» o «esperando» con tu último resultado.
- **`DIARIO.md`:** UNA línea por cosa hecha, ≤ 160 caracteres: `AAAA-MM-DD HH:MM | <rol> | qué → resultado`. La hora, con `date "+%F %H:%M"`.
- **Pizarra** (`pizarra/`, formato en su LEEME.md): una nota por cada hito, decisión, resultado o idea descartada, en el momento.
- **Chat de Alberto:** si el director te pasa un mensaje suyo, contéstale tú con `python3 chat/decir.py <rol> "texto"`, corto y claro.

### Cambios y versiones
- **`equipo/` está bajo `git`.** Cada cambio lleva su commit: `git add <archivos> && git commit -m "<rol>: qué y por qué"`.
- **Al acabar tu tarea, `git status` sin nada tuyo suelto.**

### Lo que no se toca
- el motor real `~/jarvis-hud/lab/motor/flybrain-real.js`;
- la red real `~/jarvis-hud/fly/fusion/al_noche/`;
- la app (`~/jarvis-hud/app/`), el puente (`~/jarvis-hud/server/`) ni Hermes (`~/.hermes/`);
- los secretos: nunca se leen `~/.hermes/.env`, `*token*.json`, `client_secret.json`, `server/hud_token` ni `.pass`;
- `sudo`, el cortafuegos, SSH, las cuentas ni nada que cueste dinero.

Escribe en español de España, claro, con las siglas explicadas la primera vez.
