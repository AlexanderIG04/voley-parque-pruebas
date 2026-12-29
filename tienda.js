/* Tienda (en pruebas todo está desbloqueado): auras, marcos, fondos, títulos, logos, celebraciones y corona.
   Lo equipado viaja con el aspecto del jugador (look.eq), así lo ven también los demás en la sala. */
(()=>{
const KEY='pruebas-voley-equipo',LOGOKEY='pruebas-voley-logo';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const RAR={C:['Común','#5aa9ff'],R:['Rara','#4fd17a'],E:['Épica','#b377ff'],L:['Legendaria','#ffc93c']};
/* [id, nombre, rareza, cómo se consigue]. «tienda» = se compra; lo demás se gana jugando. Sin precios todavía */
const SHOP='Se compra en la tienda';
const AURAS={as:[[1,'Sombra','L','#1a1020'],[2,'Verde esmeralda','R','#14d73c'],[3,'Turquesa','R','#00afff'],[4,'Lila','C','#c36eff']],
  aa:[[1,'Rojo sombra','L','#eb0a1e'],[2,'Verde esmeralda','R','#14d73c'],[3,'Turquesa','R','#00afff'],[4,'Naranja','C','#ff6900']]};
const FR=[[0,'Estándar','C','De serie'],[1,'Cadena del columpio','R','Llega a Parque de noche'],[2,'Neón','E','Llega a la Liga de Campeones'],[3,'Colmillos del jabalí','L',SHOP],[4,'Del King','L',SHOP]];
const BG=[[0,'Sin fondo','C','De serie'],[1,'Atardecer en el columpio','E','Llega a Parque de tarde'],[2,'Final de Campeones','L','Llega a la Liga de Campeones']];
const TI=[[0,'El de serie','C','De serie'],[1,'Rey del columpio','R','Hazaña: gana 25 partidos'],[2,'Leyenda del parque','L','Hazaña: llega a Campeones'],[3,'El muro','R','Hazaña: 50 puntos de bloqueo'],[4,'Jabalí del vóley','L','Solo de regalo']];
// celebraciones: 1-6 de la tienda; 11-17 las del juego; 20 ninguna
const GEST=[[11,'Siuuu','C'],[12,'Dab','C'],[13,'Mortal','C'],[14,'Alegría','C'],[15,'Aplauso','C'],[16,'Breakdance','C'],[17,'Baile','C'],
  [1,'Columpiazo','L'],[2,'El avión','E'],[3,'Ronda de dúrum','E'],[4,'Selfie de equipo','R'],[5,'Voltereta de Flores','E'],[20,'Sin gesto','C']];
const gname=id=>(GEST.find(g=>g[0]===id)||[0,''])[1];
const TITLES=TI.map(x=>x[1]);
const mine=()=>{const e=read(),o={};for(const k of['as','aa','fr','bg','ti','co','ea'])if(e[k]>0)o[k]=e[k]|0;
  if(e.rn||!(e.e1||e.e2))o.rn=1;else for(const k of['e1','e2'])if(e[k]>0)o[k]=e[k]|0;return o};
const put_=(k,v)=>{const e=read();if(v)e[k]=v;else delete e[k];try{localStorage.setItem(KEY,JSON.stringify(e))}catch(x){}};

/* ---------- marcos, fondos y títulos (dibujados) ---------- */
const rnd=n=>{const v=Math.sin(n*91.7)*43758.5453;return v-Math.floor(v)};
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const logoImgs={};
function logoImg(i,done){
  if(!window.LOGOS)return;let im=logoImgs[i];
  if(!im){im=logoImgs[i]=new Image();im.src=LOGOS.url(i)}
  if(im.complete&&im.naturalWidth)done(im);else im.addEventListener('load',()=>done(im),{once:true});
}
const ring=(g,cx,cy,r,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke()};
const FRAMES=[null,
  g=>{g.strokeStyle='#dfe4ee';g.lineWidth=7;for(let k=0;k<22;k++){const a=k/22*6.283;g.save();g.translate(Math.cos(a)*105,Math.sin(a)*105);g.rotate(a+(k%2?1.57:0));g.beginPath();g.ellipse(0,0,15,8,0,0,7);g.stroke();g.restore()}},
  g=>{ring(g,0,0,105,'#1a1a30',18);g.shadowBlur=18;for(const[r,c]of[[105,'#ff4fa8'],[120,'#4fd8ff']]){g.shadowColor=c;ring(g,0,0,r,c,6)}g.shadowBlur=0},
  g=>{const gr=g.createLinearGradient(-110,-110,110,110);gr.addColorStop(0,'#8a5a38');gr.addColorStop(1,'#3d2414');ring(g,0,0,103,gr,16);
    for(const d of[-1,1]){g.fillStyle='#fff4d6';g.strokeStyle='#5a3a1c';g.lineWidth=4;g.beginPath();g.moveTo(d*40,108);g.quadraticCurveTo(d*140,92,d*128,-5);g.quadraticCurveTo(d*108,70,d*34,84);g.fill();g.stroke()}},
  g=>{const gr=g.createLinearGradient(-110,-110,110,110);gr.addColorStop(0,'#fff6c2');gr.addColorStop(.5,'#ffc93c');gr.addColorStop(1,'#c47f00');ring(g,0,0,103,gr,16);
    g.save();g.translate(0,-106);const k=g.createLinearGradient(0,-40,0,22);k.addColorStop(0,'#fff3a0');k.addColorStop(1,'#e39a00');g.fillStyle=k;g.strokeStyle='#6b4300';g.lineWidth=3.5;g.lineJoin='round';
    g.beginPath();g.moveTo(-42,20);g.lineTo(-50,-22);g.lineTo(-22,-2);g.lineTo(0,-34);g.lineTo(22,-2);g.lineTo(50,-22);g.lineTo(42,20);g.closePath();g.fill();g.stroke();
    for(const[x,c]of[[-22,'#1f7ae0'],[0,'#e0153a'],[22,'#1f7ae0']]){g.fillStyle=c;g.beginPath();g.arc(x,8,7,0,7);g.fill()}g.restore()}];
const badges={};
// logo con su marco: se devuelve por función porque el logo puede tardar en cargar
function badge(logo,frame,done){
  const key=logo+'-'+frame;if(badges[key])return done(badges[key]);
  logoImg(logo,im=>{const c=canvas(300,300),g=c.getContext('2d');g.translate(150,154);const r=frame?95:140;g.drawImage(im,-r,-r,r*2,r*2);if(FRAMES[frame])FRAMES[frame](g);done(badges[key]=c.toDataURL('image/png'))});
}
const bgs={};
function bg(id){
  if(!id)return'';if(bgs[id])return bgs[id];
  const w=856,h=540,c=canvas(w,h),g=c.getContext('2d');
  const sky=(a,b)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,w,h)};
  if(id===1){sky('#ff9a4a','#6a2262');g.fillStyle='#ffe9a0';g.beginPath();g.arc(w*.8,120,62,0,7);g.fill();g.strokeStyle='#2a1030';g.lineWidth=14;g.beginPath();g.moveTo(40,h);g.lineTo(110,60);g.lineTo(w-110,60);g.lineTo(w-40,h);g.stroke();
    g.lineWidth=6;for(const u of[.22,.78]){g.beginPath();g.moveTo(w*u-30,60);g.lineTo(w*u-30,350);g.moveTo(w*u+30,60);g.lineTo(w*u+30,350);g.stroke();g.fillStyle='#2a1030';g.fillRect(w*u-46,346,92,18)}
    g.fillStyle='#2a1030';g.fillRect(0,h-40,w,40)}
  else{sky('#2b4a9e','#0c1330');for(let k=0;k<14;k++){g.fillStyle=['#ffd34d26','#ff5fb426','#4fd8ff26'][k%3];const a=k/14*6.283;g.beginPath();g.moveTo(w/2,200);g.lineTo(w/2+Math.cos(a)*900,200+Math.sin(a)*900);g.lineTo(w/2+Math.cos(a+.22)*900,200+Math.sin(a+.22)*900);g.fill()}
    for(let k=0;k<90;k++){g.fillStyle=['#ffd34d','#ff5fb4','#4fd8ff','#7dff7a'][k%4];g.fillRect(rnd(k)*w,rnd(k+9)*h,9,17)}}
  // velo para que se lean las letras
  g.fillStyle='#0004';g.fillRect(0,0,w,h);
  return bgs[id]=c.toDataURL('image/jpeg',.86);
}
const title=(id,fallback)=>id>0&&TITLES[id]||fallback;

