import React from "react";
import { AbsoluteFill } from "remotion";
import { DISPLAY, BODY, MONO } from "./fonts";
import type { LabPost, Block } from "./lab";

export const PAPER = "#F3EEE3";
export const INK = "#152238";
export const ORANGE = "#FF5A1F";
export const TEAL = "#0F8B7E";
export const RULE = "rgba(21,34,56,0.10)";

const W = 1080;
const PAD = 84;

const Grid: React.FC = () => (
  <svg width={W} height={1350} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <pattern id="g" width="36" height="36" patternUnits="userSpaceOnUse">
        <path d="M36 0H0V36" fill="none" stroke={RULE} strokeWidth="1" />
      </pattern>
    </defs>
    <rect width={W} height={1350} fill="url(#g)" />
    {/* beaker mark */}
    <g transform="translate(930 1180) rotate(-12)" opacity={0.07}>
      <path d="M0 0h70v18h-8v70l60 110H-52L8 88V18H0z" fill={INK} />
    </g>
  </svg>
);

const Formula: React.FC<{ lines: { k: string; v: string; hot?: boolean }[] }> = ({ lines }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: lines.length > 5 ? 4 : 18 }}>
    {lines.map((l, i) => (
      <div key={i} style={{
        display: "flex", justifyContent: "space-between", alignItems: "baseline",
        padding: l.hot ? (lines.length > 5 ? "18px 26px" : "26px 30px") : (lines.length > 5 ? "12px 4px" : "18px 4px"), borderRadius: 18,
        background: l.hot ? INK : "transparent",
        borderBottom: l.hot ? "none" : `3px dashed rgba(21,34,56,0.25)`,
      }}>
        <span style={{ fontFamily: BODY, fontWeight: 500, fontSize: lines.length > 5 ? 34 : 40, color: l.hot ? PAPER : INK }}>{l.k}</span>
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: l.hot ? 60 : lines.length > 5 ? 38 : 46, color: l.hot ? ORANGE : INK, whiteSpace: "nowrap" }}>{l.v}</span>
      </div>
    ))}
  </div>
);

