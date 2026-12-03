# Criterio de «cumple» (matemático, informes/matematicas-criterios.md). Vale para H12 y para todo veredicto desde ahora. Escrito antes de correr H12.
1. Prueba «una semilla hace de real»: cada semilla del modelo se puntúa contra las demás → distribución de nº de fallos de un modelo VERDADERO (con las correlaciones). El modelo pasa globalmente si los fallos de la real ≤ p95 de esa distribución. Por diana se da el rango de la real (p-valor), no solo ✔/✘.
2. Para admitir o elegir variantes: probabilidad logarítmica (o CRPS) con margen −2 respecto al mejor, fijado antes; nunca «cae dentro» (premia la anchura).
3. Veredicto principal sobre la MEZCLA del margen declarado (umbral, A 2/3, 40/50/60 pA) con pesos iguales; «X de N» solo como información.
4. Un fallo marginal se repite UNA vez y se decide con las 60 semillas juntas. Candidato final: 100 semillas, mismas semillas en todas las variantes.
5. Antes de una prueba que decide, potencia estimada con 10 semillas.
6. Se escribe «A 2–3 nS, margen optimista».
