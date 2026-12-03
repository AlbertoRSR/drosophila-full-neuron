# Potencia del examen sellado (X2 y R1) con el motor de la fase 1 — regla del banco, escrita ANTES de medir

*Banco, 22/11/2026. Encargo del director (revisión 33, recomendación R4). Este archivo NO lleva cifras del examen: las cifras están solo en las fichas X2/R1 y en el evaluador `banco/examen/potencia_eval.py`, que no sale de `banco/examen/`.*

**Qué se prueba:** si los bloques X2 y R1 del examen, aplicados con el procedimiento del §5.5 (borrador de la regla de la fase 2) y con las concreciones de abajo, SUSPENDEN el motor de la fase 1. Si lo suspenden: «tiene potencia». Si lo aprueban: «no tiene potencia». Se informa solo eso, por bloque.

**Modelo de referencia:** motor de la fase 1 `motor/flybrain-real.js` (sha256 1dbde731…), caso de referencia V1 (el mismo `REF_V1` de H12/H13): `config_corregido.json`, C absoluta, F Vi −41,4 / k 4,8, umbral −43 (su único umbral admisible), sin NaP. Mezcla con pesos iguales: A {2; 3} nS × {40; 50; 60} pA (la célula de cada escalón de la 3C: R pasiva y sello del motor; ruido OU de D6 a ese escalón, 4,43 / 5,54 / 6,69 pA, memoria 40 ms) = 6 células × **10 semillas** = 60 muestras. Guion: `banco/potencia_examen.js` (no lleva cifras del examen).

**Concreciones del banco al §5.5 (procedimiento; las firma luego el director):**
- **X2:**
  - célula a su reposo propio, SIN la fuga del sello y sin corriente de mantenimiento (como D17); cada barrido es un episodio independiente: 3 s de reposo con ruido y luego el escalón de la duración leída por el lector;
  - **escala de corriente a igual ΔV:** UNA por célula, sin ruido, por mínimos cuadrados (pendiente + desplazamiento) entre el ΔV del modelo a mitad del escalón (media 0,27–0,29 s, respecto a la media de los 50 ms previos) y los niveles que leyó el lector para los 5 barridos más bajos (−100 … +100 pA, los que el lector da sin disparos); 3 iteraciones. No mira disparos;
  - se juzgan: (1) el índice del primer barrido que dispara (0 = −100 pA … 9 = +350 pA; si ninguno dispara, 10) y (2) los disparos por barrido que dispara (media sobre los que disparan). El valor real es el intervalo que da el propio lector (su duda de asignación y su ± del recuento) → se usa su centro con margen = media anchura.
- **R1:**
  - la misma célula a su reposo, sin sello, con su ruido; 3 s de asentamiento y una ventana de la MISMA duración que la del lector, rejilla de 1 ms;
  - el modelo se «dibuja» con la pluma PROPIA de la Fig. 3B (elipse con las medidas del lector) y se toma la mitad del trazo, como en la real;
  - se juzgan la sd y la autocorrelación a 19 y 38 ms (media restada en la ventana, como `R1_leer.py`). Margen: sd ± 0,035 mV (dispersión mitad/bordes del lector); autocorrelación ± 0,05 ⚪ (banco).
  - La versión con la pluma de la 3C emulada solo informa.
- **Criterio, por bloque:** el de la regla 032237 («una semilla hace de real»): cada medida falla si el valor real queda fuera de [p5 − margen, p95 + margen] de la mezcla (o hay < 50 % de semillas con valor); cada semilla se juzga contra las demás → distribución nula de fallos; el bloque SUSPENDE si los fallos de la real > p95 de la nula.
- **Salida para el equipo:** solo «X2: tiene / no tiene potencia» y «R1: tiene / no tiene potencia». El detalle con cifras queda en `banco/examen/potencia_resultado.md` (solo banco y director).
- Tandas: 6 trabajos (≤ 16), por `banco/turno.sh`, en el PC de Alberto.
