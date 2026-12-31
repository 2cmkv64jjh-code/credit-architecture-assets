import asyncio,os,html
from playwright.async_api import async_playwright
CSS='''<link rel=stylesheet href=out/bundle.css><style>*{box-sizing:border-box;margin:0}body{width:1080px;height:%dpx;overflow:hidden;position:relative;font-family:Inter,"Noto Color Emoji";color:#16161d;background:none}
.bg{position:absolute;inset:0;background:linear-gradient(165deg,var(--a),var(--b))}.bg:after{content:"";position:absolute;inset:0;background:radial-gradient(#ffffff24 5px,transparent 6px) 0 0/54px 54px}
.abs{position:absolute}.T{font-family:"Titan One","Noto Color Emoji";font-weight:400;line-height:1.06}.w{color:#fff;text-shadow:0 7px 0 #0004,0 14px 28px #0004}.y{color:#FFD23C}
.card{background:#fff;border-radius:44px;box-shadow:0 14px 0 #0003}.pill{display:inline-block;background:#16161d;color:#FFD23C;font:400 34px/1 "Titan One";padding:16px 26px 14px;border-radius:99px}
.h{position:absolute;left:60px;right:60px;bottom:44px;display:flex;justify-content:space-between;align-items:center;color:#fff;font:800 32px/1 Inter;text-shadow:0 2px 6px #0005}img{filter:drop-shadow(0 16px 16px #0005)}</style>'''
P=[('#1539c9','#4f86ff'),('#c81d4e','#ff7a6d'),('#0b7f72','#2cc99a'),('#5b21b6','#a06bff'),('#d9480f','#ffab4d'),('#0b6a8c','#33bfe0'),('#9d174d','#f472b6'),('#166534','#5fc85a')]
def m(c,mood,x,y,w,r=0):return f'<img class=abs src="av/{c}_{mood}.png" style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({r}deg)">'
def slide(pal,body,i,n,cta='Swipe <span style="font-family:Inter;font-weight:900">→</span>'):
    dots=''.join(f'<i style="width:{34 if k==i else 14}px;height:14px;border-radius:9px;background:{"#FFD23C" if k==i else "#ffffff80"};display:block"></i>' for k in range(n))
    return f'<div class=bg style="--a:{P[pal][0]};--b:{P[pal][1]}"></div>{body}<div class=h><span>@credit_architecture</span><span style="display:flex;gap:10px">{dots}</span><span class=T style="font-size:36px;color:#FFD23C">{cta if i<n-1 else ""}</span></div>'
def cover(k,t,sub,mas,sz=118):return f'<div class="abs" style="left:70px;top:70px"><span class=pill>{k}</span></div><div class="abs T w" style="left:70px;right:60px;top:180px;font-size:{sz}px">{t}</div><div class="abs" style="left:74px;right:70px;top:{0}px"></div>{mas}<div class="abs card" style="left:70px;right:70px;bottom:130px;padding:34px 44px;font:800 44px/1.25 Inter">{sub}</div>'
def ans(tag,col,title,txt,mas):return f'<div class="abs" style="left:70px;top:70px"><span class=pill style="background:{col};color:#fff;font-size:44px">{tag}</span></div><div class="abs T w" style="left:70px;right:70px;top:190px;font-size:92px">{title}</div>{mas}<div class="abs card" style="left:70px;right:70px;bottom:130px;padding:40px 46px;font:600 43px/1.32 Inter">{txt}</div>'
def end(t,q,mas):return f'<div class="abs T w" style="left:70px;right:70px;top:110px;font-size:104px;text-align:center">{t}</div>{mas}<div class="abs card" style="left:70px;right:70px;bottom:130px;padding:44px 46px;text-align:center;font:800 46px/1.3 Inter">{q}</div>'
def qa(top,q,col=None):  # answer strip on top, next question below
    a=f'<div class="abs card" style="left:60px;right:60px;top:60px;padding:34px 42px;min-height:300px;border:10px solid {col}"><div class=T style="font-size:60px;color:{col}">{top[0]}</div><div style="font:600 39px/1.3 Inter;margin-top:14px">{top[1]}</div></div>' if top else ''
    return a+q
