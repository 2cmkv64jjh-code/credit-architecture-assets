import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame as useRawFrame, useVideoConfig } from "remotion";
import { BODY, DISPLAY, MONO } from "./fonts";
import type { Reel as ReelT, Scene } from "./reels";

export const INK = "#0B0F1A";
export const LIME = "#C6FF3D";
// accent rotates per reel
export const A = { c: LIME };
const ACC = ["#C6FF3D", "#FF6A2B", "#FFD23F", "#4FD8FF"];
const useCurrentFrame = () => useRawFrame() * 1.35; // scenes play 35% faster
export const PINK = "#FF4D8D";
export const MUTE = "#8A93A8";
export const PANEL = "#151B2B";

const C = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = { ...C, easing: Easing.bezier(0.16, 1, 0.3, 1) };

export const HOOK = 63, TAKE = 75;
export const sceneDur = (s: Scene) =>
  Math.round((s.dur ?? ({ counter: 120, bars: 170, timeline: 165, myth: 165, checklist: 160, compare: 150, grid: 175 } as const)[s.kind]) / 1.35);
export const reelDuration = (r: ReelT) => HOOK + r.scenes.reduce((a, s) => a + sceneDur(s), 0) + TAKE;

// ---------- chrome ----------
const Grid: React.FC = () => {
  const f = useRawFrame();
  return (
    <AbsoluteFill style={{
      backgroundColor: INK,
      backgroundImage: `linear-gradient(rgba(198,255,61,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(198,255,61,0.07) 2px, transparent 2px),
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)`,
      backgroundSize: "180px 180px, 180px 180px, 36px 36px, 36px 36px",
      backgroundPosition: `0px ${(f * 0.8) % 180}px, 0px ${(f * 0.8) % 180}px, 0px ${(f * 0.8) % 36}px, 0px ${(f * 0.8) % 36}px`,
    }} />
  );
};

const Chrome: React.FC<{ n: number; total: number; note?: string; noteFrom: number; noteTo: number; takeTo: number }> = ({ n, total, note, noteFrom, noteTo, takeTo }) => {
  const f = useRawFrame();
  const onLime = f < HOOK || f >= noteTo;
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 150, left: 80, right: 80, display: "flex", justifyContent: "space-between",
        fontFamily: MONO, fontSize: 28, letterSpacing: 2, whiteSpace: "nowrap", color: onLime ? INK : MUTE }}>
        <span><span style={{ color: onLime ? INK : A.c }}>■</span> CREDIT ARCHITECTURE</span>
        <span>BLUEPRINT IN 15 · {String(n).padStart(2, "0")}/{total}</span>
      </div>
      {note ? (
        <div style={{ position: "absolute", top: 1395, left: 80, right: 80, fontFamily: BODY, fontWeight: 500, fontSize: 30,
          color: MUTE, textAlign: "center", opacity: f >= noteFrom && f < noteTo ? 1 : 0 }}>{note}</div>
      ) : null}
      <div style={{ position: "absolute", top: 1470, left: 80, right: 80, height: 8, background: onLime ? "rgba(11,15,26,0.2)" : "#1E2638", borderRadius: 4 }}>
        <div style={{ height: "100%", borderRadius: 4, background: onLime ? INK : A.c,
          width: interpolate(f, [0, durationInFrames - 1], ["0%", "100%"], C) }} />
      </div>
      <div style={{ position: "absolute", top: 1500, left: 80, fontFamily: MONO, fontSize: 30, color: onLime ? INK : "white", letterSpacing: 2 }}>
        @credit_architecture
      </div>
    </AbsoluteFill>
  );
};

