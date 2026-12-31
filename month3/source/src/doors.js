import {THREE,cl,lerp,seg,eio,eo,back,bounce,mat,metal,mesh,box,ball,cyl,G,makeStage,label,buddy,burst,proj,el,show,headlines,footer} from './engine.js';
// spec: hook, opts[3], ans, why(html), src
export function doors(s){
  const S=makeStage(s.bg,{fov:32,shadow:9}),sc=S.s,cam=S.cam,T=s.T||11.5;
  sc.add(mesh(new THREE.PlaneGeometry(90,60),mat(s.floor,{roughness:.35}),[0,-1.3,0],[-Math.PI/2,0,0]));
  sc.add(box(40,24,.6,mat(s.wall,{roughness:.85,clearcoat:0}),[0,8,-4.2],.02));
  for(let i=-8;i<=8;i++){const c=box(.5,24,.15,mat(s.wall2,{roughness:.85,clearcoat:0}),[i*1.5,8,-3.86],.05);c.castShadow=false;sc.add(c)}
  sc.add(cyl(7.2,7.5,.5,'#ffffff',[0,-1.2,-.6]),cyl(6.7,6.7,.54,mat(s.disc),[0,-1.19,-.6]));
  const cols=['#FF4B3A','#2F6BFF','#20C67A'],dw=2.15,gap=2.75,open=6.1;
  const D=[0,1,2].map(i=>{const x=(i-1)*gap,g=new THREE.Group();g.position.set(x,-.95,-2);sc.add(g);
    g.add(box(dw+.42,4.55,.5,'#fff7e6',[0,2.2,-.1],.18),box(dw,4.1,.2,mat('#16161d',{roughness:1,clearcoat:0}),[0,2.05,.1],.04));
    const inner=box(dw-.1,4,.06,new THREE.MeshBasicMaterial({color:i===s.ans?'#FFE27A':'#3a2030'}),[0,2.05,.2],.02);inner.castShadow=false;g.add(inner);
    const h=new THREE.Group();h.position.set(-dw/2,0,.32);g.add(h);h.add(box(dw,4.05,.16,cols[i],[dw/2,2.03,0],.06));
    [[1.02],[3.02]].forEach(([y])=>h.add(box(dw-.5,1.55,.06,mat(cols[i],{roughness:.5}),[dw/2,y,.09],.05)));
    const L=label('ABC'[i],{w:1.7,h:1.7,size:1.6,fg:'#fff'});L.position.set(dw/2,3.02,.16);h.add(L);h.add(ball(.12,metal('#ffd45a'),[dw-.28,1.95,.17]));
    g.add(box(1.0,.95,.3,'#FFC21A',[0,4.72,.1],.2));const q=label('?',{w:.9,h:.9,size:.85,fg:'#16161d'});q.position.set(0,4.75,.28);g.add(q);
    const pr=new THREE.Group();pr.position.set(0,1.0,.45);g.add(pr);
    if(i===s.ans){const b=buddy('#FFC21A',{r:.78,hat:'#20C67A'});pr.add(b);pr.b=b}else{const b=buddy(['#8d93a8','#a98bbf','#93a88d'][i],{r:.72,hat:null});pr.add(b);pr.b=b;}
    return{g,h,pr,inner,q}});
  const host=buddy('#FF8A1F',{r:.8});host.position.set(0,-.12,2.2);sc.add(host);
  const conf=burst(sc,{at:[(s.ans-1)*gap,2,0],t0:open+.25,n:130,spread:5,up:9});
  const hl=headlines([{a:0,b:open+.1,html:s.hook},{a:open+.3,b:99,html:s.win}]);
  const opt=s.opts.map((o,i)=>el(`<b style="font:400 44px/1 'Titan One';color:${cols[i]}">${'ABC'[i]}</b><div>${o}</div>`,{left:`${52+i*330}px`,width:'316px',top:'1300px',background:'#fff',borderRadius:'28px',padding:'18px 14px 20px',textAlign:'center',font:"400 39px/1.08 'Titan One'",color:'#16161d',boxShadow:'0 9px 0 #0003',minHeight:'190px'}));
  const why=el(s.why,{left:'70px',right:'70px',top:'1300px',background:'#fff',borderRadius:'32px',padding:'30px 40px 32px',textAlign:'center',font:"800 41px/1.25 Inter",color:'#16161d',boxShadow:'0 10px 0 #0003'});
  const num=el('',{left:0,right:0,top:'900px',textAlign:'center',font:"400 190px/1 'Titan One'",color:'#fff',textShadow:'0 10px 0 #0005,0 0 60px #0006'});
  footer(s.src);
  const ev=[{t:.05,s:'whoosh'},{t:3,s:'beep'},{t:4,s:'beep'},{t:5,s:'beep'},{t:open,s:'door'},{t:open+.3,s:'win'},{t:open+1.9,s:'pop'}];for(let t=.6;t<open;t+=.5)ev.push({t,s:'tick',v:.5});
  return{T,ev,seek(t){
    const p=eio(seg(t,0,2.2)),z=eio(seg(t,open-.1,open+.9));
    cam.position.set(lerp(-.8,0,p)+(s.ans-1)*gap*.45*z,3.3,lerp(lerp(27.5,26.5,p),22,z));cam.lookAt((s.ans-1)*gap*.45*z,lerp(.75,.35,z),-1);cam.updateMatrixWorld();
    D.forEach((d,i)=>{const o=t<open?0:back(seg(t,open+(i===s.ans?0:.25),open+.75+(i===s.ans?0:.25)));const sh=t>open-1&&t<open?Math.sin(t*60)*.018:0;d.h.rotation.y=-o*1.95;d.g.position.x=(i-1)*gap+sh;d.q.rotation.z=Math.sin(t*4+i)*.15;
      const k=t<open?0:back(seg(t,open+.2,open+.7));d.pr.visible=k>0;d.pr.scale.setScalar(Math.max(.01,k));d.pr.position.z=.45+k*(i===s.ans?1.9:.25);
      if(i===s.ans){d.pr.b.cheer(t);d.pr.b.mood('happy',t);d.pr.b.rotation.y=Math.sin(t*3)*.25}else{d.pr.b.mood('worry',t+i);d.pr.b.rotation.z=Math.sin(t*2+i)*.05;d.pr.b.look(((s.ans-i)>0?1:-1)*.9,-.1)}});
    host.position.x=t<open?Math.sin(t*1.25)*gap*.95:lerp(Math.sin(open*1.25)*gap*.95,(s.ans===0?1:s.ans===2?-1:1)*gap*1.05,eio(seg(t,open-.1,open+.5)));host.position.z=lerp(2.2,1.2,z);
    if(t<open){host.run(t*9,.7);host.mood(t>3?'shock':'happy',t);host.look(Math.cos(t*1.25)*.8,.6);host.rotation.y=Math.cos(t*1.25)*.35}else{host.cheer(t,.7);host.mood('happy',t);host.rotation.y=0}
    conf(t);hl(t);opt.forEach((o,i)=>{const k=1;show(o,t<open+1.7?cl(k):0,`scale(${t>open+.3?(i===s.ans?1.08:.9):1})`);o.style.filter=t>open+.3&&i!==s.ans?'grayscale(1) brightness(.7)':'none';if(t>open+.3&&i===s.ans)o.style.background='#FFE27A';});
    const c=t>=3&&t<open?Math.ceil(open-t):0;num.innerHTML=c&&c<=3?c:'';const f=(open-t)%1;show(num,c&&c<=3?1:0,`scale(${1+f*.35})`);
    const w=seg(t,open+1.8,open+2.2);show(why,w,`scale(${lerp(.8,1,back(w))})`);S.render()}};
}
