// Cuentas: entrar con Google y guardar el progreso en el servidor. Sin cuenta, todo sigue igual (invitado).
(()=>{
const P='pruebas-voley',CLIENT_ID='137589867512-p17oa478iebu6o7fmcpuu32lbjb2o3dm.apps.googleusercontent.com';
const URL_=CLUB.replace(/club$/,'cuenta'),META=P+'-cuenta',GAMES=P+'-partidas';
const KEYS=['','-cara','-historia','-liga','-pareja','-premium','-tutorial','-yo','-logo','-aurasaque','-auraataque']; // sonido y gráficos son de cada móvil
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
let meta=null;try{meta=JSON.parse(get(META))}catch(e){}
const keepMeta=()=>set(META,meta?JSON.stringify(meta):null);
// el nombre ya no se escribe: es el de tu cuenta; sin cuenta, uno de invitado fijo en este móvil
let guest=get(P+'-invitado');if(!guest){guest='Invitado'+(1000+Math.random()*9000|0);set(P+'-invitado',guest)}
const before=$('n0').value.trim();if(before&&!/^Invitado\d{4}$/.test(before)&&!get(P+'-antes'))set(P+'-antes',before); // se propone al crear el nombre
const collect=()=>{const d={};for(const k of KEYS){const v=get(P+k);if(v!==null)d[k]=v}return d};
const sig=d=>JSON.stringify(KEYS.map(k=>d[k]??null));
const info=d=>{const o=(k,def)=>{try{return JSON.parse(d[k])||def}catch(e){return def}},l=o('-liga',{}),h=o('-historia',[]),s=o('',{});
  return{name:s.n0||'',cups:l.cups|0,stars:l.stars|0,story:(Array.isArray(h)?h:[]).reduce((a,b)=>a+(b|0),0)}};
const progress=d=>{const i=info(d);return!!(i.cups||i.stars||i.story||d['-cara'])}; // el nombre de invitado no cuenta como progreso
const call=async(body,keepalive)=>{const r=await fetch(URL_,{method:'POST',body:JSON.stringify(body),keepalive}),j=await r.json();j.status=r.status;return j};
const inMenu=()=>['home','settings'].includes($('menu').dataset.screen)&&$('menu').style.display!=='none'&&!net.on;
const apply=(data,rev)=>{for(const k of KEYS)set(P+k,data[k]??null);meta.rev=rev;meta.hash=sig(data);keepMeta();location.reload()};

const css=document.createElement('style');css.textContent=`
#acc{display:flex;flex-direction:column;gap:8px;background:#0006;border:2px solid #6cc6ff;border-radius:14px;padding:12px;text-align:left;font-size:13px}
#acc b{font-size:15px}#acc .nick{font:italic 900 24px system-ui;color:#ffd34d}#acc .hint{font-size:12px;opacity:.75}
#accnick{width:100%!important;margin:0!important;padding:11px;border:3px solid #ffd34d;border-radius:12px;background:#fff;color:#14213d;font:900 17px system-ui;text-align:center}
#acc #accnickok{width:100%;margin:0;padding:11px;border:0;border-radius:12px;background:#ffd34d;color:#14213d;font:900 14px system-ui}
.nickbig{display:block;font:italic 900 28px system-ui;color:#ffd34d;margin-bottom:6px}
#n0{display:none}#nametag{display:block;width:100%;margin:0;padding:8px;border:0;background:none;box-shadow:none;color:#fff;font:700 18px system-ui;text-align:center}
#nametag small{display:block;font:800 12px system-ui;color:#ffd34d;margin-top:2px}#nametag:disabled{opacity:1;cursor:default}#acc p{margin:0}#acc label{display:flex;gap:8px;align-items:flex-start;margin:0;font-size:12px}#acc input{width:auto;flex:none;margin-top:2px}
#acc a{color:#9fd8ff}#acc .alt{margin:0}#gbtn{min-height:40px;display:flex;justify-content:center}#gbtn.off{opacity:.35;pointer-events:none}
#accchip{border:3px solid var(--ink);border-radius:20px;background:#fff;color:#14213d;font:900 13px system-ui;padding:6px 11px;margin-left:8px}
#accask{position:fixed;inset:0;z-index:195;display:flex;align-items:center;justify-content:center;background:#050b22e6;padding:16px;color:#fff;text-align:center}
#accask>div{background:#1b2d6b;border:3px solid var(--ink);border-radius:20px;padding:18px;max-width:340px;width:100%}
#accask button{display:block;width:100%;margin:10px 0 0;border:0;border-radius:14px;padding:12px;font:800 14px system-ui;background:#ffd34d;color:#14324a;text-align:left}
#accask button small{display:block;font-weight:600}
#accask button.soft{background:none;border:2px solid #ffffff55;color:#fff;text-align:center;margin-top:18px}
#accask button.red{background:#c62f3b;color:#fff;text-align:center;margin-top:18px}#accask button.red:disabled{opacity:.35}
#accask input{width:100%;margin:4px 0 0;padding:11px;border:0;border-radius:12px;font:900 18px system-ui;text-align:center;text-transform:uppercase;letter-spacing:2px}
#acc .acclink{align-self:center;width:auto;margin:6px 0 0;padding:4px 8px;border:0;background:none;box-shadow:none;color:#aab8e8;font:700 12px system-ui;text-decoration:underline}
#accopts{display:flex;flex-direction:column;align-items:center;gap:10px;border-top:1px solid #ffffff33;padding-top:10px}#accopts[hidden]{display:none}
#accopts #accout{width:100%;margin:0;padding:9px;border:2px solid #ffffff55;border-radius:12px;background:none;box-shadow:none;color:#fff;font:800 13px system-ui}
#accopts .danger{margin-top:18px;color:#ff9aa2}`;
css.textContent+=`
#logos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#acc #logos button{margin:0;padding:4px;border:3px solid transparent;border-radius:50%;background:none;box-shadow:none;aspect-ratio:1}
#logos img{display:block;width:100%}#acc #logos button.on{border-color:#fff;background:#6cc6ff55}
#auras{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}
#auras h3{grid-column:1/-1;margin:6px 0 0;font:900 15px system-ui;text-align:left}#auras .auragift{grid-column:1/-1;background:#0006;border:2px solid #ff77c4;border-radius:14px;padding:10px;text-align:center}
#auras button{display:flex;flex-direction:column;align-items:center;gap:8px;border:3px solid var(--ink);border-radius:18px;background:#0b1538cc;padding:14px 8px;color:#fff;font:800 14px system-ui}
#auras button.on{border-color:#ffd34d}#auras button.locked{opacity:.9}#auras small{font:700 12px system-ui;color:#ffd34d;line-height:1.3}
#auras i{width:62px;height:62px;border-radius:50%;background:radial-gradient(circle,#fff 0 22%,#7db8ff 40%,#8a5cff66 62%,#0000 72%)}
#auras i.rosa{background:radial-gradient(circle,#fff 0 22%,#ff5fb4 40%,#ff1e9666 62%,#0000 72%);position:relative}
#auras i.rosa::after{content:'✦ ✦';position:absolute;inset:-4px -8px;color:#ffd0ea;font:normal 15px system-ui;text-align:left;letter-spacing:34px;white-space:nowrap}`;
document.head.append(css);
const perk=()=>{if(typeof net==='object'&&!net.on&&$('heroname'))$('n0').dispatchEvent(new Event('input'))};
// tienda: las auras se ven siempre; la rosa se desbloquea al entrar con Google
const owns=()=>!!meta&&Array.isArray(meta.gifts)&&meta.gifts.includes('rosa');
let founders=true,asked=false; // ¿sigue abierto el plazo del regalo?
function drawShop(){
  const box=$('auras'),mine=owns(),open=meta&&meta.founders!==undefined?meta.founders:founders;
  if(!meta&&!asked&&$('menu').dataset.screen==='shop'){asked=true;call({op:'founders'}).then(r=>{if(r.status===200){founders=!!r.open;drawShop()}}).catch(()=>asked=false)}
  const card=(slot,pink)=>{const on=(mine&&get(P+slot)==='rosa')===pink,locked=pink&&!mine;
    return`<button type="button" class="${locked?'locked':on?'on':''}" data-slot="${slot}" data-aura="${pink?'rosa':''}"><i class="${pink?'rosa':''}"></i>${locked?'🔒 ':''}${pink?'Rosa':'Clásica'}<small>${locked?meta?open?'Conectando…':'Ya no disponible':open?'Entra con Google ›':'Ya no disponible':on?'Puesta ✓':'Ponérmela'}</small></button>`};
  box.innerHTML=`<p class="auragift">${mine?'💛 <b>¡Gracias por estar desde el principio!</b> El aura rosa es tuya para siempre.':open?'⏳ <b>Regalo por tiempo limitado:</b> entra con Google y el aura rosa será tuya para siempre.':'El aura rosa fue un regalo para los primeros jugadores.'}</p>`
    +[['-aurasaque','Saque potente'],['-auraataque','Ataque fuerte']].map(([slot,name])=>`<h3>${name}</h3>${card(slot,false)}${card(slot,true)}`).join('');
  for(const b of box.querySelectorAll('button'))b.onclick=()=>{const{slot,aura}=b.dataset;
    if(aura&&!owns()){if(!meta&&open)screen('settings');return}
    set(P+slot,aura||null);drawShop();perk();send()};
}
const box=document.createElement('div');box.id='acc';document.querySelector('[data-name=settings] .panel').prepend(box);
const chip=document.createElement('button');chip.id='accchip';chip.type='button';chip.onclick=()=>screen('settings');$('cups').after(chip);
let msg='',manage=false; // cerrar sesión y borrar van plegados, para no tocarlos sin querer
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tag=document.createElement('button');tag.type='button';tag.id='nametag';tag.onclick=()=>screen('settings');$('n0').after(tag);
let typed='',renaming=false;
async function pickNick(n){
  const say=t=>{msg=t;draw()};
  if(!/^[A-Za-z0-9_ÁÉÍÓÚÜÑáéíóúüñ]{3,14}$/.test(n))return say('Usa de 3 a 14 letras, números o _ (sin espacios).');
  const why=e=>e==='ocupado'?'Ese nombre ya está cogido. Prueba con otro.':e==='novale'?'Ese nombre no está permitido. Prueba con otro.':'No se ha podido guardar.';
  // primero se pregunta al servidor, para avisar antes de confirmar
  try{const r=await call({op:'nick',token:meta.token,nick:n,dry:true});if(!r.ok)return say(why(r.error))}catch(e){return say('Sin conexión. Inténtalo luego.')}
  msg='';
  ask(meta.nick?'¿Cambiar tu nombre?':'¿Te llamarás así?',`<b class="nickbig">${esc(n)}</b>${meta.nick?'Es tu único cambio: después no habrá más.':'Solo podrás cambiarlo una vez más.'}`,[['Sí, quedármelo','',async()=>{
    try{const r=await call({op:'nick',token:meta.token,nick:n});
      if(r.ok){meta.nick=r.nick;meta.left=r.left;renaming=false;typed='';keepMeta();say('');save()}
      else say(why(r.error))}
    catch(e){say('Sin conexión. Inténtalo luego.')}}],['No, pensarlo mejor','',()=>{},'soft']]);
}
function draw(){
  drawShop();
  chip.textContent=meta?'☁️ '+(meta.nick||'Elige nombre'):'☁️ Entrar';
  const name=meta&&meta.nick||guest;if($('n0').value!==name){$('n0').value=name;$('n0').dispatchEvent(new Event('input'))}
  tag.innerHTML=meta&&meta.nick?`👤 <b>${esc(meta.nick)}</b>`:`👤 <b>${esc(guest)}</b><small>${meta?'Elige tu nombre de usuario ›':'Entra para tener tu nombre ›'}</small>`;
  const lg=get(P+'-logo');if(meta&&lg!==null&&window.LOGOS)tag.insertAdjacentHTML('afterbegin',`<img src="${LOGOS.url(+lg)}" alt="" style="width:34px;height:34px;vertical-align:middle;margin-right:6px">`);
  tag.disabled=!!(meta&&meta.nick);
  if(meta){box.innerHTML=`<b>☁️ Tu cuenta</b>${meta.nick&&!renaming?`<p class="nick">${esc(meta.nick)}</p><p class="hint">${meta.left?'Tu nombre de usuario. Puedes cambiarlo una vez más.':'Tu nombre de usuario ya es definitivo.'}</p>`
        :`<p><strong>${meta.nick?'Tu nuevo nombre':'Elige tu nombre de usuario'}</strong></p><p class="hint">De 3 a 14 letras, números o _. ${meta.nick?'Es tu único cambio.':'Después solo podrás cambiarlo una vez.'}</p>
        <input id="accnick" maxlength="14" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Nombre de usuario" placeholder="Nombre de usuario"><button type="button" id="accnickok">${meta.nick?'Cambiar a este nombre':'Quedarme este nombre'}</button>${meta.nick?'<button type="button" class="acclink" id="accnickno">Dejarlo como está</button>':''}<p id="accmsg">${esc(msg)}</p>`}<p>${esc(meta.email)}</p><p>ID de jugador: <strong>${esc(meta.id)}</strong></p><p>Tu progreso se guarda solo.</p>
      <p><strong>Tu logo</strong></p><div id="logos">${window.LOGOS?LOGOS.names.map((n,i)=>`<button type="button" data-logo="${i}" class="${get(P+'-logo')===String(i)?'on':''}" aria-label="${n}" aria-pressed="${get(P+'-logo')===String(i)}"><img src="${LOGOS.url(i)}" alt=""></button>`).join(''):''}</div>
      ${owns()&&!get(P+'-aurasaque')&&!get(P+'-auraataque')?'<p class="hint">💛 ¡Gracias por estar desde el principio! Tienes el aura rosa: póntela en la Tienda.</p>':''}
      <button type="button" class="acclink" id="accmore" aria-expanded="${manage}">Gestionar cuenta ${manage?'▴':'▾'}</button>
      <div id="accopts"${manage?'':' hidden'}>${meta.nick&&meta.left&&!renaming?'<button type="button" class="acclink" id="accren">Cambiar nombre de usuario (1 vez)</button>':''}<button type="button" id="accout">Cerrar sesión</button><a href="privacidad.html" target="_blank">Privacidad</a>
      <button type="button" class="acclink danger" id="accdel">Borrar mi cuenta</button></div>`;
    if($('accren'))$('accren').onclick=()=>{renaming=true;manage=false;msg='';typed='';draw()};
    if($('accnickno'))$('accnickno').onclick=()=>{renaming=false;msg='';draw()};
    if($('accnick')){const i=$('accnick');i.value=typed||(meta.nick?'':get(P+'-antes')||'').replace(/[^A-Za-z0-9_ÁÉÍÓÚÜÑáéíóúüñ]/g,'');i.oninput=()=>typed=i.value;$('accnickok').onclick=()=>pickNick(i.value.trim())}
    $('accmore').onclick=()=>{manage=!manage;draw()};
    for(const b of box.querySelectorAll('[data-logo]'))b.onclick=()=>{set(P+'-logo',b.dataset.logo);draw();perk();send()};
    $('accout').onclick=()=>ask('¿Cerrar sesión?','Tu progreso sigue en este móvil y en tu cuenta. Lo que juegues sin sesión no se guarda en la nube.',[['No, seguir con mi cuenta','',()=>{}],['Cerrar sesión','',async()=>{
      try{await send();await call({op:'logout',token:meta.token})}catch(e){}meta=null;manage=false;keepMeta();msg='Sesión cerrada. El progreso sigue en este móvil.';draw()},'soft']]);
    $('accdel').onclick=()=>ask('¿Borrar tu cuenta?','Se borran del servidor tu correo, tu ID y el progreso guardado. Lo que hay en este móvil no se toca. No se puede deshacer.',[['No, volver','',()=>{}],['Continuar','',confirmDelete,'soft']]);
  }else{box.innerHTML=`<b>☁️ Guarda tu progreso</b><p>Entra con Google y no lo pierdas al cambiar de móvil.</p><p>🎁 Elige tu logo y, por tiempo limitado, llévate el <strong>aura rosa</strong> para siempre.</p>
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
// segundo paso para borrar: hay que escribir la palabra
function confirmDelete(){
  ask('Último paso','Escribe BORRAR para eliminar tu cuenta para siempre.',[['No, volver','',()=>{}],['Borrar mi cuenta para siempre','',async()=>{
    try{const r=await call({op:'delete',token:meta.token});if(!r.ok)throw 0;meta=null;manage=false;keepMeta();msg='Cuenta borrada.'}catch(e){msg='No se ha podido borrar. Prueba con conexión.'}draw()},'red']]);
  const d=$('accask'),go=d.querySelector('button.red'),i=document.createElement('input');i.id='accword';i.setAttribute('aria-label','Escribe BORRAR');i.autocomplete='off';i.autocapitalize='characters';i.placeholder='BORRAR';
  go.disabled=true;i.oninput=()=>go.disabled=i.value.trim().toUpperCase()!=='BORRAR';d.querySelector('p').after(i);
}
function ask(title,text,options){
  const d=document.createElement('div');d.id='accask';d.innerHTML=`<div><h3>${title}</h3><p>${text}</p></div>`;
  for(const[a,b,f,cls]of options){const btn=document.createElement('button');btn.type='button';btn.className=cls||'';btn.innerHTML=`${esc(a)}<small>${esc(b)}</small>`;btn.onclick=()=>{d.remove();f()};d.firstChild.append(btn)}
  document.body.append(d);
}
const line=d=>{const i=info(d);return`🏆 ${i.cups} · ⭐ ${i.stars} · historia ${i.story}`};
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
    meta={token:r.token,id:r.id,email:r.email,nick:r.nick||'',left:r.left,rev:r.rev,hash:'',gifts:r.gifts||[],founders:r.founders};keepMeta();msg='';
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
    if((r.nick||'')!==(meta.nick||'')||r.left!==meta.left){meta.nick=r.nick||'';meta.left=r.left;renaming=false;keepMeta();draw()}
    if(r.gifts&&(String(r.gifts)!==String(meta.gifts)||r.founders!==meta.founders)){meta.gifts=r.gifts;meta.founders=r.founders;keepMeta();draw();perk()}
    set(GAMES,String(Math.max(0,(+get(GAMES)||0)-games)));
    if(r.conflict){if(inMenu())choose(r.data,r.rev)}
    else if(dirty){meta.rev=r.rev;meta.hash=h;keepMeta()}
    else if(r.rev>meta.rev&&r.data&&inMenu()&&sig(collect())===h)apply(r.data,r.rev); // se jugó en otro móvil
  }catch(e){}finally{busy=false}
}
{const cine_=startCine;startCine=function(type,...rest){if(type==='end'&&meta)set(GAMES,String((+get(GAMES)||0)+1));return cine_(type,...rest)}}
setInterval(()=>send(),10000);
document.addEventListener('visibilitychange',()=>document.hidden?send(false,true):send(true));
new MutationObserver(()=>{if($('menu').dataset.screen==='shop')drawShop();if($('menu').dataset.screen==='settings')google_();else{if(manage||renaming){manage=renaming=false;msg='';draw()}send()}}).observe($('menu'),{attributes:true,attributeFilter:['data-screen']});
window.cuenta={login,send,draw,get meta(){return meta}};
draw();send(true);
})();
