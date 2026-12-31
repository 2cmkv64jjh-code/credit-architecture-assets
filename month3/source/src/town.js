import {THREE,cl,lerp,seg,eio,eo,back,bounce,rng,mat,metal,mesh,box,ball,cyl,G,makeStage,label,buddy,burst,proj,el,show,headlines,footer} from './engine.js';
const whyCard=(html,top='1300px')=>el(html,{left:'70px',right:'70px',top,background:'#fff',borderRadius:'32px',padding:'28px 38px 30px',textAlign:'center',font:"800 40px/1.25 Inter",color:'#16161d',boxShadow:'0 10px 0 #0003'});
const pop=(w,t,a)=>{const k=seg(t,a,a+.4);show(w,k,`scale(${lerp(.8,1,back(k))})`)};
const base=(sc,top,side,w=8,d=6)=>{sc.add(box(w,.9,d,top,[0,-1.45,0],.3),box(w+.5,.7,d+.5,side,[0,-2.05,0],.3))};
const V={
groundhog(s,S,T){const sc=S.s,cam=S.cam;base(sc,mat('#f4f8ff',{roughness:.9}),'#8a5a36');
  const R=rng(2);[[-3.5,-2.4],[3.1,-1.8],[-1.3,-2.5]].forEach(([x,z],i)=>{sc.add(cyl(.15,.2,.7,'#7a4a2a',[x,-.7,z]));[0,1,2].forEach(j=>sc.add(cyl(.02,.95-j*.22,1.1,mat(j%2?'#ffffff':'#2a9a66'),[x,-.1+j*.62,z])))});
  sc.add(mesh(new THREE.TorusGeometry(1.25,.42,16,40),mat('#6e4426',{roughness:.9}),[0,-.98,.3],[Math.PI/2,0,0]),cyl(1.2,1.2,.1,mat('#1d120b',{roughness:1,clearcoat:0}),[0,-.98,.3]));
  const g=buddy('#9a6438',{hat:null,r:1.05});[-1,1].forEach(k=>{const e=ball(.25,mat('#7d4e2a'),[k*.62,.78,0]);g.body.add(e)});g.body.add(box(.13,.2,.08,'#fff',[-.075,-.36,.95],.02),box(.13,.2,.08,'#fff',[.075,-.36,.95],.02),ball(.12,mat('#2a1a12'),[0,.0,.98]));const m=ball(.42,mat('#d9ae80'),[0,-.2,.68]);m.scale.z=.6;g.body.add(m);const hh=buddy('#fff');sc.add(g);
  const paper=box(1.9,2.5,.06,'#ffffff',[0,0,0],.03);const pg=G(paper);const a=label('STATEMENT',{w:1.6,h:.3,size:.26,fg:'#16161d'});a.position.set(0,.95,.05);const b=label('$3,000',{w:1.6,h:.6,size:.52,fg:'#FF3B30'});b.position.set(0,.4,.05);const c=label('MIN DUE\n$85',{w:1.6,h:.8,size:.32,fg:'#16161d'});c.position.set(0,-.5,.05);pg.add(a,b,c);sc.add(pg);
  const sign=G(cyl(.09,.09,2.4,'#8a5a36',[0,.1,0]),box(2.3,.9,.16,'#FFC21A',[0,1.3,0],.1));const sl=label('FEB 2',{w:2,h:.7,size:.62,fg:'#16161d'});sl.position.set(0,1.3,.1);sign.add(sl);sign.position.set(-2.75,-.3,.9);sign.rotation.y=.2;sc.add(sign);
  const flakes=[...Array(70)].map(()=>{const f=ball(.05+R()*.05,new THREE.MeshBasicMaterial({color:'#fff'}),[(R()-.5)*12,R()*12,(R()-.5)*8-1]);f.castShadow=false;f.v=.8+R();sc.add(f);return f});
  const w=whyCard(s.why);
  return{ev:[{t:.05,s:'whoosh'},{t:.5,s:'pop'},{t:2.2,s:'paper'},{t:3.6,s:'boing'},{t:5.2,s:'pop'},{t:6.6,s:'zip'},{t:7,s:'thunk'}],seek(t){
    const up=lerp(.62,1,back(seg(t,.2,.8))),dn=eio(seg(t,6.6,7))-.45*back(seg(t,7.5,8));g.feet.forEach(f=>f.visible=t<6.75);g.position.set(0,lerp(-2.2,.55,up)-dn*2.35,.3);g.mood(t<2.6?'happy':t<4?'shock':'worry',t);g.look(t<2.4?Math.sin(t*3):.75,t<2.4?0:-.2);if(t>3.4&&t<4)g.position.y+=Math.sin((t-3.4)/.6*Math.PI)*.8;
    const k=back(seg(t,1.6,2.3));pg.position.set(lerp(7,2.45,k),1.0+Math.sin(t*3)*.05,1.2);pg.rotation.set(0,-.25,-.08+Math.sin(t*2)*.03);
    flakes.forEach(f=>{f.position.y-=0;const y=(f.userData.y??=f.position.y);f.position.y=((y-t*f.v)%12+12)%12-1.2});
    cam.position.set(Math.sin(t*.5)*1.2,3.2,lerp(28,26,eio(seg(t,0,4))));cam.lookAt(0,.7,0);pop(w,t,5.2)}}},
cards(s,S,T){const sc=S.s,cam=S.cam;base(sc,'#3fae6e','#17724a');const cols=['#FF4B3A','#2F6BFF','#FFC21A','#B45CFF','#20C67A','#FF6B9A'];const R=rng(12);const C=[];
  const add=(x,y,rz,i,fl)=>{const m=box(fl?2.2:1.35,.07,1.6,mat(cols[i%6],{roughness:.3}),[0,0,0],.03);const st=box(fl?2.2:1.35,.075,.28,'#22222b',[0,.004,-.35],.01);const g=G(m,st);g.position.set(x,y,0);g.rotation.z=rz;sc.add(g);C.push({g,p:[x,y,0],r:rz,v:[(R()-.5)*7,R()*3,(R()-.2)*5],w:[R()*8-4,R()*6-3,R()*8-4],o:C.length})};
  let i=0;const a=1.2,h=1.25;for(let l=0;l<3;l++){const n=3-l,y=-1+h/2+l*(h+.07);for(let j=0;j<n;j++){const x=(j-(n-1)/2)*1.35;add(x-.26,y,a,i++);add(x+.26,y,Math.PI-a,i++)}if(l<2)for(let j=0;j<n-1;j++)add((j-(n-2)/2)*1.35,y+h/2+.035,0,i++,true)}
  const b=buddy('#FF8A1F',{r:.85});b.position.set(-2.9,-.15,1.7);sc.add(b);const nc=G(box(1.35,.07,1.6,mat('#fff'),[0,0,0],.03),box(1.35,.075,.28,'#22222b',[0,.004,-.35],.01));sc.add(nc);const fall=4.0;
  const puff=burst(sc,{at:[0,-.6,0],t0:fall+.25,n:40,spread:5,up:3,cube:true,size:.14,colors:['#fff','#e8e8f0'],floor:-.95});const w=whyCard(s.why);
  return{ev:[{t:.05,s:'whoosh'},{t:1,s:'tick'},{t:2,s:'tick'},{t:3,s:'creak'},{t:fall,s:'cards'},{t:fall+.5,s:'boom'},{t:5.6,s:'pop'}],seek(t){
    const wob=t<fall?Math.sin(t*9)*.012*(1+t*1.2):0;C.forEach(c=>{const d=Math.max(0,t-fall-c.p[1]*-.03);if(d<=0){c.g.position.set(c.p[0]+wob*(c.p[1]+1)*1.6,c.p[1],0);c.g.rotation.set(0,0,c.r+wob);return}let y=c.p[1]+c.v[1]*d-8*d*d;const fl=-.95+(c.o%5)*.05;const st=y<fl;const ds=st?(c.v[1]+Math.sqrt(c.v[1]**2+32*(c.p[1]-fl)))/16:d;c.g.position.set(c.p[0]+c.v[0]*ds*.6,Math.max(fl,y),c.v[2]*ds*.6);const k=st?0:1;c.g.rotation.set(st?0:c.w[0]*d,c.w[1]*ds,st?0:c.r+c.w[2]*d)});
    const k=eio(seg(t,.4,fall));nc.visible=t<fall;nc.position.set(lerp(-2.0,-.05,k),lerp(1.4,3.45,k)+Math.sin(t*20)*.02,lerp(1.6,.1,k));nc.rotation.z=.12+Math.sin(t*14)*.05;
    b.position.x=lerp(-2.9,-2.2,k);b.position.y=-.15+k*.0;b.mood(t<2.8?'smug':t<fall?'worry':'shock',t);b.look(.8,.7);if(t<fall){b.hands[1].position.set(.9,.5,.4)}else{b.cheer(0,0);b.position.x=lerp(-2.2,-3,eo(seg(t,fall,fall+.4)));b.look(.8,-.3);if(t>6)b.mood('worry',t)}
    puff(t);cam.position.set(1.2+Math.sin(t*.5)*.6,3.4,lerp(28,26,eio(seg(t,0,4))));cam.lookAt(-.5,.7,0);if(t>fall+.3&&t<fall+.9)cam.position.y+=Math.sin(t*70)*.06;pop(w,t,5.6)}}},
cosign(s,S,T){const sc=S.s,cam=S.cam;base(sc,'#f2c14e','#b9791f');
  const loan=new THREE.Group();loan.add(box(4.6,1.7,2.2,mat('#3a3f55',{roughness:.5}),[0,0,0],.18));const l=label('$20,000\nLOAN',{w:4.2,h:1.5,size:.7,fg:'#fff'});l.position.z=1.12;loan.add(l);sc.add(loan);
  const A=buddy('#2F6BFF',{r:.85}),B=buddy('#FF6B9A',{r:.85});sc.add(A,B);const la=el('Friend',{},'tag'),lb=el('You',{},'tag');la.style.background='#cfe0ff';lb.style.background='#ffd3e2';const go=3.0,dr=4.5;
  const w=whyCard(s.why);const dust=burst(sc,{at:[1.2,-.7,.5],t0:dr+.18,n:50,spread:6,up:3,cube:true,size:.14,colors:['#fff','#f2c14e'],floor:-.95});
  return{ev:[{t:.05,s:'whoosh'},{t:go,s:'boing'},...[...Array(7)].map((_,i)=>({t:go+.3+i*.17,s:'step',v:.7})),{t:go+.8,s:'creak'},{t:dr,s:'zip'},{t:dr+.2,s:'boom'},{t:5.9,s:'pop'}],seek(t){
    const k=seg(t,go,go+2),d=bounce(seg(t,dr,dr+.45)),strain=seg(t,go+.3,dr);
    A.position.set(-1.5-k*k*9,-.15,.3);A.rotation.y=-k*1.4*cl(k*4);if(t>go){A.run(t*18,1);A.mood('smug',t)}else{A.run(t*6,.2);A.hands.forEach((h,i)=>h.position.set((i?1:-1)*.75,1.05,.1));A.mood('happy',t)}
    B.position.set(1.35-strain*.6,-.15-d*.45,.3);B.hands.forEach((h,i)=>h.position.set((i?1:-1)*.75,1.05-strain*.15,.1));B.body.scale.set(1+d*.55,1-d*.62,1+d*.4);B.mood(t<go?'happy':t<dr?'shock':'dead',t);B.look(t<go?0:-.9,t<go?0:.1);B.body.position.x=strain&&t<dr?Math.sin(t*50)*.05:0;
    loan.position.set(0+strain*.2,lerp(2.15,.55,d)-strain*.12*(1-d),.3);loan.rotation.z=strain*(1-d)*.16+(t<dr&&t>go?Math.sin(t*40)*.01:0)-d*.05;
    cam.position.set(Math.sin(t*.5)*.8,3,lerp(25.5,24,eio(seg(t,0,4))));cam.lookAt(0,.45,0);if(t>dr+.15&&t<dr+.7)cam.position.y+=Math.sin(t*70)*.09;cam.updateMatrixWorld();dust(t);
    [[la,A,t<go+.7],[lb,B,t<dr]].forEach(([e,o,v])=>{const p=proj(o,cam,-1.9);show(e,v?1:0,`translate(${p[0]}px,${p[1]}px) translate(-50%,0)`)});pop(w,t,5.9)}}},
iceberg(s,S,T){const sc=S.s,cam=S.cam;
  const R=rng(21);const ice=(col)=>{const g=new THREE.IcosahedronGeometry(1,2);const p=g.attributes.position;const h={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();const f=h[k]??=(.82+R()*.34);p.setXYZ(i,p.getX(i)*f,p.getY(i)*f,p.getZ(i)*f)}g.computeVertexNormals();return mesh(g,mat(col,{flatShading:true,roughness:.35}))};
  const top=ice('#ffffff');top.scale.set(1.5,1.5,1.2);top.position.set(1.1,.35,-.5);const bot=ice('#8fd0ff');bot.scale.set(3.5,5.4,2.6);bot.position.set(.35,-6.1,-.6);sc.add(top,bot);
  const water=mesh(new THREE.BoxGeometry(60,40,18),new THREE.MeshPhysicalMaterial({color:'#1673d6',transparent:true,opacity:.42,roughness:.1,depthWrite:false}),[0,-20.1,-1]);water.castShadow=false;water.receiveShadow=false;sc.add(water);const sf=mesh(new THREE.PlaneGeometry(60,40),mat('#3aa0f5',{transparent:true,opacity:.75,roughness:.15}),[0,-.08,-12],[-Math.PI/2,0,0]);sf.castShadow=false;sc.add(sf);
  const boat=new THREE.Group();const hull=cyl(1.0,.62,.62,'#FF4B3A',[0,.1,0]);hull.scale.set(1.35,1,.75);boat.add(hull,box(.09,1.6,.09,'#8a5a36',[.55,1,0],.02));const fl=box(.8,.5,.05,'#FFC21A',[.98,1.5,0],.02);boat.add(fl);const b=buddy('#FF8A1F',{r:.58});b.position.set(-.25,.85,.1);boat.add(b);sc.add(boat);
  const L1=label('BALANCE\n$5,000',{w:2.3,h:1.1,size:.46,fg:'#0b2c55'});L1.position.set(1.1,.62,1.0);const L2=label('INTEREST\n$8,678',{w:5,h:2.6,size:1.15,fg:'#fff',stroke:'#0b2c55'});L2.position.set(.35,-4.1,2.6);sc.add(L1,L2);
  const fish=[...Array(5)].map((_,i)=>{const f=G(ball(.2,mat(['#FFC21A','#FF6B9A','#20C67A'][i%3])),mesh(new THREE.ConeGeometry(.16,.25,4),mat(['#FFC21A','#FF6B9A','#20C67A'][i%3]),[-.27,0,0],[0,0,-Math.PI/2]));f.children[0].scale.set(1.4,.9,.6);sc.add(f);return f});
  const w=whyCard(s.why,'1300px');
  return{ev:[{t:.05,s:'whoosh'},{t:.1,s:'waves',d:3},{t:3.0,s:'splash'},{t:4.4,s:'boom'},{t:6,s:'pop'}],seek(t){const d=eio(seg(t,2.9,4.9));
    boat.position.set(lerp(-3.0,-1.75,eo(seg(t,0,3))),.12+Math.sin(t*2.4)*.07,1.2);boat.rotation.z=Math.sin(t*2)*.05;b.mood(t<2.2?'smug':'shock',t);b.look(.8,t<2.2?0:-.8);
    fish.forEach((f,i)=>f.position.set(((t*(.8+i*.13)+i*2.7)%11)-5.5,-2.6-i*1.35,3));L2.scale.setScalar(Math.max(.01,back(seg(t,4.2,4.8))));
    cam.position.set(Math.sin(t*.4)*.6,lerp(1.9,-3.1,d),lerp(23,27,d));cam.lookAt(0,lerp(1.0,-2.7,d),0);pop(w,t,6.1)}}},
coffee(s,S,T){const sc=S.s,cam=S.cam;base(sc,'#ffb3c7','#d9577f');
  sc.add(box(4.2,1.7,2.4,'#fff7e6',[.6,-.2,-.8],.14),box(4.5,.22,2.7,'#8a4b2a',[.6,.72,-.8],.08));const aw=new THREE.Group();for(let i=0;i<7;i++)aw.add(box(.66,.12,1.9,i%2?'#ffffff':'#FF4B3A',[-1.98+i*.66,0,0],.04));aw.position.set(.6,4.35,-.1);aw.rotation.x=.35;sc.add(aw);[-1.4,2.6].forEach(x=>sc.add(cyl(.08,.08,3.6,'#ffffff',[x,2.5,-1.6])));sc.add(box(4.6,.2,.2,'#ffffff',[.6,4.5,-1.6],.05));
  const bar=buddy('#20C67A',{r:.75});bar.position.set(1.8,1.35,-1.9);sc.add(bar);const b=buddy('#2F6BFF',{r:.95});b.position.set(-2.6,-.05,1.5);b.rotation.y=.55;sc.add(b);
  const cup=G(cyl(.5,.37,1.1,'#ffffff',[0,.55,0]),cyl(.54,.54,.12,'#3b2418',[0,1.13,0]),cyl(.485,.42,.45,'#B9793F',[0,.55,0]));cup.position.set(.1,.83,0);sc.add(cup);
  const steam=[0,1,2].map(i=>{const m=ball(.14,mat('#ffffff',{transparent:true,opacity:.5}));m.castShadow=false;sc.add(m);return m});
  const mk=(t,c,fg)=>{const g=G(box(2.3,1.25,.16,c,[0,0,0],.2));const l=label(t,{w:2.1,h:1.1,size:.95,fg});l.position.z=.1;g.add(l);sc.add(g);return g};const p1=mk('$5','#FFC21A','#16161d'),p2=mk('$40','#FF3B30','#fff');
  const fee=mk('+$35 FEE','#16161d','#FFC21A');const w=whyCard(s.why);const co=burst(sc,{at:[-2.2,.8,1.8],t0:3.35,n:40,spread:4,up:7,colors:['#FFC21A','#ffd86a'],size:.24});
  return{ev:[{t:.05,s:'whoosh'},{t:1.2,s:'ding'},{t:2.6,s:'zip'},{t:3.3,s:'boom'},{t:3.35,s:'coins'},{t:5.4,s:'pop'}],seek(t){const f=back(seg(t,2.6,3.25)),sw=t>3.3;
    p1.visible=!sw;p2.visible=sw;[p1,p2].forEach(p=>{p.position.set(.1,2.75+Math.sin(t*3)*.06,.5);p.scale.setScalar(sw?lerp(1.6,1.25,eo(seg(t,3.3,3.7))):1);p.rotation.z=Math.sin(t*2)*.05});
    fee.visible=t>2.6&&t<3.35;fee.position.set(.1,lerp(8,3.6,f),.9);fee.rotation.z=-.1;steam.forEach((m,i)=>{const a=(t*.6+i/3)%1;m.position.set(.1+Math.sin(a*6+i)*.15,2.05+a*.7,0);m.scale.setScalar(.4+a*.9);m.material.opacity=.5*(1-a)});
    b.mood(t<2.7?'happy':t<4?'shock':'worry',t);b.look(.5,.35);if(t<2.7)b.cheer(t*.6,.25);else b.cheer(0,0);if(t>3.3&&t<3.8)b.position.y=-.05+Math.sin((t-3.3)*6.28)*.6;else b.position.y=-.05;bar.mood(t<3.3?'happy':'smug',t);bar.look(-.6,-.2);co(t);
    cam.position.set(Math.sin(t*.5)*1,3.1,lerp(28,26.5,eio(seg(t,0,3))));cam.lookAt(-.45,1.05,0);if(t>3.3&&t<3.8)cam.position.y+=Math.sin(t*70)*.07;pop(w,t,5.4)}}},
snowball(s,S,T){const sc=S.s,cam=S.cam;const ang=.42;const hill=new THREE.Group();hill.rotation.z=-ang;sc.add(hill);hill.add(box(26,3,6,mat('#f4f9ff',{roughness:.85}),[2,-1.5,0],.3),box(26.1,2.6,5.6,'#7fb2e8',[2,-2,.4],.3));
  const D=[['$500',-3.2,1.1,'#FFC21A'],['$1,500',1.2,1.7,'#FF8A1F'],['$4,000',6.6,2.6,'#FF4B3A']].map(([t,x,h,c],i)=>{const g=G(box(h*1.15,h,h,c,[0,h/2,0],.12));const l=label(t,{w:h*1.05,h:h*.6,size:h*.42,fg:'#fff'});l.position.set(0,h/2,h/2+.02);g.add(l);g.position.set(x,0,0);hill.add(g);return{g,x,h,c}});
  const R=rng(3);for(let i=0;i<9;i++){const x=-8+i*2.6,z=-2.3;const tr=G(cyl(.12,.16,.6,'#7a4a2a',[0,.3,0]),cyl(.02,.8,1.5,'#2a9a66',[0,1.2,0]),cyl(.02,.6,1.1,'#ffffff',[0,1.75,0]));tr.position.set(x,0,z);tr.rotation.z=ang;hill.add(tr)}
  const sb=ball(1,mat('#ffffff',{roughness:.95,clearcoat:0}));const dots=new THREE.Group();for(let i=0;i<24;i++){const u=R()*6.28,v=Math.acos(2*R()-1);const m=ball(.13,mat('#cfe3fb',{roughness:1}),[Math.sin(v)*Math.cos(u)*.93,Math.cos(v)*.93,Math.sin(v)*Math.sin(u)*.93]);m.castShadow=false;dots.add(m)}sb.add(dots);hill.add(sb);
  const b=buddy('#2F6BFF',{r:.75});hill.add(b);
  const xs=[[0,-6.2],[1.8,-6.0],[2.7,-3.9],[4.1,.1],[5.9,5.0],[6.9,8.6]];const pos=t=>{for(let i=0;i<xs.length-1;i++)if(t<xs[i+1][0]){const k=(t-xs[i][0])/(xs[i+1][0]-xs[i][0]);return lerp(xs[i][1],xs[i+1][1],i===0?k*k:k)}return 8.6};const rad=x=>cl(.5+(x+6)*.135,.5,2.4);
  const hit=[2.7,4.1,5.9],B=D.map((d,i)=>burst(hill,{at:[d.x,d.h/2,0],t0:hit[i],n:46+i*16,spread:4+i*1.4,up:6+i,cube:true,size:.24+i*.07,colors:[d.c,d.c,'#fff'],grav:17,seed:i+4}));const w=whyCard(s.why);const cf=el('',{left:0,right:0,top:'470px',textAlign:'center',font:"400 92px/1 'Titan One'",color:'#fff',textShadow:'0 8px 0 #0004'});
  return{ev:[{t:.05,s:'whoosh'},{t:1.7,s:'roll',d:5},{t:2.7,s:'crunch'},{t:4.1,s:'crunch'},{t:4.12,s:'boom',v:.6},{t:5.9,s:'crunch'},{t:5.92,s:'boom'},{t:6.0,s:'win'},{t:7.1,s:'pop'}],seek(t){const x=pos(t),r=rad(x);sb.scale.setScalar(r);sb.position.set(x,r,0);sb.rotation.z=-(x+6.2)/Math.max(.6,r*.8)*1.1;
    D.forEach((d,i)=>{d.g.visible=t<hit[i];d.g.position.x=d.x+(t>hit[i]-.6?Math.sin(t*50)*.04:0);B[i](t)});b.rotation.z=ang;
    b.position.set(-7.4+(t>1.8?Math.min(.3,(t-1.8)):0),.95,.4);if(t<1.8){b.run(t*10,.4);b.hands[1].position.set(.95,.2,.5);b.mood('happy',t)}else{b.cheer(t,.8);b.mood('happy',t)}b.look(.9,-.2);if(t>6.9){const q=seg(t,6.9,7.5);b.rotation.z=0;b.position.set(8.6,4.75+.7+(1-bounce(q))*6,.2);b.look(0,0)}
    const n=hit.filter(h=>t>h).length;cf.innerHTML=n?['1 down','2 down','ALL GONE'][n-1]:'';show(cf,n&&t<7?1:0,`scale(${lerp(1.5,1,eo(seg(t,hit[n-1]||0,(hit[n-1]||0)+.25)))})`);
    const fx=lerp(-4.6,cl(x+1.3,-4.6,8.2),eio(seg(t,1.6,2.6)));const wx=fx*Math.cos(ang),wy=-fx*Math.sin(ang);cam.position.set(wx+1,wy+4.6,lerp(23,31,eio(seg(t,1.6,5.2))));cam.lookAt(wx,wy+1.2,0);pop(w,t,7.1)}}},
};
export function town(s){const S=makeStage(s.bg,{fov:30,shadow:s.v==='iceberg'||s.v==='snowball'?16:9});const T=s.T||9.5;const v=V[s.v](s,S,T);const hl=headlines(s.heads);footer(s.src);if(s.v==='snowball'){S.key.position.set(-6,16,12)}
  return{T,ev:v.ev,seek(t){v.seek(t);S.cam.updateMatrixWorld();hl(t);S.render()}}}
