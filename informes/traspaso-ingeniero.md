# Traspaso del ingeniero (22/11/2026)

**Hecho:**
- `informes/ingenieria-sistema.md`: diagrama de bloques, tabla de τ y ganancias, cuentas por protocolo y revisión de taller del motor y los bancos.
- `informes/ingenieria-diagnostico.md`: propuesta del diagnóstico por la firma subumbral.
- `informes/ingenieria-precision.md`: precisión de los datos y criterio de «suficientemente bueno».
- Regla del paso 0: `banco/examen/reglas/20261122-032425-ingeniero-firma-subumbral.md`, pendiente del revisor y de la decisión del director. No se ha corrido nada.

**Scripts:**
- `ingenieria/servilleta.py`: solo aritmética.
- `ingenieria/ahp_A.js`: una neurona, sin ruido; se corre por `banco/turno.sh` (`node` directo lo bloquea el permiso). Salida en `ingenieria/ahp_A.log`.

**Pendiente si el director lo decide:**
- paso 1 (lector: el tramo de Seki 2D tras el pulso);
- paso 2 (banco: barrido de D y B con la pendiente, la Rin y el tramo tras el pulso).

**Avisos abiertos:**
- estructura de dos partes frente a un árbol pasivo (PLAN §12.32);
- D5 vuelve a discriminar A solo si el patrón de disparo se arregla;
- C «de uso» acopla V½ al umbral base;
- el χ² de la tardía de Seki subestima el error de recuento.
