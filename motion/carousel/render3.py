import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from art3 import ART, V
from content3 import DAYS, FOOT
from playwright.sync_api import sync_playwright

F = "/home/claude/fonts"
OUT = "/home/claude/out3"
BGC = {"o": "#FF5A1F", "c": "#F5EFE4", "b": "#2E4BFF", "k": "#121212", "y": "#FFD23F"}
TXT = {"o": "#121212", "c": "#121212", "b": "#FFFFFF", "k": "#F5EFE4", "y": "#121212"}

CSS = f"""
@font-face{{font-family:Anton;src:url(file://{F}/fontsource-anton-5.3.1/files/anton-latin-400-normal.woff2)}}
@font-face{{font-family:Inter;font-weight:400;src:url(file://{F}/fontsource-inter-5.3.2/files/inter-latin-400-normal.woff2)}}
@font-face{{font-family:Inter;font-weight:600;src:url(file://{F}/fontsource-inter-5.3.2/files/inter-latin-600-normal.woff2)}}
@font-face{{font-family:Inter;font-weight:800;src:url(file://{F}/fontsource-inter-5.3.2/files/inter-latin-800-normal.woff2)}}
@font-face{{font-family:JBM;font-weight:700;src:url(file://{F}/fontsource-jetbrains-mono-5.3.1/files/jetbrains-mono-latin-700-normal.woff2)}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:Inter}}
.dots{{position:absolute;inset:0;background:radial-gradient(rgba(0,0,0,.10) 2.2px,transparent 2.8px) 0 0/30px 30px}}
.tape{{position:absolute;left:-40px;right:-40px;top:34px;height:58px;background:#FFD23F;border-top:5px solid #121212;border-bottom:5px solid #121212;transform:rotate(-1.6deg);overflow:hidden;white-space:nowrap;font-family:Anton;font-size:30px;line-height:48px;color:#121212;letter-spacing:2px}}
.tape span{{display:inline-block;padding:0 18px}}
.tape i{{display:inline-block;width:60px;height:48px;vertical-align:top;background:repeating-linear-gradient(45deg,#121212 0 12px,#FFD23F 12px 24px)}}
.badge{{position:absolute;right:56px;top:104px;width:122px;height:122px;border-radius:50%;background:#2E4BFF;border:5px solid #121212;box-shadow:7px 7px 0 #121212;color:#fff;font-family:Anton;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(10deg);z-index:5}}
.badge small{{font-size:20px;letter-spacing:2px}} .badge b{{font-size:56px;line-height:1;font-weight:400}}
.foot{{position:absolute;left:0;right:0;bottom:0;height:92px;background:#121212;display:flex;align-items:center;padding:0 56px;gap:28px;color:#fff}}
.foot .h{{font-weight:800;font-size:26px;letter-spacing:.3px}}
.foot .pr{{flex:1;display:flex;gap:10px;justify-content:center}}
.foot .pr i{{width:44px;height:14px;border:3px solid #F5EFE4;border-radius:3px}}
.foot .pr i.on{{background:#FFD23F;border-color:#FFD23F}}
.foot .pg{{font-family:Anton;font-size:40px;color:#FFD23F}}
.neo{{background:#fff;border:5px solid #121212;border-radius:22px;box-shadow:14px 14px 0 #121212}}
h1{{font-family:Anton;font-weight:400;text-transform:uppercase;line-height:.95;letter-spacing:.5px}}
h1 u{{text-decoration:none;display:inline-block;background:#fff;color:#121212;border:5px solid #121212;padding:0 16px;box-shadow:8px 8px 0 #121212;transform:rotate(-2deg);line-height:1.02;margin:6px 0}}
.kick{{font-family:JBM;font-weight:700;font-size:24px;letter-spacing:3px;display:inline-block;padding:8px 14px;border:4px solid #121212;background:#FFD23F;color:#121212;box-shadow:6px 6px 0 #121212}}
.body{{font-size:40px;line-height:1.36;font-weight:400}}
.body b{{font-weight:800}}
.num{{font-family:Anton;font-size:190px;line-height:.85;color:#FF5A1F;-webkit-text-stroke:5px #121212;text-shadow:10px 10px 0 #121212}}
.row{{display:flex;align-items:center;gap:26px;padding:22px 26px;margin-bottom:22px;font-size:34px;font-weight:600;line-height:1.25;color:#121212}}
.ic{{flex:none;width:62px;height:62px;border:4px solid #121212;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:Anton;font-size:36px;color:#121212}}
.tag{{display:inline-block;font-family:Anton;font-size:34px;letter-spacing:1px;padding:4px 16px;border:4px solid #121212;border-radius:8px}}
"""