// ---------- hook ----------
const Hook: React.FC<{ words: string[]; chip: string }> = ({ words, chip }) => {
  const f = useRawFrame();
  const longest = Math.max(...words.map((w) => w.length));
  const size = Math.min(240, 830 / (longest * 0.455));
  // Everything is readable on frame 0; motion adds energy instead of hiding words.
  const punch = interpolate(f, [0, 9], [1.07, 1], OUT) * interpolate(f, [9, HOOK], [1, 1.04], C);
  return (
    <AbsoluteFill style={{ background: A.c }}>
      {[0, 1].map((k) => (
        <div key={k} style={{ position: "absolute", left: -500, right: -500, top: k ? 1560 : 250, height: 74,
          rotate: k ? "2deg" : "-2deg", translate: `${(k ? -1 : 1) * f * 5}px 0px`,
          background: `repeating-linear-gradient(45deg, ${INK} 0 44px, transparent 44px 88px)` }} />
      ))}
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px 60px" }}>
        <div style={{ scale: String(punch), transformOrigin: "left center" }}>
          {words.map((w, i) => {
            const hot = i === words.length - 1;
            return (
              <div key={i}><span style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: size, lineHeight: 1.12, textTransform: "uppercase", whiteSpace: "nowrap",
                color: hot ? A.c : INK, background: hot ? INK : "transparent", padding: hot ? "0 26px" : 0, marginLeft: hot ? -10 : 0, marginTop: hot ? 14 : 0,
                rotate: hot ? `${interpolate(f, [0, 10, 18], [-5, 1, -2], C)}deg` : "0deg" }}>{w}</span></div>
            );
          })}
        </div>
        <div style={{ marginTop: 60, fontFamily: BODY, fontWeight: 800, fontSize: 54, lineHeight: 1.15, color: INK,
          opacity: interpolate(f, [12, 20], [0, 1], C), translate: `${interpolate(f, [12, 24], [-50, 0], OUT)}px 0px` }}>{chip} ↓</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Title: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: MONO, fontSize: 36, letterSpacing: 5, color: A.c, marginBottom: 50,
      opacity: interpolate(f, [0, 12], [0, 1], C) }}>// {text}</div>
  );
};

// ---------- scenes ----------
const Counter: React.FC<{ s: Extract<Scene, { kind: "counter" }> }> = ({ s }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [4, 44], [0, s.value], OUT));
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 80px" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: s.suffix && s.suffix.length > 3 ? 300 : 380, lineHeight: 1, color: A.c,
        scale: String(interpolate(f, [0, 16], [0.7, 1], OUT)) }}>
        {s.prefix ?? ""}{v}<span style={{ fontSize: "0.42em", color: "white" }}>{s.suffix ?? ""}</span>
      </div>
      <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 60, color: "white", marginTop: 30, lineHeight: 1.15,
        opacity: interpolate(f, [20, 34], [0, 1], C), translate: `0px ${interpolate(f, [20, 34], [30, 0], OUT)}px` }}>{s.label}</div>
      {s.sub ? <div style={{ fontFamily: MONO, fontSize: 32, color: MUTE, marginTop: 26,
        opacity: interpolate(f, [34, 48], [0, 1], C) }}>{s.sub}</div> : null}
    </AbsoluteFill>
  );
};

