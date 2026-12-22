import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render3 as R, content3, art3
from content2 import DAYS as D2
V=art3.V
R.OUT="/home/claude/out4"
VG={(36,0):("report",dict(rows=["AUTO LOAN · THEIRS","COSIGNER · YOU","LATE · HITS BOTH"],hi=1,label="LOAN AGREEMENT")),
(36,1):("report",dict(rows=["CARD A · OK","AUTO LOAN · COSIGNED","CARD B · OK"],hi=1,label="YOUR CREDIT REPORT")),
(37,0):("cards",dict(items=[("k","$95 CARD"),("o","$0 CARD")])),(37,1):("report",dict(rows=["OPENED 2015","LIMIT · $5,000","STATUS · OPEN"],hi=0)),
(38,0):("cards",dict(items=[("r","24% APR"),("b","0% INTRO")])),(38,1):("bars",dict(items=[(230,"BALANCE","b","$3,000"),(60,"FEE","r","$90")])),
(38,2):("calendar",dict(n=15,hi_upto=15,cols=5,label="15 PAYMENTS OF $206")),
(39,0):("report",dict(rows=["CARD A · OK","COLLECTION · PAID","AUTO · OK"],hi=1)),(39,2):("report",dict(rows=["COLLECTION A · PAID","COLLECTION B · UNPAID"],hi=0,label="WHAT A LENDER SEES")),
(40,1):("lock",{}),(40,2):("report",dict(rows=["CARD A · OK","CARD C · NOT MINE","AUTO · OK"],hi=1,stamp="DISPUTE")),
(41,0):("houses",{}),(41,1):("gauges",{}),(41,2):("bars",dict(items=[(90,"FEE","r","COST"),(230,"HISTORY","b","GAIN")]))}
CA={36:("report",dict(rows=["BORROWER · THEM","COSIGNER · YOU","FULL DEBT · BOTH"],hi=1,label="LOAN AGREEMENT")),
37:("cards",dict(items=[("k","$95 / YEAR"),("o","$0 / YEAR")])),38:("cards",dict(items=[("r","24% APR"),("b","0% INTRO")])),
39:("report",dict(rows=["CARD A · OK","COLLECTION · PAID","STILL LISTED"],hi=1)),40:("report",dict(rows=["GUARANTEED 800!","PAY US FIRST","NEW IDENTITY"],hi=1,label="CREDIT REPAIR CO.",stamp="RED FLAG")),
41:("houses",{}),42:("calendar",dict(n=90,hi_upto=90,cols=15,label="JAN · FEB · MAR 2027"))}
for n,(k,kw) in CA.items(): art3.ART[n]=(lambda k=k,kw=kw:V[k](**kw))
TIT={36:"Cosign it and it's <u>your</u> debt too.",37:"Don't cancel that card. <u>Swap</u> it.",38:"0% intro APR. What's the <u>catch</u>?",
39:"You paid it. Why is it <u>still there</u>?",40:"4 signs of a credit repair <u>scam</u>.",41:"You pay rent. Does your <u>score</u> know?",42:"Your first <u>90 days</u> of 2027.",
43:"Never pay to see your <u>credit report</u>.",44:"3 different scores. Which is <u>real</u>?",45:"5 credit myths to leave in <u>2026</u>.",46:"Which debt do you kill <u>first</u>?",
47:"$50 left over. Interest on <u>everything</u>.",48:"A $400K salary won't raise your <u>score</u>.",49:"Does their bad credit become <u>yours</u>?",50:"\"Charged off\" doesn't mean <u>free</u>.",
51:"Identity stolen? Do this <u>first</u>.",52:"Get your card <u>deposit</u> back.",53:"5 moves that can <u>kill</u> your mortgage.",54:"Your LLC may not <u>protect</u> you here.",
55:"Is 1 card enough? Is 10 too <u>many</u>?",56:"Is your $95 card <u>losing</u> you money?"}
SUB={36:"Read this before you sign for anyone.",37:"Keep the history. Drop the fee.",38:"The fee, the clock and the math.",39:"It depends which score they pull.",40:"See one? Walk away.",41:"Two things have to happen first.",
42:"Three phases. Start January 1.",43:"It's $0. Every week. One official site.",44:"All of them. Here's why they differ.",46:"Two methods. One is usually cheaper.",47:"The store-card fine print, decoded.",48:"But lenders still ask about it.",
49:"What marriage does and doesn't change.",50:"You can still owe every dollar.",52:"How secured cards graduate.",53:"Avoid these until you have the keys.",54:"Look for two words: personal guarantee.",55:"Better question: can you manage them?",56:"Do this math before you renew."}
SEND={36:"Send this to someone about to cosign.",37:"Send this to someone about to cancel a card.",38:"Send this to someone paying 24% APR.",39:"Send this to someone who just paid a collection.",40:"Send this to someone about to hire one.",41:"Send this to a renter.",
42:"Send this to your 2027 accountability partner.",43:"Send this to someone still paying for reports.",44:"Send this to someone chasing one number.",45:"Send this to whoever told you myth #2.",46:"Send this to someone with 3+ cards.",47:"Send this to someone eyeing store financing.",
48:"Send this to your highest-paid friend.",49:"Send this to someone who's engaged.",50:"Send this to someone who thinks it's gone.",51:"Save it now. You'll want it fast.",52:"Send this to someone with a secured card.",53:"Send this to someone house hunting.",
54:"Send this to a business owner.",55:"How many do you have? Comment it.",56:"Check your fee date, then comment keep or cancel."}
days=[]
for d in D2:
    if not 36<=d["n"]<=42: continue
    c=dict(d); sl=[]
    for i,s in enumerate(d["slides"]):
        s=dict(s); s.pop("hs",None); s["bg"]="cbc"[i%3]; s.pop("v",None)
        if s["t"]=="list": s["icon"]={"x":"x","ok":"check"}.get(s.get("cls"),"num")
        if s["t"]=="compare": s["a"]=dict(s["a"],tag="o"); s["b"]=dict(s["b"],tag="b")
        s["h"]=s.get("h","").rstrip(".")
        if (d["n"],i) in VG: s["v"]=VG[(d["n"],i)]
        sl.append(s)
    c["slides"]=sl; days.append(c)
