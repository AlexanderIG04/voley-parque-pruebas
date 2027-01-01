/* Pabellón del capítulo 2. Escuela y bases: las pistas de entrenamiento, atravesadas, con postes blancos,
   sin carteles, marcador ni grada. Senior: el pabellón oficial con gente del club mirando.
   En los tres arbitra el peque. Fuera de estas misiones no cambia nada. */
(()=>{
const OTRA=13.5; // la segunda pista, más al fondo
const kind=()=>{if(!(story&&story.c2&&S&&S.court==='hall'))return null;const m=window.C2&&C2.M.find(m=>m.id===story.c2);return m?m.lv:null};
// el árbitro alevín: el más pequeño del club y el que más en serio se lo toma
const PEQUE={c:CUSTOM,cu:[16,2,0,0,1,4,3,0,1,0,0],ref:'peque',sc:[.74,.74,.74]};

function gafas(kk){ // gafas redondas amarillas: que se le reconozca desde lejos
  kk.model.updateMatrixWorld(true);
  const head=kk.bones.head,p=head.getWorldPosition(new THREE.Vector3()),q=kk.model.getWorldScale(new THREE.Vector3()).x;
  const g=new THREE.Group(),yellow=mat(0xffd21a),glass=new THREE.MeshBasicMaterial({color:0xcdeeff,transparent:true,opacity:.3,depthWrite:false});
  const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
  for(const k of[-1,1]){add(new THREE.TorusGeometry(.2,.034,8,22),yellow,k*.27,0,0);add(new THREE.CircleGeometry(.19,20),glass,k*.27,0,0)}
  add(box(.16,.04,.04),yellow,0,.03,0);
  g.position.set(p.x,p.y+PEQUE_Y*q,p.z+PEQUE_Z*q);g.scale.setScalar(q);
  scene.add(g);g.updateMatrixWorld(true);head.attach(g);
}
const PEQUE_Y=.94,PEQUE_Z=.6;

/* ---------- la red de entrenamiento: postes blancos de toda la vida, sin protectores ---------- */
let netTex=null;
function red(x){
  const W=HZ+.45;
  for(const k of[-1,1]){rod([x,0,k*W],[x,BAR+.12,k*W],.065,0xf2f4f6);rod([x,0,k*W],[x,.04,k*W],.17,0xd8dbe0)}
  netTex=netTex||texture(1024,160,(g,w,h)=>{g.strokeStyle='#14141c';g.lineWidth=3;
    for(let i=0;i<=w;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke()}
    for(let i=0;i<=h;i+=16){g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}
    g.fillStyle='#fff';g.fillRect(0,0,w,17);g.fillRect(0,h-9,w,9)});
  const s=new THREE.Mesh(new THREE.PlaneGeometry(2*W,NETH),new THREE.MeshBasicMaterial({map:netTex,transparent:true,side:THREE.DoubleSide,depthWrite:false}));
  s.position.set(x,BAR+.04-NETH/2,0);s.rotation.y=Math.PI/2;scene.add(s);
}
const net0=buildNet;buildNet=()=>{const k=kind();if(k==='escuela'||k==='base'){red(0);return}net0()};

/* ---------- gente ---------- */
const CARAS=[[19,1,2,0,1,1,1,4,1,0],[13,2,0,0,2,0,0,9,0,0],[20,2,2,0,0,2,2,6,1,0],[15,0,1,0,4,0,0,11,0,0],[9,1,3,0,1,5,2,7,1,0],[18,2,1,0,0,2,2,10,2,0],[8,3,2,0,3,1,1,5,1,0],[16,2,0,0,5,0,0,13,0,0]];
const alza=new THREE.Vector3();
function brazos(kk,alto){for(const[s,k]of[['l',1],['r',-1]]){const B=kk.bones;
  point3(B['upperarm'+s],B['lowerarm'+s],alza.set(k*.18,alto?-.2:-.7,.9).normalize());
  point3(B['lowerarm'+s],B['wrist'+s],alza.set(-k*.12,alto?.15:-.55,1).normalize())}}
// n: cara; ropa: 'equipo' o 'chandal'; devuelve un hueco que se rellena al cargar el modelo
function persona(grupo,n,ropa,x,z,ry,pose,sc=.9){
  const h={g:new THREE.Group(),kk:null,x,z,poses:null,fase:n*1.7};h.g.position.set(x,0,z);h.g.rotation.y=ry;grupo.add(h.g);
  makeModel({c:CUSTOM,cu:[...CARAS[n%CARAS.length].map((v,i)=>i===7?7:v),0],t:0,low:true,casual:ropa==='chandal',eq:ropa==='chandal'?{}:{kt:1},sc:[sc,sc,sc]},kk=>{
    h.kk=kk;const B=kk.bones,huesos=['upperarml','lowerarml','upperarmr','lowerarmr'].map(n=>B[n]),foto=()=>huesos.map(b=>b.quaternion.clone());
    const pon=a=>{kk.model.updateMatrixWorld(true);brazos(kk,a);return foto()};
    if(pose==='juega'){const base=foto(),abajo=pon(false);huesos.forEach((b,i)=>b.quaternion.copy(base[i]));h.poses={huesos,abajo,arriba:pon(true)}}
    else if(pose==='saca'){kk.model.updateMatrixWorld(true);point3(B.upperarmr,B.lowerarmr,alza.set(-.25,.9,.2).normalize());point3(B.lowerarmr,B.wristr,alza.set(.05,1,.25).normalize());
      point3(B.upperarml,B.lowerarml,alza.set(.15,-.1,1).normalize())}
    else{kk.model.updateMatrixWorld(true);for(const[s,k]of[['l',1],['r',-1]]){point3(B['upperarm'+s],B['lowerarm'+s],alza.set(k*.4,-1,.05).normalize());point3(B['lowerarm'+s],B['wrist'+s],alza.set(k*(n%2?.1:-.5),-1,n%2?.15:.7).normalize())}}
    h.g.add(kk.model)});
  return h;
}
const mira=(x,z,tx=0,tz=0)=>Math.atan2(tx-x,tz-z);

/* ---------- las pistas de entrenamiento ---------- */
let train=null,base=null,oficial=null,activos=[],balones=[],mirones=[];
function buildTrain(){
  const x0=-10.4,x1=22,z0=-9.3,z1=9.5,M=56,H=Math.PI/2;
  const suelo=(w,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);o.rotation.x=-H;o.position.set(x,y,z);o.receiveShadow=true;scene.add(o);return o};
  suelo(x1-x0,z1-z0,new THREE.MeshLambertMaterial({map:texture((x1-x0)*M|0,(z1-z0)*M|0,(g,w,h)=>{
    const X=x=>(x-x0)*M,Z=z=>(z-z0)*M,caja=(a,b,c,d)=>g.strokeRect(X(a),Z(b),(c-a)*M,(d-b)*M),raya=(a,b,c,d)=>{g.beginPath();g.moveTo(X(a),Z(b));g.lineTo(X(c),Z(d));g.stroke()};
    g.fillStyle='#3f87a3';g.fillRect(0,0,w,h);
    // la pista grande, a lo largo: la de los partidos, que hoy no se usa
    g.strokeStyle='#f4f6f8a0';g.lineWidth=.07*M;caja(-8.6,-7.4,20.4,7.4);raya(5.9,-7.4,5.9,7.4);g.beginPath();g.arc(X(5.9),Z(0),1.8*M,0,7);g.stroke();
    for(const[x,a]of[[-8.6,-H],[20.4,H]]){g.beginPath();g.arc(X(x),Z(0),3.4*M,a,a+Math.PI);g.stroke()}
    // las dos pistas de entrenamiento, atravesadas y en verde oscuro
    for(const c of[0,OTRA]){g.fillStyle='#57a0b8';g.fillRect(X(c-HX),Z(-HZ),2*HX*M,2*HZ*M);
      g.strokeStyle='#0b4526';g.lineWidth=.13*M;caja(c-HX,-HZ,c+HX,HZ);for(const d of[-1.67,0,1.67])raya(c+d,-HZ,c+d,HZ)}
  })}),(x0+x1)/2,-.01,(z0+z1)/2);
  let ladrillo=null;hallG.traverse(o=>{if(!ladrillo&&o.material&&o.material.emissive&&o.material.emissive.getHex()===0x2b2924)ladrillo=o.material});
  const hoja=(w,h,m,x,y,z,ry)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry;scene.add(o)};
  if(ladrillo){for(let i=0;i<2;i++){const w=(x1-x0)/2,cx=x0+w*(i+.5);hoja(w,7.6,ladrillo,cx,3.8,z0,0);hoja(w,7.6,ladrillo,cx,3.8,z1,Math.PI)}
    hoja(z1-z0,7.6,ladrillo,x1,3.8,(z0+z1)/2,-H);hoja(z1-z0,7.6,ladrillo,x0,3.8,(z0+z1)/2,H)}
  const luz=new THREE.MeshBasicMaterial({color:0xffdf9e});
  for(const z of[-6,-2,2,6])hoja(1.3,.3,luz,x1-.06,5.5,z,-H);
  // la portería del fondo, al fondo del todo
  for(const z of[-1.55,1.55])for(let i=0;i<6;i++)rod([20.4,i*2.05/6,z],[20.4,(i+1)*2.05/6,z],.055,i%2?0xf4f6f8:0xd4252f);
  for(let i=0;i<10;i++)rod([20.4,2.05,-1.55+i*.31],[20.4,2.05,-1.55+(i+1)*.31],.055,i%2?0xf4f6f8:0xd4252f);
  for(const z of[-1.55,1.55]){rod([20.4,2.05,z],[21.6,1.55,z],.03,0xc9ced6);rod([21.6,0,z],[21.6,1.55,z],.03,0xc9ced6)}
  red(OTRA);
  // un carro de balones y un banco junto a la pared
  for(const z of[-8.4]){for(let i=0;i<3;i++)mesh(box(2.2,.09,.4),0x9a6a3c,-1+i*3.4,.42,z);for(let i=0;i<3;i++)for(const d of[-.85,.85])mesh(box(.09,.42,.35),0x454a55,-1+i*3.4+d,.21,z)}
  for(const dx of[-.3,.3])for(const dz of[-.3,.3])rod([7.4+dx,0,4.4+dz],[7.4+dx,.75,4.4+dz],.022,0x8a93a8);
  for(const y of[.35,.75])for(const[a,b]of[[[-.3,-.3],[.3,-.3]],[[.3,-.3],[.3,.3]],[[.3,.3],[-.3,.3]],[[-.3,.3],[-.3,-.3]]])rod([7.4+a[0],y,4.4+a[1]],[7.4+b[0],y,4.4+b[1]],.022,0x8a93a8);
  for(let i=0;i<7;i++){const s=new THREE.Mesh(sph(.16),mat(i%2?0xffd21a:0x17439c));s.position.set(7.4+((i%3)-1)*.2,.52+(i>3?.22:0),4.4+((i%2)-.5)*.25);scene.add(s)}
}
function balon(){const b=new THREE.Mesh(sph(.17),new THREE.MeshLambertMaterial({map:ballMaps.hall}));b.castShadow=true;return b}
function ponTrain(){
  train=new THREE.Group();const old=scene;scene=train;buildTrain();compactPark();scene=old;scene.add(train);
  // dos parejas peloteando por encima de la red y uno practicando el saque
  [[OTRA-2.6,-1.5,OTRA+2.6,-1.2],[OTRA-3,1.5,OTRA+2.4,1.7]].forEach(([ax,az,bx,bz],i)=>{
    const a=persona(train,i*2,'equipo',ax,az,mira(ax,az,bx,bz),'juega'),b=persona(train,i*2+1,'equipo',bx,bz,mira(bx,bz,ax,az),'juega'),ball=balon();train.add(ball);activos.push(a,b);balones.push({ball,a,b,off:i*.9,dur:1.35+i*.15})});
  const s=persona(train,6,'equipo',OTRA+5.6,.2,mira(OTRA+5.6,.2,OTRA,0),'saca'),sb=balon();train.add(sb);activos.push(s);balones.push({ball:sb,saque:s});
  folk.push(train);
}
function ponBase(){ // compañeros y peques mirando desde fuera de la pista
  base=new THREE.Group();scene.add(base);
  [[3.2,-4.1,'equipo',.9],[4.4,-4.35,'chandal',.9],[6.6,-2.6,'chandal',.74],[6.9,-1.5,'equipo',.74],[6.7,2.4,'equipo',.9],[3.6,4.2,'chandal',.9],[2.1,4.35,'equipo',.74]]
    .forEach(([x,z,r,sc],i)=>mirones.push(persona(base,i+1,r,x,z,mira(x,z,0,0),'mira',sc)));
  folk.push(base);
}
function ponOficial(){
  oficial=new THREE.Group();scene.add(oficial);
  const vecinos=makeFans([[8,-5],[8.3,-2.2],[8.1,2.9],[8.4,5.2],[1.4,4.4]].map(([x,z])=>({x,y:0,z,ry:mira(x,z),stand:true})));
  oficial.add(vecinos.group);oficial.fans=vecinos;
  [[7.4,-3.3,'equipo'],[7.5,-1,'chandal'],[7.3,1.6,'equipo'],[3,-4.3,'chandal'],[4.2,4.4,'equipo'],[6.8,3.6,'chandal']].forEach(([x,z,r],i)=>mirones.push(persona(oficial,i+2,r,x,z,mira(x,z),'mira')));
  folk.push(oficial);
}

