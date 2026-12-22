import math
from iso3 import Iso as _Iso

INK = "#121212"; ORANGE = "#FF5A1F"; COBALT = "#2E4BFF"; CREAM = "#F5EFE4"; YEL = "#FFD23F"; RED = "#E8262B"; WHITE = "#FFFFFF"
BG = {"o": ORANGE, "b": COBALT, "y": YEL, "w": WHITE, "k": INK, "r": RED, "c": CREAM}
FG = {"o": INK, "b": WHITE, "y": INK, "w": INK, "k": YEL, "r": WHITE, "c": INK}


def tx(t, size, col, x, y, fam="Anton", anchor="start", w=400, ls=1):
    f = {"Anton": "Anton", "mono": "JBM", "inter": "Inter"}[fam]
    return f'<text x="{x}" y="{y}" font-family="{f}" font-size="{size}" font-weight="{w}" fill="{col}" text-anchor="{anchor}" letter-spacing="{ls}">{t}</text>'


class Iso(_Iso):
    def sticker(self, anchor, pos, lines, bg="y", size=30, rot=-3, dot=True):
        """neo-brutal label box. pos = (x, y) of box top-left in screen coords."""
        x, y = pos
        w = max(len(lines[0]) * size * 0.56, *(len(l) * (size - 10) * 0.52 for l in lines[1:]), 60) + 36
        h = 22 + size + (len(lines) - 1) * (size - 4) + 6
        cx, cy = x + w / 2, y + h / 2
        if anchor:
            ax, ay = anchor
            tgt = (min(max(ax, x), x + w), min(max(ay, y), y + h))
            self.line(anchor, tgt, col=INK, sw=4)
            if dot:
                self.parts.append(f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="9" fill="{WHITE}" stroke="{INK}" stroke-width="4"/>')
        g = f'<g transform="rotate({rot} {cx:.1f} {cy:.1f})">'
        g += f'<rect x="{x+7:.1f}" y="{y+7:.1f}" width="{w:.1f}" height="{h:.1f}" rx="10" fill="{INK}"/>'
        g += f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="10" fill="{BG[bg]}" stroke="{INK}" stroke-width="4"/>'
        g += tx(lines[0], size, FG[bg], x + 18, y + 14 + size * 0.9)
        for i, l in enumerate(lines[1:]):
            g += tx(l, size - 10, FG[bg], x + 18, y + 14 + size * 0.9 + (i + 1) * (size - 4), fam="inter", w=600, ls=0)
        g += "</g>"
        self.parts.append(g)

    def ground(self, x, y, w, d, st="w"):
        self.box(x, y, -16, w, d, 16, st=st)


# ---------- COVER ART ----------
def sheet(I, x, y, z, w=300, d=220, head=ORANGE, rows=4, label="CREDIT REPORT", hi=None):
    I.box(x, y, z, w, d, 8, st="w")
    inner = f'<rect x="0" y="0" width="{w}" height="46" fill="{head}"/>' + tx(label, 26, WHITE if head != YEL else INK, 18, 34)
    for j in range(rows):
        col = INK if hi != j else ORANGE
        inner += f'<rect x="18" y="{66+j*36}" width="{w-60-(j%2)*50}" height="14" rx="4" fill="{col}" opacity="{1 if hi==j else .85}"/>'
    I.on(I.face_top(x, y, z + 8), inner)


def a43():
    I = Iso(ox=430, oy=200)
    I.ground(-60, -60, 520, 420, "o")
    sheet(I, 0, 0, 0, head=COBALT, label="EQUIFAX")
    sheet(I, 30, 40, 40, head=ORANGE, label="EXPERIAN")
    sheet(I, 60, 80, 80, head=INK, label="TRANSUNION", hi=2)
    c = I.P(260, 300, 140)
    I.parts.append(f'<line x1="{c[0]+70}" y1="{c[1]+70}" x2="{c[0]+150}" y2="{c[1]+150}" stroke="{INK}" stroke-width="30" stroke-linecap="round"/>')
    I.parts.append(f'<circle cx="{c[0]}" cy="{c[1]}" r="100" fill="rgba(255,255,255,.45)" stroke="{INK}" stroke-width="16"/>')
    I.sticker(None, (c[0] - 340, c[1] + 40), ["FREE", "every week"], bg="y", size=56, rot=-6)
    return I.svg()


def gauge_face(val, col):
    a = math.radians(200 - (val - 300) / 550 * 220)
    nx, ny = 110 + 80 * math.cos(a), 120 - 80 * math.sin(a)
    return (f'<path d="M20,120 A90,90 0 0,1 200,120" fill="none" stroke="{INK}" stroke-width="22"/>'
            f'<path d="M20,120 A90,90 0 0,1 200,120" fill="none" stroke="{col}" stroke-width="14"/>'
            f'<line x1="110" y1="120" x2="{nx:.1f}" y2="{ny:.1f}" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
            f'<circle cx="110" cy="120" r="10" fill="{INK}"/>' + tx(str(val), 54, INK, 110, 196, anchor="middle"))


def a44():
    I = Iso(ox=420, oy=150)
    I.ground(-60, -60, 760, 300, "b")
    for i, (v, st, col) in enumerate(((712, "w", ORANGE), (698, "y", COBALT), (731, "o", INK))):
        x = i * 240
        I.box(x, 0, 0, 200, 140, 260, st=st)
        I.on(I.face_left(x, 140, 260), gauge_face(v, col))
    I.sticker(None, (I.P(0, 0, 380)[0] - 240, I.P(0, 0, 380)[1] - 60), ["SAME PERSON.", "same day, 3 scores"], bg="y", size=46, rot=-5)
    return I.svg()


def a45():
    I = Iso(ox=420, oy=260)
    I.ground(-60, -60, 600, 320, "w")
    words = ["MYTH", "MYTH", "MYTH", "MYTH", "MYTH"]
    k = 0
    for r in range(3):
        for c in range(3 - r):
            x = c * 150 + r * 75
            if r == 1 and c == 1:
                continue
            I.box(x, 60, r * 80, 140, 90, 80, st="o" if (r + c) % 2 else "y")
            I.on(I.face_left(x, 150, r * 80 + 80), tx("MYTH", 38, INK, 26, 58))
    # flying broken block
    I.box(420, -40, 190, 110, 70, 60, st="y")
    # wrecking ball
    top = I.P(520, -200, 700)
    ball = I.P(330, -60, 300)
    I.line(top, ball, col=INK, sw=6)
    I.parts.append(f'<circle cx="{ball[0]:.1f}" cy="{ball[1]:.1f}" r="95" fill="#262626" stroke="{INK}" stroke-width="6"/>')
    I.parts.append(f'<circle cx="{ball[0]-30:.1f}" cy="{ball[1]-30:.1f}" r="22" fill="#555"/>')
    I.sticker(None, (ball[0] + 110, ball[1] - 160), ["2026", "leave it behind"], bg="b", size=56, rot=6)
    return I.svg()


def a46():
    I = Iso(ox=380, oy=180)
    I.ground(-80, -80, 900, 360, "w")
    # avalanche stairs (sorted by APR) left; snowball ramp right
    for i, h in enumerate((300, 220, 140)):
        I.box(i * 110, 0, 0, 100, 160, h, st="o")
        I.on(I.face_left(i * 110, 160, h), tx(f"{[29,22,15][i]}%", 34, INK, 12, 50))
    # ramp
    P = I.P
    I.poly([P(420, 0, 0), P(420, 160, 0), P(420, 160, 240), P(420, 0, 240)], "#1D33C2", INK, 3.5)
    I.poly([P(420, 160, 0), P(740, 160, 0), P(420, 160, 240)], COBALT, INK, 3.5)
    I.poly([P(420, 0, 240), P(420, 160, 240), P(740, 160, 0), P(740, 0, 0)], "#7487FF", INK, 3.5)
    for t, r in ((0.2, 26), (0.55, 44), (0.92, 66)):
        x = 420 + 320 * t; z = 240 * (1 - t)
        c = P(x, 80, z)
        I.parts.append(f'<circle cx="{c[0]:.1f}" cy="{c[1]-r:.1f}" r="{r}" fill="{WHITE}" stroke="{INK}" stroke-width="5"/>')
    I.sticker(None, (P(0, 0, 300)[0] - 220, P(0, 0, 300)[1] - 120), ["AVALANCHE", "highest APR first"], bg="o", size=44, rot=-4)
    I.sticker(None, (P(700, 0, 240)[0] - 80, P(700, 0, 240)[1] - 150), ["SNOWBALL", "smallest balance first"], bg="b", size=44, rot=4)
    return I.svg()


def a47():
    I = Iso(ox=430, oy=200)
    P = I.P
    I.ground(-60, -60, 560, 520, "w")
    # trapdoor pit
    I.poly([P(80, 120, 0), P(380, 120, 0), P(380, 380, 0), P(80, 380, 0)], INK, INK, 4)
    # door flap open (hinged at x=80)
    I.poly([P(80, 120, 0), P(80, 380, 0), P(-30, 380, 180), P(-30, 120, 180)], YEL, INK, 4)
    I.on(I.face_top(80, 120, 0), "")
    # hazard stripes border
    I.box(60, 100, 0, 340, 20, 10, st="y"); I.box(60, 380, 0, 340, 20, 10, st="y")
    # TV box tumbling
    I.box(170, 180, 70, 160, 120, 130, st="b")
    I.on(I.face_left(170, 300, 200), '<rect x="16" y="16" width="128" height="80" rx="8" fill="#121212"/>' + tx("0%*", 46, YEL, 34, 76))
    I.sticker(None, (P(380, 0, 300)[0] - 30, P(380, 0, 300)[1] - 150), ["*DEFERRED", "interest back to day one"], bg="r", size=46, rot=5)
    return I.svg()


def a48():
    I = Iso(ox=440, oy=190)
    P = I.P
    I.ground(-80, -60, 720, 380, "w")
    I.box(0, 0, 0, 240, 200, 320, st="b")
    I.on(I.face_left(0, 200, 320), '<rect x="20" y="24" width="200" height="70" fill="#FFD23F" stroke="#121212" stroke-width="4"/>' + tx("SCORE", 54, INK, 48, 80)
         + "".join(f'<rect x="{30+c*70}" y="{130+r*60}" width="44" height="36" fill="#FFFFFF" stroke="#121212" stroke-width="3"/>' for r in range(3) for c in range(3)))
    # fence
    for k in range(7):
        I.box(330 + k * 50, 230, 0, 14, 14, 110, st="w", sw=3)
    I.box(320, 230, 70, 330, 14, 14, st="w", sw=3)
    # cash stack outside
    for k in range(4):
        I.box(420, 300, k * 26, 160, 90, 26, st="y" if k % 2 else "o", sw=3)
    I.on(I.face_top(420, 300, 104), tx("$ INCOME", 30, INK, 14, 58))
    c = P(500, 345, 150)
    I.parts.append(f'<g stroke="{RED}" stroke-width="22" stroke-linecap="round"><line x1="{c[0]-60}" y1="{c[1]-60}" x2="{c[0]+60}" y2="{c[1]+60}"/><line x1="{c[0]+60}" y1="{c[1]-60}" x2="{c[0]-60}" y2="{c[1]+60}"/></g>')
    return I.svg()


def house(I, x, y, st, roof):
    I.box(x, y, 0, 180, 160, 140, st=st)
    I.gable(x, y, 140, 180, 160, 100, st=roof)
    I.on(I.face_left(x, y + 160, 140), '<rect x="66" y="62" width="48" height="78" fill="#121212"/><rect x="18" y="30" width="36" height="32" fill="#FFFFFF" stroke="#121212" stroke-width="3"/><rect x="126" y="30" width="36" height="32" fill="#FFFFFF" stroke="#121212" stroke-width="3"/>')


def a49():
    I = Iso(ox=420, oy=170)
    I.ground(-60, -60, 700, 360, "w")
    house(I, 0, 40, "o", "k")
    house(I, 420, 40, "b", "k")
    I.box(180, 100, 0, 240, 60, 8, st="y")
    I.on(I.face_top(180, 100, 8), tx("JOINT", 30, INK, 70, 44))
    I.sticker(None, (I.P(0, 0, 300)[0] - 200, I.P(0, 0, 300)[1] - 120), ["YOUR REPORT", "stays yours"], bg="o", size=40, rot=-4)
    I.sticker(None, (I.P(560, 0, 300)[0] - 40, I.P(560, 0, 300)[1] - 140), ["THEIRS", "stays theirs"], bg="b", size=40, rot=4)
    return I.svg()


def a50():
    I = Iso(ox=380, oy=190)
    P = I.P
    I.ground(-60, -60, 900, 360, "w")
    I.box(0, 0, 0, 200, 180, 300, st="w")
    I.on(I.face_left(0, 180, 300), '<rect x="0" y="0" width="200" height="60" fill="#121212"/>' + tx("LENDER", 40, WHITE, 40, 46) + tx("WRITTEN", 40, RED, 30, 140) + tx("OFF", 40, RED, 60, 186))
    # truck
    I.box(330, 50, 30, 90, 130, 120, st="k")
    I.box(420, 40, 30, 300, 150, 170, st="o")
    I.on(I.face_left(420, 190, 200), tx("COLLECTIONS", 34, INK, 22, 92))
    for (wx) in (360, 470, 660):
        c = P(wx, 190, 22)
        I.parts.append(f'<ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="30" ry="36" fill="#121212" stroke="#121212" stroke-width="3" transform="rotate(-30 {c[0]:.1f} {c[1]:.1f})"/>')
    I.sticker(None, (P(200, 0, 300)[0] + 10, P(200, 0, 300)[1] - 150), ["STILL OWED", "written off ≠ forgiven"], bg="y", size=44, rot=-4)
    return I.svg()


def a51():
    I = Iso(ox=430, oy=230)
    P = I.P
    I.ground(-60, -60, 560, 460, "w")
    sheet(I, 0, 60, 0, w=380, d=280, head=RED, label="YOUR CREDIT FILE", rows=5)
    I.box(110, 120, 8, 180, 110, 170, st="o")
    I.on(I.face_left(110, 230, 178), '<circle cx="90" cy="64" r="20" fill="#121212"/><rect x="80" y="70" width="20" height="50" fill="#121212"/>')
    I.on(I.face_left(110, 175, 330), '<path d="M30,160 V80 a60,60 0 0,1 120,0 V160" fill="none" stroke="#121212" stroke-width="40"/><path d="M30,160 V80 a60,60 0 0,1 120,0 V160" fill="none" stroke="#9A9A9A" stroke-width="22"/>')
    I.sticker(None, (P(380, 0, 300)[0] - 20, P(380, 0, 300)[1] - 120), ["LOCK IT", "freeze + report"], bg="y", size=48, rot=5)
    return I.svg()


def card3(I, x, y, z, st, label, w=320, d=200):
    I.box(x, y, z, w, d, 18, st=st)
    fg = WHITE if st in ("b", "k") else INK
    I.on(I.face_top(x, y, z + 18), f'<rect x="26" y="40" width="60" height="44" rx="8" fill="#FFD23F" stroke="#121212" stroke-width="3"/>'
         + tx(label, 30, fg, 26, d - 30))


def a52():
    I = Iso(ox=430, oy=230)
    P = I.P
    I.ground(-60, -60, 480, 380, "w")
    card3(I, 0, 40, 0, "k", "SECURED")
    card3(I, 20, 60, 50, "o", "UNSECURED")
    # grad cap
    I.box(130, 110, 120, 100, 100, 40, st="k")
    I.poly([P(70, 50, 160), P(290, 50, 160), P(290, 270, 160), P(70, 270, 160)], "#262626", INK, 4)
    a = P(290, 160, 160); b = P(330, 200, 60)
    I.line(a, b, col=YEL, sw=7)
    I.parts.append(f'<circle cx="{b[0]:.1f}" cy="{b[1]:.1f}" r="14" fill="{YEL}" stroke="{INK}" stroke-width="3"/>')
    I.sticker(None, (P(300, 0, 300)[0], P(300, 0, 300)[1] - 120), ["GRADUATE", "deposit back*"], bg="y", size=50, rot=-5)
    return I.svg()


def barrier(I, x, y):
    I.box(x, y, 0, 18, 18, 110, st="w", sw=3)
    I.box(x + 200, y, 0, 18, 18, 110, st="w", sw=3)
    I.box(x - 10, y - 6, 80, 240, 30, 40, st="w", sw=3)
    I.on(I.face_left(x - 10, y + 24, 120), '<rect x="0" y="0" width="240" height="40" fill="url(#hatch)"/>')


def a53():
    I = Iso(ox=420, oy=170)
    I.ground(-60, -60, 640, 520, "w")
    house(I, 160, 0, "b", "o")
    I.box(160, 160, 0, 180, 60, 6, st="d")
    barrier(I, 60, 330)
    barrier(I, 340, 330)
    P = I.P
    I.sticker(None, (P(0, 400, 0)[0] - 260, P(0, 400, 0)[1] + 10), ["NO NEW DEBT", "until closing"], bg="r", size=44, rot=-4)
    return I.svg()


def a54():
    I = Iso(ox=420, oy=160)
    P = I.P
    I.ground(-60, -60, 800, 360, "w")
    I.box(0, 0, 0, 200, 180, 380, st="k")
    I.on(I.face_left(0, 180, 380), tx("BIZ", 70, YEL, 46, 100) + "".join(f'<rect x="{30+c*80}" y="{140+r*60}" width="50" height="34" fill="#FFD23F"/>' for r in range(3) for c in range(2)))
    house(I, 520, 40, "o", "b")
    # chain
    a = P(200, 90, 120); b = P(520, 120, 90)
    n = 9
    for i in range(n):
        t = (i + .5) / n
        x = a[0] + (b[0] - a[0]) * t; y = a[1] + (b[1] - a[1]) * t + math.sin(t * math.pi) * 40
        rot = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])) + (90 if i % 2 else 0)
        I.parts.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="26" ry="13" fill="none" stroke="{INK}" stroke-width="13" transform="rotate({rot:.1f} {x:.1f} {y:.1f})"/>')
        I.parts.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="26" ry="13" fill="none" stroke="#9A9A9A" stroke-width="6" transform="rotate({rot:.1f} {x:.1f} {y:.1f})"/>')
    I.sticker(None, (P(620, 0, 300)[0] - 60, P(620, 0, 300)[1] - 140), ["YOU", "personally liable"], bg="y", size=48, rot=5)
    return I.svg()


