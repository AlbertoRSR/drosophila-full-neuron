# Fase 3 — resultados brutos de comprobación (SELLADOS; técnico, 04/12/2026)

Salida de la cola de `banco/m3b/ordenes_f3.sh` (parte 1: M3B-34; parte 2, full-A2 fuera de concurso: M3B-35), servercasa, semillas 121–140.
318 corridas×semilla (66 por modelo de la Full, 54 en ln-generica), todas con código 0. 155 con examen-3b r12 (942d0fe) y 163 con r13 (ec32126):
el cambio r12→r13 solo toca elegir.js, juguetes.js y rasgos.js (no la simulación), y la orden firmada dice que las de r12 valen.

Se movieron aquí desde `banco/resultados/m3b/` para que los modeladores no los vean (M3B-02): los `escritos` de los manifiestos
(`banco/manifiestos/<id>.json`) apuntan a la ruta antigua; el nombre del archivo (con el id de la corrida) es el mismo.
Los JSON no van en git (316 MB; .gitignore). Para los rasgos: `node banco/m3b/examen/rasgos.js modelos/<x> datos/3b/comprobacion/f3/<x>/*.json`.
