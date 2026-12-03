// COMPROBACIÓN del banco común (banco, 21/11/2026): con la configuración de las pruebas 30/31 (umbral −40) debe salir lo mismo que
// fly/fusion/ln/full_prueba30.log (τI 80: 13.6 (10–17) | 0.00 | 4.38 | 4.4 | 2.71 | 0.00 0.22 0.39 0.68 1.02 1.24 1.46 1.83 2.18 2.51 3.17 3.55)
// y full_prueba31.log (−40 con 4,9 pA exactos: 13.5 (10–17) | 0/30 | 0.00 | 4.38 | 5.7 / 4.4 | -33.2 | -26.4 | mismo ejemplo).
// La prueba 30 no usó 4,9 pA redondo: usó 10·1,87/cal[80], con cal medido con 4 semillas sin disparos. Aquí se recalcula igual.
const B = require('./banco_full.js')
const cfg0 = { ...B.leerConfig({}), post: 0, d17: 0, vfuga: -46, r50: 630, R: 630, dur: 5700, lectura: 'png', pluma: 1 }   // la prueba 30 usó −46, R 630 y escalón 5,7 s
function comoFigura(vs){const c=[];for(let k=300;k+19<=5500;k+=19){let mn=1e9,mx=-1e9;for(let j=k;j<k+19;j++){mn=Math.min(mn,vs[j]);mx=Math.max(mx,vs[j])}c.push((mn+mx)/2)}
  const mu=c.reduce((s,x)=>s+x,0)/c.length,y=c.map(x=>x-mu),v=y.reduce((s,x)=>s+x*x,0)/y.length,r=L=>{let s=0;for(let k=0;k+L<y.length;k++)s+=y[k]*y[k+L];return s/(y.length-L)/v}
  return {sd:Math.sqrt(v),r:[1,2,3,5].map(r)}}
const paso = o => o.v.slice(1800, 1800 + 5700)
let cal = 0; for (let s = 1; s <= 4; s++) cal += comoFigura(paso(B.corre({ ...cfg0, umbral: 1000, sig: 10, taui: 80 }, s))).sd / 4
const SIGp30 = 10 * 1.87 / cal
console.log(`calibración como la prueba 30: sd por 10 pA = ${cal.toFixed(4)} mV → ruido ${SIGp30.toFixed(4)} pA`)
const med = a => { const s = [...a].filter(x => !isNaN(x)).sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : NaN }, mu = x => x.reduce((s, y) => s + y, 0) / x.length
for (const [nom, sig] of [['prueba 30 (ruido calibrado)', SIGp30], ['prueba 31 (4,9 pA)', 4.9]]) {
  const n = [], p = [], l = [], a1 = [], d2 = [], sds = []; let ej = ''
  for (let s = 1; s <= 30; s++) { const o = B.corre({ ...cfg0, sig }, s), T = o.sp.filter(t => t >= 0 && t <= 5.7); n.push(T.length); p.push(T[0] ?? NaN); l.push(T.length ? T[T.length - 1] : NaN); a1.push(T.filter(x => x < 1).length); d2.push(T.filter(x => x > 2).length); sds.push(comoFigura(paso(o)).sd); if (s === 1) ej = T.map(x => x.toFixed(2)).join(' ') }
  const r0 = paso(B.corre({ ...cfg0, sig: 0 }, 1)), mes = mu(r0.slice(300, 5600))
  console.log(`${nom.padEnd(28)} | ${mu(n).toFixed(1)} (${Math.min(...n)}–${Math.max(...n)}) | ${n.filter(x => x === 0).length}/30 | ${med(p).toFixed(2)} | ${med(l).toFixed(2)} | ${mu(a1).toFixed(1)} / ${mu(d2).toFixed(1)} | sd ${mu(sds).toFixed(2)} | ${r0[49].toFixed(1)} | ${mes.toFixed(1)} | ${ej}`)
}
console.log('ESPERADO p30 (τI 80)          | 13.6 (10–17) | — | 0.00 | 4.38 | — / 4.4 | sd 2.71 | — | — | 0.00 0.22 0.39 0.68 1.02 1.24 1.46 1.83 2.18 2.51 3.17 3.55')
console.log('ESPERADO p31 (−40)            | 13.5 (10–17) | 0/30 | 0.00 | 4.38 | 5.7 / 4.4 | — | -33.2 | -26.4 | 0.00 0.22 0.39 0.68 1.02 1.24 1.46 1.83 2.18 2.51 3.17 3.55')