/* ---------- corona del King ---------- */
const phong=(c,o={})=>new THREE.MeshPhongMaterial({color:c,shininess:30,...o});
const Sp=r=>new THREE.SphereGeometry(r,24,16),Cy=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,30),Box=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Tor=(R,t)=>new THREE.TorusGeometry(R,t,10,48);
function crown(model,bones){
  if(!bones.head)return;model.updateMatrixWorld(true);
  const b=new THREE.Box3();model.traverse(o=>{if(o.isMesh&&/Head/.test(o.name)){o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}});
  if(b.isEmpty()){const p=bones.head.getWorldPosition(new THREE.Vector3());b.set(p.clone().add(new THREE.Vector3(-.28,0,-.28)),p.clone().add(new THREE.Vector3(.28,.55,.28)))}
  const c=b.getCenter(new THREE.Vector3()),r=(b.max.x-b.min.x)/2*.86*.82,G=new THREE.Group();G.position.set(c.x,b.max.y-r*1.12,c.z);G.scale.setScalar(r);
  const gold=0xffc21f,m={shininess:120,specular:0xfff6c0,emissive:0x4a2c00,side:THREE.DoubleSide},N=6,y0=.92;
  const add=(geo,col,x,y,z,o={},sy)=>{const q=new THREE.Mesh(geo,phong(col,o));q.position.set(x,y,z);if(sy)q.scale.y=sy;G.add(q);return q};
  const geo=new THREE.CylinderGeometry(1.08,.86,1,96,1,true),P=geo.attributes.position;
  for(let i=0;i<P.count;i++){if(P.getY(i)>0){const a=Math.atan2(P.getX(i),P.getZ(i)),u=((a/6.283*N)%1+1)%1,h=.5+.78*Math.pow(1-Math.abs(((u+.5)%1)-.5)*2,1.7),R=1+h*.1,l=Math.hypot(P.getX(i),P.getZ(i));P.setXYZ(i,P.getX(i)/l*R,h,P.getZ(i)/l*R)}else P.setY(i,0)}
  geo.computeVertexNormals();add(geo,gold,0,y0,0,m);
  for(let k=0;k<N;k++){const a=k/N*6.283;add(Sp(.15),gold,Math.sin(a)*1.14,y0+1.38,Math.cos(a)*1.14,m);const d=a+6.283/N/2;add(Sp(.09),0xfff8e6,Math.sin(d)*1.06,y0+.6,Math.cos(d)*1.06,{shininess:140})}
  add(Tor(.9,.09),gold,0,y0+.02,0,m).rotation.x=Math.PI/2;add(Tor(.97,.06),gold,0,y0+.38,0,m).rotation.x=Math.PI/2;
  for(let k=0;k<12;k++){const a=k/12*6.283;add(Sp(k%2?.1:.14),k%2?0x1f7ae0:0xe0153a,Math.sin(a)*.95,y0+.2,Math.cos(a)*.95,{shininess:150,specular:0xffffff},k%2?1:1.25)}
  add(Sp(.84),0xa90f2a,0,y0+.35,0,{},.78);
  G.updateMatrixWorld(true);bones.head.attach(G);
}