days+=content3.DAYS
for d in days:
    d["title"]=TIT[d["n"]]; d["sub"]=SUB.get(d["n"],d.get("sub")); d["tsize"]=170
R.DAYS=days
def cover(d):
    return R.art_card(art3.ART[d["n"]](),128,560,bg="#F5EFE4")+f"""<div style="position:absolute;left:56px;right:56px;top:722px;height:510px;display:flex;flex-direction:column;justify-content:center">
<h1 class="fit" data-h="380" style="font-size:172px;color:#121212">{d['title']}</h1>
<div style="margin-top:26px;font-size:36px;font-weight:800;color:#121212;display:flex;justify-content:space-between;align-items:center;gap:20px"><span>{d['sub']}</span><span style="flex:none;background:#121212;color:#FFD23F;padding:8px 20px;font-family:Anton;font-weight:400;letter-spacing:2px;font-size:42px">SWIPE →</span></div></div>"""
def fill(k,h,body,fg):
    head=f'<h1 class="fit" data-h="250" style="font-size:128px;margin:28px 150px 30px 0;color:{fg}">{h}</h1>' if h else '<div style="height:60px"></div>'
    return f"""<div style="position:absolute;left:56px;right:70px;top:140px;bottom:140px;display:flex;flex-direction:column"><div><div class="kick">{k}</div>{head}</div><div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;gap:22px">{body}</div></div>"""
def listing(s):
    fg=R.TXT[s["bg"]]; n=len(s["items"]); out=""
    for i,it in enumerate(s["items"]):
        ic={"num":(str(i+1),"#FF5A1F"),"check":("✓","#FFD23F"),"x":("✕","#E8262B")}[s.get("icon","num")]
        fc="#fff" if ic[1]=="#E8262B" else "#121212"
        out+=f'<div class="row neo" style="flex:1;max-height:210px;margin:0;box-shadow:10px 10px 0 #121212;font-size:{44 if n<5 else 40}px;font-weight:600"><div class="ic" style="width:88px;height:88px;font-size:52px;background:{ic[1]};color:{fc}">{ic[0]}</div><div>{it}</div></div>'
    if s.get("note"): out+=f'<div style="font-size:30px;font-weight:600;color:{fg}">{s["note"]}</div>'
    return fill(s["k"],s["h"],out,fg)
def compare(s):
    fg=R.TXT[s["bg"]]; out=""
    for c in(s["a"],s["b"]):
        bc={"o":"#FF5A1F","b":"#2E4BFF","y":"#FFD23F"}[c["tag"]]; tc="#fff" if c["tag"]=="b" else "#121212"
        its="".join(f'<div style="font-size:42px;font-weight:600;padding:14px 0 14px 54px;position:relative;line-height:1.25"><span style="position:absolute;left:0;top:22px;width:30px;height:30px;background:{bc};border:4px solid #121212"></span>{x}</div>' for x in c["items"])
        out+=f'<div class="neo" style="padding:34px 38px;color:#121212"><span class="tag" style="font-size:46px;background:{bc};color:{tc}">{c["label"]}</span><div style="margin-top:20px">{its}</div></div>'
    return fill(s["k"],s["h"],out,fg)
def myths(s):
    a,b=(76,60) if len(s["pairs"])==1 else (50,44); out=""
    for m,f in s["pairs"]:
        out+=f'<div class="neo" style="padding:36px 40px;color:#121212"><span class="tag" style="background:#E8262B;color:#fff;font-size:42px">MYTH</span><div style="font-size:{a}px;font-weight:800;line-height:1.15;margin:18px 0 28px;text-decoration:line-through;text-decoration-thickness:6px;text-decoration-color:#E8262B">{m}</div><span class="tag" style="background:#FFD23F;font-size:42px">FACT</span><div style="font-size:{b}px;font-weight:600;margin-top:16px;line-height:1.25">{f}</div></div>'
    return fill(s["k"],"",out,R.TXT[s["bg"]])