const Bars: React.FC<{ s: Extract<Scene, { kind: "bars" }> }> = ({ s }) => {
  const f = useCurrentFrame();
  const max = s.max ?? Math.max(...s.items.map((i) => i.value));
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px" }}>
      <Title text={s.title} />
      {s.items.map((it, i) => {
        const t0 = 10 + i * 14;
        const w = interpolate(f, [t0, t0 + 30], [0, (it.value / max) * 100], OUT);
        return (
          <div key={i} style={{ marginBottom: 36, opacity: interpolate(f, [t0 - 6, t0], [0, 1], C) }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BODY, fontWeight: 800, fontSize: 46, color: "white", marginBottom: 12 }}>
              <span>{it.label}</span><span style={{ color: i === 0 ? A.c : "white" }}>{it.show}</span>
            </div>
            <div style={{ height: 46, background: PANEL, borderRadius: 10, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${w}%`, background: i === 0 ? A.c : "white", borderRadius: 10 }} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Timeline: React.FC<{ s: Extract<Scene, { kind: "timeline" }> }> = ({ s }) => {
  const f = useCurrentFrame();
  const gap = 260;
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px" }}>
      <Title text={s.title} />
      <div style={{ position: "relative", height: gap * (s.steps.length - 1) + 120 }}>
        <div style={{ position: "absolute", left: 28, top: 30, width: 6, background: "#2A3350",
          height: gap * (s.steps.length - 1) }} />
        <div style={{ position: "absolute", left: 28, top: 30, width: 6, background: A.c,
          height: interpolate(f, [10, 10 + 34 * (s.steps.length - 1)], [0, gap * (s.steps.length - 1)], C) }} />
        {s.steps.map((st, i) => {
          const t0 = 10 + i * 34;
          return (
            <div key={i} style={{ position: "absolute", top: i * gap, left: 0, display: "flex", alignItems: "flex-start", gap: 50 }}>
              <div style={{ width: 62, height: 62, borderRadius: 31, background: f >= t0 ? A.c : "#2A3350", flexShrink: 0,
                scale: String(interpolate(f, [t0, t0 + 10], [0.4, 1], OUT)) }} />
              <div style={{ opacity: interpolate(f, [t0, t0 + 10], [0, 1], C), translate: `${interpolate(f, [t0, t0 + 14], [40, 0], OUT)}px 0px` }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 96, lineHeight: 1, color: A.c }}>{st.t}</div>
                <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 50, color: "white", marginTop: 10, maxWidth: 780 }}>{st.text}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Myth: React.FC<{ s: Extract<Scene, { kind: "myth" }> }> = ({ s }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px" }}>
      <div style={{ position: "relative", marginTop: 60, background: PANEL, border: `4px solid ${PINK}`, borderRadius: 24, padding: "50px 50px 60px",
        opacity: interpolate(f, [0, 10], [0, 1], C), translate: `0px ${interpolate(f, [0, 16], [40, 0], OUT)}px` }}>
        <div style={{ fontFamily: MONO, fontSize: 36, letterSpacing: 6, color: PINK }}>MYTH</div>
        <div style={{ position: "relative", fontFamily: BODY, fontWeight: 800, fontSize: 62, lineHeight: 1.15, color: "white", marginTop: 20 }}>
          <span style={{ textDecoration: f >= 44 ? "line-through" : "none", textDecorationColor: PINK, textDecorationThickness: 9,
            opacity: f >= 44 ? 0.75 : 1 }}>{s.myth}</span>
        </div>
        <div style={{ position: "absolute", right: 24, top: -96, fontFamily: DISPLAY, fontSize: 104, color: INK, background: PINK,
          padding: "0 30px", borderRadius: 14, opacity: f >= 56 ? 1 : 0,
          rotate: `${interpolate(f, [56, 66], [-24, -8], OUT)}deg`, scale: String(interpolate(f, [56, 66], [1.6, 1], OUT)) }}>FALSE</div>
      </div>
      <div style={{ marginTop: 50, background: A.c, borderRadius: 24, padding: "44px 50px 54px",
        opacity: interpolate(f, [72, 84], [0, 1], C), translate: `0px ${interpolate(f, [72, 92], [60, 0], OUT)}px` }}>
        <div style={{ fontFamily: MONO, fontSize: 36, letterSpacing: 6, color: INK }}>FACT</div>
        <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: INK, marginTop: 16 }}>{s.fact}</div>
      </div>
    </AbsoluteFill>
  );
};

const Checklist: React.FC<{ s: Extract<Scene, { kind: "checklist" }> }> = ({ s }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px" }}>
      <Title text={s.title} />
      {s.items.map((it, i) => {
        const t0 = 12 + i * 30;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 40, background: PANEL, borderRadius: 22, padding: "40px 40px",
            marginBottom: 30, opacity: interpolate(f, [t0 - 8, t0], [0, 1], C), translate: `${interpolate(f, [t0 - 8, t0 + 8], [80, 0], OUT)}px 0px` }}>
            <svg width="86" height="86" viewBox="0 0 86 86" style={{ flexShrink: 0 }}>
              <rect x="4" y="4" width="78" height="78" rx="16" fill={f >= t0 + 6 ? A.c : "none"} stroke={A.c} strokeWidth="6" />
              <path d="M22 45 L37 60 L64 28" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="70" strokeDashoffset={interpolate(f, [t0 + 6, t0 + 18], [70, 0], C)} />
            </svg>
            <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 54, lineHeight: 1.12, color: "white" }}>{it}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Compare: React.FC<{ s: Extract<Scene, { kind: "compare" }> }> = ({ s }) => {
  const f = useCurrentFrame();
  const Panel = ({ p, side, hot }: { p: { head: string; big: string; sub: string }; side: number; hot: boolean }) => {
    const t0 = side === 0 ? 8 : 30;
    return (
      <div style={{ flex: 1, minWidth: 0, background: hot ? A.c : PANEL, borderRadius: 26, padding: "50px 30px 56px", textAlign: "center",
        opacity: interpolate(f, [t0, t0 + 10], [0, 1], C), translate: `${interpolate(f, [t0, t0 + 18], [side === 0 ? -120 : 120, 0], OUT)}px 0px` }}>
        <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: hot ? INK : MUTE, minHeight: 70 }}>{p.head}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: p.big.length >= 3 ? 150 : 200, lineHeight: 1.1, color: hot ? INK : "white" }}>{p.big}</div>
        <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 40, color: hot ? INK : "white", lineHeight: 1.15 }}>{p.sub}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 70px" }}>
      <Title text={s.title} />
      <div style={{ display: "flex", gap: 34, alignItems: "stretch" }}>
        <Panel p={s.left} side={0} hot={false} />
        <div style={{ alignSelf: "center", fontFamily: DISPLAY, fontSize: 70, color: A.c, opacity: interpolate(f, [22, 30], [0, 1], C) }}>VS</div>
        <Panel p={s.right} side={1} hot />
      </div>
    </AbsoluteFill>
  );
};

const GridScene: React.FC<{ s: Extract<Scene, { kind: "grid" }> }> = ({ s }) => {
  const f = useCurrentFrame();
  const two = s.items.length > 3;
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 70px" }}>
      <Title text={s.title} />
      <div style={{ display: "grid", gridTemplateColumns: two ? "1fr 1fr" : "1fr", gap: 28 }}>
        {s.items.map((it, i) => {
          const t0 = 10 + i * (two ? 14 : 24);
          return (
            <div key={i} style={{ background: PANEL, borderRadius: 22, padding: two ? "30px 30px 34px" : "34px 44px",
              display: "flex", flexDirection: two ? "column" : "row", alignItems: two ? "flex-start" : "center", gap: two ? 4 : 44,
              opacity: interpolate(f, [t0, t0 + 8], [0, 1], C), scale: String(interpolate(f, [t0, t0 + 14], [0.8, 1], OUT)) }}>
              <div style={{ fontFamily: DISPLAY, fontSize: two ? 130 : 170, lineHeight: 1, color: A.c, minWidth: two ? 0 : 200 }}>{it.big}</div>
              <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: two ? 38 : 48, color: "white", lineHeight: 1.15 }}>{it.label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{ s: Scene }> = ({ s }) => {
  switch (s.kind) {
    case "counter": return <Counter s={s} />;
    case "bars": return <Bars s={s} />;
    case "timeline": return <Timeline s={s} />;
    case "myth": return <Myth s={s} />;
    case "checklist": return <Checklist s={s} />;
    case "compare": return <Compare s={s} />;
    case "grid": return <GridScene s={s} />;
  }
};

// Quick cut between scenes.
const Fade: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useRawFrame();
  return <AbsoluteFill style={{ opacity: interpolate(f, [0, 3, dur - 4, dur], [0.4, 1, 1, 0], C) }}>{children}</AbsoluteFill>;
};

const Takeaway: React.FC<{ text: string; send: string }> = ({ text, send }) => {
  const f = useRawFrame();
  const size = text.length > 44 ? 124 : text.length > 30 ? 146 : 176;
  return (
    <AbsoluteFill style={{ background: A.c, justifyContent: "center", padding: "0 80px 40px",
      clipPath: `inset(${interpolate(f, [0, 9], [100, 0], OUT)}% 0 0 0)` }}>
      <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1.06, color: INK, textTransform: "uppercase",
        translate: `0px ${interpolate(f, [4, 16], [60, 0], OUT)}px` }}>{text}</div>
      <div style={{ marginTop: 70, background: INK, color: "white", borderRadius: 26, padding: "38px 44px", fontFamily: BODY, fontWeight: 800, fontSize: 50, lineHeight: 1.2,
        opacity: interpolate(f, [20, 28], [0, 1], C), scale: String(interpolate(f, [20, 32], [0.85, 1], OUT)) }}>
        <span style={{ color: A.c }}>SEND THIS</span> to {send}
      </div>
    </AbsoluteFill>
  );
};

export const ReelComp: React.FC<{ reel: ReelT; total: number }> = ({ reel, total }) => {
  A.c = ACC[reel.n % ACC.length];
  let t = HOOK;
  const scenes = reel.scenes.map((s) => { const from = t; const d = sceneDur(s); t += d; return { s, from, d }; });
  const scenesEnd = t;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Grid />
      {scenes.map(({ s, from, d }, i) => (
        <Sequence key={i} from={from} durationInFrames={d} name={s.kind}><Fade dur={d}><SceneView s={s} /></Fade></Sequence>
      ))}
      <Sequence durationInFrames={HOOK} name="Hook"><Hook words={reel.hook} chip={reel.chip ?? ""} /></Sequence>
      <Sequence from={scenesEnd} durationInFrames={TAKE} name="Takeaway"><Takeaway text={reel.takeaway} send={reel.send ?? ""} /></Sequence>
      <Chrome n={reel.n} total={total} note={reel.note} noteFrom={HOOK} noteTo={scenesEnd} takeTo={scenesEnd + TAKE} />
    </AbsoluteFill>
  );
};