/* ---------- celebraciones ---------- */
const X=new THREE.Vector3(1,0,0),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3(0,0,1);
const clamp01=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp01(v);return v*v*(3-2*v)},mixn=(a,b,u)=>a+(b-a)*u,mix=(a,b,u)=>a.map((v,i)=>mixn(v,b[i],u));
const P3=o=>o.getWorldPosition(new THREE.Vector3()),up=m=>m.root.updateMatrixWorld(true);
const restore=kk=>{for(const[o,p,q,s]of kk.snap){o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s)}};
// direcciones escritas mirando a +z: se giran con el cuerpo del jugador
function dir(m,v,sx){return new THREE.Vector3(v[0]*sx,v[1],v[2]).normalize().applyQuaternion(m.q)}
function limb(m,k,a,b,end,u,l){const B=m.kk.bones,sx=k==='l'?m.kk.sl:-m.kk.sl;point3(B[a+k],B[b+k],dir(m,u,sx));B[a+k].updateMatrixWorld(true);point3(B[b+k],B[end+k],dir(m,l,sx));B[b+k].updateMatrixWorld(true)}
const arm=(m,k,u,l)=>limb(m,k,'upperarm','lowerarm','wrist',u,l),leg=(m,k,u,l)=>limb(m,k,'upperleg','lowerleg','foot',u,l);
const run=(m,ph,k=1)=>{for(const[s,o]of[['l',0],['r',Math.PI]]){const a=Math.sin(ph+o)*.7*k;leg(m,s,[.1,-1,a],[.05,-1,a-.5*Math.max(0,-Math.cos(ph+o))*k])}};
const prop=(m,kind,build)=>{if(m.prop&&m.prop.kind!==kind)drop(m);if(!m.prop){const G=new THREE.Group();m.body.add(G);m.prop={kind,G,...build(G)}}return m.prop};
const drop=m=>{if(m.prop){m.body.remove(m.prop.G);m.prop=null}};
const local=(m,w)=>m.body.worldToLocal(w.clone());
const mesh=(G,geo,col,x,y,z,o)=>{const q=new THREE.Mesh(geo,phong(col,o));q.position.set(x,y,z);G.add(q);return q};

