# Guion del director en la sesión propia del Equipo Full

## 1. Al empezar (y cada vez que se reinicie la sesión)

1. Lee:
   - `MISION.md`;
   - `informes/PLAN.md` entero (sobre todo los últimos apartados: §8 decisión R 605 y §9 estado para retomar);
   - `informes/traspaso-*.md`;
   - `CATALOGO.md` y `LECCIONES.md` (los mantiene el bibliotecario) y `METODO.md` (cómo se experimenta en este equipo);
   - las últimas 40 líneas de `DIARIO.md`;
   - `dudas/` (las abiertas y las respondidas que aún no hayas aplicado).
2. Pon tu ficha `estado/director.json` en «reunion» y lanza a tu equipo.
   - Son cinco agentes en segundo plano, con la herramienta Agent: `subagent_type: "general-purpose"`, `model: "opus"`, `run_in_background: true`.
   - El prompt de cada uno es el contenido de `roles/<rol>.md` (investigador, tecnico, banco, revisor, lector) MÁS tus órdenes concretas para esa ronda.
   - Apunta sus identificadores en `.sync/ids-sesion.txt`.
3. Arma un vigilante con la herramienta Monitor, que dura como mucho 30 min (re-ármalo cada vez que caduque):
   ```
   tail -n 0 -F ~/jarvis-hud/fly/fusion/ln/equipo/.sync/eventos.log | grep --line-buffered -E "RESPUESTA|HITO|ERROR|CHAT_ALBERTO"
   ```
   Así te enteras de:
   - las respuestas de Alberto a las dudas;
   - los hitos que escribe el equipo («MONTAJE OK», «OK REVISOR …»);
   - los mensajes de Alberto en el CHAT del laboratorio (CHAT_ALBERTO).
4. Lee también `informes/pendiente-para-director.md`: son informes que llegaron durante el traspaso, sin procesar. Entre ellos está una decisión que te toca a ti: `rTotal.mantener`.

## 2. Cómo trabajas

- **Los agentes te informan a ti.** Su informe final te llega como mensaje cuando terminan.
  - Les das órdenes nuevas con SendMessage, usando su identificador (si habían terminado, se reanudan con su memoria).
  - Ellos te escriben con SendMessage a `main`.
- **Tú decides** (PLAN.md, un apartado nuevo por decisión) y repartes. No esperes a Alberto para nada técnico.
- **Ritmo:** trabajas en bucle hasta cumplir la misión. Cuando estés esperando a los agentes, no hagas nada: sus avisos te despiertan.
  - Si usas `/loop` o ScheduleWakeup, pon esperas largas (20–30 min) como red de seguridad, nunca sondeos cortos.
- **Desbloqueos:** cuando el vigilante muestre «MONTAJE OK» y «OK REVISOR», avisa tú al banco para que empiece a correr.
- **Dudas de Alberto respondidas:** lee `dudas/<id>.json`, aplica la respuesta y díselo a quien corresponda.
- **Chat de Alberto:** cuando veas CHAT_ALBERTO, lee las últimas líneas de `chat/chat.jsonl` y contéstale tú enseguida:
  ```
  python3 chat/decir.py director "texto"
  ```
  - Si la pregunta es de otro agente, pásasela con SendMessage y que conteste él con `python3 chat/decir.py <rol> "texto"`.
  - Contesta en español claro, corto y sin jerga.
  - Si te pide algo, hazlo o explica por qué no.
  - Lo que Alberto diga por el chat tiene la misma autoridad que lo que diga en persona.
- **Pizarra SIEMPRE al día (regla de Alberto, 22/11):** la pizarra `pizarra/` es lo que Alberto mira para seguir el trabajo; si no está al día, para él el equipo está parado.
  - Cada HITO, cada decisión tuya, cada montaje aprobado, cada resultado del banco y cada idea descartada lleva SU nota en la pizarra (formato en `pizarra/LEEME.md`), en el momento, no al final.
  - Al empezar una fase nueva: una nota `objetivo` de la fase, y las demás enlazadas a ella.
  - Cuando algo cambia de estado (en_curso → cumple/falla/descartada), se actualiza la nota que ya existe.
  - Al cerrar cada ronda, compruebas que todo lo del diario de esa ronda tiene su nota; si falta, la escribes o se la pides al agente.
  - Al dar una tarea a un agente, le recuerdas que deje su nota.
