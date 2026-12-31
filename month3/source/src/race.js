import {THREE,W,H,cl,lerp,seg,eio,eo,back,rng,mat,mesh,box,ball,cyl,G,makeStage,label,buddy,burst,proj,el,show,headlines,footer} from './engine.js';
// spec: bg, lanes[{name,color,hist:[progress 0..1 per step],vals:[text value per step],done:step|null,res,sub}], unit(step)->text, T, hook, win
export function race(s){
  const S=makeStage(s.bg,{fov:34,shadow:15}),{scene,cam}={scene:S.s,cam:S.cam};S.key.position.set(-9,20,12);
  const n=s.lanes.length,lw=2.9,x0=-(n-1)*lw/2,Z0=-20,Z1=4;
  const gr=mesh(new THREE.PlaneGeometry(160,160),mat(s.ground,{roughness:.9,clearcoat:0}),[0,-1.42,-30],[-Math.PI/2,0,0]);scene.add(gr);
  scene.add(box(n*lw+1,.4,Z1-Z0+17,'#f6efe0',[0,-1.38,(Z0+Z1)/2+2.5],.15));
  s.lanes.forEach((l,i)=>{const x=x0+i*lw;scene.add(box(lw-.22,.1,Z1-Z0+16,mat(l.color,{roughness:.75,clearcoat:0}),[x,-1.15,(Z0+Z1)/2+2.5],.04));
    for(let z=Z0+2;z<Z1-1;z+=3){const d=box(.16,.03,1.1,mat('#ffffff',{transparent:true,opacity:.55}),[x,-1.09,z],.01);d.castShadow=false;scene.add(d)}});
  // finish: checker + arch
  for(let i=0;i<n*8;i++)for(let j=0;j<3;j++){const q=lw/8;const c=box(q,.03,q,(i+j)%2?'#15151b':'#ffffff',[x0-lw/2+q/2+i*q,-1.075,Z1+j*q-.2],.005);c.castShadow=false;scene.add(c)}
  const hw=n*lw/2+.55;
  const fl=label(s.finish||'DEBT FREE',{w:n*lw*.94,h:1.7,fg:'#ffffff',size:1.35,stroke:'#15151b'});fl.rotation.x=-Math.PI/2;fl.position.set(0,-1.06,Z1+3.4);scene.add(fl);
  [-1,1].forEach(k=>{scene.add(cyl(.14,.14,4.6,'#ffffff',[k*hw,.9,Z1]));const f=box(1.5,1,.08,'#FF4B3A',[k*(hw+.8),2.7,Z1],.05);scene.add(f)});
  // scenery: percent boulders, trees
  const R=rng(5);for(let i=0;i<26;i++){const k=i%2?1:-1,z=Z0-14+i*1.75,x=k*(hw+2+R()*5);const h=1+R()*1.6;scene.add(cyl(.16,.2,.9,'#8a5a36',[x,-1,z]));const f=ball(.8*h*.8,mat(s.tree||'#1f9d57',{roughness:.8}),[x,-.4+h*.55,z]);f.scale.y=1.25;scene.add(f)}
  const B=s.lanes.map((l,i)=>{const b=buddy(l.body||l.color);b.position.set(x0+i*lw,0,Z0);scene.add(b);return b});
  const tags=s.lanes.map(l=>el(l.name,{},'tag'));
  const pick=el('',{left:0,right:0,top:'1330px',textAlign:'center',font:'400 60px "Titan One"',color:'#fff',textShadow:'0 5px 0 #0004'});
  const cnt=el('',{left:0,right:0,top:'215px',textAlign:'center',font:'400 112px/1 "Titan One"',color:'#fff',textShadow:'0 8px 0 #0004'});
  const hl=headlines([{a:0,b:2.7,html:s.hook},{a:s.T-3.1,b:99,html:s.win}],{});
  const res=el(s.lanes.map(l=>`<div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:30px;padding:20px 30px;margin-top:18px;box-shadow:0 9px 0 #0003;color:#16161d"><span style="width:46px;height:46px;border-radius:50%;background:${l.color};flex:none"></span><span style="font:400 46px/1 'Titan One';flex:1">${l.name}</span><span style="text-align:right;font:400 50px/1 'Titan One'">${l.res}<span style="display:block;font:800 27px/1.2 Inter;color:#666;margin-top:6px">${l.sub}</span></span></div>`).join(''),{left:'95px',right:'95px',top:s.lanes.length>2?'1060px':'1130px'});
  footer(s.src);
  const t0=2.9,t1=s.T-3.2,steps=Math.max(...s.lanes.map(l=>l.hist.length-1));
  const st=t=>{const k=seg(t,t0,t1);return steps*(s.warp?Math.pow(k,s.warp):k)};
  const prog=(l,q)=>{const a=Math.min(l.hist.length-1,q),i=Math.floor(a),j=Math.min(l.hist.length-1,i+1);return lerp(l.hist[i],l.hist[j],a-i)};
  const inv=q=>{let a=t0,b=t1;for(let i=0;i<30;i++){const m=(a+b)/2;st(m)<q?a=m:b=m}return a};
  const fin=s.lanes.map(l=>l.done==null?null:inv(l.done));
  const wi=s.winner??fin.reduce((m,f,i)=>f!=null&&(fin[m]==null||f<fin[m])?i:m,0);
  const bursts=[burst(scene,{at:[x0+wi*lw,1,Z1],t0:fin[wi]??t1,n:110,spread:4.5,up:10})];
  const ev=[{t:.05,s:'whoosh'},{t:1.9,s:'beep'},{t:2.4,s:'beep'},{t:t0,s:'go'},{t:fin[wi]??t1,s:'win'},{t:s.T-3.1,s:'pop'}];
  for(let t=t0+.12;t<t1;t+=.16)ev.push({t,s:'step',v:.35});fin.forEach((f,i)=>{if(f!=null&&i!==wi)ev.push({t:f,s:'ding'})});
  return {T:s.T,ev,seek(t){
    const q=st(t),go=t>=t0;
    let c=seg(t,1.7,3.1);c=eio(c);const e=seg(t,s.T-3.25,s.T-2.6);
    // hook camera close to runners, then pull back to the finish line
    const w=n>2?1:.86;
    cam.position.set(Math.sin(t*.7)*.25,lerp(3.6,13,c),lerp(Z0+22.5*w,Z1+23*w,c));
    const ly=lerp(1.9,.5,c)-lerp(0,3.0,eio(e)),lz=lerp(Z0,Z1-9.5,c)+lerp(0,8.0,eio(e));cam.lookAt(0,ly,lz);cam.updateMatrixWorld();
    S.key.position.set(-9,20,lerp(Z0+12,-2,c));S.key.target.position.set(0,0,lerp(Z0,-10,c));
    B.forEach((b,i)=>{const l=s.lanes[i],p=prog(l,q),f=fin[i],done=f!=null&&t>f;
      b.position.z=lerp(Z0,Z1+.4,p)+(done?eo(seg(t,f,f+.5))*1.1:0);
      if(s.grow){const g=l.scale(p);b.scale.setScalar(g);b.position.y=(g-1)*1.1}
      if(done){b.cheer(t-f+i);b.mood('happy',t+i)}
      else if(go&&t<t1){const sp=cl((prog(l,q+steps*.02)-p)*60,.35,1.3);b.run(t*lerp(9,17,cl(sp))+i*2,cl(.6+sp*.4));b.mood(p<.45&&q/steps>.35?'worry':'happy',t+i)}
      else{b.run(t*6+i*2,.35);b.mood(t>=t1?(l.lose||'worry'):'happy',t+i*.9)}
      b.look(Math.sin(t*2+i)*.6,.1);
      const [px,py]=proj(b,cam,1.95*(s.grow?b.scale.x:1));tags[i].innerHTML=t<2.4?l.name:l.vals?l.vals[Math.min(l.vals.length-1,Math.round(q))]:l.name;
      const z=lerp(1,.86,c);show(tags[i],t<s.T-3.2?1:0,`translate(${px}px,${py}px) translate(-50%,-100%) scale(${z})`)});
    const cd=t<t0?(t<1.2?'':'Pick one… '+(t<1.9?3:t<2.4?2:1)):'';pick.innerHTML=cd;show(pick,cd?1:0,`scale(${1+.06*Math.sin(t*12)})`);
    cnt.innerHTML=s.unit(Math.round(q));show(cnt,go&&t<s.T-3.15?1:0);
    hl(t);const r=seg(t,s.T-2.9,s.T-2.4);show(res,r,`translateY(${(1-back(r))*160}px)`);
    bursts.forEach(f=>f(t));S.render()}};
}
// real amortization
export function payoff(b0,apr,pay,per=12){const h=[0],v=['$'+b0.toLocaleString()];let b=b0,i=0,m=0;while(b>.005&&m<2000){const x=b*apr/per;i+=x;b+=x;b-=Math.min(b,typeof pay==='function'?pay(b-x,x):pay);m++;h.push(1-b/b0);v.push('$'+Math.round(b).toLocaleString())}return{hist:h,vals:v,done:m,int:Math.round(i)}}