function columpiazo(m,t){
  t*=1.25;const M=m.kk.model,RUN=1.3,SIT=.7,W=2.9;
  const o=prop(m,'col',G=>{for(const x of[-1.15,1.15])for(const z of[-.55,.55]){mesh(G,Cy(.045,.045,2.35),0xff8c14,x,1.08,z/2).rotation.x=-Math.atan(z/2/1.1)}mesh(G,Box(2.4,.11,.11),0xff8c14,0,2.18,0);
    const piv=new THREE.Group();piv.position.set(0,2.18,0);G.add(piv);mesh(piv,Box(.8,.07,.34),0x222228,0,-1.72,0);for(const x of[-.38,.38])mesh(piv,Cy(.016,.016,1.72),0xc4c8d4,x,-.86,0);return{piv}});
  const q=clamp01(t/RUN),p=1-Math.pow(1-q,2),k=ease((t-RUN+.1)/SIT),u=Math.max(0,t-RUN-SIT+.15),A=.78*ease(u/2.4),ang=-Math.sin(u*W)*A,kick=.5-.5*Math.cos(u*W),amp=ease(u/.8);
  o.piv.rotation.x=ang;
  const rot=new THREE.Quaternion().setFromAxisAngle(X,ang),loc=new THREE.Vector3(mixn(-2.3,0,p),mixn(0,.16,k)-2.18,mixn(1.2,.05,p));
  M.position.copy(loc.applyQuaternion(rot)).add(new THREE.Vector3(0,2.18,0));
  M.quaternion.copy(rot).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12*amp*(1-2*kick),mixn(2.03,0,ease((t-.7)/.8)),0)));up(m);
  const stride=(1-ease((t-.8)/.55))*(1-k),ph=p*17;
  for(const[n,off]of[['l',0],['r',Math.PI]]){const a=Math.sin(ph+off)*.75*stride,bend=.5*Math.max(0,-Math.cos(ph+off))*stride;
    leg(m,n,mix([.1,-1,a],[.14,-.15,1],k),mix([.05,-1,a-bend],[0,-1+.45*kick*amp,.2+.95*kick*amp],k));
    arm(m,n,mix([.35,-1,-a*.7],[.7,-.1,.2],k),mix([.2,-1,-a*.5+.25],[.1,1,.15],k))}
}
function avion(m,t){
  const a=t*2.3-1.2,M=m.kk.model,head=Math.atan2(Math.cos(a)*1.7,-Math.sin(a)*1.0),go=ease(t/.5);
  M.position.set(Math.sin(a)*1.4*go,Math.abs(Math.sin(t*9))*.05,Math.cos(a)*1.0*go);M.rotation.set(0,head,0);up(m);
  const q=m.q;m.q=q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(Y,head));run(m,t*14,.8);m.q=q;
  const bank=.3+Math.sin(t*3)*.12,B=m.kk.bones,wx=Math.cos(head),wz=-Math.sin(head);
  for(const[s,d]of[['l',1],['r',-1]]){const sx=s==='l'?m.kk.sl:-m.kk.sl;for(const[b1,b2]of[['upperarm','lowerarm'],['lowerarm','wrist']]){point3(B[b1+s],B[b2+s],new THREE.Vector3(wx*sx,.1+bank*d*.9,wz*sx).normalize().applyQuaternion(m.q));B[b1+s].updateMatrixWorld(true)}}
}
function durum(m,t){
  const o=prop(m,'durum',G=>{const add=(geo,col,y,op)=>mesh(G,geo,col,0,y,0,op);
    add(Cy(.115,.1,.24),0xd9dee8,-.06,{shininess:120,specular:0xffffff});add(Cy(.122,.122,.05),0xd81b3c,0);add(Cy(.112,.114,.24),0xe9c07c,.18);
    for(let k=0;k<5;k++)add(Tor(.113,.006),0xb98446,.09+k*.045).rotation.x=Math.PI/2;
    for(let k=0;k<9;k++){const q=add(Sp(.042),[0x5da832,0xd8402c,0x8a4a22][k%3],.31+(k%2)*.02);q.position.x=Math.cos(k*2.4)*.065;q.position.z=Math.sin(k*2.4)*.065}return{}});
  const u1=ease((t-.4)/.5),bite=ease((t-1.8)/.4)*(1-ease((t-2.8)/.4));m.kk.model.position.y=t>3.2?Math.abs(Math.sin((t-3.2)*6))*.14:0;up(m);
  let a=mix([.5,-1,.2],[1,.35,.45],u1),b=mix([.15,-1,.5],[.55,1,.55],u1);a=mix(a,[.55,-.5,.8],bite);b=mix(b,[-.75,.6,.55],bite);arm(m,'l',a,b);arm(m,'r',[.45,-1,0],[.2,-1,.2]);
  up(m);o.G.position.copy(local(m,P3(m.kk.bones.wristl))).add(new THREE.Vector3(0,.14,.14));o.G.rotation.set(-bite*.4,0,mixn(-.22,.5,bite));
}
function selfie(m,t){
  const o=prop(m,'selfie',G=>{mesh(G,Box(.19,.32,.03),0x14141c,0,0,0);mesh(G,Box(.15,.27,.01),0x6be4ff,0,0,.022,{emissive:0x226688});return{flash:false}});
  const lean=ease((t-1.3)/.4),r=ease((t-1)/.5);m.kk.model.rotation.set(0,.12,-lean*.05);up(m);
  arm(m,'r',mix([.3,-1,0],[.55,.15,1],r),mix([.2,-1,0],[.2,.55,1],r));
  up(m);o.G.position.copy(local(m,P3(m.kk.bones.wristr))).add(new THREE.Vector3(0,.15,.06));o.G.rotation.y=.2;o.G.visible=t>1;
  if(t>2.6&&!o.flash&&window.sparkle&&m.root.parent){o.flash=true;const w=P3(o.G);sparkle(w.x,w.y,w.z,0xffffff,22)}
  if(t<2)o.flash=false;
}
function selfieMate(m,t,off){ // el compañero corre a meterse en la foto
  const M=m.kk.model,u=ease(t/1.1);M.position.set(off.x*u,0,off.z*u);M.rotation.set(0,mixn(-.6,-.1,u),ease((t-1.3)/.4)*.06);up(m);
  if(t<1.1&&Math.hypot(off.x,off.z)>.3)run(m,t*14,1);
  if(t>1.4)arm(m,'l',[1,.7,.3],[.3+Math.sin(t*9)*.15,1,.3]);
}
function voltereta(m,t){
  const M=m.kk.model,B=m.kk.bones,sl=m.kk.sl,H=.7,T0=.6,UP=.34,HANG=.34,DOWN=.3,TL=T0+UP+HANG+DOWN;
  // entrada agachado, sube de golpe, se queda clavado arriba con una mano y cae a plomo
  let th;if(t<T0)th=0;else if(t<T0+UP)th=Math.PI*Math.pow((t-T0)/UP,1.7);else if(t<T0+UP+HANG)th=Math.PI+.22*Math.sin((t-T0-UP)/HANG*Math.PI);else th=Math.PI+Math.PI*Math.pow(clamp01((t-T0-UP-HANG)/DOWN),1.5);
  const inv=Math.sin(th/2)**2,hang=t>T0+UP&&t<T0+UP+HANG?Math.sin((t-T0-UP)/HANG*Math.PI):0;
  const wind=ease(t/.4)*(1-ease((t-T0+.08)/.16)),land=ease((t-TL+.06)/.1)*(1-ease((t-TL-.3)/.3)),pose=ease((t-TL-.42)/.28),low=Math.max(wind,land);
  M.rotation.set(.32*low-.12*pose,.45*wind*sl,0);up(m);const lead=sl>0?'l':'r';
  for(const n of['l','r']){const sup=n===lead,sc=hang*(sup?1:-1);
    let lu=[.12+.95*inv,-1+.25*inv,.5*sc],ll=[.09+.95*inv,-1+.25*inv,.5*sc-.35*hang*(sup?0:1)];
    lu=mix(lu,[.55,-.55,.75],low);ll=mix(ll,[.15,-1,-.55],low);lu=mix(lu,[.32,-1,.05],pose);ll=mix(ll,[.22,-1,0],pose);leg(m,n,lu,ll);
    let a=[.5,-1,0],b=[.35,-1,0];const w=sup?1:-1;a=mix(a,[.9,-.35,-.6*w],wind);b=mix(b,[.6,-.2,-.9*w],wind);
    const fly=ease((t-T0+.04)/.14)*(1-ease((t-TL+.1)/.12));
    if(sup){a=mix(a,[.3,1,0],fly);b=mix(b,[.15,1,0],fly)}else{a=mix(a,[1,.15,.45],fly);b=mix(b,[.55,.9,.55],fly)}
    a=mix(a,[.95,-.45,.4],land);b=mix(b,[.7,-.6,.5],land);a=mix(a,[.45,-.75,.55],pose);b=mix(b,sup?[-1,.12,.62]:[-1,.34,.5],pose);
    arm(m,n,a,b);if(sup)B['upperarm'+n].scale.multiplyScalar(1+.85*inv*inv);else if(pose)B['upperarm'+n].scale.multiplyScalar(1+.12*pose)}
  if(B.head){B.head.rotation.z+=sl*.35*inv;B.head.rotation.x+=.2*low-.18*pose}
  // todo el cuerpo gira alrededor de la cintura
  const x=-1.15+1.75*clamp01(th/6.2832)-.12*wind,rz=new THREE.Quaternion().setFromAxisAngle(Z,-th);
  M.position.sub(new THREE.Vector3(0,H,0)).applyQuaternion(rz).add(new THREE.Vector3(x,H,0));M.quaternion.premultiply(rz);up(m);
  const k=m.root.scale.y||1,head=P3(B.head).add(new THREE.Vector3(0,.3,0).applyQuaternion(rz));
  const floor=Math.min(P3(B.footl).y-.09,P3(B.footr).y-.09,P3(B['wrist'+lead]).y-.1,head.y-.4)-m.root.position.y;M.position.y-=floor/k;up(m);
}
const ANIM=[null,columpiazo,avion,durum,selfie,voltereta];
// deja el personaje como estaba antes de celebrar
function stop(m){
  if(!m.celOn)return;m.celOn=false;drop(m);
  if(m.celKK){restore(m.celKK);m.celKK=null}
}
// prepara el muñeco (postura de reposo, brazos abajo) para animarlo en este fotograma
function begin(m){
  const kk=m.kk;if(m.celKK&&m.celKK!==kk){stop(m)}
  restore(kk);m.celOn=true;m.celKK=kk;kk.model.position.set(0,0,0);up(m);
  m.q=m.body.getWorldQuaternion(new THREE.Quaternion());
  if(!kk.sl){const v=P3(kk.bones.wristl);kk.sl=Math.sign(kk.model.worldToLocal(v).x)||1}
  for(const[k,s]of[['l',1],['r',-1]]){const x=s*(kk.wide?.55:.45)*(kk.sl),d=new THREE.Vector3(x,-1,.05).normalize().applyQuaternion(m.q),B=kk.bones;
    point3(B['upperarm'+k],B['lowerarm'+k],d);point3(B['lowerarm'+k],B['wrist'+k],d)}
}
function play(m,ce,t){if(!ANIM[ce]||!m.kk)return;begin(m);ANIM[ce](m,Math.max(0,t))}
// en el partido: cada ganador con la suya; con el selfie, el compañero sin celebración posa a su lado
function game(m,i,ce,mateCe){
  if(ce)return play(m,ce,S.t-.3);
  if(mateCe===4){const a=S.p[i],b=S.p[i^1],c=camera.position,dx=c.x-b.x,dz=c.z-b.z,l=Math.hypot(dx,dz)||1,
      w=new THREE.Vector3(b.x+dz/l*.85,a.y,b.z-dx/l*.85);
    begin(m);up(m);const off=m.body.worldToLocal(w);off.y=0;selfieMate(m,Math.max(0,S.t-.3),off);return}
  stop(m);
}