def ques(n,t,mas,y=440):return f'<div class="abs T" style="left:70px;top:{y}px;font-size:50px;color:#FFD23C">{n}</div><div class="abs T w" style="left:70px;right:70px;top:{y+64}px;font-size:92px">{t}</div>{mas}'
RD,GN='#E11D48','#0f9d58'
B=lambda x:f'<b style="font-weight:900">{x}</b>'
C={}
C[1]=[0,[cover('PICK YOUR PATH','Your car dies.<br>The fix is <span class=y>$600.</span>',f'{B("A")} Credit card → slide 2<br>{B("B")} Payday loan → slide 3<br>{B("C")} Credit union loan → slide 4',m('blue','shock',560,440,430,6)),
 ans('PATH A','#2F6BFF','You swiped<br>the card','Paid off over 6 months at 22% APR, the $600 fix costs about '+B('$39 in interest')+'. Miss the plan and it keeps growing.',m('blue','happy',600,430,370,5)),
 ans('PATH B',RD,'You took the<br>payday loan','A typical fee is $15 per $100, so '+B('$90 every two weeks')+'. Roll it over for 3 months and you’ve paid about $540 in fees. You still owe the $600.',m('red','dead',600,410,360,-8)),
 ans('PATH C',GN,'You asked a<br>credit union','Some offer small “payday alternative” loans with rates capped at 28%. Over 6 months that’s about '+B('$50 in interest')+', plus an application fee of up to $20.',m('green','happy',600,410,360,5)),
 end('Which path did<br>you pick <span class=y>first?</span>','Comment A, B or C. No judgment.<br><span style="font-size:32px;color:#555">Example math. Sources: CFPB, NCUA.</span>',m('blue','smug',330,400,430))]]
C[2]=[1,[cover('RED FLAG 🚩 OR GREEN FLAG 🟢','Money<br>red flags.<br><span class=y>Can you<br>spot them?</span>','Call it before you swipe. 4 rounds. Keep score.',m('orange','smug',650,690,370,6)),
 ques('ROUND 1','“Pay us a fee first and your loan is guaranteed.”',m('grey','smug',600,810,360,6),150),
 qa(('🚩 RED FLAG','Guaranteed loan + upfront fee is a classic advance-fee scam.'),ques('ROUND 2','A collector sends the debt details in writing.',m('yellow','happy',620,870,320,5)),RD),
 qa(('🟢 GREEN FLAG','They have to. You then get 30 days to dispute it.'),ques('ROUND 3','“We can delete accurate late payments.”',m('grey','happy',620,870,320,-5)),GN),
 qa(('🚩 RED FLAG','No one can legally remove accurate, up-to-date info from your report.'),ques('ROUND 4','“Don’t tell your bank why you need the gift cards.”',m('grey','smug',620,900,300,6)),RD),
 qa(('🚩🚩🚩 ALL THE FLAGS','Only scammers demand gift cards. Hang up.'),'<div class="abs T w" style="left:70px;right:70px;top:450px;font-size:112px">What did<br>you score<br><span class=y>out of 4?</span></div>'+m('orange','happy',650,700,340,6)+'<div class="abs card" style="left:70px;right:70px;bottom:130px;padding:36px 44px;text-align:center;font:800 44px/1.3 Inter">Drop it below. Then send this to whoever answers unknown numbers.</div>',RD)]]
C[3]=[2,[cover('THE SCORE GAME','Does it<br>touch your<br><span class=y>score?</span>','Say YES or NO out loud before each swipe.',m('green','happy',600,640,410,6),132),
 ques('QUESTION 1','You got<br>married 💍',m('pink','happy',560,640,420,6),190),
 qa(('NO','Marital status isn’t in a FICO® Score. Your reports stay separate.'),ques('QUESTION 2','You maxed out one card 🛍️',m('red','shock',620,850,330,6)),RD),
 qa(('YES','How much of your limit you use is a big factor. Pay it down and it can recover.'),ques('QUESTION 3','You got<br>a new job 💼',m('blue','happy',620,850,330,-5)),GN),
 qa(('NO','Your job and paycheck aren’t in a FICO® Score.'),ques('QUESTION 4','You paid a bill<br>35 days late ⏰',m('purple','worry',620,850,330,6)),RD),
 qa(('YES. OUCH.','30+ days late can be reported and can stay up to 7 years.'),'<div class="abs T w" style="left:70px;right:70px;top:450px;font-size:112px">4 for 4?<br><span class=y>Prove it.</span></div>'+m('green','smug',600,560,400,6)+'<div class="abs card" style="left:70px;right:70px;bottom:130px;padding:36px 44px;text-align:center;font:800 44px/1.3 Inter">Comment your score.<br>Tag someone who’d get 1.</div>',GN)]]
