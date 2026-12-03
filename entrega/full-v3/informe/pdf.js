// Imprime un HTML a PDF con Chromium sin cabeza por el protocolo de depuración (DevTools). Lo usa hacer_informe.py.
// uso: node pdf.js <chrome> <html> <pdf> <userdir>
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const [chrome,html,pdf,ud]=process.argv.slice(2);
fs.mkdirSync(ud,{recursive:true});
const p=spawn(chrome,['--headless','--no-sandbox','--disable-gpu','--no-first-run','--disable-background-networking','--disable-sync','--disable-component-update','--disable-extensions','--remote-debugging-port=0','--user-data-dir='+ud,'about:blank'],{stdio:['ignore','ignore','pipe']});
let buf='';const t0=Date.now();
p.stderr.on('data',d=>{buf+=d;const m=buf.match(/DevTools listening on (ws:\/\/\S+)/);if(m&&!go.started){go.started=1;go(m[1]);}});
function go(wsurl){
  fetch(wsurl.replace('ws://','http://').replace(/\/devtools\/browser\/.*/,'/json/list')).then(r=>r.json()).then(list=>{
   const pg=list.find(x=>x.type==='page');const ws=new WebSocket(pg.webSocketDebuggerUrl);let id=0;const pend={};
   const send=(m,params={})=>new Promise(res=>{const i=++id;pend[i]=res;ws.send(JSON.stringify({id:i,method:m,params}));});
   ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pend[m.id]){pend[m.id](m);delete pend[m.id];}};
   ws.onopen=async()=>{
     await send('Page.enable');
     await send('Page.navigate',{url:'file://'+path.resolve(html)});
     await new Promise(r=>setTimeout(r,3000));
     const r=await send('Page.printToPDF',{printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#666"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',marginTop:0.6,marginBottom:0.7,marginLeft:0.7,marginRight:0.7});
     if(r.error){console.error(r.error);process.exit(2);}
     fs.writeFileSync(pdf,Buffer.from(r.result.data,'base64'));console.log('PDF',pdf,((Date.now()-t0)/1000)+' s');
     ws.close();p.kill();process.exit(0);
   };
  }).catch(e=>{console.error(e);p.kill();process.exit(3);});
}
go.started=0;
setTimeout(()=>{console.error('tiempo agotado; stderr:\n'+buf.slice(-800));p.kill();process.exit(4);},90000);