/* ---------- tienda, «Tu jugador» y carnet ---------- */
const $=id=>document.getElementById(id);
const style=document.createElement('style');
style.textContent=`[data-name=shop] .shop,#gest,#comp{display:flex;flex-direction:column;gap:8px;width:100%;box-sizing:border-box}[data-name=shop] .shop{padding:0 10px}
#chartabs{grid-template-columns:1fr 1fr!important}#gest,#comp{display:none!important}
[data-name=char].showgest #gest,[data-name=char].showcomp #comp{display:flex!important}
[data-name=char].showgest .split>.panel:not(#me)>:not(#gest):not(.big),[data-name=char].showcomp .split>.panel:not(#me)>:not(#comp):not(.big),[data-name=char].showgest #me,[data-name=char].showcomp #me{display:none!important}
.tabs4{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.tabs4 button,.slots button{margin:0;padding:7px 2px;min-height:0;font:800 12px system-ui;border-radius:12px;background:#0b1538cc;color:#fff;box-shadow:none;border:2px solid #ffffff33}
.tabs4 button.on{background:#ffd21a;color:#14213d;border-color:#10131f}
.stagebox{position:relative;flex:none;border:3px solid #10131f;border-radius:18px;overflow:hidden;background:linear-gradient(#87a9d8,#5b7cb4);height:min(30vh,260px)}
.stagebox canvas{display:block;position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;z-index:0;transform:none!important}
.stagebox .carnetmini{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#101a3a}
.carnetmini img{width:150px;height:150px}
.items{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.items button{margin:0;padding:8px 6px;min-height:68px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:14px;background:#0b1538e6;color:#fff;border:3px solid var(--c);box-shadow:none;font:800 13px/1.15 system-ui}
.items button small{color:var(--c);font:900 10px system-ui;text-transform:uppercase;letter-spacing:.5px}.items button i{font-style:normal;font:900 10px system-ui;color:#7dff9a}.items button em{font-style:normal;font:700 10px system-ui;color:#aab8e8}.items button.on{background:#1f4fae}
.items img{width:50px;height:50px;border-radius:8px;object-fit:cover}.items .dot{width:36px;height:36px;border-radius:50%}
.shopnote{margin:0;color:#dfe7ff;font:700 12px system-ui;text-align:center}
.slots{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.slots button{display:flex;flex-direction:column;gap:2px;align-items:center;min-height:52px;justify-content:center}.slots small{font:900 9px system-ui;text-transform:uppercase;color:#9fb0ee}.slots button.on{border-color:#ffd21a;background:#1f4fae}.slots button:disabled{opacity:.55}
#cedit{margin-top:8px}#cedit .panelc{margin-top:8px;padding:8px;border-radius:16px;background:#14235ccc;max-height:34vh;overflow:auto}#cedit h4{margin:10px 0 6px;color:#ffd21a;font:900 11px system-ui;text-transform:uppercase}
#cedit .items.tres{grid-template-columns:repeat(3,1fr)}
.vslook{display:flex;justify-content:center;gap:8px;margin-top:6px}.vslook figure{margin:0;width:46%;padding:6px 2px;border-radius:12px;background:#0006 center/cover;text-align:center}.vslook img{width:44px;height:44px}.vslook figcaption{font:900 9px system-ui;color:#ffd34d;text-transform:uppercase;text-shadow:0 1px 2px #000}`;
document.head.append(style);
const logoNow=()=>{try{return+localStorage.getItem(LOGOKEY)||0}catch(e){return 0}};
const synced=()=>{if(window.cuenta&&cuenta.refresh)cuenta.refresh()};
function equip(k,v){
  if(k==='lg'){try{localStorage.setItem(LOGOKEY,v)}catch(e){}}
  else{put_(k,v);if(k==='as'&&v)localStorage.removeItem('pruebas-voley-aurasaque');if(k==='aa'&&v)localStorage.removeItem('pruebas-voley-auraataque')}
  synced();
}
// una ficha elegible
function item(name,rar,on,click,extra,pic){
  const b=document.createElement('button');b.type='button';b.style.setProperty('--c',RAR[rar][1]);b.className=on?'on':'';b.setAttribute('aria-pressed',on);
  b.innerHTML=`<small>${RAR[rar][0]}</small><span>${name}</span>${extra?`<em>${extra}</em>`:''}${on?'<i>✓ PUESTO</i>':''}`;b.onclick=click;
  if(pic)b.prepend(pic);return b;
}
const pic=fill=>{const i=document.createElement('img');i.alt='';fill(i);return i};
const dot=(c,strong)=>{const d=document.createElement('span');d.className='dot';d.style.background=`radial-gradient(circle,#fff 0 18%,${c} ${strong?55:40}%,${c}00 72%)`;return d};

