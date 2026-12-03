// matematicas/a4_repuntuar.js — P2-79: repuntúa la medida 5 de A4 (LN en reposo, con las lLN2F_a) de TODAS las corridas en red, separando la red actual y la × 0,4,
// con juzgarA4 de banco/f3/puntuacion_red.js. Matemático, 27/11/2026. Uso: node matematicas/a4_repuntuar.js
const fs=require('fs'),path=require('path'),EQ='~/jarvis-hud/fly/fusion/ln/equipo';const P=require(EQ+'/banco/f3/puntuacion_red.js');const d=EQ+'/banco/resultados/';
const media=a=>a.reduce((x,y)=>x+y,0)/a.length;const g={};
for(const f of fs.readdirSync(d).filter(f=>/^(integrar_|m2t0_x4_)/.test(f)&&f.endsWith('.json'))){let j;try{j=JSON.parse(fs.readFileSync(d+f))}catch{continue}if(!Array.isArray(j.full))continue;
 const red=(j.info&&j.info.K_LNEXC_FULL)?'x0,4':((j.opciones_red_cambiadas&&JSON.stringify(j.opciones_red_cambiadas).includes('cansancio'))||/CANS/.test(JSON.stringify(j.info||{}))?'cans':'actual');
 const nm=j.candidato&&j.candidato.carpeta?String(j.candidato.carpeta).split(/[\\/]+/).filter(Boolean).pop():j.cand;const cand=({uso:'red-actual',f1:'fase1'})[nm]||nm;const k=cand+(j.full_tipos==='b'?'·b':'')+' | '+red;(g[k]=g[k]||{}); g[k][j.semilla]=g[k][j.semilla]&&g[k][j.semilla].c>(j.corrida||f)?g[k][j.semilla]:{c:j.corrida||f,m:P.medidasA4(j)}}
const ref=Object.values(g['red-actual | actual']).map(x=>x.m);const col=L=>Object.fromEntries(['LN_reposo','LN_reposo_sin_lLN2F_a'].map(k=>[k,L.map(m=>m[k]).filter(Number.isFinite)]));
const cr=col(ref);for(const [k,v] of Object.entries(g).sort()){const L=Object.values(v).map(x=>x.m);const J=P.juzgarA4(col(L),cr);const m=J.LN_reposo;console.log(k.padEnd(40),'n',L.length,'LN',m.cand,'(sin a',(media(col(L).LN_reposo_sin_lLN2F_a)).toFixed(2)+')','hoy',m.hoy,'→',m.estado)}