const _p=new THREE.Quaternion();
function animate(t){
  for(const o of balones){
    if(o.saque){const h=o.saque,u=t%3.2,x=h.g.position.x,z=h.g.position.z; // lanza, golpea y el balón cruza la red
      if(u<.9){o.ball.position.set(x-.4,1.15+Math.sin(u/.9*Math.PI*.5)*1.25,z)}
      else{const v=Math.min(1,(u-.9)/1.3);o.ball.position.set(x-.4-v*8.4,2.4*(1-v)+.17*v+Math.sin(v*Math.PI)*1.5,z-v*.9)}
      if(h.kk)h.g.position.y=u>.65&&u<1.1?Math.sin((u-.65)/.45*Math.PI)*.35:0;continue}
    const u=((t+o.off)/o.dur)%2,v=u%1,de=u<1?o.a:o.b,al=u<1?o.b:o.a;
    o.ball.position.set(de.x+(al.x-de.x)*v,1.15+Math.sin(v*Math.PI)*2.3,de.z+(al.z-de.z)*v);o.ball.rotation.x=t*5;
    for(const[h,k]of[[de,Math.max(0,1-v*4)],[al,Math.max(0,(v-.75)*4)]]){if(!h.poses)continue;
      h.poses.huesos.forEach((b,i)=>b.quaternion.copy(h.poses.abajo[i]).slerp(h.poses.arriba[i],k))}}
  for(const h of mirones)h.g.position.y=S.state==='point'&&h.fase%2<1?Math.abs(Math.sin(t*7+h.fase))*.14:0;
}
let last=null;
function frame(){
  const k=kind(),entreno=k==='escuela'||k==='base';
  if(k!==last){last=k;builtBar=0} // la red se monta distinta: se rehace en el siguiente fotograma
  if(S&&S.court==='hall'&&hallG){
    if(entreno&&!train)ponTrain();if(k==='base'&&!base)ponBase();if(k==='senior'&&!oficial)ponOficial();
    hallG.visible=!entreno}
  if(train)train.visible=entreno;if(base)base.visible=k==='base';if(oficial){oficial.visible=k==='senior';if(k==='senior')oficial.fans.update(performance.now()/1000,S.state==='point'&&!paused)}
  if(k)animate(performance.now()/1000);
}
window.PAB={frame,kind,peque:PEQUE,gafas,ref:()=>kind()?PEQUE:null,suelo:()=>{const k=kind();return k==='escuela'||k==='base'}};
})();