/* vista previa 3D (la misma en la tienda y en «Tu jugador») */
let view=null,raf=0,want=null; // want: {box, mode:'gest'|'crown'|'aura'|'frame', id, strong, color}
function stage(){
  if(view)return view;
  const c=canvas(10,10),r=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true});
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x667799,.95));const l=new THREE.DirectionalLight(0xffffff,.55);l.position.set(2,4,4);sc.add(l);
  mesh(sc,Box(14,.05,9),0x9a4a38,0,-.03,0);for(let k=-14;k<=14;k++)mesh(sc,Box(.07,.8,.05),0x2f3440,k*.45,.4,-3.3);
  const root=new THREE.Group(),body=new THREE.Group();root.add(body);sc.add(root);
  const ball=mesh(sc,Sp(.22),0xffffff,0,1,0),tex=canvas(128,128),spr=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(tex),transparent:true,depthWrite:false}));sc.add(spr);
  return view={c,r,sc,m:{root,body,kk:null},key:'',ball,spr,tex,cam:new THREE.PerspectiveCamera(33,1,.1,40),t0:performance.now()};
}
function load(v){
  const l=cleanLook(myLook(),0);if(want.mode==='crown'){l.eq={...l.eq};if(want.id)l.eq.co=1;else delete l.eq.co}
  const look={...l,casual:$('court').value!=='hall'},key=JSON.stringify({...look,eq:(look.eq||{}).co||0});if(v.key===key||!window.THREE||!ramp)return;v.key=key;
  makeModel(look,kk=>{if(v.key!==key)return;const m=v.m;stop(m);if(m.kk)m.body.remove(m.kk.model);m.kk=kk;m.body.add(kk.model)});
}
function show(o){
  want=o;cancelAnimationFrame(raf);const box=o.box;let mini=box.querySelector('.carnetmini');
  if(o.mode==='frame'){if(!mini){mini=document.createElement('div');mini.className='carnetmini';box.append(mini)}mini.innerHTML='<img alt="">';badge(logoNow(),o.id,u=>mini.firstChild.src=u);return}
  if(mini)mini.remove();
  if(!window.THREE)return;
  const v=stage();if(v.c.parentNode!==box)box.prepend(v.c);v.t0=performance.now();
  const frame=()=>{
    if(!box.offsetParent||$('menu').style.display==='none'){stop(v.m);return}
    raf=requestAnimationFrame(frame);if(typeof ramp==='undefined'||!ramp)return;load(v);
    const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;if(v.c.width!==w*2||v.c.height!==h*2){v.r.setSize(w*2,h*2,false);v.cam.aspect=w/h;v.cam.updateProjectionMatrix()}
    const aura=want.mode==='aura',t=(performance.now()-v.t0)/1000;
    v.m.root.visible=!aura;v.ball.visible=v.spr.visible=aura;
    if(aura){const col=want.color,strong=want.strong,g=v.tex.getContext('2d'),gr=g.createRadialGradient(64,64,4,64,64,64);
      g.clearRect(0,0,128,128);gr.addColorStop(0,'#fff');gr.addColorStop(strong?.3:.22,col);gr.addColorStop(strong?.6:.45,col+(strong?'dd':'aa'));gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(0,0,128,128);v.spr.material.map.needsUpdate=true;
      const x=Math.sin(t*2)*.9,y=1+Math.sin(t*4)*.18;v.ball.position.set(x,y,0);v.spr.position.set(x,y,-.05);v.spr.scale.setScalar((strong?1.5:1.05)+Math.sin(t*14)*.07);
      v.cam.position.set(0,1.1,3.6);v.cam.lookAt(0,1,0)}
    else if(v.m.kk){
      const g=want.mode==='gest'?want.id:0;
      if(g>0&&g<6){v.m.body.rotation.y=0;play(v.m,g,t%(CEL_T[g]+.6))}
      else{stop(v.m);v.m.kk.model.position.set(0,0,0);armsDown(v.m.kk);v.m.body.position.set(0,0,0);v.m.body.rotation.set(0,0,0);
        if(g>=11&&g<=17)basic(v.m,g-11,t%3.8-.3)}
      if(want.mode==='crown'){v.m.body.rotation.y=Math.sin(t*1.1)*.7;v.cam.position.set(0,1.35,3);v.cam.lookAt(0,1.12,0)}
      else{const wide=g===1||g===2||g===5||g===11;v.cam.position.set(g===1?3.2:0,g===2?2.1:1.3,g===1?4.4:wide?5.2:4);v.cam.lookAt(0,g===1?.95:.8,0)}}
    v.r.render(v.sc,v.cam);
  };
  frame();
}
// las celebraciones de siempre, también en la vista previa: se le pide al juego que pose el muñeco
let doll=null;
function basic(m,e,u){
  if(!doll){doll=man(0,[0xe4483d,0xf1c29b,0x6b4226]);doll.arrow.visible=false}
  if(!doll.sc){doll.sc=new THREE.Scene();doll.sc.add(doll.root)}
  const a=e===0?siuFrame(u,1.1,0,0):emote(e,u),x0=e===0?-1.1:0,T=a.pose,c=doll.pose,k=.3;
  const ease_=(key,v)=>c[key]=c[key]===undefined?v:c[key]+(v-c[key])*k;
  const bend=ease_('k',T.k),lean_=ease_('lean',T.lean),tw=ease_('tw',T.tw||0),drop=.4*(1-Math.cos(bend/2));
  doll.torso.position.y=HIP-drop;doll.torso.rotation.set(lean_,tw,0);doll.head.rotation.set(-lean_*.8+(T.nod||0),-tw*.8+(T.turn||0),T.tilt||0);
  doll.legs.forEach((g,n)=>{g.hip.position.y=HIP-drop;const lift=(T.lift||[0,0])[n];g.hip.rotation.x=-bend/2-lift*.7;g.hip.rotation.z=(n?1:-1)*(.04+(T.spread||0));g.knee.rotation.x=bend+lift*1.3});
  doll.arms.forEach((g,n)=>{const v2=n?T.r:T.l,d=n?1:-1;g.sh.rotation.x=ease_('s'+n,v2[0]);g.sh.rotation.z=ease_('z'+n,v2[1])*d;g.el.rotation.x=ease_('e'+n,v2[2])});
  doll.at3=T.at||null;doll.reach=-1;doll.clip={k:'idle',t:0,w:0};
  const yaw=a.face!==undefined?a.face:a.yaw||0,rx=a.rx||0,rz=a.rz||0,ox=.72*Math.sin(rz)*Math.cos(rx)+(a.dx||0),oz=-.72*Math.sin(rx);
  doll.root.position.x=x0;doll.body.rotation.order='YXZ';doll.body.rotation.set(rx,yaw,rz);
  doll.body.position.set(ox*Math.cos(yaw)+oz*Math.sin(yaw)+(a.ox||0),.72*(1-Math.cos(rx)*Math.cos(rz))+(a.y||0),oz*Math.cos(yaw)-ox*Math.sin(yaw)+(a.oz||0));
  // el muñeco guía presta su postura al personaje elegido
  const own=m.kk;if(doll.kk!==own){doll.kk=own}
  const parent=own.model.parent;doll.body.add(own.model);retarget(doll);
  const world={p:new THREE.Vector3(),q:new THREE.Quaternion()};doll.root.updateMatrixWorld(true);own.model.getWorldPosition(world.p);own.model.getWorldQuaternion(world.q);
  parent.add(own.model);own.model.position.copy(world.p);own.model.quaternion.copy(world.q);parent.updateMatrixWorld(true);
}