def point(s):
    fg=R.TXT[s["bg"]]; v=s.get("v")
    return f"""<div style="position:absolute;left:56px;right:56px;top:140px;height:{590 if v else 1080}px;display:flex;flex-direction:column;justify-content:{'flex-start' if v else 'center'}">
<div style="display:flex;align-items:center;gap:30px;margin-right:150px"><div class="num" style="font-size:150px">{s['num']}</div><h1 class="fit" data-h="190" style="font-size:100px;color:{fg}">{s['h']}</h1></div>
<div class="body fit" data-h="{370 if v else 700}" style="margin-top:44px;color:{fg};font-size:{50 if v else 64}px;line-height:1.3">{s['b']}</div></div>"""+(R.art_card(V[v[0]](**v[1]),770,440) if v else "")
def stat(s):
    fg=R.TXT[s["bg"]]; v=s.get("v"); col="#FFD23F" if s["bg"]=="b" else "#FF5A1F"
    note=f'<div style="font-size:26px;margin-top:12px;color:{fg}">{s["note"]}</div>' if s.get("note") else ""
    return f"""<div style="position:absolute;left:56px;right:56px;top:150px;height:{600 if v else 1070}px;display:flex;flex-direction:column;justify-content:{'flex-start' if v else 'center'}"><div><span class="kick">{s['k']}</span></div>
<div style="font-family:Anton;font-size:{260 if v else 420}px;line-height:1.05;margin-top:20px;color:{col};-webkit-text-stroke:6px #121212;text-shadow:14px 14px 0 #121212">{s['big']}</div>
<div class="body fit" data-h="{230 if v else 420}" style="margin-top:30px;color:{fg};font-size:{48 if v else 60}px">{s['b']}</div>{note}</div>"""+(R.art_card(V[v[0]](**v[1]),800,410) if v else "")
def rule(s,d=None):
    return f"""<div style="position:absolute;left:56px;right:56px;top:150px;height:900px;display:flex;flex-direction:column;justify-content:center"><div><span class="tag" style="background:#FF5A1F;color:#121212;font-size:52px;transform:rotate(-3deg)">★ BUILD RULE</span></div>
<h1 class="fit" data-h="560" style="font-size:190px;color:#FFD23F;margin-top:50px">{s['h']}</h1><div class="body" style="margin-top:44px;color:#F5EFE4;font-size:52px">{s['b']}</div></div>
<div style="position:absolute;left:-20px;right:-20px;bottom:150px;height:90px;transform:rotate(-2deg);border:5px solid #F5EFE4;background:repeating-linear-gradient(45deg,#FFD23F 0 40px,#121212 40px 80px)"></div>"""
def cta(d):
    return f"""<div style="position:absolute;left:56px;right:56px;top:240px;bottom:130px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start">
<h1 class="fit" data-h="560" style="font-size:170px;color:#121212">{SEND[d['n']]}</h1>
<div class="neo" style="margin-top:60px;padding:30px 44px;background:#121212;color:#fff;font-size:44px;font-weight:800;box-shadow:12px 12px 0 #2E4BFF">Follow @credit_architecture</div>
<div style="font-size:38px;font-weight:800;margin-top:40px;color:#121212">One credit blueprint a day.</div>
<div style="font-family:JBM;font-weight:700;font-size:24px;margin-top:26px;color:#121212">Educational content, not financial or legal advice.</div></div>"""
R.cover=cover;R.rule=rule;R.cta=cta
R.T.update(point=point,stat=stat,list=listing,compare=compare,myths=myths,rule=rule)
oc=R.chrome
FIT="""<script>document.fonts.ready.then(()=>{document.querySelectorAll('.fit').forEach(e=>{let s=parseFloat(getComputedStyle(e).fontSize);const H=+e.dataset.h;while(s>30&&(e.offsetHeight>H||e.scrollWidth>e.clientWidth+1)){s-=2;e.style.fontSize=s+'px'}})})</script></body>"""
import re
def ch(inner,d,idx,total,bg):
    if idx==1:
        bg="byo"[d["n"]%3]
        if bg=="b":
            a,b=inner.split('<div style="position:absolute;left:56px;right:56px;top:722px',1); b=b.replace("color:#121212\">","color:#fff\">",1).replace("font-weight:800;color:#121212","font-weight:800;color:#fff",1); inner=a+'<div style="position:absolute;left:56px;right:56px;top:722px'+b
    h=oc(inner,d,idx,total,bg)
    if idx==1: h=re.sub(r'<div class="badge">.*?</div>','',h)
    return h.replace("</body>",FIT)
R.chrome=ch
if __name__=="__main__": R.build([int(x) for x in sys.argv[1:]] or None)
