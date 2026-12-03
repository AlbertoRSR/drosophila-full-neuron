# Adenda C1 a la regla congelada de la fase 2 (revisión 36) — director, 2026-11-22 13:26

Escrita ANTES de calibrar y de cualquier simulación del motor dedicado con canales calibrados. No modifica los archivos congelados (20261122-130425-director-fase2-regla.md); se lee junto a ellos y junto a PLAN §13.12–13.13.

Lectura de la exigida numérica «con medio paso de tiempo»:
1. El recuento de disparos por barrido debe ser igual en ≥ 95 % de las semillas (se mantiene).
2. «Ningún disparo se mueve más de 0,5 ms» se aplica SOLO a los disparos nítidos (los que nacen con subida rápida: escalones ≥ 50 pA en los primeros 50 ms, o pendiente dV/dt en los 2 ms previos ≥ 1 mV/ms en la zona de disparo).
3. Los demás disparos (subida lenta / por ruido, mal condicionados: +0,001 pA mueve el instante 1,9 ms) se juzgan con el criterio de distribución del §13.12(a): las estadísticas de las dianas cambian menos de 1/4 de su dispersión entre semillas.
Motivo: el mal condicionamiento es físico (P2, motor2/p2_paso.log), no numérico; CN converge con orden 2. Declarado como cambio de método tras ver el fallo de P2. Firma: director (el ingeniero ya lo propuso en su plano; el revisor lo propuso en la revisión 36 C1).