/* la tienda: solo lo que se compra */
const SHOPTABS=[['as','Saque','auras'],['aa','Ataque','auras'],['gest','Gestos','gest'],['comp','Complementos','comp'],['fr','Marcos',null]];
let tab='gest',look_=null;
const shopList=()=>tab==='as'||tab==='aa'?AURAS[tab].map(([id,n,r,c])=>({id,n,r,c}))
  :tab==='gest'?GEST.filter(g=>g[0]<6).map(([id,n,r])=>({id,n,r}))
  :tab==='comp'?[{id:1,n:'Corona del King',r:'L'}]:FR.filter(f=>f[3]===SHOP).map(([id,n,r])=>({id,n,r}));
function drawShopTab(){
  const tabs=$('shoptabs');if(!tabs)return;
  for(const b of tabs.children){const on=b.dataset.t===tab;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}
  const list=shopList();if(!list.some(x=>x.id===look_))look_=list[0].id;
  $('shopitems').replaceChildren(...list.map(x=>{
    const p=x.c?dot(x.c,tab==='aa'):tab==='fr'?pic(i=>badge(logoNow(),x.id,u=>i.src=u)):null;
    const b=item(x.n,x.r,false,()=>{look_=x.id;drawShopTab()},'',p);if(x.id===look_){b.classList.add('on');b.setAttribute('aria-pressed',true)}return b}));
  const to=SHOPTABS.find(x=>x[0]===tab)[2],go=$('shopgo');go.textContent=to?'Equipar en Tu jugador ›':'Equipar en tu carnet ›';
  go.onclick=()=>{if(to){screen('char');$('chartabs').querySelector('[data-t="'+to+'"]').click()}else $('accchip').click()};
  const x=list.find(q=>q.id===look_),box=$('shopview');
  show(x.c?{box,mode:'aura',color:x.c,strong:tab==='aa'}:tab==='gest'?{box,mode:'gest',id:x.id}:tab==='comp'?{box,mode:'crown',id:1}:{box,mode:'frame',id:x.id});
}
const sec=document.querySelector('[data-name=shop]');
sec.innerHTML=`<div class="shop"><div class="tabs4" id="shoptabs">${SHOPTABS.map(([id,n])=>`<button type="button" data-t="${id}">${n}</button>`).join('')}</div><div class="stagebox" id="shopview"></div><button type="button" class="big" id="shopgo"></button><p class="shopnote">En pruebas ya lo tienes todo. Los precios llegarán más adelante.</p><div class="items" id="shopitems"></div></div>`;
for(const b of $('shoptabs').children)b.onclick=()=>{tab=b.dataset.t;look_=null;drawShopTab()};

/* «Tu jugador»: celebraciones y complementos */
const watchBtn=$('auras');
watchBtn.insertAdjacentHTML('beforebegin','<div id="gest"></div><div id="comp"></div>');
$('chartabs').insertAdjacentHTML('beforeend','<button type="button" data-t="gest" aria-pressed="false">🎉 Celebraciones</button><button type="button" data-t="comp" aria-pressed="false">👑 Complementos</button>');
let slot='e1',peek=null;
const slotValue=k=>{const e=read();return k==='ea'?e.ea||11:e[k]||0};
function drawGest(){
  const box=$('gest'),e=read(),rn=!!(e.rn||!(e.e1||e.e2));
  if(rn&&slot!=='ea')slot='ea';
  box.innerHTML=`<div class="stagebox"></div>
    <div class="tabs4" style="grid-template-columns:1fr 1fr"><button type="button" data-m="fav" class="${rn?'':'on'}" aria-pressed="${!rn}">⭐ Mis 2 favoritas</button><button type="button" data-m="rn" class="${rn?'on':''}" aria-pressed="${rn}">🎲 Aleatorio</button></div>
    <div class="slots">${[['ea','Saque directo'],['e1','Punto 1'],['e2','Punto 2']].map(([k,n])=>`<button type="button" data-s="${k}" class="${slot===k?'on':''}" ${rn&&k!=='ea'?'disabled':''}><small>${n}</small>${rn&&k!=='ea'?'Aleatorio':gname(slotValue(k))}</button>`).join('')}</div>
    <p class="shopnote">${rn?'En los puntos sale una al azar. Elige la del saque directo.':'Toca un hueco y luego la celebración que quieras ahí.'}</p><div class="items"></div>`;
  for(const b of box.querySelectorAll('[data-m]'))b.onclick=()=>{if(b.dataset.m==='rn')put_('rn',1);else{const e2=read();if(!e2.e1&&!e2.e2){put_('e1',12);put_('e2',14)}put_('rn',0);slot='e1'}synced();drawGest()};
  for(const b of box.querySelectorAll('[data-s]'))b.onclick=()=>{slot=b.dataset.s;peek=slotValue(slot);drawGest()};
  const now=slotValue(slot);
  box.querySelector('.items').replaceChildren(...GEST.filter(g=>slot!=='ea'||g[0]!==20).map(([id,n,r])=>item(n,r,id===now,()=>{peek=id;equip(slot,id);drawGest()},id<6?'De la tienda':'')));
  show({box:box.querySelector('.stagebox'),mode:'gest',id:peek||now||0});
}
function drawComp(){
  const box=$('comp'),on=!!read().co;
  box.innerHTML='<div class="stagebox"></div><div class="items"></div><p class="shopnote">Aquí irán apareciendo más complementos.</p>';
  box.querySelector('.items').append(item('Sin complemento','C',!on,()=>{equip('co',0);drawComp()}),item('Corona del King','L',on,()=>{equip('co',1);drawComp()},'De la tienda'));
  show({box:box.querySelector('.stagebox'),mode:'crown',id:on?1:0});
}
function charPanel(t){if(t==='gest'){peek=null;drawGest()}else if(t==='comp')drawComp()}
const enter=()=>{if($('menu').dataset.screen==='shop')drawShopTab()};
new MutationObserver(enter).observe($('menu'),{attributes:true,attributeFilter:['data-screen']});

