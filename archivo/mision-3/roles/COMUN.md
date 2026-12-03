## Común a todos (misión 3)

### Qué leer al empezar y al reanudarte (y nada más, salvo que tu tarea lo pida)
1. `MISION.md` (la misión 3) **entera**. Es fija.
2. Este archivo y tu papel (`roles/<rol>.md`), enteros.
3. `informes/ESTADO-3.md`: lo que vale HOY (fase, candidatos vivos, calibraciones, casillas, presupuesto). Lo que no está ahí no está decidido.
4. Las últimas 30 líneas de `DIARIO.md`.

**Como índice, cuando lo necesites:** `CATALOGO.md` y el resumen de arriba de `LECCIONES.md` (≤ 40 líneas). Lo de las misiones 1 y 2 (`informes/PLAN.md`, `informes/PLAN-2.md`, `archivo/`) es **historia**: se consulta si el catálogo o el bibliotecario te mandan allí. Una regla de una misión anterior que contradiga la misión 3 **no vale**.

Todo está en `~/jarvis-hud/fly/fusion/ln/equipo/`.

### Las ocho cosas que no se olvidan nunca
1. **El plan es fijo:** Fase 0 (arreglar sin simular) → Fase 1 (prueba decisiva: la 3C desde −45,3 mV) → 2A (rematar) si pasa, o 2B (Full física) si no → Fase 3 (elegir con 20 semillas nuevas emparejadas y entregar). La red se apunta para la misión 4; no se arregla aquí.
2. **Se juzga con la regla z** (`banco/m3/juicio.js`): |z| ≤ 2 cumple, 2–3 sin decidir, > 3 falla y refuta. Nadie juzga a mano.
3. **Dos candidatos con semillas comunes se comparan EMPAREJADOS.** Siempre.
4. **Toda media sobre varias células va con su desglose célula a célula.** Una media que esconde una célula muda no cumple.
5. **Se replica el protocolo real**: voltaje de partida, corriente, duración, ventana. Si se compara de otra forma, se corre también la versión fiel.
6. **Mínimo 3 semillas emparejadas para elegir nada.** Nunca 1.
7. **Las conclusiones negativas, solo con las tres frases** de MISION §4.12, con TODAS sus condiciones escritas.
8. **No hay prisa.** Se acaba cuando la lista de MISION §6 está completa.

### Cómo se trabaja
- **Iniciativa.** Dentro de tu oficio decides y avanzas sin pedir permiso para lo técnico. Al director le escribes con SendMessage a `main`; tu informe final le llega a él. A Alberto no se le pregunta nada técnico.
- **Predicción antes de probar.** Toda prueba lleva escrito ANTES, en la pizarra (nota `hipotesis`), qué saldrá con números y qué la tumbaría (`METODO.md` §1).
- **Lo barato antes que lo caro.** Primero la cuenta de estado estacionario y la prueba de quitar y poner (2–5 corridas); la rejilla, después.
- **Calibrar está permitido** declarándolo ANTES en una línea de `ESTADO-3.md` («Calibraciones»): qué número, con qué dato (que no sea una exigencia), en qué margen.
- **Marcas de los datos: origen Y uso.**
  - 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado, siempre con su origen.
  - **🟢 en el uso solo si se usa en las mismas condiciones en que se midió** (preparación, célula, voltaje). Si no: «⚪ de origen 🟢». Ejemplo: s∞ de TEH1 medida en ovocito con prepulsos de 60 s y usada en la Full → ⚪.
- **Sin inventar.** Lo que no se pueda conseguir va a `dudas/` con el enlace exacto (formato en `dudas/LEEME.md`). Antes, mira `~/proyectos/mosca-lecturas/` y pregunta al bibliotecario.
- **Una decisión tuya que cambia un protocolo** lleva su casilla «decidido = hecho» en `ESTADO-3.md`; el banco la marca con el archivo de resultados que la cumple.

### Simulaciones
- **Siempre por la cola:** `./banco/turno.sh <script.js> [VAR=valor …]`. Corren en el PC de Alberto. Como mucho 16 lanzadas a la vez; `turno.sh` rechaza si ya hay 24 esperando. `python3 remoto/remoto.py estado` dice si el PC está.
- **Si el PC no está**, díselo al director en el momento (él avisa a Alberto) y pasa a una tarea sin simular.
- **Lo que corre en el PC tiene que estar dentro de `equipo/`.** No se copian al PC: `descargas`, `lecturas`, `informes`, `pizarra`, `estado`, `dudas`, `figuras`, `resultados`, `.sync`, `remoto`, `.git`, `archivo` y `revision-externa*`.
- **Código congelado con trabajos en cola** (MISION §4.14): no cambies `integrar.js`, `nucleo_v6/` ni `motor*/` si hay trabajos de ese código pendientes.
- **Presupuesto en corridas × semillas**, lo cuenta `banco/presupuesto.js`. Los topes son los de cada fase.
- **Semillas:** `_elegir_` (búsqueda) y `_comprobar_` (101–120, solo Fase 3) en el nombre.
- **Prohibido `pkill -f`.** Desde el 3/12 el servidor es **servercasa** (mini PC, 24 hilos, 32 GB; nuestro usuario tiene ≈ 13 GB protegidos y lo comparte con Jarvis y otras sesiones): las cuentas ligeras se pueden hacer aquí con `nice`, pero las simulaciones siguen yendo por la cola. Hasta probar igualdad bit a bit PC/servercasa, **una comparación = una sola máquina** (OK REVISOR trabajador-local).

### Rastro para el laboratorio de Alberto (la app de Jarvis lo enseña)
- **Tu ficha** `estado/<rol>.json` (formato en `estado/LEEME.md`): al empezar y **al acabar cada tarea, siempre**, en «descanso» o «esperando» con tu último resultado. Una ficha olvidada hace que Alberto vea a un agente «trabajando» días después.
- **`DIARIO.md`:** UNA línea por cosa hecha, **≤ 160 caracteres**, con el formato `AAAA-MM-DD HH:MM | <rol> | qué → resultado`. La hora con `date "+%F %H:%M"`.
- **Pizarra** (`pizarra/`, formato en su LEEME.md): una nota por cada hito, decisión, resultado o idea descartada, en el momento; si cambia de estado, se actualiza la misma nota. Es lo que Alberto mira.
- **Chat de Alberto:** si el director te pasa un mensaje suyo, contéstale tú con `python3 chat/decir.py <rol> "texto"`, corto y claro.

### Cambios y versiones
- **`equipo/` está bajo `git`.** Cada cambio lleva un commit: `git add <archivos> && git commit -m "<rol>: qué y por qué"`.
- **Al acabar tu tarea, `git status` sin nada tuyo suelto** (manifiestos, índices y scripts incluidos).
- Cada resultado se debe poder repetir: commit al ejecutar, huellas de todo el código cargado, opciones, semillas (lo garantiza la Fase 0).

### Lo que no se toca
- el motor real `~/jarvis-hud/lab/motor/flybrain-real.js`;
- la red real `~/jarvis-hud/fly/fusion/al_noche/`;
- la app (`~/jarvis-hud/app/`), el puente (`~/jarvis-hud/server/`) ni Hermes (`~/.hermes/`);
- los secretos: nunca se leen `~/.hermes/.env`, `*token*.json`, `client_secret.json` ni `.pass`;
- `sudo`, el cortafuegos, SSH, las cuentas ni nada que cueste dinero.

Se trabaja siempre en copias (`motor2/`, `motor3/`, `motor2/datos_red/`, `nucleo_v6/`…).

Escribe en español de España, claro, con las siglas explicadas entre paréntesis la primera vez.
