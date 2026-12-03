# nucleo_v6/ — código común de los candidatos V6

## 28/11/2026 · técnico · misión 3, tarea 0.3 (revisión externa 2, 05 §3.3)
- `v6.js` y `full.js` se mudan aquí desde `entrega/full-v2/candidatos/v6/`. Esa carpeta era a la vez el código y un candidato
  (sodio Wang), y por eso la batería A4 de la misión 2 se corrió con otro modelo. Único cambio de código: la ruta raíz de `v6.js`
  (`EQ = __dirname/..`) y el `nombre` del módulo (`nucleo_v6`).
- Candidatos (solo `parametros.json` y un `full.js` de 2 líneas, `fullTipos: 'b'`): `candidatos/v6t_R200_na60_k150` (finalista v2),
  `candidatos/v9a_K70_t230` (V9-A), `candidatos/v9b_sk3nS` (V9-B) y `candidatos/v6_wang` (control con sodio Wang).
  Sus parametros.json son copia de los de `entrega/full-v2/` (el de v6_wang, el que estaba en la carpeta vieja).
- `entrega/full-v2/candidatos/v6/` queda solo con dos puentes (`full.js`, `v6.js`) hacia aquí, para los candidatos antiguos, y SIN
  parametros.json: lanzarla como candidato da error. `banco/m2/v6_banco.js` ya no tiene candidato por defecto.
- Prueba de igualdad bit a bit: `banco/m3/igualdad_nucleo.js` (antes / después, por la cola; ver DIARIO).

## 28/11/2026 · técnico · misión 3, Fase 1 (1.3)
- `full.js`: opción `REPOSO_MV` (apagada sin la variable): cambia solo `reposo_objetivo_mV` del pasivo y lo apunta en
  `info.v6.reposo_objetivo_mV_por_entorno`. Sin la variable, igual bit a bit (`banco/resultados/igualdad_nucleo_fase1_20261128-183858-25945f.json`).
  Con −62: reposo −62,0 mV (`juguete_huella_v6t_R200_na60_k150_opc-REPOSO_MV~62_20261128-183858-d9cb16.json`).

## 28/11/2026 · técnico · 2B, F1
- `v6.js`: `rm_cerca_kOhmcm2`, `rm_resto_kOhmcm2`, `rm_cerca_hasta_um` (66) → `motor3.rm_por_clases` (apagado sin ellos; no se combina con
  derivacion_soma_nS ni R_con_ttx). Candidatos nuevos: `candidatos/f1s_margen` (1,0 / 50) y `candidatos/f1s_libre` (0,794 / 383, solo quitar y poner).

## 28/11/2026 · técnico · 2B, F2-(iv) (M3-10)
- `v6.js`: `kcnq_zona_nSpF` (apagado si es null o falta): KCNQ también en la clase siz con esa densidad, además de `kcnq_nSpF` en el cuerpo.
  Apagado: igual bit a bit (`banco/resultados/igualdad_nucleo_iv_apagada_20261128-212923-e95de1.json`). Candidatos `candidatos/f2k_*`.

## 28/11/2026 · técnico · F3, A3-n (M3-11)
- `v6.js`: `para_sin_s1` (pesos del grupo s1/s2 = [0, 1]) y `para_s1_tau_escala` (× la τ de s1), apagadas por defecto, al final de tablaV6 (antes
  del pasivo). Apagadas: igual bit a bit (`banco/resultados/igualdad_nucleo_f3_apagada_20261128-220002-1d2d82.json`); encendidas, células
  distintas (`…_f3_s1_20261128-220003-4f4a08.json`). Candidatos `candidatos/f3_g45k16_sins1` y `candidatos/f3_g45k16_s1x3`.
