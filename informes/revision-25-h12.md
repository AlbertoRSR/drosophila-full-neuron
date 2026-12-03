# Revisión 25 — H12 (adaptación lenta) antes de correr: ¿prueba limpia o búsqueda?

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Leídos: PLAN §12.24–§12.31, `banco/examen/reglas/20261122-032205-director-H12-adaptacion-lenta.md`, `informes/matematicas-contabilidad.md` (entera) y los resúmenes de `biologia-adaptacion.md` y `matematicas-dinamica.md` del PLAN.*

**Siglas:** H12a = bomba de sodio-potasio · H12b = inactivación lenta del sodio (pieza C) con suelo p · F / C = inactivación rápida / lenta del sodio · θ0 = umbral base · D7 = primer disparo · D11 = máximo sin disparar · D12 = soma antes de los disparos tardíos · D15 = caída tras quitar la corriente · D16 = intervalos · ⚪ = supuesto.

---

## 1. Respuesta corta
**Tal como está, es una búsqueda con riesgo de acabar eligiendo.** No se tumba, porque la idea es buena y está bien fundada (biólogo y matemático llegan al mismo candidato por caminos distintos), y no tiene números libres calibrados con la 3C. Pero hay que corregir cinco cosas ANTES de correr.

## 2. Por qué es una búsqueda
- H12b es una malla de p (4) × τ de entrada (3) × curva s∞ (2) × variante F (2) = **48 combinaciones**, cada una con su A y su θ0. Más H12a: 3.
- El criterio es «cumplen D11, D12, D15 y D16 en la misma combinación» con el p5–p95 de 30 semillas ± margen, que es ancho con ruido. Con ≈ 50 intentos, que una o dos pasen por azar o por la anchura es probable.
- Si después se llama «el modelo» a la combinación que pasó, se ha elegido con las comprobaciones. Es exactamente el «rule-hacking / grado de libertad escondido del análisis» que el matemático cuenta en su §2.8.

## 3. Correcciones (escribirlas en la regla, con hora, antes de correr)

1. **Decir qué pasa con D7 y con el punto del umbral.** El matemático demuestra (§2.1) que D7 eligió también el punto de θ0 dentro del margen de Seki (todas las admisibles caen en el borde alto). La regla H12 no lo dice. Hay que escoger AHORA una de dos:
   - (a) θ0 en TODO el margen de Seki, sin D7, y D7 solo informa (está gastada); o
   - (b) D7 como la misma calibración de admisibilidad de siempre (regla v3b), declarada como el gdl que es, y luego las comprobaciones solo en las admisibles.
   Recomiendo (b), porque es lo escrito en el §12.7. Pero hay que decirlo y contarlo.
2. **D16 no es una comprobación limpia.** Según la propia contabilidad del matemático (§3), D16 está entre las mirada ≥ 4 veces y muy correlacionada con D8–D10. Que deciden **D11, D12 y D15**, y D16 va al lado con D8–D10 y la pausa. Ojo: D11 inspiró H1/H8 (no es ciega), así que la única casi limpia es D15.
3. **El veredicto, escrito antes y sin elegir dentro:**
   - «H12b se apoya» solo si cumple en una **fracción declarada de la malla** (por ejemplo, ≥ 1/3 de las combinaciones con valores CENTRALES: p 0,10–0,205, τ 2,33–3,58, las dos curvas), dando la mediana frente a la real;
   - si solo cumplen combinaciones de los extremos (p 0,015 o 0,25, τ 0,86 de mamífero, curva de cucaracha), «compatible solo en el borde de lo medido»;
   - **en ningún caso se adopta una combinación concreta como modelo** con estas comprobaciones. Se adopta, como mucho, «H12b en el margen».
4. **Adopción solo con la diana ciega.** El matemático lo dice (§3): no hay ninguna diana ciega para la adaptación lenta. Con D11/D12/D15, H12 puede quedar «compatible ⚪», pero **no adoptada**, hasta pasar el registro de escalón largo sellado que busca el investigador. Hay que escribirlo así, no «si existe».
5. **El suelo p, bien definido y sin contarlo dos veces.**
   - Los valores {1,5 %; 10 %; 20,5 %; 25 %} son, por lo que dice la regla, **fracciones de corriente persistente** (lo que no se inactiva). Usarlos como suelo de la inactivación LENTA es una identificación ⚪: hay que escribirlo.
   - F ya tiene p 0,1 (suelo de la rápida). Si C añade otro suelo con el mismo origen (la persistente), la persistente se cuenta dos veces. **Escribir la fórmula de la disponibilidad** (por ejemplo, p + (1 − p)·h·s con un solo p, o p_F y p_C separados con su dato cada uno) y comprobar que no se duplica.

## 4. Lo que está bien
- Sin calibrar con la 3C. A y θ0 se recalibran con Seki por combinación, con las reglas de siempre (v6d y Tabla 1). ✔
- H12a con la predicción de fallo registrada antes. ✔
- Recuperación de Wang con dos tiempos (🟢). τ de entrada de mamífero como préstamo declarado. ✔
- «X de N» en la misma combinación, y «si ninguna cumple, H12 cae». ✔
- El diseño se apoya en la tardía de Seki (gastada) solo para la forma, no como comprobación. Es legítimo y está declarado (matemático §2.6). ✔

## 5. Veredicto
**No se tumba. CORREGIR antes de correr:**
(1) D7/θ0 declarado (recomiendo la admisibilidad v3b);
(2) deciden D11, D12 y D15, y D16 informa;
(3) criterio de apoyo como fracción de la malla con valores centrales, nunca una combinación como modelo;
(4) adopción solo tras la diana ciega de escalón largo;
(5) fórmula del suelo sin contar dos veces la persistente.
