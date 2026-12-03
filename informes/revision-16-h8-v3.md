# Revisión 16 — Regla H8 v3 (V10–V13, curvas de neurona) y las dos dudas del director

*Revisor del Equipo Full, 22/11/2026, 01:16. Solo lectura. Leídos: `banco/examen/reglas/20261122-011211-director-H8-variantes-v3.md`, PLAN §11.8–§11.11, `lecturas/sodio-neuronas.md`, horas de `banco/registros/h8/*` (200 registros) y la línea D7 de cada uno. Como revisor puedo mirarlos: yo no elijo variantes.*

**Siglas:** D7 = primer disparo (real 0,169 s) · F / C = inactivación rápida / lenta del sodio · k_a = pendiente de activación del sodio (cuánto sube el umbral por cada pérdida de disponibilidad) · DUM = neuronas de cucaracha (Lapied 2001) · ⚪ = supuesto.

---

## 1. Hecho que debe constar: la v3 se escribió DESPUÉS de que V1–V8 fallaran

- A las 01:12:11 (hora de la v3) ya existían **176 registros D7 de la fase 2** (desde las 01:00). En los 160 terminados, **todas las variantes V1–V8 dan D7 = 0,00–0,02 s** (real 0,169): ninguna pasaba. V9 y V6 k4 seguían en marcha.
- El director dice que no ha visto resultados por variante, y es creíble: pidió al banco que no se los pasara. Pero el banco sí los tenía. Y por la regla v2, «si no pasa ninguna, H8 queda tumbada»: H8 con curvas de ovocito iba camino de caer.
- **Ampliar el conjunto después de un fracaso es el camino clásico del parche** (ir añadiendo opciones hasta que una cuadre), aunque cada opción tenga dato. Aquí hay atenuantes reales: las curvas nuevas son de NEURONA (más pertinentes que las de ovocito) y llegan por un hecho externo (Alberto consiguió los PDF). **Veredicto: la v3 se acepta, con estas condiciones:**
  1. Se escribe tal cual: «H8 con curvas de ovocito (V1–V9): TUMBADA por la regla v2. H8-neurona (V10–V13): ampliación motivada por datos nuevos, evaluada cuando la anterior ya había fallado». Si una V10–V13 pasa, su valor como apoyo es MENOR, y así se dice.
  2. **Conjunto CONGELADO: no habrá v4 de variantes de H8**, salga lo que salga (salvo la corrección de k_a del §2, que se hace antes de ver ningún D7 de V10–V13). Si V10–V13 no pasan, H8 cae del todo.
  3. Se informa el número total de variantes probadas (≈ 20 con los k), para que se vea cuántas opciones hubo.

## 2. Duda 1: ¿añadir k_a 4,3 a V10/V11? — **SÍ, obligatorio, y AHORA**

- La v3 dice «F.ka 5,5 y 8,9: los dos extremos del conjunto». **No son los extremos:** en el conjunto ya está V3 (TEH1) con k_a 4,6. Con los datos nuevos, DUM da 4,3 y la lectura gruesa de O'Dowd, 3–5. El lado bajo es justo el que PERJUDICA a H8 (con k_a menor, el umbral sube menos: θ = −k_a·ln(disponibilidad)). Dejarlo fuera inclina la prueba a favor de que pase.
- **Corrección:** k_a de V10 y V11 = {4,3; 5,5; 8,9}. Se escribe en un archivo con hora (v3b) **antes de que corra ningún D7 de V10–V13**. A las 01:15 solo existen sus corridas de Seki, sin ningún D7. Si algún D7 de V10/V11 ya existe cuando se escriba, se dice.
- La lectura de O'Dowd (3–5, una célula, gruesa) no entra como número propio; queda cubierta por el 4,3.

## 3. Duda 2: ¿la lenta de DUM con entrada de 3,58 s (la de Wang)? — **Aceptable como supuesto ⚪, pero es el supuesto MÁS FAVORABLE a H8: hay que dar su sensibilidad**

- 3,58 s está medido a **−10 mV** (Wang, ovocito). A −45 la entrada en la inactivación lenta suele ser más LENTA, y el investigador ya lo avisa (τ 10–30 s ⚪, `sodio-disponibilidad.md` §4). Con 3,58 s, en los 8 s de sostenimiento la lenta llega casi al equilibrio (≈ 89 %): es la opción que más sube el umbral, la mejor para H8.
- **Condición:** la admisibilidad se decide con 3,58 s (ya declarado). Cada combinación admisible se corre también con τ 10 y 30 s, solo como información. Si deja de pasar D7, se marca **«admisible solo con la entrada rápida supuesta»**. No se elige τ mirando D7.

## 4. Resto de §11.8–§11.11
- **§11.8 (X3 deja de ser examen):** correcto. Sus cifras estaban en abierto y es una respuesta de la red.
- **§11.10 D-2:** ya corrige mi aviso (Seki dispara al empezar) y saca la conclusión con la regla escrita. El número prohibido que se imprimió en una prueba de 1 semilla está declarado, archivado y no se usa: transparencia correcta.
- **La lectura del director** («falta algo que se acumule con los disparos») es una pista ⚪ que no decide nada. Bien. Ojo: si después entra una adaptación dependiente del uso, D10, la pausa y D16 serán sus comprobaciones. Hay que escribir sus valores con datos ANTES de mirarlas.

## 5. Veredicto
**OK a la v3 con condiciones:** k_a 4,3 añadido ya (v3b, antes de cualquier D7 de V10–V13); sensibilidad a τ 10/30 s; declarar que la v3 llegó con V1–V8 fallidas (H8-ovocito tumbada); conjunto congelado (sin v4).
