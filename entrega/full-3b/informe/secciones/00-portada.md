# Equipo Full · Informe de la misión 3 bis

## Un torneo de modelos para la neurona Full del lóbulo antenal de la mosca

*Generado por `entrega/full-3b/informe/generar_informe.py` (documentalista, 04/12/2026) al cerrar la Fase 3 y la Fase 4. Cada cifra lleva su archivo o decisión (M3B-xx = decisión n.º xx de `informes/3b/DECISIONES-3B.md`).*

**Siglas y nombres que salen en el informe** (cada una se explica también la primera vez que aparece):

| Sigla | Qué es |
|---|---|
| Full (LN2F_b, lLN2F_b) | La neurona que estudiamos: una neurona local inhibidora del lóbulo antenal cuyo árbol llena casi todo el lóbulo. Hay unas 2 por lado. |
| LN | Neurona local del lóbulo antenal: no sale del lóbulo; casi todas inhiben (GABA). |
| PN | Neurona de proyección: lleva la información del lóbulo antenal a otras partes del cerebro. |
| ORN | Neurona receptora olfativa, la que tiene el receptor del olor en la antena. |
| GABA | El neurotransmisor inhibidor de las LN. |
| FlyWire / FAFB | El conectoma (mapa de todas las neuronas y sinapsis) del cerebro de una mosca hembra adulta, reconstruido con microscopía electrónica. |
| 3C, 2D, S6E | Figuras de Barth-Maron et al. 2023: la 3C es el registro de una Full con un escalón de corriente; la 2D, el voltaje de las Full con tres concentraciones de olor; la S6E, su tasa de disparo con olor. |
| Salman | Registros en bruto de 16 neuronas que el laboratorio de Dacks identifica como Full (Salman et al. 2026), con otra herramienta genética. |
| LJP | Potencial de unión líquida: un error de voltaje fijo (≈ −13 mV aquí) que crea el contacto entre la solución de la pipeta y la del baño. |
| R, τ | Resistencia de entrada (cuánto sube el voltaje por cada pA) y constante de tiempo (lo rápido que se carga la célula). |
| pA, nS, mV, ms, Hz | Picoamperio (corriente), nanosiemens (conductancia), milivoltio, milisegundo, disparos por segundo. |
| z | Distancia entre el modelo y el dato, medida en «errores» del dato (MISION §2.1). |
| Σz² | Suma de los z al cuadrado: cuanto menor, mejor se parece el modelo al dato. |
| AIC, BIC | Criterios que castigan a un modelo por cada número ajustado. |
| IC | Intervalo de confianza (aquí, del 95 %). |
| Na, K, Ca | Sodio, potasio, calcio. Para = el canal de sodio de la mosca. Kdr = potasio retardado; KA = potasio de tipo A. |
| 🟢 🟡 ⚪ | Marcas de origen de cada dato: medido · leído de una figura · supuesto o calibrado. |
