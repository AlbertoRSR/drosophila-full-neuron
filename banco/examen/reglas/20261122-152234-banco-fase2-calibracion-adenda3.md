# Adenda 3 a la regla de calibración de la fase 2 (banco) — calibración de la v2, escrita ANTES de correrla

*Motor v2: full2.js ad3299a7…, tabla v2b 78240b19… (OK REVISOR MONTAJE, revisión 37). Rige lo mismo: regla 133329 + adendas 1 y 2 + regla congelada + adendas C1 y L1–L2.*

1. **Pasivo en dos niveles (coste):** en la MALLA (miles de puntos) el sello y la unión se resuelven con el estacionario (pasivo v2: franja válida + bisección; el de full2.js ad3299a7 ya hace la misma búsqueda). En los puntos CANDIDATOS (umbral y anchura a |z| ≤ 2) se rehacen con `rPasivaPara` en modo 'protocolo' (la misma medida que D1/D3, quitando ±60 ms alrededor de cada disparo) y se apunta cuántos disparos quita; con esa célula se REPITEN umbral y anchura y se hacen D7, la curva de A y la cadena. Si con el protocolo un candidato deja de cumplir |z| ≤ 2, sale.
2. **Malla:** g_Na 4 → 256 nS/pF (× √2) en la zona (Kf de la zona = 1,11 · g_Na lo pone la tabla); g_Kdr de la zona {0,1; 0,3; 1; 3; 10; 30} nS/pF (se añade 30 porque Shab ahora se inactiva a −45 y deja sitio); Shab del cuerpo 0,07 de la tabla; A 3 nS. Corte «dos imposibles seguidos» solo con el pasivo corregido.
3. **L1:** las 8 combinaciones centrales se calibran también con `shab_hK_vh40` (calibración propia; misma regla) para el veredicto L1. **L2** (τ_hK a −40 ×0,5 y ×2) y el resto de sensibilidades (B 0,125; shab_sin_hK; shab_cuerpo_0 / comoZona; tallo 32 / 82) se corren en el candidato central SIN recalibrar, solo como información.
4. Los resultados de la v1 quedan en `banco/resultados/f2v1/`.
