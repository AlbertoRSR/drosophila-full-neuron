# Revisión 35 · OK a la regla congelada de la fase 2

*Revisor, 22/11/2026 13:05. Solo los 7 puntos de la revisión 34 y los sha256. Leído: `banco/examen/reglas/20261122-130425-director-fase2-regla.md`, PLAN §13.9, `…130322-banco-certificado-fase2.md`, `…130341-banco-5.5-fase2.md`. No he abierto fichas ni .json del examen.*

## 1. Los 7 puntos

| # | Revisión 34 | Cómo queda | Veredicto |
|---|---|---|---|
| 1 | Sub-malla central inclinada | P {0,10; 0,205}; τ {3,58; 10} con dato (3,58 medido; Mercer ≈ 4 s; Mickus más lento); 8 combinaciones, «cumple» ≥ 3 de 8 (1/3 de 8 = 2,67 → 3: bien). El 0,5 s sale del margen por ser más rápido que cualquier entrada medida, decidido sin resultados | ✔ |
| 2 | Densidad de Shal | Solo la cinética de Kf; cuerpo 0,0975 nS/pF (centro del margen) con sensibilidad en los bordes; ramas 0 ⚪ con sensibilidad; sin reparto 40/60, así que Shaker = E y no se cuenta dos veces | ✔ |
| 3 | NaP y ventana | Una receta: P_modelo = P_medida − ventana en el voltaje y el protocolo de la medida; si sale < 0, 0 y se informa | ✔ |
| 4 | TEH1 | Solo cambia s∞; las h∞ de neurona no se tocan | ✔ |
| 5 | Números internos de A | A como abstracción ⚪ declarada, la misma forma de la fase 1, 1 gdl (R6), reparto fijado (cuerpo y zona de disparo por capacidad, ramas 0), τ del calcio de la fase 1 con sensibilidad ×0,33 y ×3 | ✔ con la nota 1 |
| 6 | §5.5 y certificado | Certificado sin cifras hecho: señala UNA decisión que favorecía (la excepción de R1) y la falta de potencia de X2. El §5.5 final la sustituye: sin excepción automática; un parche con R1 igual de suspendido queda «no juzgado», nunca aprobado; X2 solo decide si suspende la referencia «casi buena»; prohibido arreglar el ruido mirando R1. Firmado por el banco y el director | ✔ |
| 7 | Margen de autocorrelación de R1 | Sale del error de lectura medido del lector (`R1_error_acf.json`, existe en `banco/examen/`), certificado como no elegido mirando la real | ✔ |

## 2. sha256 (comprobados con `sha256sum`, 13:04)

Los siete coinciden exactamente con los de la regla congelada:
- `informes/matematicas-fase2-regla.md` a7180c16…5baf ✔
- `informes/biologia-fase2.md` 6391e130…f1ff2 ✔
- `informes/parches-fase2-lista.md` e7f8d5a0…4c253 ✔
- `banco/examen/reglas/20261122-130341-banco-5.5-fase2.md` 846f710d…43123 ✔
- `informes/PLAN-s13-congelado.md` 16459350…89095 ✔ (y es idéntico al PLAN §13 actual: `diff` vacío)
- `banco/examen/reglas/20261122-130322-banco-certificado-fase2.md` 7e135602…e322 ✔
- `banco/examen/reglas/20261122-125932-banco-potencia-examen.md` 6b3dd150…85a6 ✔

sha256 de la propia regla congelada `20261122-130425-director-fase2-regla.md`: **8149dcc78661c101af24c84a229316da97cfd095268490ddb98495c11e25b9a4**.

## 3. Notas (no bloquean; tienen que constar en el informe a Alberto)

1. **A es una abstracción sin identidad biológica (⚪).** La biología v2 (§ sobre A) dice que lo que era parche era precisamente «la A sin identidad»; el §13.9.5 la deja así. La cláusula de precedencia de la regla resuelve el choque (manda §13.9), y lo acepto como hipótesis declarada porque es la decisión de Alberto en vigor (MISION §3), tiene 1 gdl calibrado con un dato ya gastado y no se ajusta con la 3C. Pero en el informe a Alberto debe decirse con esas palabras.
2. **El examen hoy juzga sobre todo el ruido** (certificado): X2 no tiene potencia frente a la fase 1, así que lo que decide es R1. Bien que se diga en la regla. Cualquier cambio del modelo de ruido necesita razón independiente y mi OK, y cuenta como apertura.
3. Desde ahora, **cualquier cambio en uno de los siete archivos rompe su sha** y obliga a una regla nueva con su revisión.

## 4. Visado

**OK REVISOR regla fase2** (regla `20261122-130425-director-fase2-regla.md`, sha256 8149dcc7…b9a4).