def chrome(inner, d, idx, total, bg):
    tape = ("<span>CREDIT ARCHITECTURE</span><i></i><span>BLUEPRINT VOL.03</span><i></i>") * 4
    pr = "".join(f'<i class="{"on" if i < idx else ""}"></i>' for i in range(total))
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body style="background:{BGC[bg]};color:{TXT[bg]}"><div class="dots"></div><div class="tape">{tape}</div>
<div class="badge"><small>DAY</small><b>{d['n']}</b></div>
{inner}
<div class="foot"><span class="h">@credit_architecture</span><span class="pr">{pr}</span><span class="pg">{idx:02d}/{total:02d}</span></div></body></html>"""


def art_card(svg, top, h, left=56, w=968, bg="#FFFFFF"):
    return f'<div class="neo" style="position:absolute;left:{left}px;top:{top}px;width:{w}px;height:{h}px;background:{bg};overflow:hidden;display:flex;align-items:center;justify-content:center"><div style="width:{w-60}px;height:{h-40}px">{svg}</div></div>'


def cover(d):
    return art_card(ART[d["n"]](), 128, 640, bg="#F5EFE4") + f"""
<div style="position:absolute;left:56px;right:56px;top:812px">
 <h1 style="font-size:{d['tsize']}px;color:#121212">{d['title']}</h1>
 <div style="margin-top:22px;font-size:34px;font-weight:800;color:#121212">{d['sub']} &nbsp;<span style="background:#121212;color:#FFD23F;padding:4px 12px;font-family:Anton;font-weight:400;letter-spacing:2px">SWIPE →</span></div>
</div>"""


def vig(s):
    if not s.get("v"):
        return ""
    k, kw = s["v"]
    return art_card(V[k](**kw), 760, 440)


def point(s):
    fg = TXT[s["bg"]]
    return f"""<div style="position:absolute;left:56px;right:200px;top:140px"><div class="num">{s['num']}</div></div>
<div style="position:absolute;left:56px;right:56px;top:350px">
 <h1 style="font-size:{s.get('hs',100)}px;color:{fg}">{s['h']}</h1>
 <div class="body" style="margin-top:26px;color:{fg}">{s['b']}</div>
</div>""" + vig(s)


def stat(s):
    fg = TXT[s["bg"]]
    fs = 250 if s.get("v") else 330
    big_col = "#FFD23F" if s["bg"] == "b" else "#FF5A1F"
    return f"""<div style="position:absolute;left:56px;right:56px;top:170px">
 <div class="kick">{s['k']}</div>
 <div style="font-family:Anton;font-size:{fs}px;line-height:1;margin-top:24px;color:{big_col};-webkit-text-stroke:6px #121212;text-shadow:14px 14px 0 #121212">{s['big']}</div>
 <div class="body" style="margin-top:34px;color:{fg};font-size:44px">{s['b']}</div>
</div>""" + (art_card(V[s["v"][0]](**s["v"][1]), 800, 400) if s.get("v") else "")


def listing(s):
    fg = TXT[s["bg"]]
    rows = ""
    for i, it in enumerate(s["items"]):
        icon = {"num": (str(i + 1), "#FF5A1F"), "check": ("✓", "#FFD23F"), "x": ("✕", "#E8262B")}[s.get("icon", "num")]
        rows += f'<div class="row neo" style="box-shadow:8px 8px 0 #121212;border-radius:16px"><div class="ic" style="background:{icon[1]};color:{"#fff" if icon[1]=="#E8262B" else "#121212"}">{icon[0]}</div><div>{it}</div></div>'
    return f"""<div style="position:absolute;left:56px;right:56px;top:150px">
 <div class="kick">{s['k']}</div>
 <h1 style="font-size:{s.get('hs',104)}px;margin:30px 0 36px;color:{fg}">{s['h']}</h1>
 {rows}
</div>""" + vig(s)


def compare(s):
    fg = TXT[s["bg"]]
    def card(c):
        bgc = {"o": "#FF5A1F", "b": "#2E4BFF", "y": "#FFD23F"}[c["tag"]]
        tc = "#fff" if c["tag"] == "b" else "#121212"
        items = "".join(f'<div style="font-size:34px;font-weight:600;padding:12px 0 12px 44px;position:relative;line-height:1.3"><span style="position:absolute;left:0;top:14px;width:24px;height:24px;background:{bgc};border:4px solid #121212"></span>{x}</div>' for x in c["items"])
        return f'<div class="neo" style="padding:30px 34px;margin-bottom:34px;color:#121212"><span class="tag" style="background:{bgc};color:{tc}">{c["label"]}</span><div style="margin-top:18px">{items}</div></div>'
    return f"""<div style="position:absolute;left:56px;right:56px;top:150px">
 <div class="kick">{s['k']}</div>
 <h1 style="font-size:{s.get('hs',104)}px;margin:30px 0 40px;color:{fg}">{s['h']}</h1>
 {card(s['a'])}{card(s['b'])}