def item(emo,name,price):return f'<div class="abs card" style="left:140px;right:140px;top:430px;height:560px;text-align:center;padding-top:60px"><div style="font-size:220px;line-height:1.1">{emo}</div><div class=T style="font-size:58px;margin-top:20px">{name}</div><div class=T style="font-size:92px;color:#0f9d58;margin-top:8px">{price}</div></div>'
def reveal(emo,nm,p,tot,t):return f'<div class="abs T w" style="left:70px;right:70px;top:90px;font-size:70px;text-align:center">{emo} {nm}</div><div class="abs card" style="left:90px;right:90px;top:230px;padding:60px 40px;text-align:center"><div style="font:800 42px/1 Inter;color:#666">Sticker price {p}</div><div class=T style="font-size:58px;margin:44px 0 6px">Real price</div><div class=T style="font-size:210px;color:{RD}">{tot}</div><div style="font:800 46px/1.3 Inter;margin-top:20px">{t}</div></div>'
C[4]=[3,[cover('GUESS THE REAL PRICE','Minimum<br>payments<br><span class=y>game show</span>','Everything goes on a 22% card. You only pay the minimum. Guess the final price.',m('yellow','happy',640,590,370,6)),
 '<div class="abs T w" style="left:70px;right:70px;top:110px;font-size:104px;text-align:center">Item 1. <span class=y>Guess the<br>real price.</span></div>'+item('🎧','Headphones','$500'),
 reveal('🎧','Headphones','$500','$588','17 months of payments')+m('yellow','smug',390,900,290,4),
 '<div class="abs T w" style="left:70px;right:70px;top:110px;font-size:104px;text-align:center">Item 2. <span class=y>This one<br>hurts.</span></div>'+item('💻','Laptop','$1,500'),
 reveal('💻','Laptop','$1,500','L_TOT','L_T')+m('yellow','shock',390,900,290,-4),
 end('How close<br><span class=y>were you?</span>','Comment your laptop guess. Be honest.<br><span style="font-size:32px;color:#555">Example: 22% APR, minimum = 1% + interest, $35 floor.</span>',m('yellow','happy',330,410,420))]]
bg=['Paid the minimum “just this once”','Opened a store card for 20% off','Forgot a free trial','Checked your balance with one eye closed','Moved money 3 times in a day','“It’s basically free” (it was on points)','Has a secret card','Said “I’ll pay it off Friday”','FREE SPACE: we’ve all been there','Bought coffee to deal with the bill','Opened mail from 2 months ago','Lost a card. Found it. In your hand.','Cosigned for love','Tip screen made you panic','Rounded your debt DOWN','Fraud alert. It was you.']
bingo='<div class="abs T w" style="left:0;right:0;top:56px;font-size:112px;text-align:center">CREDIT <span class=y>BINGO</span></div><div class="abs" style="left:46px;right:46px;top:200px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px">'+''.join(f'<div style="height:252px;background:{"#FFD23C" if "FREE SP" in t else "#fff"};border-radius:26px;box-shadow:0 8px 0 #0003;display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;font:800 32px/1.18 Inter">{t}</div>' for t in bg)+'</div>'
C[5]=[4,[bingo,'<div class="abs T w" style="left:70px;right:70px;top:90px;font-size:104px">How many<br><span class=y>did you hit?</span></div><div class="abs card" style="left:70px;right:70px;top:380px;padding:46px 50px;font:800 47px/1.35 Inter"><span class=T style="color:#0f9d58">0–4</span>&nbsp; Suspiciously responsible<br><br><span class=T style="color:#2F6BFF">5–9</span>&nbsp; Normal human being<br><br><span class=T style="color:#d9480f">10–13</span>&nbsp; Your bank knows your name<br><br><span class=T style="color:#E11D48">14–16</span>&nbsp; Your bank named a branch after you</div>'+m('orange','smug',640,940,300,6),
 end('Put it in<br>your <span class=y>Story.</span>','Screenshot the card, circle yours, tag @credit_architecture and dare one friend.',m('orange','happy',300,400,480))]]
