// motor2/pruebas/ruido_en_f1.js (técnico, 23/11/2026; adenda 5c punto 3): la referencia de la FASE 1 (banco/banco_full.js, motor de umbral) con el mismo ruido de
//   conductancia. (1) sin EN = banco_full de antes (banco_full_antes_EN.js) bit a bit; (2) EN = Infinity = sin EN bit a bit; (3) EN −55: cuánto cambia (información).
//   EN se lee de la variable de entorno al cargar el módulo: este guion se relanza a sí mismo con EN distinto (no puede: el PC no deja procesos hijo) → se
//   corre 3 veces con EN vacío, EN=Infinity y EN=-55, y compara con la de antes solo en la primera.
'use strict'
const path = require('path'), B = require(path.join(__dirname, '..', '..', 'banco', 'banco_full.js')), A = require(path.join(__dirname, '..', '..', 'banco', 'banco_full_antes_EN.js'))
const cfg = B.leerConfig({}), cfgA = A.leerConfig({}), en = process.env.EN || '(sin EN)'
const r = B.corre(cfg, 1), ra = A.corre(cfgA, 1), rr = B.reposo(cfg, 1), rra = A.reposo(cfgA, 1)
const h = o => require('crypto').createHash('sha256').update(JSON.stringify(o)).digest('hex').slice(0, 16)
console.log(`F1 EN=${en}: corre → huella ${h(r)} (antes ${h(ra)}) · reposo → huella ${h(rr)} (antes ${h(rra)}) · ${JSON.stringify(rr).slice(0, 120)}`)
console.log(process.env.EN ? 'F1_INFO' : (h(r) === h(ra) && h(rr) === h(rra) ? 'F1_IGUAL_OK' : 'F1_IGUAL_FALLA'))