def a55():
    I = Iso(ox=430, oy=300)
    P = I.P
    I.ground(-80, -80, 520, 420, "w")
    cols = ("k", "b", "o", "y", "w")
    for i, st in enumerate(cols):
        card3(I, i * 18, i * 26, i * 34, st, f"CARD {i+1}")
    I.sticker(None, (P(320, 0, 160)[0] + 10, P(320, 0, 160)[1] - 200), ["HOW MANY?", "no magic number"], bg="y", size=48, rot=-5)
    return I.svg()


def a56():
    I = Iso(ox=440, oy=220)
    P = I.P
    I.ground(-80, -80, 760, 340, "w")
    # fulcrum
    I.pyramid(260, 60, 0, 120, 120, 120, st="k")
    # tilted beam: left higher? fee heavier on left (down)
    L, R = P(-20, 120, 70), P(660, 120, 200)
    I.parts.append(f'<line x1="{L[0]:.1f}" y1="{L[1]:.1f}" x2="{R[0]:.1f}" y2="{R[1]:.1f}" stroke="{INK}" stroke-width="30" stroke-linecap="round"/>')
    I.parts.append(f'<line x1="{L[0]:.1f}" y1="{L[1]:.1f}" x2="{R[0]:.1f}" y2="{R[1]:.1f}" stroke="{YEL}" stroke-width="18" stroke-linecap="round"/>')
    I.box(20, 70, 90, 150, 100, 110, st="r")
    I.on(I.face_left(20, 170, 200), tx("$95", 56, WHITE, 18, 66) + tx("FEE", 32, WHITE, 22, 100))
    I.box(470, 70, 220, 130, 100, 80, st="b")
    I.on(I.face_left(470, 170, 300), tx("$80", 48, WHITE, 14, 56))
    I.sticker(None, (P(470, 0, 300)[0] - 40, P(470, 0, 300)[1] - 170), ["VALUE USED", "you're down $15"], bg="y", size=40, rot=4)
    return I.svg()


