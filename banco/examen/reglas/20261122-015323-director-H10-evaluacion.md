# Regla H10 (entrada sináptica espontánea de la red por el árbol), escrita ANTES de programar y correr

Datos (investigador, `lecturas/h10-red-espontanea.md`): 1 914 neuronas de entrada por clase (FlyWire), cada una con su número de sinapsis; tasas espontáneas medidas (ORN 8 Hz, PN 1–5 Hz, LN 4,6 Hz); cinética de los sucesos (ACh caída 2,38 ms; GABA 3,7 ms). Cada neurona de entrada dispara como proceso de Poisson a su tasa y mueve TODAS sus sinapsis a la vez. Todo entra como conductancia en el árbol (parte lejana), nunca en el soma. Sustituye al ruido OU.

1. UNA calibración: el factor de escala común de la conductancia por sinapsis (no medido sobre la Full), con D6 (sd de la meseta sin disparos). Nada más se calibra.
2. Supuestos ⚪ declarados, que se prueban en TODO su margen, sin elegir: ECl en las ramas −74 y −121; g_GABA/g_ACh 1 y 2; tasa de las LN 4,6 Hz (y 1,8 / 7,4, ± sd).
3. Sobre V1 (sin H8, umbral central) Y sobre las 4 admisibles de H8, a 50 pA (40/60 al lado), A 3,97 (1 y 8 al lado), 30 semillas.
4. Comprobaciones limpias que deciden: D9 (disparos tras 2 s), D11 (máximo sin disparo), la pausa de 1–2 s, D16 (intervalos). Se informan también D8, D10, D12, D15, D17. D7 está gastada.
5. H10 «explica los disparos tardíos» si, en alguna combinación del margen (sin haber elegido nada con estas dianas), cumplen D9, D11, la pausa y D16; y se dice en cuántas del margen cumplen. Si no cumple ninguna, H10 cae.
6. Después, una sola vez: se abre R1 y se compara con la previsión registrada en `20261122-015203-investigador-H7c-prevision-R1-v2.md` (R1/D13 0,83–1,30).
