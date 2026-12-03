// banco/m3/juguete_cola.js — TRABAJO DE JUGUETE para probar la cola con el PC de verdad (misión 3, tarea 0.1; técnico, 28/11/2026).
// No simula nada: espera DORMIR_S segundos (por defecto 240) y acaba sin escribir resultados. Lanzado con COLA_TOPE_S menor que DORMIR_S,
// la cola debe darlo por PERDIDO al pasar su tiempo máximo (ERROR cola en .sync/eventos.log, código 4) sin quedarse esperando, y
// cuando el PC lo devuelva después, apuntar «AVISO cola … DESPUÉS de darlo por perdido».
// Uso: banco/turno.sh banco/m3/juguete_cola.js DORMIR_S=240 COLA_TOPE_S=60
'use strict'
const s = +(process.env.DORMIR_S || 240)
console.log('MANIFIESTO ' + JSON.stringify({ juguete: 'cola', dormir_s: s, no_es_ciencia: true }))
setTimeout(() => console.log('juguete_cola: he dormido ' + s + ' s'), s * 1000)
