// entrega/full-v2/full.js — LA FULL ENTREGADA (misión 2; MISION §1.3; PLAN-2 P2-87). Técnico, 28/11/2026.
// Modelo: el finalista de V6 — árbol real de la 7178 reducido a 283 compartimentos, R de entrada 200 MΩ, Cm 1, sin sello, reposo −65;
// Para O'Dowd × s∞ de TEH1, g_Na 60 / Kdr 150 nS/pF en la zona repartida (tronco 20–66 µm y primarias 66–150 µm). Sin la pieza A de V9.
// Alternativas en alternativas/ (V9-A K 70 τ 230 y V9-B SK 3 nS). Cada número, su origen y si se ajustó mirando una exigencia: parametros.json.
// Se enchufa en la COPIA de la red cambiando solo configuración: banco/turno.sh entrega/full-v2/integrar.js (CANDIDATO=entrega/full-v2 por
// defecto). Va SOLO en las 4 lLN2F_b (fullTipos 'b'; las lLN2F_a siguen como LN de la red). Construye la célula con candidatos/v6/v6.js
// y el motor 3 (motor3/full3.js). La red real (al_noche/) y el motor real no se tocan.
'use strict'
const base = require('../../nucleo_v6/full.js')
module.exports = { ...base, nombre: 'full-v2', fullTipos: 'b' }