const Bars: React.FC<{ b: Extract<Block, { kind: "bars" }> }> = ({ b }) => {
  const max = Math.max(...b.rows.map((r) => r.value));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: b.rows.length > 3 ? 12 : 26 }}>
      {b.caption && <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: TEAL, textTransform: "uppercase" }}>{b.caption}</div>}
      {b.rows.map((r, i) => (
        <div key={i}>
          <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 36, color: INK, marginBottom: 8 }}>{r.label}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ height: b.rows.length > 3 ? 48 : 64, width: `${Math.max(14, (r.value / max) * 62)}%`, background: r.hot ? ORANGE : INK, borderRadius: 12 }} />
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: INK, whiteSpace: "nowrap" }}>{r.display}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const Timeline: React.FC<{ b: Extract<Block, { kind: "timeline" }> }> = ({ b }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
    {b.rows.map((r, i) => (
      <div key={i}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BODY, fontWeight: 800, fontSize: 36, color: INK, marginBottom: 10 }}>
          <span>{r.label}</span><span style={{ fontFamily: MONO, color: i === b.rows.length - 1 ? ORANGE : TEAL }}>{r.display}</span>
        </div>
        <div style={{ position: "relative", height: 34, background: "rgba(21,34,56,0.08)", borderRadius: 17 }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(r.years / b.max) * 100}%`, background: i === b.rows.length - 1 ? ORANGE : INK, borderRadius: 17 }} />
        </div>
      </div>
    ))}
    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "rgba(21,34,56,0.5)" }}>
      <span>0</span><span>{b.max} YRS</span>
    </div>
  </div>
);

const List: React.FC<{ items: string[]; numbered?: boolean; bad?: boolean }> = ({ items, numbered, bad }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: items.length > 4 ? 18 : 26 }}>
    {items.map((it, i) => (
      <div key={i} style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{
          width: 62, height: 62, flex: "0 0 62px", borderRadius: numbered ? 31 : 14,
          background: bad ? ORANGE : i % 2 ? TEAL : INK, color: PAPER, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: MONO, fontWeight: 700, fontSize: 30,
        }}>{numbered ? i + 1 : bad ? "✕" : "✓"}</div>
        <div style={{ fontFamily: BODY, fontWeight: items.length <= 3 ? 800 : 500, fontSize: items.length <= 3 ? 64 : items.length > 4 ? 36 : 40, color: INK, lineHeight: 1.2 }}>{it}</div>
      </div>
    ))}
  </div>
);

const Clock: React.FC<{ from: number; to: number; note: string }> = ({ from, to, note }) => {
  const R = 190, cx = 210, cy = 210;
  const ang = (h: number) => (h / 24) * Math.PI * 2 - Math.PI / 2;
  const arc = (a: number, b: number) => {
    const p = (h: number) => [cx + R * Math.cos(ang(h)), cy + R * Math.sin(ang(h))];
    const [x1, y1] = p(a), [x2, y2] = p(b);
    const large = ((b - a + 24) % 24) > 12 ? 1 : 0;
    return `M${cx} ${cy} L${x1} ${y1} A${R} ${R} 0 ${large} 1 ${x2} ${y2} Z`;
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 46 }}>
      <svg width={420} height={420}>
        <circle cx={cx} cy={cy} r={R} fill={INK} />
        <path d={arc(from, to)} fill={TEAL} />
        {[0, 6, 12, 18].map((h) => {
          const x = cx + (R - 34) * Math.cos(ang(h)), y = cy + (R - 34) * Math.sin(ang(h));
          return <text key={h} x={x} y={y + 10} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={28} fill={PAPER}>{h === 0 ? "12a" : h === 12 ? "12p" : h === 6 ? "6a" : "6p"}</text>;
        })}
        <circle cx={cx} cy={cy} r={10} fill={PAPER} />
      </svg>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: TEAL }}>OK WINDOW</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 92, color: INK, lineHeight: 1 }}>8 AM–9 PM</div>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 32, color: INK, marginTop: 18, lineHeight: 1.3 }}>{note}</div>
      </div>
    </div>
  );
};

const Compare: React.FC<{ b: Extract<Block, { kind: "compare" }> }> = ({ b }) => (
  <div style={{ display: "flex", gap: 28 }}>
    {[b.left, b.right].map((s, i) => (
      <div key={i} style={{ flex: 1, minWidth: 0, background: i ? ORANGE : INK, borderRadius: 28, padding: "40px 34px", color: PAPER }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 2, textTransform: "uppercase", opacity: 0.9 }}>{s.title}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: s.big.length > 6 ? 96 : 140, lineHeight: 1.05, margin: "18px 0" }}>{s.big}</div>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 32, lineHeight: 1.3 }}>{s.sub}</div>
      </div>
    ))}
  </div>
);

const Stat: React.FC<{ big: string; unit?: string; line: string; calendar?: boolean }> = ({ big, unit, line, calendar }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
    <div style={{
      background: INK, borderRadius: 32, padding: calendar ? "0 0 28px" : "28px 44px", minWidth: 380, textAlign: "center", overflow: "hidden",
    }}>
      {calendar && <div style={{ background: ORANGE, color: PAPER, fontFamily: MONO, fontWeight: 700, fontSize: 34, padding: "16px 0", letterSpacing: 4 }}>2027</div>}
      <div style={{ fontFamily: DISPLAY, fontSize: big.length > 3 ? 150 : 230, color: calendar ? PAPER : ORANGE, lineHeight: 1.05 }}>{big}</div>
      {unit && <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: PAPER, letterSpacing: 4, textTransform: "uppercase" }}>{unit}</div>}
    </div>
    <div style={{ flex: 1, minWidth: 0, fontFamily: BODY, fontWeight: 800, fontSize: line.length > 80 ? 38 : 46, color: INK, lineHeight: 1.25, overflowWrap: "anywhere" }}>{line}</div>
  </div>
);

const BlockView: React.FC<{ b: Block }> = ({ b }) => {
  switch (b.kind) {
    case "formula": return <Formula lines={b.lines} />;
    case "bars": return <Bars b={b} />;
    case "timeline": return <Timeline b={b} />;
    case "list": return <List items={b.items} numbered={b.numbered} bad={b.bad} />;
    case "clock": return <Clock from={b.from} to={b.to} note={b.note} />;
    case "compare": return <Compare b={b} />;
    case "stat": return <Stat big={b.big} unit={b.unit} line={b.line} />;
    case "calendar": return <Stat big={b.big} line={b.line} calendar />;
  }
};

export const LabComp: React.FC<{ post: LabPost; total: number }> = ({ post, total }) => (
  <AbsoluteFill style={{ background: PAPER }}>
    <Grid />
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 70, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: INK }}>
        <div style={{ width: 22, height: 22, borderRadius: 11, background: ORANGE }} />THE CREDIT LAB
      </div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: INK }}>
        NO. {String(post.n).padStart(2, "0")}/{total}
      </div>
    </div>
    <div style={{ position: "absolute", left: PAD, top: 150 }}>
      <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: PAPER, background: TEAL, padding: "10px 20px", borderRadius: 10 }}>{post.tag}</span>
    </div>
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 220, fontFamily: DISPLAY, fontSize: 118, lineHeight: 1.0, color: INK, whiteSpace: "pre-line", textTransform: "uppercase" }}>
      {post.title}
    </div>
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 500, height: 560, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <BlockView b={post.block} />
    </div>
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 1090, display: "flex", gap: 20, alignItems: "flex-start" }}>
      <div style={{ width: 10, alignSelf: "stretch", background: ORANGE, borderRadius: 5 }} />
      <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 36, color: INK, lineHeight: 1.3 }}>{post.takeaway}</div>
    </div>
    <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 56, display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 30 }}>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, color: "rgba(21,34,56,0.6)", maxWidth: 640, lineHeight: 1.4 }}>{post.source}</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, whiteSpace: "nowrap" }}>@credit_architecture</div>
    </div>
  </AbsoluteFill>
);
