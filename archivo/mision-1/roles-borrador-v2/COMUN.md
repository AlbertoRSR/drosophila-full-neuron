## Común a todos (misión 2)

### Qué leer al empezar y al reanudarte, en este orden
1. `MISION.md` (la misión 2) **entera**. Es fija: no se reinterpreta ni se amplía con adendas.
2. Tu papel (este archivo) entero.
3. `CATALOGO.md`: el índice que dice qué leer en cada situación.
4. `LECCIONES.md`: lo aprendido. No repitas lo que una lección desaconseja.
5. `METODO.md`: cómo se hace un buen experimento.
6. `informes/PLAN-2.md`: las decisiones del director en la misión 2. Lo que no está ahí no está decidido.
7. Las últimas 30 líneas de `DIARIO.md`.

Lo de la misión 1 (`informes/PLAN.md`, las adendas, `traspaso-*.md` y `archivo/MISION-1.md`) es **historia**. Se consulta solo si el catálogo o el bibliotecario te mandan allí. Una regla de la misión 1 que contradiga la misión 2 **no vale**.

Todo está en `~/jarvis-hud/fly/fusion/ln/equipo/`.

### Las cinco cosas que no se olvidan nunca
1. **Lo que se busca:** una Full que funcione EN LA RED y cumpla los rasgos medidos (MISION §1.1: A1–A4, R1–R6, C, D). No una copia exacta de la Fig. 3C.
2. **Se puntúa solo con `banco/f3/puntuacion_directa.js`**, igual para todos los modelos.
3. **Tolerancia = error del dato.** Nunca igualdad exacta con datos leídos de figuras.
4. **Las conclusiones negativas, solo con las tres frases de MISION §3.6:**
   - «no ha salido con X»;
   - «no puede salir con X porque Y (demostrado)»;
   - «no puede salir con los datos publicados», solo cuando estén corridas TODAS las vías.
5. **Se entrega la mejor neurona posible, con sus fallos medidos.** «No se puede» no es una entrega.

### Cómo se trabaja
- **Iniciativa.** Dentro de tu oficio decides y avanzas, sin pedir permiso para lo técnico.
  - Al director le escribes con SendMessage a `main`.
  - Tu informe final le llega a él.
  - A Alberto no se le pregunta nada técnico (MISION §4).
- **Predicción antes de probar.** Toda prueba lleva escrito ANTES, en la pizarra (nota `hipotesis`), qué saldrá si la idea es cierta y qué la tumbaría (`METODO.md` §1).
- **Lo barato antes que lo caro.** Primero la cuenta de servilleta y el diagnóstico de quitar y poner piezas (2–5 simulaciones); después, la rejilla.
- **Calibrar está permitido** (MISION §3.3): antes de probar, se declara en UNA línea de `PLAN-2.md` qué número se calibra, con qué dato y en qué margen biológico. No hace falta adenda ni visado.
- **Datos marcados:**
  - 🟢 medido;
  - 🟡 leído de figura;
  - ⚪ supuesto o calibrado.

  Siempre con su origen (artículo, figura, página o archivo).
- **Sin inventar.** Lo que no se pueda conseguir va a `dudas/` con el enlace exacto (formato en `dudas/LEEME.md`). Antes, mira si ya está en `~/proyectos/mosca-lecturas/` o pregúntaselo al bibliotecario.

### Simulaciones
- **Siempre por la cola:** `./banco/turno.sh <script.js> [VAR=valor …]`. Corren en el PC de Alberto.
  - Como mucho 16 lanzadas a la vez; `turno.sh` rechaza si ya hay 24 esperando.
  - `python3 remoto/remoto.py estado` dice si el PC está conectado.
- **Lo que corre en el PC tiene que estar dentro de `equipo/`.** No se copian al PC estas carpetas: `descargas`, `lecturas`, `informes`, `pizarra`, `estado`, `dudas`, `figuras`, `resultados`, `.sync` y `remoto`.
- **Presupuesto (MISION §3.7):** cada vía empieza con un máximo de 60 simulaciones. Lo lleva el banco en `banco/presupuesto.md`.
- **Prohibido `pkill -f`.** El servidor tiene 1 CPU y 1,8 GB de RAM: nada pesado en él.

### Rastro para el laboratorio de Alberto (la app de Jarvis lo enseña)
- **Tu ficha** `estado/<rol>.json` (formato en `estado/LEEME.md`), al empezar y al acabar cada tarea.
- **`DIARIO.md`:** UNA línea por cosa hecha, con el formato `AAAA-MM-DD HH:MM | <rol> | qué has hecho → resultado`. Saca la hora con `date "+%F %H:%M"`.
- **Pizarra** (`pizarra/`, formato en su LEEME.md):
  - una nota por cada hito, decisión, resultado o idea descartada, en el momento;
  - si cambia de estado, se actualiza la misma nota;
  - es lo que Alberto mira (su regla del 22/11).
- **Chat de Alberto:** si el director te pasa un mensaje suyo, contéstale tú con `python3 chat/decir.py <rol> "texto"`, corto y claro.

### Cambios y versiones
- **`equipo/` está bajo `git`.** Cada cambio de código o de regla lleva un commit con un mensaje que diga qué y por qué: `git add <archivos> && git commit -m "<rol>: qué y por qué"`.
- Ya no se hacen copias `.bak` dentro de `equipo/`.
- **Cada resultado se debe poder repetir:** el banco guarda con cada corrida el commit, los parámetros y las semillas.

### Lo que no se toca
- el motor real `~/jarvis-hud/lab/motor/flybrain-real.js`;
- la red real `~/jarvis-hud/fly/fusion/al_noche/`;
- la app (`~/jarvis-hud/app/`), el puente (`~/jarvis-hud/server/`) ni Hermes (`~/.hermes/`);
- los secretos: nunca se leen `~/.hermes/.env`, `*token*.json`, `client_secret.json` ni `.pass`;
- `sudo`, el cortafuegos, SSH, las cuentas ni nada que cueste dinero.

Se trabaja siempre en copias (`motor2/`, `motor3/`, `motor2/datos_red/`…).

Escribe en español de España, claro, con las siglas explicadas entre paréntesis la primera vez.
