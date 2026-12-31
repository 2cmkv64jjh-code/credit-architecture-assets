import {THREE,cl,lerp,seg,eio,eo,back,rng,mat,metal,mesh,box,ball,cyl,G,makeStage,label,buddy,burst,el,show,headlines,footer} from './engine.js';
export function press(s){
  const S=makeStage(s.bg,{fov:30,shadow:9}),sc=S.s,cam=S.cam,T=s.T||9.5,hit=3.1,flat=hit+(s.survive?2.0:1.5);
  sc.add(mesh(new THREE.PlaneGeometry(90,90),mat(s.floor,{roughness:.6}),[0,-2.05,0],[-Math.PI/2,0,0]));
  const steel=metal('#aab3c4'),dark=mat('#23252f',{roughness:.5}),yel=mat('#FFC21A',{roughness:.4});
  sc.add(box(7.6,.9,4.4,yel,[0,-1.6,0],.15),box(6.2,.35,3.6,steel,[0,-1.0,0],.08));
  for(let i=0;i<9;i++){const b=box(.42,.92,.05,dark,[-3.3+i*.83,-1.6,2.2],.01,[0,0,-.5]);b.scale.y=.86;b.castShadow=false;sc.add(b)}
  [-1,1].forEach(k=>{sc.add(cyl(.34,.34,11,steel,[k*3.2,4,-.6]));for(let j=0;j<4;j++)sc.add(cyl(.46,.46,.25,dark,[k*3.2,.2+j*2.2,-.6]))});
  sc.add(box(8,2,3.4,yel,[0,13.5,-.4],.2));
  const ram=new THREE.Group();sc.add(ram);ram.add(cyl(.75,.75,8,steel,[0,5,0]),box(5.2,.95,3.4,dark,[0,.5,0],.14),box(5.3,.22,3.5,yel,[0,.1,0],.05));const pl=label('MYTH PRESS',{w:4.6,h:.62,size:.55,fg:'#FFC21A'});pl.position.set(0,.55,1.72);ram.add(pl);
  const h0=3,obj=new THREE.Group();obj.position.y=-.82;sc.add(obj);const bm=s.survive?metal('#2FBF7A',.3):mat(s.color,{roughness:.5});
  const bx=box(4,h0,2.2,bm,[0,h0/2,0],.22);obj.add(bx);const L=label(s.label,{w:3.7,h:2.5,size:.72,fg:s.survive?'#0c2c1e':'#fff',lh:1.05});L.position.set(0,h0/2,1.115);obj.add(L);
  const guys=[-1,1].map((k,i)=>{const b=buddy(i?'#2F6BFF':'#FF6B9A',{r:.62});b.position.set(k*3.0,-.5,3.1);b.rotation.y=-k*.35;sc.add(b);return b});
  const R=rng(9),bits=burst(sc,{at:[0,-.6,1],t0:hit+.55,n:s.survive?0:90,spread:7,up:6,cube:true,size:.3,floor:-1.9,colors:[s.color,s.color,'#ffffff'],seed:4,grav:16});
  const conf=burst(sc,{at:[0,3,0],t0:flat+.45,n:120,spread:6,up:8});
  const sparks=burst(sc,{at:[0,2.1,1.6],t0:hit+.2,n:s.survive?70:0,spread:7,up:5,cube:true,size:.12,colors:['#FFE27A','#FFB01A','#fff'],grav:14,seed:8});
  const hl=headlines([{a:0,b:flat+.35,html:s.hook},{a:flat+.45,b:99,html:s.win}]);
  const why=el(s.why,{left:'70px',right:'70px',top:'1320px',background:'#fff',borderRadius:'32px',padding:'30px 40px 32px',textAlign:'center',font:"800 41px/1.25 Inter",color:'#16161d',boxShadow:'0 10px 0 #0003'});
  footer(s.src);
  const ev=[{t:.05,s:'whoosh'},{t:1.2,s:'motor',d:hit-1.2},{t:hit,s:'clank'},...(s.survive?[{t:hit+.1,s:'creak'},{t:hit+.9,s:'creak'},{t:flat-.1,s:'boom'}]:[{t:hit+.1,s:'creak'},{t:hit+.55,s:'crunch'},{t:hit+1,s:'crunch'},{t:flat-.1,s:'boom'}]),{t:flat+.45,s:'win'},{t:flat+1.2,s:'pop'}];
  return{T,ev,seek(t){
    const c=s.survive?0:(eo(seg(t,hit,hit+.55))*.35+eio(seg(t,hit+.55,flat))*.57),up=eio(seg(t,flat+.25,flat+1.4));
    const topY=-.82+h0*(1-c),rest=4.1;let y=t<hit?lerp(rest,topY,Math.pow(seg(t,.9,hit),1.6)):topY;
    const shake=(t>hit&&t<flat)?Math.sin(t*95)*.03*(1+c*2):0;const kick=t>flat-.1?Math.exp(-(t-flat+.1)*7)*.35:0;
    if(s.survive&&t>flat-.1){const q=t-flat+.1;y=topY+Math.max(0,3.4*q-1.0*q*q);y=Math.min(rest,Math.max(y,topY+2.8*cl(q*2)));ram.rotation.z=lerp(0,.16,eo(cl(q*2)))}else if(s.survive&&t>hit)ram.rotation.z=shake*.6;
    if(!s.survive)y=lerp(y,rest,up);ram.position.y=y;
    obj.scale.set(1+c*.42,Math.max(.06,1-c),1+c*.42);obj.position.x=shake;
    L.visible=c<.7;
    cam.position.set(Math.sin(t*.5)*.5+shake*2,2.9+kick*Math.sin(t*50),lerp(27.5,25.5,eio(seg(t,0,hit)))+up*.6);cam.lookAt(0,1.5+kick*.4*Math.sin(t*60),0);
    guys.forEach((g,i)=>{if(t<hit){g.run(t*5+i,.25);g.mood(t>1.6?'shock':'happy',t+i);g.look(i?-.8:.8,.7)}else if(t<flat){g.mood('shock',t);g.body.position.x=Math.sin(t*50+i)*.05;g.look(i?-.9:.9,.1)}else{g.body.position.x=0;g.cheer(t+i*.2);g.mood('happy',t+i);g.look(0,0)}});
    bits(t);conf(t);sparks(t);hl(t);const w=seg(t,flat+1.1,flat+1.5);show(why,w,`scale(${lerp(.8,1,back(w))})`);S.render()}};
}
