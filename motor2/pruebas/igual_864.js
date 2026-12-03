// motor2/pruebas/igual_864.js (técnico, 23/11/2026): ¿full2.js actual = 864035c0 (OK del revisor) BIT A BIT donde ya convergía?
//   Bases nuevas de la etapa 0 v2 (B1: Ping 3,5 τ 3580 TEH1 g_Na 256 g_Kdr 0,1; B2: Ping 5 τ 1500 TEH1 g_Na 181,019 g_Kdr 0,1) × módulos de la etapa 1
//   (M0, M1 g_l 0,3 τ_l 2 s, M2, M2×2, M2 τ 400, M3 'wang' y 'lin', M4 0,125 y 0,25, M5): reposo, pasivo estacionario Y 'protocolo', y 3 s de 3C (sello + 50 pA + ruido).
'use strict'
const path = require('path'), N = require('../full2.js'), O = require('./full2_864035c0.js'), { sha, ou } = require('./comun.js')
console.log(`IGUAL 864035c0 · actual ${sha(path.join(__dirname, '..', 'full2.js')).slice(0, 8)} · viejo ${sha(path.join(__dirname, 'full2_864035c0.js')).slice(0, 8)}`)
const T0 = N.cargarTabla(), bases = { B1: { h: 'Ping', ka: 3.5, tau: 3580, s: 'TEH1', gNa: 256, gK: 0.1 }, B2: { h: 'Ping', ka: 5, tau: 1500, s: 'TEH1', gNa: 181.019, gK: 0.1 } }
const mods = { M0: [[], {}, 0], M1: [[], { kca_Al: 0.3 / 15.94 }, 0], M2: [['M2_kvD'], {}, 0], M2x2: [['M2_kvD_x2'], {}, 0], M2t400: [['M2_kvD', 'M2_kvD_tau400'], {}, 0], M3w: [[], {}, 'wang'], M3l: [[], {}, 'lin'], M4a: [['B_0125'], {}, 0], M4b: [['B_025'], {}, 0], M5: [['shab_hK_vh40'], {}, 0] }
let f = 0
for (const [bn, b] of Object.entries(bases)) for (const [mn, [vs, extra, P]] of Object.entries(mods)) {
  const tab = F => { const dens = { cuerpo: { kca_A: 3 / 15.94, ...extra }, siz: { para: b.gNa, shab: b.gK, kca_A: 3 / 15.94, ...extra } }
    let T = F.aplicarVariantes({ ...T0, variantes: { ...T0.variantes, d: { parche: { densidades_nSporPF: dens } } } }, ['EK_3C', ...vs, 'd']); return F.variantePara(T, { h: b.h, ka: b.ka, P, s: b.s, tauLenta_ms: b.tau }) }
  const corre = F => { const out = {}; try { const r = F.rPasivaPara(tab(F), { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida: 'estacionario' }); out.est = [r.Rsello, r.union_nS]
      const rp = F.rPasivaPara(tab(F), { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida: 'protocolo' }); out.prot = [rp.Rsello, rp.union_nS]
      const S = F.crearSola(rp.P, { dt: 0.05 }), n = ou(3, 60, 10), v = [], ts = []; S.onSpike((i, t) => ts.push(t)); out.rep = S.reposoV()
      for (let q = 0; q < 3000; q++) { S.setCurrent(0, (q >= 1000 ? 50 : 0) + n(1) + 1000 * (0 - S.v(0)) / rp.Rsello); S.run(1); v.push(S.v(0)) } out.v = v; out.ts = ts } catch (e) { out.err = e.message } return out }
  const a = corre(N), o = corre(O), ig = (x, y) => JSON.stringify(x) === JSON.stringify(y) && (!x || !Array.isArray(x) || x.every((q, k) => Object.is(q, y[k])))
  const ok = ig(a.err, o.err) && ig(a.est, o.est) && ig(a.prot, o.prot) && ig(a.rep, o.rep) && ig(a.v, o.v) && ig(a.ts, o.ts); if (!ok) f++
  console.log(`  ${ok ? '✓' : '✗'} ${bn} ${mn}: ${a.err ? 'error en los dos: ' + a.err.slice(0, 70) : `pasivo est. y protocolo, reposo, 3 s de 3C (${a.ts.length} disparos) ${ok ? 'idénticos bit a bit' : 'DISTINTOS'}`}${!ok && o.err ? ' [viejo: ' + o.err.slice(0, 60) + ']' : ''}`) }
console.log(f ? `IGUAL_864_FALLA (${f})` : 'IGUAL_864_OK')
