// motor2/pruebas/c3_P.js (técnico, 22/11/2026; revisión 36, C3): el P del modelo solo entra por etiqueta y queda registrado. No simula la neurona (solo compila).
'use strict'
const { F2, tabla, cabecera } = require('./comun.js'); cabecera('C3 · P del modelo por etiqueta'); let f = 0
const T = tabla(), ok = (c, t) => { if (!c) f++; console.log(`  ${c ? '✓' : '✗'} ${t}`) }, falla = fn => { try { fn(); return null } catch (e) { return e.message } }
for (const [h, ka, P, esp] of [['ODowd', undefined, 'wang', T.P_modelo.todas['ODowd_ka4.3'].P_010], ['ODowd', 3.5, 'lin', T.P_modelo.todas['ODowd_ka3.5'].P_0205], ['Ping', 5, 'wang', T.P_modelo.todas['Ping_ka5'].P_010], ['Ping', undefined, 0, 0]]) {
  const Q = F2.variantePara(T, { h, ka, P }); ok(Q.canales.para.grupos[0].suelo === esp && Q._P_usado.valor === esp, `h ${h} · k_a ${ka ?? 'tabla'} · P '${P}' → suelo ${Q.canales.para.grupos[0].suelo} (P_modelo ${esp}); registrado ${JSON.stringify(Q._P_usado)}`) }
ok(/RECHAZADO/.test(falla(() => F2.variantePara(T, { P: 0.10 })) || ''), 'P = 0,10 (número suelto, el MEDIDO) → rechazado')
ok(/RECHAZADO/.test(falla(() => F2.variantePara(T, { P: 0.0412 })) || ''), 'P = 0,0412 (número suelto, aunque sea el del modelo) → rechazado')
ok(/no viene de variantePara/.test(falla(() => { const Q = JSON.parse(JSON.stringify(T)); Q.canales.para.grupos[0].suelo = 0.205; Object.assign(Q.densidades_nSporPF.siz, { para: 50, shab: 5, kca_A: 0 }); Object.assign(Q.densidades_nSporPF.cuerpo, { shab: 1, kca_A: 0 }); F2.compilarModelo({ ...Q, uniones: [{ R_MOhm: 51 }, { nS: 1.6 }] }) }) || ''), 'suelo de Para puesto a mano en la tabla (0,205) → compilarModelo se niega')
ok(/serie de h∞ desconocida/.test(falla(() => F2.variantePara(T, { h: 'Otra', P: 'wang' })) || ''), 'serie de h∞ desconocida → rechazada')
ok(/m_vh/.test(falla(() => F2.variantePara(F2.aplicarVariantes(T, ['m_vh_m30']), { P: 'lin' })) || ''), "variante m_vh_m30 con P 'lin' → rechazada (P_modelo no calculado)")
{ const Q = F2.variantePara(F2.aplicarVariantes(T, ['m_Gunay']), { P: 'lin' }); ok(Q._P_usado.valor === T.P_modelo.todas.ODowd_mGunay.P_0205, `m_Gunay con P 'lin' → ${Q._P_usado.valor} (fila ODowd_mGunay)`) }
console.log(f ? `C3_FALLA (${f})` : 'C3_OK')
