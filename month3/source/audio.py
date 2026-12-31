import sys,json,subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
SR=44100;R=np.random.default_rng(3)
def f(x,lo=None,hi=None):
    if lo:x=sosfilt(butter(2,lo/(SR/2),'high',output='sos'),x)
    if hi:x=sosfilt(butter(2,hi/(SR/2),'low',output='sos'),x)
    return x
T=lambda d:np.arange(int(d*SR))/SR
def tone(fr,d,k=8,h=(1,.35,.12)):t=T(d);return sum(a*np.sin(2*np.pi*fr*(i+1)*t) for i,a in enumerate(h))*np.exp(-t*k)*np.minimum(1,t/.004)
def swp(a,b,d,k=5):t=T(d);ph=2*np.pi*np.cumsum(a*(b/a)**(t/d))/SR;return np.sin(ph)*np.exp(-t*k)*np.minimum(1,t/.004)
def nz(d,lo,hi,k):t=T(d);return f(R.standard_normal(len(t)),lo,hi)*np.exp(-t*k)
def at(L,parts):
    o=np.zeros(int(L*SR))
    for s,x in parts:i=int(s*SR);n=min(len(x),len(o)-i);o[i:i+n]+=x[:n]
    return o
def sfx(n,d=None):
    if n=='tick':return .35*tone(1900,.05,90)
    if n=='key':return .4*nz(.03,2500,9000,140)
    if n=='step':return .35*nz(.05,200,1400,70)
    if n=='beep':return .4*tone(660,.16,14)
    if n=='go':return .5*tone(1320,.45,6)
    if n=='ding':return .4*tone(1568,.6,6)
    if n=='recv':return .5*at(.3,[(0,tone(740,.12,22)),(.07,tone(988,.2,16))])
    if n=='send':return .45*swp(420,1150,.13,9)
    if n=='pop':return .6*swp(300,900,.09,16)
    if n=='boing':t=T(.45);return .5*np.sin(2*np.pi*(260+90*np.sin(2*np.pi*9*t))*t)*np.exp(-t*6)
    if n=='zip':return .4*swp(1800,260,.35,4)
    if n=='whoosh':t=T(.45);return .5*f(R.standard_normal(len(t)),300,3500)*np.sin(np.pi*t/.45)**2
    if n=='paper':return .5*nz(.3,2500,9000,10)
    if n=='door':return .6*at(.8,[(0,nz(.1,80,900,30)*1.5),(.05,swp(180,420,.5,5)*.5)])
    if n in('boom','thunk'):return 1.0*(swp(150,38,.7,6)+.4*nz(.7,60,700,9))
    if n=='clank':return .55*at(.5,[(0,tone(310,.5,9,(1,.8,.7,.6))),(0,.6*nz(.12,1500,8000,30))])
    if n=='crunch':return .7*at(.5,[(i*.035,nz(.09,300,5000,40)*(1-.08*i)) for i in range(9)])
    if n=='creak':t=T(.7);return .22*np.sign(np.sin(2*np.pi*(70+45*t+12*np.sin(2*np.pi*5*t))*t))*np.exp(-t*2.5)*np.minimum(1,t/.05)
    if n=='motor':t=T(d or 1.5);return .13*f(np.sign(np.sin(2*np.pi*np.cumsum(70+60*t/t[-1])/SR)),60,900)*np.minimum(1,t/.1)
    if n=='cards':return .5*at(1.0,[(i*.045+R.random()*.02,nz(.05,1500,9000,60)) for i in range(17)])
    if n=='coins':return .3*at(1.0,[(i*.06,tone(2100+R.random()*1200,.25,16)) for i in range(11)])
    if n=='splash':return .7*nz(1.0,250,5000,4)
    if n=='waves':t=T(d or 3);return .12*f(R.standard_normal(len(t)),200,1600)*(.6+.4*np.sin(2*np.pi*.5*t))
    if n=='roll':t=T(d or 4);return .35*f(R.standard_normal(len(t)),40,220)*np.minimum(1,t/1.2)*np.clip((t[-1]-t)/.3,0,1)
    if n=='win':return .42*at(1.2,[(i*.085,tone(x,.7,5)) for i,x in enumerate((523,659,784,1047))])
    raise KeyError(n)
STY={'race':(132,48,[0,5,7,5],1),'doors':(112,45,[0,3,5,7],2),'press':(100,41,[0,0,3,5],3),'town':(108,50,[0,7,9,5],1),'text':(96,46,[0,-3,5,-5],0)}
def mus(kind,L,seed):
    bpm,root,pr,st=STY[kind];root+=seed%4;b=60/bpm;o=np.zeros(int((L+2)*SR));mt=lambda m:440*2**((m-69)/12)
    def put(s,x,g):
        i=int(s*SR)
        if i<len(o):n=min(len(x),len(o)-i);o[i:i+n]+=g*x[:n]
    kick=swp(130,45,.22,12);clap=nz(.16,900,6000,26);hat=nz(.04,7000,None,90)
    n=int(L/b)+1;pent=[0,2,4,7,9,12,14,16];rr=np.random.default_rng(seed)
    mel=[pent[rr.integers(0,8)] if rr.random()<.62 else None for _ in range(16)]
    for i in range(n):
        s=i*b;c=root+pr[(i//4)%4]
        if i%2==0:put(s,kick,.55)
        else:put(s,clap,.22)
        put(s+b/2,hat,.16);put(s,hat,.09);put(s+b*.75,hat,.06)
        put(s,tone(mt(c-12),.3,8,(1,.3)),.34);put(s+b/2,tone(mt(c-12),.2,12,(1,.3)),.2)
        for j,x in enumerate((12,16,19)):put(s+b/2,tone(mt(c+x),.22,13),.07)
        for h in(0,.5):
            m=mel[int(i*2+h*2)%16]
            if m is not None:put(s+h*b,tone(mt(root+24+m),.35,9,(1,.1,.25)),.13)
    return o[:int(L*SR)]
def build(i):
    m=json.load(open(f'out/{i}.json'));L=m['T'];k=next(x for x in STY if i.startswith(x[:4]));sd=sum(map(ord,i))
    x=.42*mus(k,L,sd);duck=np.ones(len(x));y=np.zeros(len(x))
    for e in m['ev']:
        q=sfx(e['s'],e.get('d'))*e.get('v',1);a=int(e['t']*SR)
        if a>=len(y):continue
        n=min(len(q),len(y)-a);y[a:a+n]+=q[:n]
        if e['s'] in('win','boom'):w=min(int(.7*SR),len(y)-a);duck[a:a+w]=np.minimum(duck[a:a+w],np.linspace(.35,1,w))
    z=x*duck+.8*y;fo=int(.35*SR);z[-fo:]*=np.linspace(1,0,fo);z=np.tanh(z*1.25);z*=.89/abs(z).max()
    wavfile.write(f'out/{i}.wav',SR,(np.stack([z,z],1)*32767).astype('int16'))
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'out/{i}.v.mp4','-i',f'out/{i}.wav','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5','-ar','44100','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',f'final/{i}.mp4'],check=True)
if __name__=='__main__':
    import os;os.makedirs('final',exist_ok=True)
    for i in sys.argv[1:]:build(i);print(i,flush=True)
