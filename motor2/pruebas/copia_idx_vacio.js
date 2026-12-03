// I0b: la copia motor2 con la opción full2 PRESENTE pero vacía (full2: { idx: [] }) en TODAS las llamadas (para igualdad.js con MOTOR_COPIA)
const m = require('../flybrain-real.js'); module.exports = { ...m, createBrainReal: (a, b, o = {}) => m.createBrainReal(a, b, { ...o, full2: { idx: [] } }) }
