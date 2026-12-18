import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY, MONO } from "./fonts";

const ease = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: Easing.bezier(0.16, 1, 0.3, 1) };

export const Test = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const score = Math.round(interpolate(frame, [0.6 * fps, 3.4 * fps], [580, 742], ease));
  return (
    <AbsoluteFill style={{ background: "#0B0F1A", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: MONO, color: "#C6FF3D", fontSize: 44, letterSpacing: 6,
        opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], ease) }}>REMOTION TEST · 1080×1920</div>
      <div style={{ fontFamily: DISPLAY, color: "white", fontSize: 360, lineHeight: 1,
        scale: interpolate(frame, [0, 0.8 * fps], [0.6, 1], { ...ease, output: "perceptual-scale" } as any) }}>{score}</div>
      <div style={{ width: 760, height: 24, borderRadius: 12, background: "#1E2638", marginTop: 40, overflow: "hidden" }}>
        <div style={{ height: "100%", background: "#C6FF3D",
          width: interpolate(frame, [0.6 * fps, 3.4 * fps], ["10%", "78%"], ease) }} />
      </div>
      <div style={{ fontFamily: DISPLAY, color: "#C6FF3D", fontSize: 110, marginTop: 60,
        opacity: interpolate(frame, [3.6 * fps, 4.2 * fps], [0, 1], ease),
        translate: interpolate(frame, [3.6 * fps, 4.2 * fps], ["0px 60px", "0px 0px"], ease) }}>IT WORKS.</div>
    </AbsoluteFill>
  );
};