</div>"""


def myths(s):
    fg = TXT[s["bg"]]
    out = ""
    for m, f in s["pairs"]:
        out += f"""<div class="neo" style="padding:28px 32px;margin-bottom:34px;color:#121212">
 <span class="tag" style="background:#E8262B;color:#fff">MYTH</span>
 <div style="font-size:40px;font-weight:800;margin:14px 0 20px;text-decoration:line-through;text-decoration-thickness:5px;text-decoration-color:#E8262B">{m}</div>
 <span class="tag" style="background:#FFD23F">FACT</span>
 <div style="font-size:36px;font-weight:600;margin-top:14px;line-height:1.3">{f}</div></div>"""
    return f"""<div style="position:absolute;left:56px;right:56px;top:160px"><div class="kick">{s['k']}</div><div style="margin-top:44px">{out}</div></div>"""


def rule(s, d=None):
    return f"""<div style="position:absolute;left:56px;right:56px;top:190px">
 <span class="tag" style="background:#FF5A1F;color:#121212;font-size:40px;transform:rotate(-3deg)">★ BUILD RULE</span>
 <h1 style="font-size:{s.get('hs',118)}px;color:#FFD23F;margin-top:44px">{s['h']}</h1>
 <div class="body" style="margin-top:40px;color:#F5EFE4;font-size:44px">{s['b']}</div>
</div>
""" + (art_card(ART[d["n"]](), 690, 390, left=150, w=780, bg="#F5EFE4") if d else "") + """<div style="position:absolute;left:-20px;right:-20px;bottom:150px;height:90px;transform:rotate(-2deg);border:5px solid #F5EFE4;background:repeating-linear-gradient(45deg,#FFD23F 0 40px,#121212 40px 80px)"></div>"""


def cta(d):
    return f"""<div style="position:absolute;left:56px;right:56px;top:220px;text-align:center">
 <div style="display:inline-block;width:190px;height:240px;background:#FFD23F;border:6px solid #121212;box-shadow:14px 14px 0 #121212;clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%);transform:rotate(-6deg)"></div>
 <h1 style="font-size:190px;color:#121212;margin-top:50px">Save <u>this.</u></h1>
 <div class="neo" style="display:inline-block;margin-top:56px;padding:26px 40px;background:#121212;color:#fff;font-size:40px;font-weight:800;box-shadow:12px 12px 0 #2E4BFF">Follow @credit_architecture</div>
 <div style="font-family:Anton;font-size:52px;margin-top:40px;color:#121212;letter-spacing:1px">ONE BLUEPRINT A DAY</div>
 <div style="font-family:JBM;font-weight:700;font-size:20px;margin-top:30px;color:#121212;opacity:.75">EDUCATIONAL CONTENT, NOT FINANCIAL OR LEGAL ADVICE.</div>
</div>"""


T = {"point": point, "stat": stat, "list": listing, "compare": compare, "myths": myths, "rule": rule}


def build(only=None, covers_only=False):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = b.new_page(viewport={"width": 1080, "height": 1350})
        for d in DAYS:
            if only and d["n"] not in only:
                continue
            slides = [(cover(d), "o")]
            if not covers_only:
                slides += [((rule(s, d) if s["t"] == "rule" else T[s["t"]](s)), "k" if s["t"] == "rule" else s["bg"]) for s in d["slides"]] + [(cta(d), "o")]
            total = 2 + len(d["slides"])
            od = f"{OUT}/day{d['n']}"; os.makedirs(od, exist_ok=True)
            for i, (inner, bg) in enumerate(slides, 1):
                fn = f"{od}/slide{i}.html"
                open(fn, "w").write(chrome(inner, d, i, total, bg))
                pg.goto("file://" + fn); pg.wait_for_timeout(100)
                pg.evaluate('''() => { document.querySelectorAll("svg.art").forEach(s => { const g = s.querySelector("g"); const b = g.getBBox(); const p = 20; s.setAttribute("viewBox", `${b.x-p} ${b.y-p} ${b.width+2*p} ${b.height+2*p}`); s.setAttribute("width","100%"); s.setAttribute("height","100%"); }); }''')
                pg.wait_for_timeout(50)
                pg.screenshot(path=f"{od}/slide{i}.jpg", type="jpeg", quality=92)
            print("day", d["n"])
        b.close()


if __name__ == "__main__":
    a = sys.argv[1:]
    build([int(x) for x in a if x.isdigit()] or None, "covers" in a)