ART = {43: a43, 44: a44, 45: a45, 46: a46, 47: a47, 48: a48, 49: a49, 50: a50, 51: a51, 52: a52, 53: a53, 54: a54, 55: a55, 56: a56}


# ---------- small vignettes for content slides ----------
def v_report(rows, hi=None, head=ORANGE, label="CREDIT REPORT", stamp=None):
    I = Iso(ox=430, oy=120)
    I.ground(-50, -50, 520, 400, "o" if head != ORANGE else "b")
    I.box(0, 0, 0, 420, 300, 10, st="w")
    inner = f'<rect x="0" y="0" width="420" height="54" fill="{head}"/>' + tx(label, 30, WHITE, 20, 40)
    for i, r in enumerate(rows):
        y = 70 + i * 52
        if hi is not None and hi == i:
            inner += f'<rect x="12" y="{y-4}" width="396" height="44" rx="6" fill="#FFD23F" stroke="#121212" stroke-width="3"/>'
        inner += tx(r, 22, INK, 24, y + 27, fam="mono", w=700, ls=0)
    if stamp:
        inner += f'<g transform="rotate(-12 300 230)"><rect x="200" y="196" width="190" height="60" rx="6" fill="none" stroke="{RED}" stroke-width="6"/>' + tx(stamp, 40, RED, 216, 242) + "</g>"
    I.on(I.face_top(0, 0, 10), inner)
    return I.svg(936, 470)