def ty(e,n,d,g,c,mo):return f'<div class="abs T w" style="left:70px;right:70px;top:80px;font-size:104px">{n}</div>{m(c,mo,320,345,440)}<div class="abs card" style="left:70px;right:70px;bottom:130px;padding:40px 46px;font:600 42px/1.32 Inter">{d}<br><br>{B("Your move:")} {g}</div>'
C[6]=[5,[cover('WHO ARE YOU?','4 types of<br>people with<br><span class=y>credit cards</span>','You’re one of these. So is everyone in your group chat.',m('purple','smug',90,640,290,-6)+m('pink','happy',390,680,290,3)+m('green','happy',690,640,290,6)),
 ty('','The Autopay<br>Angel 😇','Hasn’t seen a due date since 2019. Sleeps great.','check the setting says “statement balance,” not “minimum.”','green','happy'),
 ty('','The One-Eye<br>Checker 🫣','Opens the app like it’s a horror movie.','turn on balance alerts, so the app comes to you.','purple','worry'),
 ty('','The Points<br>Goblin 🧌','Bought a $90 toaster for 90 points. Would do it again.','rewards only win if you pay in full. Interest eats points.','yellow','smug'),
 ty('','The “It’s Only<br>$30 a Month”','Has eleven of those.','add up every monthly payment once. Just once.','pink','shock'),
 end('Which one<br><span class=y>are you?</span>','Comment yours. Tag your Goblin.',m('yellow','smug',330,400,430))]]
def tt(n,L,pal=None):return f'<div class="abs T" style="left:70px;top:80px;font-size:50px;color:#FFD23C">{n}</div><div class="abs T w" style="left:70px;right:70px;top:145px;font-size:86px">Which one’s the lie?</div>'+''.join(f'<div class="abs card" style="left:70px;right:70px;top:{320+i*285}px;height:250px;padding:0 44px;display:flex;align-items:center;gap:36px"><span class=T style="font-size:120px;color:{["#E11D48","#2F6BFF","#0f9d58"][i]}">{i+1}</span><span style="font:800 45px/1.25 Inter">{x}</span></div>' for i,x in enumerate(L))
def lie(k,t,why,c):return f'<div class="abs T w" style="left:70px;right:70px;top:90px;font-size:130px">The lie:<br><span class=y>#{k}</span></div>{m(c,"smug",600,110,380,6)}<div class="abs card" style="left:70px;right:70px;top:640px;padding:46px 48px"><div class=T style="font-size:56px;text-decoration:line-through;text-decoration-color:#E11D48;text-decoration-thickness:9px">{t}</div><div style="font:600 44px/1.34 Inter;margin-top:34px">{why}</div></div>'
C[7]=[6,[cover('2 TRUTHS & A LIE','Credit<br>edition.<br><span class=y>Don’t get<br>fooled.</span>','2 rounds. Can you go 2 for 2?',m('pink','smug',640,650,380,6)),
 tt('ROUND 1',['A credit freeze is free','Checking your own score lowers it','A hard inquiry only counts in a FICO® Score for 12 months']),
 lie(2,'Checking lowers it','That’s a soft inquiry. Check it every day if you want. Zero effect.','pink'),
 tt('ROUND 2',['Your card must send the bill at least 21 days before it’s due','A cosigner may be asked to pay before the borrower','Every lender reports to all 3 bureaus']),
 lie(3,'All lenders, all bureaus','Reporting is voluntary. That’s one reason your three scores don’t match.','pink'),
 end('Did we<br><span class=y>fool you?</span>','Comment 0, 1 or 2 right.<br>Now write your own: 2 truths and a lie about your money. 👇',m('pink','happy',330,400,420))]]
