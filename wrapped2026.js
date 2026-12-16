/* ETOP Wrapped 2026 | standalone campaign UI. No student-level data. */
(()=>{'use strict';
if(window.ETOPWrapped2026)return;
window.ETOPWrapped2026={version:'2026-v4-crm-5visits'};
const BASE='https://tutoriaonlinepostgrado.github.io/sitiowebetop/wrapped2026/';
const CAMPAIGN='etop_wrapped_2026_v4_crm';
const TUTORS=new Set(['ALYSON_HERNANDEZ','BARBARA_ROJAS','CARLA_PENA','CONSTANZA_CONTRERAS','CONSUELO_PARGA','DANITZA_JANSEN','FRANCISCA_INDA','HANS_NOVAKOVIC','HECTOR_TAPIA','JAVIERA_ROJAS','KIMBERLY_JORQUERA','MARIA_FERNANDA_GONZALEZ','MARTA_GONZALEZ','NOEMI_PAZ','ORIETTA_CORTES','PAULA_PARDO','SYLVIA_VALENZUELA']);
const slug=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toUpperCase().replace(/[^A-Z0-9]+/g,'_').replace(/^_|_$/g,'');
const session=()=>{try{return typeof sesionGlobalETOP==='function'?sesionGlobalETOP():JSON.parse(localStorage.getItem('etop_usuario_sesion')||'null')}catch(_){return null}};
const read=k=>{try{return localStorage.getItem(k)==='1'}catch(_){return false}};
const write=k=>{try{localStorage.setItem(k,'1')}catch(_){}};
const memory=new Set();
const AUTO_LIMIT=5;
const autoMemory=new Map();
const autoKey=x=>x.key+'|auto_visits_v1';
function autoCount(x){
 const k=autoKey(x);let n=0;
 try{n=Number.parseInt(localStorage.getItem(k)||'0',10)||0}catch(_){}
 return Math.min(AUTO_LIMIT,Math.max(0,n,autoMemory.get(k)||0));
}
function recordAuto(x){const k=autoKey(x),n=Math.min(AUTO_LIMIT,autoCount(x)+1);autoMemory.set(k,n);try{localStorage.setItem(k,String(n))}catch(_){}return n;}
const style=document.createElement('style');
style.textContent=`
#etopWrappedDialog{position:fixed;inset:0;margin:auto;border:1px solid #7853b5;border-radius:24px;padding:0;max-width:calc(100vw - 24px);max-height:calc(100dvh - 22px);width:min(550px,calc(100vw - 24px));background:#100d1c;color:white;box-shadow:0 22px 85px #000a;font-family:Segoe UI,system-ui,sans-serif;overflow:hidden;z-index:2147483000}
#etopWrappedDialog::backdrop{background:rgba(4,8,20,.76);backdrop-filter:blur(4px)}
#etopWrappedDialog[open]{display:flex;flex-direction:column}
#etopWrappedDialog.ew-viewing{width:min(1160px,calc(100vw - 20px));height:calc(100dvh - 20px);max-height:calc(100dvh - 20px)}
#etopWrappedDialog.ew-viewing.ew-wide{width:min(1720px,calc(100vw - 20px))}
#etopWrappedDialog .ew-head{padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid #ffffff18;flex:0 0 auto}
#etopWrappedDialog .ew-brand{color:#d8b4fe;font-weight:900;font-size:12px;letter-spacing:1.6px}
#etopWrappedDialog .ew-count{color:#d4c4ee;font-size:12px;font-weight:700;text-align:right}
#etopWrappedDialog .ew-launch{padding:24px 28px 30px;text-align:center;background:radial-gradient(ellipse at 70% 10%,#51237a,#171126 70%);overflow:auto}
#etopWrappedDialog .ew-year{font-size:clamp(65px,17vw,110px);font-weight:900;color:#d8b4fe;line-height:1.02;letter-spacing:-5px;text-shadow:0 0 40px #a855f777;margin:4px 0}
#etopWrappedDialog h2{font-size:clamp(21px,5vw,28px);color:white;margin:18px 0 12px;line-height:1.18;font-weight:850}
#etopWrappedDialog p{color:#ddd6f4;font-size:14px;line-height:1.55;margin:8px 0}
#etopWrappedDialog .ew-small{font-size:11px;color:#bfb3d5}
#etopWrappedDialog button,#etopWrappedEntry{font:700 13px Segoe UI,system-ui,sans-serif;cursor:pointer;border-radius:10px;min-height:40px;padding:9px 16px;border:0}
#etopWrappedDialog .ew-primary{background:#c084fc;color:#170725;box-shadow:0 5px 20px #a855f744}
#etopWrappedDialog .ew-primary:disabled{opacity:.5;cursor:not-allowed}
#etopWrappedDialog .ew-muted{background:#ffffff15;border:1px solid #ffffff20;color:white}
#etopWrappedDialog .ew-launch .ew-primary{width:100%;margin:18px 0 7px;padding:13px}
#etopWrappedDialog .ew-viewport{display:none;position:relative;flex:1 1 0;min-height:0;min-width:0;background:#090b10}
#etopWrappedDialog.ew-viewing .ew-launch{display:none}
#etopWrappedDialog.ew-viewing .ew-viewport{display:block;height:auto;min-height:0}
#etopWrappedDialog iframe{position:absolute;inset:0;display:block;width:100%;height:100%;border:0;background:#090b10}
#etopWrappedDialog.ew-viewing .ew-foot{display:flex}
#etopWrappedDialog .ew-foot{display:none;align-items:center;justify-content:space-between;gap:8px;padding:8px 15px;flex:0 0 auto;border-top:1px solid #ffffff18}
#etopWrappedDialog .ew-foot .ew-small{max-width:60%}
#etopWrappedDialog .ew-error{display:none;padding:20px;background:#21162e;text-align:center;position:absolute;inset:0;align-content:center}
#etopWrappedDialog .ew-error.open{display:grid}
#etopWrappedDialog .ew-error button{margin:5px}
#etopWrappedEntry{position:fixed;bottom:max(16px,env(safe-area-inset-bottom));right:18px;z-index:4900;background:#291942;color:#e9d5ff;border:1px solid #a855f7;box-shadow:0 6px 30px #0006;font-size:12px}
#etopWrappedEntry[hidden]{display:none!important}
@media(max-width:550px){#etopWrappedDialog{max-width:calc(100vw - 12px);width:calc(100vw - 12px);border-radius:18px}#etopWrappedDialog.ew-viewing{height:calc(100dvh - 12px);max-height:calc(100dvh - 12px);width:calc(100vw - 12px)}#etopWrappedDialog.ew-viewing .ew-viewport{height:auto}#etopWrappedDialog .ew-head{padding:11px}#etopWrappedDialog .ew-foot{padding:7px 8px}#etopWrappedDialog .ew-foot .ew-small{font-size:10px}#etopWrappedDialog .ew-foot button{font-size:11px;padding:6px 10px}#etopWrappedEntry{bottom:12px;right:12px}}
`;
document.head.appendChild(style);
const dialog=document.createElement('dialog');dialog.id='etopWrappedDialog';dialog.setAttribute('aria-labelledby','ewTitle');
dialog.innerHTML='<div class="ew-head"><div class="ew-brand" id="ewBrand">✦ ETOP 2026 · TU AÑO EN CIFRAS</div><span class="ew-count" id="ewCount">TU HISTORIA</span></div><div class="ew-launch"><div class="ew-year">2026</div><div class="ew-brand">TU AÑO · TU HISTORIA · TU IMPACTO</div><h2 id="ewTitle"></h2><p id="ewIntro"></p><button type="button" class="ew-primary" id="ewStart">▶ Descubrir mi año</button><p class="ew-small">Completa el recorrido para cerrar esta comunicación. Puedes avanzar a tu ritmo, con o sin música.</p></div><div class="ew-viewport"><iframe id="ewReport" title="ETOP 2026 · Resumen anual" sandbox="allow-scripts allow-modals" referrerpolicy="no-referrer"></iframe><div class="ew-error" id="ewError"><p>No hemos podido cargar el informe. Tu lectura sigue pendiente.</p><button class="ew-primary" id="ewRetry">Reintentar</button><button class="ew-muted" id="ewWork">Continuar por ahora</button></div></div><div class="ew-foot"><span class="ew-small" id="ewStatus">Visita todas las historias para finalizar.</span><button type="button" class="ew-primary" id="ewDone" disabled>Finalizar y cerrar</button></div>';
const entry=document.createElement('button');entry.id='etopWrappedEntry';entry.type='button';entry.hidden=true;entry.textContent='✦ Mi año en cifras 2026';
document.body.append(dialog,entry);
const $=id=>document.getElementById(id);
let current=null,required=false,seen=new Set(),nonce='',timer=null,loaded=false,suppressed='',total=8;
function assigned(){
 const s=session();if(!s||!s.email)return null;
 const code=slug(s.tutor),coord=s.rol==='COORDINACION';
 if(!coord&&(!TUTORS.has(code)||s.rol!=='TUTOR'))return null;
 const file=coord?'coordinacion.html':code+'.html';
 return {id: String(s.email).toLowerCase().trim()+'|'+file, key:CAMPAIGN+'|'+String(s.email).toLowerCase().trim()+'|'+file,file,coord,name:coord?'Coordinación ETOP':String(s.tutor).trim().split(' ')[0].toLowerCase().replace(/^./,a=>a.toUpperCase())};
}
function completed(x){return read(x.key)||memory.has(x.key)}
function close(){clearTimeout(timer);$('ewReport').src='about:blank';if(dialog.open)dialog.close();dialog.classList.remove('ew-viewing','ew-wide');}
function progress(){
 $('ewCount').textContent=seen.size+' / '+total+' historias';
 $('ewDone').disabled=required&&seen.size<total;
 $('ewStatus').textContent=seen.size>=total?'¡Recorrido completo! Ya puedes finalizar.':required?'Completa todas las historias para cerrar.':'Puedes cerrar y volver cuando quieras.';
}
function open(report){if(dialog.open)return false;current=report;$('ewBrand').textContent=report.coord?'✦ ETOP 2026 · NUESTRO AÑO EN CIFRAS':'✦ ETOP 2026 · TU AÑO EN CIFRAS';required=!completed(report);seen.clear();loaded=false;dialog.classList.remove('ew-viewing','ew-wide');$('ewError').classList.remove('open');$('ewTitle').textContent=report.coord?'El año de nuestro equipo merece ser contado.':report.name+', tu año merece ser contado.';$('ewIntro').textContent=report.coord?'Descubre los resultados y desafíos del equipo ETOP, comparados con 2025.':'Cada estudiante, cada curso y cada desafío cuentan. Descubre la historia que construiste este 2026.';$('ewStart').textContent=report.coord?'▶ Ver informe de coordinación':'▶ Descubrir mi año';$('ewCount').textContent='TU HISTORIA';dialog.showModal();$('ewStart').focus();return true;}
function start(){
 if(!current)return; clearTimeout(timer);seen.clear();loaded=false;
 nonce=(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
 dialog.classList.add('ew-viewing');dialog.classList.toggle('ew-wide',current.coord);
 $('ewError').classList.remove('open');progress();$('ewReport').src=BASE+current.file+'?v=20261216-lectura01#etopWrapped='+encodeURIComponent(nonce);
 timer=setTimeout(()=>{if(!loaded)$('ewError').classList.add('open')},16000);
}
$('ewStart').onclick=start;$('ewRetry').onclick=start;
$('ewWork').onclick=()=>{suppressed=current?.id||'';close()}; // only on load failure; remains pending
$('ewDone').onclick=()=>{if(required&&seen.size<total)return;if(current&&seen.size>=total){memory.add(current.key);write(current.key)}close();sync()};
dialog.addEventListener('cancel',e=>{e.preventDefault();if(!required)close()});
entry.onclick=()=>{const x=assigned();if(x)open(x)};
window.addEventListener('message',e=>{
 if(e.source!==$('ewReport').contentWindow||!dialog.open||!current||!e.data||e.data.campaign!==CAMPAIGN||e.data.nonce!==nonce)return;
 if(e.data.type==='ready'){loaded=true;clearTimeout(timer);$('ewError').classList.remove('open');}
 if(e.data.type==='visited'&&Number.isInteger(e.data.index)&&e.data.index>=0&&e.data.index<total){seen.add(e.data.index);progress()}
});
let lastId='',autoShownFor='';
function sync(){
 const x=assigned();if(!x){entry.hidden=true;if(dialog.open)close();current=null;lastId='';autoShownFor='';return}
 if(lastId!==x.id){if(dialog.open)close();suppressed='';autoShownFor='';lastId=x.id}
 entry.hidden=false;entry.textContent=completed(x)?'✦ Revive tu año en cifras 2026':'🎁 Resumen anual ETOP pendiente';
 if(autoShownFor!==x.id&&autoCount(x)<AUTO_LIMIT&&suppressed!==x.id&&!dialog.open&&!document.querySelector('.etop-login-overlay.open')){
   if(open(x)){autoShownFor=x.id;recordAuto(x)}
 }
}
window.addEventListener('storage',sync);window.addEventListener('focus',sync);
setInterval(sync,850);sync();
})();


