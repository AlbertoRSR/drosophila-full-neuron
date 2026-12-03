// I0c (prueba de sensibilidad): la copia motor2 con full2 ENCENDIDO en la neurona 0 de las pruebas directas (N ≤ 2) → igualdad.js debe dar IGUALDAD_FALLA
const m = require('../flybrain-real.js'), { juego } = require('./comun.js')
module.exports = { ...m, createBrainReal: (a, b, o = {}) => { const N = (a.R && a.R.length) || 0; return m.createBrainReal(a, b, N && N <= 2 ? { ...o, full2: { idx: [0], param: juego() } } : o) } }