st=lambda hi:'<div class="abs card" style="left:70px;right:70px;top:330px;padding:40px 46px;height:800px"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:5px solid #16161d;padding-bottom:20px"><span class=T style="font-size:48px">SAMPLE BANK</span><span style="font:800 30px/1 Inter;color:#777">STATEMENT</span></div>'+''.join(f'<div style="display:flex;justify-content:space-between;padding:19px 18px;margin-top:12px;border-radius:18px;font:800 38px/1.1 Inter;{"background:#FFD23C;box-shadow:0 0 0 7px #E11D48" if i==hi else ("opacity:.28" if hi is not None else "")}"><span>{a}</span><span>{b}</span></div>' for i,(a,b) in enumerate([('New balance','$3,000.00'),('Minimum payment due','$85.00'),('Payment due date','Feb 27'),('Late payment warning','Fee up to $40'),('Purchase APR','22.00%'),('Cash advance APR','29.99%'),('Cash advance grace period','None')]))+'</div>'
def sp(n,t,hi,d):return f'<div class="abs T w" style="left:70px;right:70px;top:80px;font-size:92px"><span class=y>{n}</span> {t}</div>'+st(hi).replace('top:330px','top:220px').replace('height:800px','height:765px')+f'<div class="abs card" style="left:70px;right:70px;bottom:120px;padding:30px 40px;font:800 38px/1.3 Inter;background:#16161d;color:#fff">{d}</div>'
C[8]=[7,['<div class="abs T w" style="left:70px;right:70px;top:90px;font-size:98px">Find the 3 traps<br><span class=y>on this bill.</span></div>'+st(None)+m('green','smug',470,1140,125,0),
 sp('1.','The small one',1,'Pay only this at 22% and a $3,000 balance takes about 12 years.'),
 sp('2.','The spicy one',5,'Cash from an ATM usually costs more than purchases, plus a fee.'),
 sp('3.','The sneaky one',6,'Interest on cash starts right away. Even if you pay in full.'),
 end('How many did<br><span class=y>you find?</span>','Comment 1, 2 or 3.<br>Then go look at your own statement. We’ll wait.<br><span style="font-size:32px;color:#555">Sample statement. Rates and fees vary.</span>',m('green','happy',330,400,410))]]
