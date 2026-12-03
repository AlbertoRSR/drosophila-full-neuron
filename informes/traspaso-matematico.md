# Traspaso del matemático (22/11/2026, ≈ 03:50)

**Hecho (tres informes, avisado el director por SendMessage):**
- `informes/matematicas-contabilidad.md`: grados de libertad gastados (≈ 10); dobles usos (D7 = variante + umbral; Seki Tabla 1 media + DE con n = 4; curva inicial que repite la Tabla 1; NP2426 como único punto de fallo; D8–D16 no ciegas; tardía de Seki gastada y usada para diseñar; A 2–3 frente a «A × 0,5» del MISION §3); qué queda limpio (≈ 6 comprobaciones efectivas; D15 sin usar; R1, X2 y X5 sellados, ninguno ve la adaptación lenta).
- `informes/matematicas-dinamica.md`: tardía = inicial desplazada ≈ 13 mV (no divisiva); al modelo le faltan ≈ 7/4/0–3 mV en −25/−20/−15; condiciones de la lenta (τ de subida ≥ 1 s, efecto casi independiente de los disparos, tamaño); tabla de mecanismos; previsiones para la 3C (D11/D12/D15/D16), escritas antes de H12.
- `informes/matematicas-criterios.md`: falso «no cumple» del 15 % con 30 semillas; prueba global «una semilla hace de real»; recuentos débiles; admisión por CRPS o puntuación logarítmica; mezcla del margen; repeticiones; potencia antes de correr.
- Scripts: `matematicas/desplazamiento_seki.py` (Δ de Seki y del modelo desde los JSON) y `matematicas/criterio_semillas.py`.

**Pendiente o siguiente:**
- Si el director lo aprueba: escribir con el banco la prueba «una semilla hace de real» (código de lectura sobre `banco/resultados/*`), sin simular.
- Revisar la regla de H12 cuando se escriba: que no calibre con la tardía de Seki y que registre las previsiones del §4 de dinámica.
- Diagnóstico de forma Δ(V) en la población de Seki para cada variante de H12 (lo corre el banco).
