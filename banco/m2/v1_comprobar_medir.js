// banco/m2/v1_comprobar_medir.js — comprueba que medirK(K = 1) de v1_cadena.js da lo mismo que banco_full.medir sobre la lectura real de la 3C. Sin simular.
const L = require('../f2/f2lib.js'), { medirK } = require('./v1_cadena.js'), LL = L.B.LECT.vector, R = LL.real()
const a = L.B.medir(R.cols, R.sp, R.off, LL), b = medirK(R.cols, R.sp, R.off, 1); let dif = 0, n = 0
for (const k of Object.keys(b)) { if (k === 'tiempos') continue; n++; const x = a[k], y = b[k]; if (!(x === y || (Number.isNaN(x) && Number.isNaN(y)))) { dif++; console.log('DIF', k, x, y) } }
console.log(dif ? `MEDIRK_DISTINTA ${dif}/${n}` : `MEDIRK_IGUAL ${n} medidas`)
const c = medirK(R.cols, R.sp, R.off, 0.5); console.log('K=0,5 sobre la real (solo para ver que corre):', ['D3_meseta', 'D4_v50', 'D11_vmax', 'D15_v_01', 'DD_deriva'].map(k => k + ' ' + (+c[k]).toFixed(3)).join(' · '))