# ---- stories
ST=[]
def base(pal,b,cta):return f'<div class=bg style="--a:{P[pal][0]};--b:{P[pal][1]}"></div>{b}<div class="abs" style="left:0;right:0;top:1590px;text-align:center"><span class=pill style="font-size:40px;padding:24px 40px 22px">{cta}</span></div><div class="abs" style="left:0;right:0;top:165px;text-align:center;color:#fff;font:800 34px/1 Inter;text-shadow:0 2px 6px #0005">@credit_architecture</div>'
def TF(q,a,why,c):return ('tf',q,a,why,c)
def AB(q,a,b,c):return ('ab',q,a,b,c)
def RP(q,s,cta,c,mo):return ('rp',q,s,cta,c,mo)
def FL(t,L,c):return ('fl',t,L,c)
S=[RP('New year.<br>New score?','Reply with one credit goal for 2027. Big or tiny.','Reply with your goal','yellow','happy'),
AB('Which would you<br>rather have?','800 score,<br>$0 saved','600 score,<br>$10,000 saved','blue'),
TF('Checking your own score lowers it.','FALSE','It’s a soft inquiry. Check away.','pink'),
RP('Describe your bank account<br>in one emoji.','We’ll go first: 🫠','Reply with your emoji','purple','worry'),
TF('You can check your credit reports free every week.','TRUE','AnnualCreditReport.com','green'),
FL('This or that',['Debit / Credit','Cash / Tap','Save / Spend','Payday Friday / Every 2 weeks','Budget app / Vibes'],'orange'),
AB('Dinner with friends.<br>The bill lands.','Split it<br>evenly','Pay for what<br>you ate','red'),
TF('Your income is part of your FICO® Score.','FALSE','Lenders may ask. The score doesn’t.','blue'),
RP('Worst money advice<br>you ever got?','We’ll start: “Just carry a balance.”','Reply with yours','grey','shock'),
AB('You find a forgotten<br>$100 bill.','Pay the<br>card','Treat<br>yourself','green'),
TF('A credit freeze costs money.','FALSE','It’s free at all 3 bureaus.','purple'),
RP('Tonight: a race.<br>3 debts. 1 winner.','New Reels every night this month.','See you at 6:41 PM ET','red','happy'),
AB('A text says you owe<br>$2,400. You…','Panic','Ask for it<br>in writing','grey'),
TF('A late payment can stay on your report for 7 years.','TRUE','But it hurts less over time.','orange'),
FL('Never have I ever',['Paid only the minimum','Opened a store card for a discount','Forgotten a due date','Hidden a purchase','Cosigned something'],'pink'),
RP('Rate your credit<br>knowledge 1–10.','Then play tonight’s Reel and rate it again.','Reply with your number','blue','smug'),
AB('Pay off…','The smallest<br>debt first','The highest<br>rate first','yellow'),
TF('You need to carry a balance to build credit.','FALSE','Pay in full. It still counts.','red'),
RP('How old were you when<br>you got your first card?','Bonus points if it came with a free T-shirt.','Reply with your age then','green','happy'),
AB('Which stings more?','A $40<br>late fee','A $40 parking<br>ticket','orange'),
TF('Debt collectors can call you at 10 PM.','GENERALLY FALSE','Not before 8 a.m. or after 9 p.m.','purple'),
FL('My money week',['Best thing I bought:','Worst thing I bought:','Bill I forgot:','Bill I crushed:','Next week I will:'],'blue'),
RP('Finish the sentence:<br>“I’ll pay it off when…”','“…my horse comes in” is taken.','Reply with your ending','pink','smug'),
TF('Every lender reports to all three bureaus.','FALSE','That’s why your scores don’t match.','grey'),
AB('Tax refund lands.<br>First move?','Kill some<br>debt','Book the<br>trip','blue'),
RP('Who taught you<br>about credit?','“Nobody” is a very popular answer.','Reply and tell us','orange','worry'),
TF('A cosigner can be asked to pay before the borrower.','TRUE','In most states. Think twice.','red'),
AB('Your friend asks you<br>to cosign.','“Of course”','“New phone,<br>who’s this”','pink'),
FL('Green flags in a date',['Autopay is on','Knows their score','Splits fairly','No “guy who can fix credit”','Has a rainy day fund'],'green'),
TF('Getting denied for a card drops your score.','FALSE','The denial doesn’t. The hard inquiry can.','yellow'),
RP('One word for your<br>January spending.','January was 97 days long. We know.','Reply with one word','purple','dead'),
AB('Would you rather…','No interest<br>for life','$5,000<br>today','green'),
RP('He saw his shadow.<br>And his statement.','Our groundhog has news tonight.','New Reel at 6:41 PM ET','orange','shock'),
TF('Your card bill must be sent at least 21 days before it’s due.','TRUE','It’s a federal rule.','blue'),
AB('Pick a superpower.','Perfect<br>credit','Never pay<br>rent again','purple'),
RP('What’s one money thing<br>you wish school taught?','Ours: how interest actually works.','Reply with yours','red','happy'),
TF('A hard inquiry counts in a FICO® Score for 12 months.','TRUE','It shows on reports up to 2 years.','pink'),
FL('Weekly checkup',['Opened every bill','Checked my balance','Autopay is on','Paid more than the minimum','Didn’t panic'],'yellow'),
AB('Couples: the<br>money talk is…','On date 3','Never. We<br>guess.','red'),
TF('Marriage merges your credit reports.','FALSE','You each keep your own.','grey'),
RP('Can anything break<br>our 20-ton press?','We tried it with 35% of a credit score.','Find out at 6:41 PM ET','green','smug'),
RP('What should we<br>build next?','More races? More texts? More doors? You decide.','Reply with your pick','yellow','happy')]
def story(i,x):
    pal=[0,1,2,3,4,5,6,7][(i*3+i//8)%8];k=x[0]
    if k=='tf':
        return base(pal,f'<div class="abs T w" style="left:70px;right:70px;top:290px;font-size:96px;text-align:center"><span class=y>True or false?</span></div><div class="abs card T" style="left:80px;right:80px;top:450px;padding:60px 50px;text-align:center;font-size:76px;line-height:1.12;min-height:400px;display:flex;align-items:center;justify-content:center">{x[1]}</div>{m(x[4],"smug",380,890,320,4)}<div class="abs" style="left:150px;right:150px;top:1280px;transform:rotate(180deg);background:#16161d;color:#fff;border-radius:34px;padding:30px;text-align:center"><div class=T style="font-size:66px;color:#FFD23C">{x[2]}</div><div style="font:800 34px/1.3 Inter;margin-top:10px">{x[3]}</div></div>','🙃 Flip your phone for the answer')
    if k=='ab':
        f=lambda l,t,c,s:f'<div class="abs T" style="{s};top:760px;width:445px;height:600px;border-radius:50px;background:{c};box-shadow:0 14px 0 #0003;color:#fff;text-align:center;padding-top:60px"><div style="font-size:200px;line-height:1">{l}</div><div style="font-size:58px;margin-top:36px;line-height:1.12">{t}</div></div>'
        return base(pal,f'<div class="abs T w" style="left:50px;right:50px;top:280px;font-size:92px;text-align:center;white-space:nowrap" data-fit=1><span>{x[1]}</span></div>{m(x[4],"happy",395,500,290)}{f("A",x[2],"#FF4B3A","left:75px")}{f("B",x[3],"#1d3fd1" if pal!=0 else "#0f9d58","right:75px")}','Reply A or B 👇')
    if k=='rp':
        return base(pal,f'<div class="abs T w" style="left:50px;right:50px;top:320px;font-size:104px;text-align:center;white-space:nowrap" data-fit=1><span>{x[1]}</span></div>{m(x[4],x[5],250,610,580,-4)}<div class="abs card" style="left:110px;right:110px;top:1310px;padding:36px 40px;text-align:center;font:800 44px/1.3 Inter">{x[2]}</div>',x[3])
    rows=''.join(f'<div class=card style="padding:34px 40px;margin-top:30px;font:800 46px/1.15 Inter;display:flex;justify-content:space-between;align-items:center;border-radius:32px;min-height:128px">{html.escape(r)}{"" if " / " in r or r.endswith(":") else "<i style=width:58px;height:58px;border:7px_solid_#16161d;border-radius:16px;flex:none></i>".replace("style=","style=\"").replace("flex:none>","flex:none\">").replace("_"," ")}</div>' for r in x[2])
    return base(pal,f'<div class="abs T w" style="left:50px;right:50px;top:290px;font-size:104px;text-align:center;white-space:nowrap" data-fit=1><span>{x[1]}</span></div><div class="abs" style="left:80px;right:80px;top:440px">{rows}</div>{m(x[3],"happy",410,1260,260,4)}','📸 Screenshot, fill in, tag us')
def minp(b,apr=.22):
    mm=0;i=0;B0=b
    while b>.005:
        q=b*apr/12;i+=q;p=max(35,b*.01+q);b+=q;b-=min(p,b);mm+=1
    return mm,round(B0+i)
a,b=minp(500);print('500',a,b);c,d=minp(1500);print('1500',c,d)
async def main():
    os.makedirs('final/play',exist_ok=True);os.makedirs('final/stories',exist_ok=True);assert len(S)==42
    async with async_playwright() as pw:
        br=await pw.chromium.launch(args=['--allow-file-access-from-files']);
        async def shot(p,h,H,o):
            open('_c.html','w').write('<!doctype html><meta charset=utf8>'+CSS%H+'<body>'+h);await p.goto('file://'+os.path.abspath('_c.html'));await p.evaluate('''async()=>{await document.fonts.ready;document.querySelectorAll('[data-fit]').forEach(e=>{const q=e.firstChild;q.style.display='inline-block';let f=parseFloat(getComputedStyle(e).fontSize);while(q.offsetWidth>950){f-=2;e.style.fontSize=f+'px'}})}''');await p.screenshot(path=o,type='jpeg',quality=92)
        p=await br.new_page(viewport={'width':1080,'height':1350})
        for k,(pal,sl) in C.items():
            for i,s in enumerate(sl):
                s=s.replace('$588',f'${b:,}').replace('17 months',f'{a} months').replace('L_TOT',f'${d:,}').replace('L_T',f'{c/12:.1f} years of payments'.replace('.0',''))
                await shot(p,slide(pal,s,i,len(sl)),1350,f'final/play/play{k}_{i+1}.jpg')
        p=await br.new_page(viewport={'width':1080,'height':1920})
        for i,x in enumerate(S):await shot(p,story(i,x),1920,f'final/stories/story{40+i}.jpg')
if __name__=='__main__':asyncio.run(main())