/* carnet: al tocarlo se cambian el logo (con su marco), el fondo y el título */
function dressCard(d){
  const e=read(),card=d.querySelector('.carnet'),u=bg(e.bg|0),ti=card.querySelector('.titulo span'),mini=d.querySelector('#carnetlogo img');
  card.classList.toggle('dark',!!u);card.style.background=u?`url(${u}) center/cover`:'';
  if(ti){if(!ti.dataset.base)ti.dataset.base=ti.textContent;ti.textContent=title(e.ti|0,ti.dataset.base)}
  if(mini&&window.LOGOS)badge(logoNow(),e.fr|0,src=>mini.src=src);
}
function carnet(d,after){
  dressCard(d);const card=d.querySelector('.carnet'),ed=document.createElement('div');ed.id='cedit';
  ed.innerHTML='<div class="tabs4"><button type="button" data-c="lg">Cambiar logo</button><button type="button" data-c="bg">Cambiar fondo</button><button type="button" data-c="ti">Cambiar título</button></div><div class="panelc" hidden></div>';
  d.querySelector('.carnetbox').after(ed);
  const panel=ed.querySelector('.panelc');let open='';
  const list=(items,cls)=>{const g=document.createElement('div');g.className='items'+(cls||'');g.append(...items);return g};
  const h4=t=>{const h=document.createElement('h4');h.textContent=t;return h};
  const choose=(k,v)=>{equip(k,v);dressCard(d);fill();after&&after()};
  function fill(){
    const e=read();panel.hidden=!open;
    for(const b of ed.querySelectorAll('[data-c]'))b.classList.toggle('on',b.dataset.c===open);
    if(open==='lg')panel.replaceChildren(h4('Logo'),list(window.LOGOS?LOGOS.names.map((n,i)=>item(n,'C',logoNow()===i,()=>choose('lg',i),'',pic(im=>im.src=LOGOS.url(i)))):[],' tres'),
      h4('Marco'),list(FR.map(([id,n,r,how])=>item(n,r,(e.fr|0)===id,()=>choose('fr',id),how,pic(im=>badge(logoNow(),id,u=>im.src=u))))));
    else if(open==='bg')panel.replaceChildren(list(BG.map(([id,n,r,how])=>item(n,r,(e.bg|0)===id,()=>choose('bg',id),how,id?pic(im=>im.src=bg(id)):null))));
    else if(open==='ti')panel.replaceChildren(list(TI.map(([id,n,r,how])=>item(n,r,(e.ti|0)===id,()=>choose('ti',id),how))));
  }
  for(const b of ed.querySelectorAll('[data-c]'))b.onclick=()=>{open=open===b.dataset.c?'':b.dataset.c;fill();if(open)panel.scrollIntoView({block:'nearest'})};
  card.style.cursor='pointer';card.onclick=x=>{if(x.target.closest('.code'))return;open=open?'':'lg';fill();if(open)panel.scrollIntoView({block:'nearest'})};
}

// fondos y marcos de cada jugador en la presentación antes del partido
function vs(){
  for(const[sel,a]of[['.vsteam.blue',0],['.vsteam.red',2]]){
    const box=document.querySelector('#vs '+sel);if(!box||box.querySelector('.vslook'))continue;
    const looks=[lookOf(a),lookOf(a+1)];if(!looks.some(l=>l.eq||l.lg!==undefined))continue;
    const row=document.createElement('div');row.className='vslook';
    looks.forEach(l=>{const e=l.eq||{},f=document.createElement('figure'),u=bg(e.bg|0);if(u)f.style.backgroundImage=`url(${u})`;
      f.innerHTML=`<img alt=""><figcaption>${title(e.ti|0,'')}</figcaption>`;badge(l.lg|0,e.fr|0,src=>f.querySelector('img').src=src);row.append(f)});
    box.append(row);
  }
}
new MutationObserver(vs).observe($('vs'),{childList:true});
// cada jugador de la sala con su logo, marco, fondo y título
function lobby(btn,lg,eq){
  const e=eq||{},u=bg(e.bg|0);
  if(u){btn.style.backgroundImage=`linear-gradient(90deg,#000a,#0003),url(${u})`;btn.style.backgroundSize='cover';btn.style.backgroundPosition='center';btn.style.color='#fff'}
  if(e.ti){const s=document.createElement('small');s.textContent=title(e.ti,'');s.style.cssText='display:inline-block;margin-left:7px;padding:2px 7px;border-radius:9px;background:#ffd34d;color:#14213d;font:900 9px system-ui;text-transform:uppercase;vertical-align:middle;text-shadow:none';btn.append(s)}
  if(e.fr){const im=btn.querySelector('img')||btn.insertBefore(new Image(),btn.firstChild);im.alt='';im.style.cssText='width:34px;height:34px;vertical-align:middle;margin-right:7px';badge(lg|0,e.fr,src=>im.src=src)}
}
window.TIENDA={mine,title,badge,bg,crown,play,game,stop,lobby,carnet,charPanel,equip,AURAS};
})();
