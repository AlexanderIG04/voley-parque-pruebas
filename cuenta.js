// Cuentas: entrar con Google y guardar el progreso en el servidor. Sin cuenta, todo sigue igual (invitado).
(()=>{
const P='pruebas-voley',CLIENT_ID='137589867512-p17oa478iebu6o7fmcpuu32lbjb2o3dm.apps.googleusercontent.com';
const URL_=CLUB.replace(/club$/,'cuenta'),META=P+'-cuenta',GAMES=P+'-partidas';
const KEYS=['','-cara','-historia','-liga','-pareja','-premium','-tutorial','-yo']; // sonido y gráficos son de cada móvil
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
let meta=null;try{meta=JSON.parse(get(META))}catch(e){}
const keepMeta=()=>set(META,meta?JSON.stringify(meta):null);
const collect=()=>{const d={};for(const k of KEYS){const v=get(P+k);if(v!==null)d[k]=v}return d};
const sig=d=>JSON.stringify(KEYS.map(k=>d[k]??null));
const info=d=>{const o=(k,def)=>{try{return JSON.parse(d[k])||def}catch(e){return def}},l=o('-liga',{}),h=o('-historia',[]),s=o('',{});
  return{name:s.n0||'',cups:l.cups|0,stars:l.stars|0,story:(Array.isArray(h)?h:[]).reduce((a,b)=>a+(b|0),0)}};
const progress=d=>{const i=info(d);return!!(i.name||i.cups||i.stars||i.story)};
const call=async(body,keepalive)=>{const r=await fetch(URL_,{method:'POST',body:JSON.stringify(body),keepalive}),j=await r.json();j.status=r.status;return j};
const inMenu=()=>['home','settings'].includes($('menu').dataset.screen)&&$('menu').style.display!=='none'&&!net.on;
const apply=(data,rev)=>{for(const k of KEYS)set(P+k,data[k]??null);meta.rev=rev;meta.hash=sig(data);keepMeta();location.reload()};

const css=document.createElement('style');css.textContent=`
#acc{display:flex;flex-direction:column;gap:8px;background:#0006;border:2px solid #6cc6ff;border-radius:14px;padding:12px;text-align:left;font-size:13px}
#acc b{font-size:15px}#acc p{margin:0}#acc label{display:flex;gap:8px;align-items:flex-start;margin:0;font-size:12px}#acc input{width:auto;flex:none;margin-top:2px}
#acc a{color:#9fd8ff}#acc .alt{margin:0}#gbtn{min-height:40px;display:flex;justify-content:center}#gbtn.off{opacity:.35;pointer-events:none}
#accchip{border:3px solid var(--ink);border-radius:20px;background:#fff;color:#14213d;font:900 13px system-ui;padding:6px 11px;margin-left:8px}
#accask{position:fixed;inset:0;z-index:195;display:flex;align-items:center;justify-content:center;background:#050b22e6;padding:16px;color:#fff;text-align:center}
#accask>div{background:#1b2d6b;border:3px solid var(--ink);border-radius:20px;padding:18px;max-width:340px;width:100%}
#accask button{display:block;width:100%;margin:10px 0 0;border:0;border-radius:14px;padding:12px;font:800 14px system-ui;background:#ffd34d;color:#14324a;text-align:left}
#accask button small{display:block;font-weight:600}`;
document.head.append(css);
const box=document.createElement('div');box.id='acc';document.querySelector('[data-name=settings] .panel').prepend(box);
const chip=document.createElement('button');chip.id='accchip';chip.type='button';chip.onclick=()=>screen('settings');$('cups').after(chip);
let msg='';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function draw(){
  chip.textContent=meta?'☁️ Guardado':'☁️ Entrar';
  if(meta){box.innerHTML=`<b>☁️ Tu cuenta</b><p>${esc(meta.email)}</p><p>ID de jugador: <strong>${esc(meta.id)}</strong></p><p>Tu progreso se guarda solo.</p>
      <button type="button" class="alt" id="accout">Cerrar sesión</button><button type="button" class="alt" id="accdel">🗑️ Borrar mi cuenta</button><p><a href="privacidad.html" target="_blank">Privacidad</a></p>`;
    $('accout').onclick=async()=>{try{await send();await call({op:'logout',token:meta.token})}catch(e){}meta=null;keepMeta();msg='Sesión cerrada. El progreso sigue en este móvil.';draw()};
    $('accdel').onclick=()=>ask('¿Borrar tu cuenta?','Se borran del servidor tu correo, tu ID y el progreso guardado. Lo que hay en este móvil no se toca.',[['Sí, borrar','No se puede deshacer',async()=>{
      try{const r=await call({op:'delete',token:meta.token});if(!r.ok)throw 0;meta=null;keepMeta();msg='Cuenta borrada.'}catch(e){msg='No se ha podido borrar. Prueba con conexión.'}draw()}],['No, volver','',()=>{}]]);
  }else{box.innerHTML=`<b>☁️ Guarda tu progreso</b><p>Entra con Google y no lo pierdas al cambiar de móvil.</p>
      <label><input type="checkbox" id="accage"><span>Tengo 14 años o más y acepto la <a href="privacidad.html" target="_blank">privacidad</a>.</span></label>
      <div id="gbtn" class="off"></div><p id="accmsg">${esc(msg)}</p>`;
    $('accage').onchange=()=>$('gbtn').classList.toggle('off',!$('accage').checked);google_();}
}
let gis=0;
function google_(){
  if($('menu').dataset.screen!=='settings'||meta)return;
  if(window.google&&google.accounts){if(gis<2){gis=2;google.accounts.id.initialize({client_id:CLIENT_ID,callback:r=>login(r.credential)})}
    google.accounts.id.renderButton($('gbtn'),{theme:'filled_blue',size:'large',text:'signin_with',shape:'pill',locale:'es',width:240});return}
  if(gis)return;gis=1;const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=google_;
  s.onerror=()=>{gis=0;const p=$('accmsg');if(p)p.textContent='Sin conexión con Google. Inténtalo luego.'};document.head.append(s);
}
function ask(title,text,options){
  const d=document.createElement('div');d.id='accask';d.innerHTML=`<div><h3>${title}</h3><p>${text}</p></div>`;
  for(const[a,b,f]of options){const btn=document.createElement('button');btn.type='button';btn.innerHTML=`${esc(a)}<small>${esc(b)}</small>`;btn.onclick=()=>{d.remove();f()};d.firstChild.append(btn)}
  document.body.append(d);
}
const line=d=>{const i=info(d);return`${i.name||'Sin nombre'} · 🏆 ${i.cups} · ⭐ ${i.stars} · historia ${i.story}`};
function choose(data,rev){ // dos progresos distintos: elige la persona, nunca se pisa solo
  if($('accask'))return;
  ask('¿Qué progreso quieres?','Hay uno guardado en tu cuenta y otro distinto en este móvil. El que no elijas se perderá.',[
    ['El de mi cuenta',line(data),()=>apply(data,rev)],
    ['El de este móvil',line(collect()),async()=>{meta.rev=rev;meta.hash='';keepMeta();await send();draw()}]]);
}
async function login(credential){
  try{
    const r=await call({op:'login',credential,age:true});
    if(!r.token){msg=r.error==='edad'?'Para crear la cuenta hay que tener 14 años o más.':r.error||'No se ha podido entrar.';draw();return}
    meta={token:r.token,id:r.id,email:r.email,rev:r.rev,hash:''};keepMeta();msg='';
    const local=collect();
    if(!r.data){await send()}
    else if(sig(r.data)===sig(local)){meta.hash=sig(local);keepMeta()}
    else if(!progress(local))apply(r.data,r.rev);
    else choose(r.data,r.rev);
    draw();
  }catch(e){msg='No se ha podido entrar. Revisa la conexión.';draw()}
}
let busy=false;
async function send(force,keepalive){
  if(!meta||busy||$('accask')||(liga&&!liga.res))return; // en mitad de un partido de carrera no se guarda nada
  const data=collect(),h=sig(data),dirty=h!==meta.hash,games=+get(GAMES)||0;
  if(!dirty&&!games&&!force)return;
  busy=true;
  try{
    const r=await call({op:'sync',token:meta.token,rev:meta.rev,data:dirty?data:undefined,games},keepalive);
    if(r.status===401){meta=null;keepMeta();draw();return}
    if(r.status!==200)return;
    set(GAMES,String(Math.max(0,(+get(GAMES)||0)-games)));
    if(r.conflict){if(inMenu())choose(r.data,r.rev)}
    else if(dirty){meta.rev=r.rev;meta.hash=h;keepMeta()}
    else if(r.rev>meta.rev&&r.data&&inMenu()&&sig(collect())===h)apply(r.data,r.rev); // se jugó en otro móvil
  }catch(e){}finally{busy=false}
}
{const cine_=startCine;startCine=function(type,...rest){if(type==='end'&&meta)set(GAMES,String((+get(GAMES)||0)+1));return cine_(type,...rest)}}
setInterval(()=>send(),10000);
document.addEventListener('visibilitychange',()=>document.hidden?send(false,true):send(true));
new MutationObserver(()=>{if($('menu').dataset.screen==='settings')google_();else send()}).observe($('menu'),{attributes:true,attributeFilter:['data-screen']});
window.cuenta={login,send,draw,get meta(){return meta}};
draw();send(true);
})();
