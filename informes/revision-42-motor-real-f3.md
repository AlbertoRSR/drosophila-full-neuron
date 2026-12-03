# Revisión 42 · Candidato del motor real, fase 3 (`motor/f3/flybrain-real.js`)

*Revisor, 23/11/2026 ~00:45. Comprobado: sha del candidato f22258ea…; la base `flybrain-real.js.real-f9c40173` es byte a byte igual que el motor real (`cmp`); el motor real sigue en f9c40173 (sin tocar); `diff-real-f3.txt`; `RESUMEN-f3.log`; `igualdad_full.log`; `prueba_f3.log`; `red_*_{f3,real}.out`.*

## Comprobado

- **Igualdad con todo apagado:**
  - Full aislada, 27/27 (IGUALDAD_OK);
  - red «uso» y «full30», 500 ms: las huellas de disparos y de voltajes son IDÉNTICAS a las del motor real (ae53c0b3… y 98359f5c…).
- **Arreglo (a):** las opciones nuevas A.nS, B.nS y E.nS se traducen a rho = g·R/1000, que es la misma definición del motor («conductancia = rho × fuga propia»). La prueba confirma que E.nS no depende de R (0,5535 nS con R 630 y con R 1200, frente a 1,0543 con rho). Sin esas claves, el código es el de antes.
- **Gancho full2 encendido** = motor2, bit a bit.
- **Error (b), la doble inactivación: verificado que NO existe en el motor real.** El motor real no tiene ni la opción `segmento` ni ninguna función `dibujar` (0 apariciones). Era de nuestra copia y se arregló allí el 21/11. Correcto: no hay nada que aplicar.
- **Tasas en la red:** «uso» da Full 26–46 Hz en reposo y 105–291 Hz con olor, idéntico con el motor real y con el candidato. El fallo de «reposo ≈ 0, olor 84–100» viene de la red actual, no de estos cambios. Está bien avisado (§14.9).

## Avisos que hay que decir a Alberto (no bloquean)

1. **El arreglo (a) es OPCIONAL: hoy no cambia nada en la red.** El error (B y E escalados con 1/R) sigue actuando en cualquier configuración que use rho, y la red actual (`al_noche/`, que no se toca) usa rho. Arreglar el comportamiento exige que la configuración de la red pase a A.nS, B.nS y E.nS en la integración. Hay que decirlo así: «el motor ya permite hacerlo bien; la red lo usará cuando se integre», no «error arreglado». En `full30` la variante con nS da las mismas tasas, pero esa configuración tiene Full saturadas (hasta 476 Hz), así que no sirve de prueba del efecto.
2. **El gancho necesita `lab/motor/full2.js` al lado.** El candidato se probó con un full2.js 70815c39, que no es el actual de motor2 (54e6c0b2). Al aplicarlo al motor real, el full2.js que se copie tiene que ser el del modelo GANADOR de la fase 3, con su sha apuntado. Mientras no haya ganador, se puede aplicar el motor (con el gancho apagado es idéntico) sin copiar todavía full2.js.
3. **Aplicación:** copia de seguridad con fecha del motor real, copia del candidato, `sha256sum` (tiene que dar f22258ea…) y repetir la igualdad 27/27 y la de la red con el motor ya instalado. Todo apuntado en el DIARIO.

## Visado

**OK REVISOR motor real f3** (candidato f22258ea…), con los avisos 1–3 escritos en el informe a Alberto y en la aplicación.
