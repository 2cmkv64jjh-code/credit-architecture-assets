# Isometric blueprint SVG helpers
import math
C = math.cos(math.radians(30))
CY = "#2E4BFF"; GOLD = "#FF5A1F"; RED = "#E8262B"; WHITE = "#FFFFFF"; MUTED = "#121212"; INK="#121212"

STY = {
    "w": dict(stroke="#121212", top="#FFFFFF", left="#F5EFE4", right="#D8CFBF"),
    "o": dict(stroke="#121212", top="#FF9461", left="#FF5A1F", right="#CF4512"),
    "b": dict(stroke="#121212", top="#7487FF", left="#2E4BFF", right="#1D33C2"),
    "k": dict(stroke="#121212", top="#444444", left="#262626", right="#141414"),
    "y": dict(stroke="#121212", top="#FFE58A", left="#FFD23F", right="#DDB01C"),
    "r": dict(stroke="#121212", top="#FF6B6E", left="#E8262B", right="#B81B20"),
    "g": dict(stroke="#121212", top="#FF9461", left="#FF5A1F", right="#CF4512"),
    "c": dict(stroke="#121212", top="#FFFFFF", left="#F5EFE4", right="#D8CFBF"),
    "s": dict(stroke="#121212", top="#FFFFFF", left="#F5EFE4", right="#D8CFBF"),
    "d": dict(stroke="#121212", top="#EEE6D8", left="#E2D9C8", right="#CFC5B2"),
}