def v_bars(items):
    I = Iso(ox=300, oy=150)
    I.ground(-40, -40, len(items) * 170 + 40, 200, "w")
    for i, (h, lab, st, top) in enumerate(items):
        I.box(i * 170, 0, 0, 110, 110, h, st=st)
        I.on(I.face_left(i * 170, 110, h), tx(top, 36, INK if st in ("w", "y", "o") else WHITE, 12, 48))
        p = I.P(i * 170 + 55, 110, 0)
        I.sticker(None, (p[0] - 80, p[1] + 34), [lab], bg="w", size=30, rot=0)
    return I.svg(936, 470)


def v_cards(items, arrow=True):
    I = Iso(ox=280, oy=120)
    for i, (st, lab) in enumerate(items):
        card3(I, i * 380, 0, 0, st, lab)
    if arrow and len(items) > 1:
        a = I.P(330, 100, 9); b = I.P(370, 100, 9)
        I.line(a, b, col=INK, sw=8)
    return I.svg(936, 470)


def v_calendar(n, hi_upto=0, red=(), cols=10, label=""):
    I = Iso(ox=330, oy=90)
    rows = (n + cols - 1) // cols
    W = cols * 48 + 40; D = rows * 48 + 76
    I.box(0, 0, 0, W, D, 18, st="w")
    inner = f'<rect x="0" y="0" width="{W}" height="56" fill="#121212"/>' + tx(label, 28, YEL, 20, 40)
    for i in range(n):
        r, c = divmod(i, cols)
        x = 20 + c * 48; y = 70 + r * 48
        f = RED if (i + 1) in red else (ORANGE if i < hi_upto else WHITE)
        inner += f'<rect x="{x}" y="{y}" width="42" height="42" rx="4" fill="{f}" stroke="#121212" stroke-width="3"/>'
        inner += tx(str(i + 1), 18, WHITE if f in (RED,) else INK, x + 21, y + 28, fam="mono", anchor="middle", w=700, ls=0)
    I.on(I.face_top(0, 0, 18), inner)
    return I.svg(936, 470)