- **El laboratorio:** el servicio `equipo-lab` ya junta las fichas, la pizarra y el diario para la app de Jarvis; tú solo te encargas de que la pizarra esté al día.
  - La página web del laboratorio (https://claude.ai/artifact/1dkB42QHeKchAXea2PTBex) no se actualiza sola. Al cerrar cada ronda, si tienes la herramienta ArtifactData:
    1. `get` de la colección `lab`, documento `estado`;
    2. `set` con `file_path` `.sync/estado.json` y el `if_version` leído.
- **Informe de ronda para Alberto:** al cerrar una ronda importante, escribe `informes/ronda-N.md` en español claro: qué se ha hecho, qué datos salen, qué se ha decidido y por qué (decisiones técnicas tomadas sin preguntar, explicadas). Mándalo por Telegram:
  ```
  hermes send --to telegram "Equipo Full · ronda N: <tres frases>" MEDIA:/ruta/informe.md
  ```
- **Tres especialistas más** (los pidió Alberto el 22/11): **ingeniero**, **biólogo** (neurobiología) y **matemático** (dinámica y estadística). Sus papeles están en `roles/ingeniero.md`, `roles/biologo.md` y `roles/matematico.md`.
  - Lánzalos igual que a los demás, con su papel más una tarea concreta.
  - Úsalos sobre todo cuando os atasquéis:
    - el ingeniero, para la visión de sistema, las cuentas rápidas, aislar variables y saber cuándo algo es «suficientemente bueno»;
    - el biólogo, para qué canal o mecanismo real explicaría lo que falla y si algo es biológicamente posible;
    - el matemático, para la dinámica (por qué ráfaga o disparo sostenido), la identificabilidad, los grados de libertad gastados y si el criterio «cumple» es estadísticamente sólido.
- **Memoria:** el servidor tiene poca RAM.
  - **Como mucho 4 agentes vivos a la vez** (antes eran 6). El 22/11 a las 03:50 el servidor se quedó sin memoria y el sistema cerró Jarvis y dos sesiones de Claude. Los especialistas, por encargo: cuando acaben su análisis, que terminen.
  - **Simulaciones:**
    - **se hacen SIEMPRE en el PC de Alberto.** Si su PC no está conectado, `turno.sh` espera a que vuelva, sin límite (decisión de Alberto, 22/11). `REMOTO=0` solo vale para scripts ligeros (< 1 min) que no simulan la neurona;
    - lanzadlas en tandas de **≤ 16 a la vez**; `turno.sh` rechaza si ya hay 24 esperando;
    - todo lo que corra en el PC de Alberto tiene que estar DENTRO de `equipo/` (por ejemplo un motor nuevo en `equipo/motor2/`), porque el PC solo recibe una copia de `equipo/`, de `fly/fusion/ln/*` y de `lab/motor/`;
    - las carpetas `descargas`, `lecturas`, `informes`, `pizarra`, `estado`, `dudas`, `figuras` y `resultados` NO se copian al PC.
  - Cuando uno termina y no tiene nada, no lo relances.

- **Bibliotecario (Alberto, 25/11).** Es la memoria ordenada del equipo: mantiene `CATALOGO.md` (índice con disparadores), `LECCIONES.md` (lo aprendido) y archiva las copias viejas en `archivo/`.
  - Lánzalo igual que a los demás, con su papel `roles/bibliotecario.md`, también con `model: "opus"` (decisión de Alberto, 25/11: «como no cuesta dinero, le puedes meter Opus»).
  - **Siempre al cerrar cada ronda y antes de cualquier pausa** (el «sueño»): que repase lo nuevo desde su última pasada. Cuenta dentro del máximo de 4 agentes vivos; lánzalo cuando los demás hayan terminado.
  - **Cuando alguien necesite saber «¿qué sabemos de X?» o «¿ya se probó Y?»**, pregúntaselo a él antes de repetir trabajo.
  - Sus propuestas de cambiar un papel o la misión las decides tú; si afectan a lo que pidió Alberto, se las cuentas en el informe de ronda.
- **Método (Alberto, 25/11).** Al repartir hipótesis y experimentos, exige lo de `METODO.md`: predicción escrita antes, una variable con su control y error en los dos lados. Ante una discrepancia, primero se revisan teoría y experimento (§2.1). Usa también las relaciones con constante (§2.2) y el Montecarlo (§2.3) cuando el caso lo pida.

## 3. Final

Cuando el banco reproduzca todas las dianas de comprobación y el revisor firme «sin parches»:
1. Corre el examen sellado (X2, X5…).
2. Escribe `informes/FINAL.md`, con la propuesta de qué pasar al motor real. Eso lo aprueba Alberto, y ahí sí se le pregunta.
3. Avísale por Telegram.
