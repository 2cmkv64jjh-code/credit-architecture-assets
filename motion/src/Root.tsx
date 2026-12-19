import { Composition } from "remotion";
import { Test } from "./Test";
import { ReelComp, reelDuration } from "./Reel";
import { REELS } from "./reels";
import { LabComp } from "./Lab";
import { LAB } from "./lab";

export const RemotionRoot = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={150} fps={30} width={1080} height={1920} />
    {REELS.map((r) => (
      <Composition key={r.n} id={`Reel${String(r.n).padStart(2, "0")}`} component={ReelComp as any}
        durationInFrames={reelDuration(r)} fps={30} width={1080} height={1920}
        defaultProps={{ reel: r, total: REELS.length }} />
    ))}
    {LAB.map((p) => (
      <Composition key={"lab"+p.n} id={`Lab${String(p.n).padStart(2, "0")}`} component={LabComp as any}
        durationInFrames={1} fps={30} width={1080} height={1350}
        defaultProps={{ post: p, total: LAB.length }} />
    ))}
  </>
);
