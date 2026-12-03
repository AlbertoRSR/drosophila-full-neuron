// banco/m3/juguete_huella.js — RESULTADO DE JUGUETE para enseñar la huella (misión 3, tarea 0.2; técnico, 28/11/2026). Lo abre el revisor.
// Carga un candidato (por defecto candidatos/v6t_R200_na60_k150) con integrar.js, construye su célula de red (sin simular la red) y escribe
// banco/resultados/juguete_huella_<cand>[_opc-…]_<CORRIDA>.json con el campo «huella» (banco/huella.js). Las variables de más (p. ej.
// CANS_LN_TAU, K_LNEXC_FULL) NO cambian nada aquí: solo sirven para ver que salen en el JSON y en el nombre. No es ciencia.
// Uso: banco/turno.sh banco/m3/juguete_huella.js CANS_LN_TAU=1566 K_LNEXC_FULL=1
'use strict'
const path = require('path'), fs = require('fs'), EQ = path.join(__dirname, '..', '..')
const H = require(path.join(EQ, 'banco', 'huella.js'))
const I = require(path.join(EQ, 'entrega', 'full-v2', 'integrar.js'))
const dir = process.env.CANDIDATO || 'candidatos/v6t_R200_na60_k150', c = I.cargarCandidato(dir)
const red = { n: 4, fullK: [0, 1, 2, 3], k7178: 0, membrana: {}, o: { propia: { I: new Float32Array(4) } }, equipo: EQ, info: {} }
c.mod.configurar(red, c.par)
const res = { juguete: 'huella (MISION 0.2)', no_es_ciencia: true, candidato: c.info, info_red: red.info,
  nota: 'las variables CANS_* / K_* de este juguete no se usan: están para comprobar que la huella las recoge' }
const etq = H.anotar(res, { enNombre: ['CANDIDATO'] }), corrida = process.env.CORRIDA || 'local'
const nom = `juguete_huella_${c.info.nombre}${etq}_${corrida}.json`
fs.writeFileSync(path.join(EQ, 'banco', 'resultados', nom), JSON.stringify(res, null, 1))
console.log('MANIFIESTO ' + JSON.stringify({ juguete: 'huella', no_es_ciencia: true, candidato: dir }))
console.log('ESCRITO ' + nom + ' · archivos de código con huella: ' + Object.keys(res.huella.codigo).length + ' · datos: ' + Object.keys(res.huella.datos).length)