def v_houses():
    I = Iso(ox=340, oy=120)
    I.ground(-40, -40, 700, 280, "w")
    house(I, 0, 20, "o", "k"); house(I, 420, 20, "b", "k")
    I.box(180, 80, 0, 240, 60, 8, st="y")
    return I.svg(936, 470)


def v_browser():
    I = Iso(ox=430, oy=100)
    I.box(0, 0, 0, 460, 300, 14, st="w")
    inner = ('<rect x="0" y="0" width="460" height="50" fill="#121212"/><circle cx="26" cy="25" r="9" fill="#E8262B"/><circle cx="54" cy="25" r="9" fill="#FFD23F"/><circle cx="82" cy="25" r="9" fill="#2E4BFF"/>'
             '<rect x="110" y="12" width="330" height="28" rx="14" fill="#FFFFFF"/>' + tx("annualcreditreport.com", 19, INK, 124, 33, fam="mono", w=700, ls=0)
             + '<rect x="30" y="80" width="400" height="60" rx="10" fill="#FF5A1F" stroke="#121212" stroke-width="4"/>' + tx("FREE · WEEKLY", 36, INK, 140, 124)
             + "".join(f'<rect x="{30+i*140}" y="170" width="120" height="100" rx="10" fill="{c}" stroke="#121212" stroke-width="4"/>' for i, c in enumerate(("#2E4BFF", "#FFD23F", "#121212"))))
    I.on(I.face_top(0, 0, 14), inner)
    return I.svg(936, 470)


def v_gauges():
    I = Iso(ox=300, oy=100)
    for i, (v, st, col) in enumerate(((712, "w", ORANGE), (731, "y", COBALT))):
        I.box(i * 300, 0, 0, 220, 140, 220, st=st)
        I.on(I.face_left(i * 300, 140, 220), gauge_face(v, col))
    return I.svg(936, 470)


def v_lock():
    I = Iso(ox=470, oy=170)
    I.ground(-100, -100, 360, 360, "w")
    I.box(0, 0, 0, 160, 110, 150, st="o")
    I.on(I.face_left(0, 110, 150), '<circle cx="80" cy="60" r="18" fill="#121212"/><rect x="71" y="66" width="18" height="44" fill="#121212"/>')
    I.on(I.face_left(0, 55, 280), '<path d="M30,130 V70 a50,50 0 0,1 100,0 V130" fill="none" stroke="#121212" stroke-width="34"/><path d="M30,130 V70 a50,50 0 0,1 100,0 V130" fill="none" stroke="#9A9A9A" stroke-width="18"/>')
    return I.svg(936, 470)


V = dict(report=v_report, bars=v_bars, cards=v_cards, calendar=v_calendar, houses=v_houses, browser=v_browser, gauges=v_gauges, lock=v_lock)
