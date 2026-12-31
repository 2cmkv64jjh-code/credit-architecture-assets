import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export { THREE };
export const W=1080,H=1920;
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const lerp=(a,b,k)=>a+(b-a)*k;
export const seg=(t,a,b)=>cl((t-a)/(b-a));
export const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
export const eo=x=>1-Math.pow(1-x,3);
export const back=x=>{const c=1.9;return x<=0?0:x>=1?1:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export const bounce=x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const mat=(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.42,metalness:0,clearcoat:.35,clearcoatRoughness:.35,...o});
export const metal=(c,r=.28)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.85});
export function mesh(g,m,p=[0,0,0],r=[0,0,0]){const x=new THREE.Mesh(g,typeof m==='object'&&m.isMaterial?m:mat(m));x.position.set(...p);x.rotation.set(...r);x.castShadow=x.receiveShadow=true;return x}
export const box=(w,h,d,m,p,rad=.08,r)=>mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(rad,w/2.01,h/2.01,d/2.01)),m,p,r);
export const ball=(r,m,p)=>mesh(new THREE.SphereGeometry(r,40,28),m,p);
export const cyl=(a,b,h,m,p,r,s=40)=>mesh(new THREE.CylinderGeometry(a,b,h,s),m,p,r);
export const G=(...k)=>{const g=new THREE.Group();k.forEach(x=>g.add(x));return g};
export function makeStage(bg,{fov=30,shadow=9}={}){
  const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
  r.toneMapping=THREE.NeutralToneMapping;r.toneMappingExposure=.98;
  document.getElementById('gl').appendChild(r.domElement);
  const s=new THREE.Scene();
  const c=document.createElement('canvas');c.width=64;c.height=1024;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,1024);g.addColorStop(0,bg[0]);g.addColorStop(.55,bg[1]);g.addColorStop(1,bg[2]||bg[0]);x.fillStyle=g;x.fillRect(0,0,64,1024);
  document.getElementById('gl').style.background='none';
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;s.background=tx;
  const pm=new THREE.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.38;
  const key=new THREE.DirectionalLight('#fff3df',2.05);key.position.set(-6,12,9);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-shadow,right:shadow,top:shadow,bottom:-shadow,near:1,far:50});key.shadow.radius=6;key.shadow.bias=-.0004;key.shadow.normalBias=.03;s.add(key,key.target);
  const rim=new THREE.DirectionalLight('#bcd6ff',1.1);rim.position.set(8,6,-8);s.add(rim);
  s.add(new THREE.HemisphereLight('#ffffff',bg[1],.32));
  const cam=new THREE.PerspectiveCamera(fov,W/H,.1,300);
  return {r,s,cam,key,render(){r.render(s,cam)}};
}
export function label(text,{w=4,h=1,bg=null,fg='#fff',size=.62,font='Titan One',rad=.2,stroke=null,lh=1}={}){
  const k=220,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d');
  if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(0,0,c.width,c.height,rad*k);x.fill()}
  const L=String(text).split('\n');let fs=size*k;x.font=`${fs}px "${font}"`;
  const mw=Math.max(...L.map(l=>x.measureText(l).width));if(mw>c.width*.92){fs*=c.width*.92/mw;x.font=`${fs}px "${font}"`}
  x.textAlign='center';x.textBaseline='middle';
  L.forEach((l,i)=>{const y=c.height/2+(i-(L.length-1)/2)*fs*lh*1.02+fs*.04;if(stroke){x.lineWidth=fs*.16;x.strokeStyle=stroke;x.lineJoin='round';x.strokeText(l,c.width/2,y)}x.fillStyle=fg;x.fillText(l,c.width/2,y)});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.7,emissive:'#fff',emissiveMap:t,emissiveIntensity:.28}));m.renderOrder=3;return m;
}
// Mascot: a round "Archie" with a hard hat. mood: happy | worry | shock | dead | smug
export function buddy(color,{hat='#FFC21A',r=1}={}){
  const g=new THREE.Group(),b=new THREE.Group();g.add(b);
  const body=ball(1,mat(color,{roughness:.36}));body.scale.set(1,.96,.94);b.add(body);
  const wm=mat('#ffffff',{roughness:.2}),km=mat('#17171d',{roughness:.12});
  const eyes=[-1,1].map(s=>{const e=G(ball(.27,wm));const p=ball(.155,km,[0,0,.17]);const hl=ball(.05,new THREE.MeshBasicMaterial({color:'#fff'}),[.05,.07,.31]);e.add(p,hl);e.position.set(s*.34,.12,.8);b.add(e);e.p=p;e.hl=hl;return e});
  const cheeks=[-1,1].map(s=>{const c=ball(.13,mat('#ff7d8f',{transparent:true,opacity:.75}),[s*.63,-.2,.68]);c.scale.z=.35;c.castShadow=false;b.add(c);return c});
  const arc=(a,flip)=>{const m=mesh(new THREE.TorusGeometry(a,.045,12,28,Math.PI),km);m.rotation.z=flip?0:Math.PI;return m};
  const M={happy:arc(.2),worry:arc(.17,true),shock:ball(.15,km),smug:arc(.14),dead:arc(.16,true)};M.shock.scale.set(.8,1.1,.4);M.smug.rotation.z=Math.PI+.35;
  for(const k in M){M[k].position.set(0,k==='worry'||k==='dead'?-.34:-.2,.93);M[k].castShadow=false;b.add(M[k])}
  const brows=[-1,1].map(s=>{const w=box(.36,.075,.08,km,[s*.35,.5,.86],.03);w.castShadow=false;b.add(w);return w});
  if(hat){const h=new THREE.Group();const hm=mat(hat,{clearcoat:.9,roughness:.25});
    h.add(mesh(new THREE.SphereGeometry(.86,40,20,0,Math.PI*2,0,Math.PI/2),hm),cyl(1.02,1.05,.09,hm,[0,.02,0]));
    const br=cyl(.62,.66,.07,hm,[0,0,.52]);br.scale.x=1.15;h.add(br);const rg=mesh(new THREE.TorusGeometry(.86,.09,12,30,Math.PI),hm,[0,0,0],[0,Math.PI/2,0]);h.add(rg);
    h.position.y=.62;h.rotation.x=-.16;b.add(h);g.hat=h}
  const feet=[-1,1].map(s=>{const f=ball(.27,mat('#2b2b35'),[s*.42,-1.02,.12]);f.scale.set(.95,.6,1.35);g.add(f);return f});
  const hands=[-1,1].map(s=>{const f=ball(.2,mat(color),[s*1.13,-.12,.2]);b.add(f);return f});
  g.body=b;g.feet=feet;g.hands=hands;g.eyes=eyes;g.scale.setScalar(r);
  g.mood=(m,t=0)=>{for(const k in M)M[k].visible=k===m;const w=m==='worry'||m==='dead',sh=m==='shock';
    brows.forEach((x,i)=>{x.visible=m!=='happy';x.rotation.z=(i?-1:1)*(w?.38:m==='smug'?-.2:.12);x.position.y=w?.47:.5;x.position.z=.94});
    const bl=(t%2.7)>2.58?.08:1;eyes.forEach(e=>{e.scale.set(sh?1.18:1,(sh?1.18:1)*(m==='smug'?.62:1)*bl,1)});cheeks.forEach(c=>c.visible=!sh)};
  g.look=(x,y)=>eyes.forEach(e=>{e.p.position.set(x*.1,y*.1,.17);e.hl.position.set(.05+x*.1,.07+y*.1,.31)});
  g.run=(ph,k=1)=>{b.position.y=Math.abs(Math.sin(ph))*.22*k;b.rotation.z=Math.sin(ph)*.09*k;feet.forEach((f,i)=>{const a=ph+(i?Math.PI:0);f.position.z=.12+Math.cos(a)*.45*k;f.position.y=-1.02+Math.max(0,Math.sin(a))*.4*k});hands.forEach((h,i)=>{const a=ph+(i?0:Math.PI);h.position.z=.2+Math.cos(a)*.4*k;h.position.y=-.12+Math.sin(a)*.12*k})};
  g.cheer=(t,k=1)=>{b.position.y=Math.abs(Math.sin(t*7))*.55*k;hands.forEach((h,i)=>{h.position.y=lerp(-.12,.75,k);h.position.x=(i?1:-1)*lerp(1.13,1.18,k)});feet.forEach(f=>f.position.y=-1.02+Math.abs(Math.sin(t*7))*.45*k)};
  g.mood('happy');return g;
}
export function burst(scene,{n=90,at=[0,0,0],t0=0,spread=5,up=9,colors=['#FFC21A','#FF5A3C','#2F6BFF','#20C67A','#fff','#B45CFF'],size=.16,grav=13,seed=3,cube=false,floor=null}){
  const R=rng(seed),P=[];for(let i=0;i<n;i++){const s=size*(.6+R()*.9);const m=mesh(cube?new THREE.BoxGeometry(s,s,s):new THREE.BoxGeometry(s,s*.62,.02),mat(colors[i%colors.length],{side:THREE.DoubleSide}));
    const a=R()*6.283,q=Math.sqrt(R())*spread;P.push({m,v:[Math.cos(a)*q,up*(.45+R()*.75),Math.sin(a)*q*.8],r:[R()*9,R()*9,R()*9]});m.visible=false;m.castShadow=cube;scene.add(m)}
  return t=>{const d=t-t0;P.forEach(p=>{p.m.visible=d>0&&d<4.5;if(d<=0)return;const dr=cube?1:.55,h=cube?d:(1-Math.exp(-d*dr*2))/(dr*2)*1.2;let y=at[1]+p.v[1]*h-(cube?grav/2*d*d:grav*.16*d*d);
    if(floor!==null&&y<floor){y=floor}p.m.position.set(at[0]+p.v[0]*h,y,at[2]+p.v[2]*h);const q=floor!==null&&y===floor?0:1;p.m.rotation.set(p.r[0]*d*q,p.r[1]*d*q,p.r[2]*d*q)})}
}
export function proj(o,cam,dy=0){const v=new THREE.Vector3();o.getWorldPosition(v);v.y+=dy;v.project(cam);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*H]}
export const ui=document.getElementById('ui');
export function el(html,css={},cls=''){const d=document.createElement('div');d.className=cls;d.innerHTML=html;Object.assign(d.style,css);ui.appendChild(d);return d}
export function show(d,o,tr=''){d.style.opacity=o;d.style.transform=tr;d.style.visibility=o<=0?'hidden':'visible'}
// timed headline: [{a,b,html}]
export function headlines(list,css={}){const E=list.map(h=>{const e=el(h.html,css,'head '+(h.cls||''));e.style.whiteSpace='nowrap';e.style.left='0';e.style.right='0';let f=h.max||104;const q=document.createElement('span');q.style.display='inline-block';q.innerHTML=h.html;e.innerHTML='';e.appendChild(q);do{e.style.fontSize=f+'px';f-=2}while(q.offsetWidth>950&&f>40);return{...h,e}});return t=>E.forEach(h=>{const i=h.a<=0?1:seg(t,h.a,h.a+.28),o=seg(t,h.b-.12,h.b);const v=t>=h.a&&t<h.b?1:0;show(h.e,v*(1-o),`scale(${h.a<=0?1:lerp(.6,1,back(i))})`)})}
export function footer(src,theme='#fff'){el(`<b>@credit_architecture</b><br>${src}`,{color:theme},'foot')}
