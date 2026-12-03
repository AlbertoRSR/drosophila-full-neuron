// entrega/full-v2/pruebas/igual_entrega.js (técnico, 28/11): célula de la ENTREGA frente a la de la carpeta que corrió en la copia (argumentos: dos carpetas). 1 célula, 600 ms a 150 pA, bit a bit. Uso: node entrega/full-v2/pruebas/igual_entrega.js <carpeta entrega> <carpeta copia>
const path=require('path'), E='~/jarvis-hud/fly/fusion/ln/equipo'
const I=require(path.join(E,'entrega/full-v2/integrar.js'))
function celula(dir){ const c=I.cargarCandidato(dir), red={ n:4, fullK:[0,1,2,3], k7178:0, membrana:{}, o:{ propia:{ I:new Float32Array(4) } }, equipo:E, info:{} }
  c.mod.configurar(red, c.par); return red.o.full2 }
function corre(f2){ const S=f2.modulo.crearSola(f2.param,{dt:0.05}); const v=[]; let n=0; S.onSpike(()=>n++); S.setCurrent(0,150); for(let q=0;q<600;q++){ S.run(1); v.push(S.v()) } return {n,v} }
const a=celula(path.join(E,process.argv[2])), b=celula(path.join(E,process.argv[3])); console.log(process.argv[2],'frente a',process.argv[3])
console.log('tabla compilada igual:', JSON.stringify(a.param)===JSON.stringify(b.param))
const ra=corre(a), rb=corre(b); console.log('disparos', ra.n, rb.n, '· traza de 600 ms igual bit a bit:', ra.v.every((x,i)=>Object.is(x,rb.v[i])))
