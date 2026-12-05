# Anexo A. Cada simulación usada

Simulaciones del torneo (Fase 3): todas en servercasa, semillas de comprobación 121–140, con el trabajador local (`LOCAL=1`). Cada una tiene su manifiesto en `banco/manifiestos/<id>.json` (orden, guion, semilla, máquina y huellas del código) y su resultado en bruto en `datos/3b/comprobacion/f3/<modelo>/` (sellado; 316 MB, fuera de git). Órdenes firmadas: `banco/m3b/ORDEN-FASE3.json` (M3B-34) y la parte 2 de full-A2 (M3B-35); guion de la cola: `banco/m3b/ordenes_f3.sh`. Las simulaciones de las Fases 0–2 (andamiaje, listón y construcción) se cuentan en el anexo D.

«aislada» = la neurona sola con el electrodo; «red» = dentro de la copia de la red del lóbulo; «robustez» = el modelo con un número cambiado un 10 % o la entrada un 15 % (bloque R). B-3c-5977 = la Fig. 3C; S-salman = escalones de Salman; N-nagel y N-seki = datos de Nagel y Wilson 2016 y de Seki et al. 2010; A3n = excitación sostenida.