class Iso:
    def __init__(self, ox=504, oy=300, s=1.0):
        self.ox, self.oy, self.s = ox, oy, s
        self.parts = []
        self.halo = "#FFFFFF"; self.halow = 0

    def P(self, x, y, z):
        s = self.s
        return (self.ox + (x - y) * C * s, self.oy + (x + y) * 0.5 * s - z * s)

    def poly(self, pts, fill, stroke, sw=2, extra=""):
        d = " ".join(f"{a:.1f},{b:.1f}" for a, b in pts)
        self.parts.append(f'<polygon points="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" {extra}/>')

    def box(self, x, y, z, w, d, h, st="c", sw=3.5, faces="tlr"):
        S = STY[st]; P = self.P
        if "l" in faces:
            self.poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], S["left"], S["stroke"], sw)
        if "r" in faces:
            self.poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], S["right"], S["stroke"], sw)
        if "t" in faces:
            self.poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], S["top"], S["stroke"], sw)

    def gable(self, x, y, z, w, d, h, st="c", sw=3.5):
        """roof ridge along y axis"""
        S = STY[st]; P = self.P; m = x + w / 2
        # front gable triangle (y+d)
        self.poly([P(x, y + d, z), P(x + w, y + d, z), P(m, y + d, z + h)], S["left"], S["stroke"], sw)
        # right slope
        self.poly([P(x + w, y, z), P(x + w, y + d, z), P(m, y + d, z + h), P(m, y, z + h)], S["right"], S["stroke"], sw)
        self.poly([P(x, y, z), P(m, y, z + h), P(m, y + d, z + h), P(x, y + d, z)], S["top"], S["stroke"], sw)

    def pyramid(self, x, y, z, w, d, h, st="c", sw=3.5):
        S = STY[st]; P = self.P; ap = P(x + w / 2, y + d / 2, z + h)
        self.poly([P(x, y + d, z), P(x + w, y + d, z), ap], S["left"], S["stroke"], sw)
        self.poly([P(x + w, y, z), P(x + w, y + d, z), ap], S["right"], S["stroke"], sw)

    def line(self, a, b, col="#121212", sw=3.5, dash=None, op=1):
        da = f'stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{col}" stroke-width="{sw}" {da} opacity="{op}" stroke-linecap="round"/>')

    def l3(self, p, q, **k):
        self.line(self.P(*p), self.P(*q), **k)

    # face transforms: returns svg transform string; local u to right, v downward from top edge
    def face_left(self, x0, Y, ztop):
        e, f = self.P(x0, Y, ztop); s = self.s
        return f"matrix({C*s:.4f},{0.5*s:.4f},0,{s:.4f},{e:.1f},{f:.1f})"

    def face_right(self, X, yfar, ztop):
        # yfar = y0+d (the left edge of the visible right face)
        e, f = self.P(X, yfar, ztop); s = self.s
        return f"matrix({C*s:.4f},{-0.5*s:.4f},0,{s:.4f},{e:.1f},{f:.1f})"

    def face_top(self, x0, y0, Z):
        e, f = self.P(x0, y0, Z); s = self.s
        return f"matrix({C*s:.4f},{0.5*s:.4f},{-C*s:.4f},{0.5*s:.4f},{e:.1f},{f:.1f})"

    def on(self, transform, inner):
        self.parts.append(f'<g transform="{transform}">{inner}</g>')

    def raw(self, s):
        self.parts.append(s)

    def text(self, x, y, t, size=20, col=CY, anchor="start", weight=500, fam="mono", op=1):
        fam_css = {"mono":"JBM","anton":"Anton"}.get(fam,"Inter")
        self.parts.append(f'<text x="{x:.1f}" y="{y:.1f}" font-family="{fam_css}" font-size="{size}" font-weight="{weight}" fill="{col}" text-anchor="{anchor}" opacity="{op}" stroke="{self.halo}" stroke-width="{self.halow}" paint-order="stroke" stroke-linejoin="round" letter-spacing="{0.06*size if fam=="mono" else 0:.1f}">{t}</text>')

    def callout(self, anchor, elbow, end, lines, col=CY, size=19):
        """anchor = screen pt on object; elbow; end x of horizontal shelf; text above shelf"""
        ax, ay = anchor; ex, ey = elbow
        self.parts.append(f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="6" fill="#071426" stroke="{col}" stroke-width="2.5"/>')
        self.parts.append(f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="2" fill="{col}"/>')
        self.parts.append(f'<polyline points="{ax:.1f},{ay:.1f} {ex:.1f},{ey:.1f} {end:.1f},{ey:.1f}" fill="none" stroke="{col}" stroke-width="1.6"/>')
        left = end < ex
        tx = end if left else ex
        anchor_ = "start"
        if left:
            tx = end
        n = len(lines)
        for i, t in enumerate(lines):
            yy = ey - 10 - (n - 1 - i) * (size + 6)
            w = 700 if i == 0 else 400
            c = col if i == 0 else WHITE
            self.text(tx, yy, t, size=size if i == 0 else size - 2, col=c, weight=w, anchor=anchor_)

    def dim(self, a, b, label, off=(0, 0), col=MUTED, size=17):
        (x1, y1), (x2, y2) = a, b
        self.line(a, b, col=col, sw=1.5)
        ang = math.atan2(y2 - y1, x2 - x1); nx, ny = -math.sin(ang) * 9, math.cos(ang) * 9
        for (px, py) in (a, b):
            self.line((px - nx, py - ny), (px + nx, py + ny), col=col, sw=1.5)
        mx, my = (x1 + x2) / 2 + off[0], (y1 + y2) / 2 + off[1]
        w = len(label) * size * 0.68 + 18
        self.parts.append(f'<rect x="{mx-w/2:.1f}" y="{my-size*0.8:.1f}" width="{w:.1f}" height="{size*1.5:.1f}" rx="4" fill="#071426" stroke="{col}" stroke-width="1"/>')
        self.text(mx, my + size * 0.38, label, size=size, col=col, anchor="middle", weight=600)

    def svg(self, w=1008, h=760):
        defs = ('<defs><filter id="glow" x="-20%" y="-20%" width="140%" height="140%">'
                '<feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
                '<pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#FFD23F"/><rect width="7" height="14" fill="#121212"/></pattern>'
                '<pattern id="hatchc" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="rgba(127,216,255,.35)" stroke-width="2"/></pattern>'
                '</defs>')
        return f'<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{defs}<g>' + "".join(self.parts) + "</g></svg>"
