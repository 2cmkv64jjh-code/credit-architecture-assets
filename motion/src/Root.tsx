import { Composition } from "remotion";
import { Test } from "./Test";
import { ReelComp, reelDuration } from "./Reel";
import { REELS } from "./reels";

export const RemotionRoot = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={150} fps={30} width={1080} height={1920} />
    {REELS.map((r) => (
      <Composition key={r.n} id={`Reel${String(r.n).padStart(2, "0")}`} component={ReelComp as any}
        durationInFrames={reelDuration(r)} fps={30} width={1080} height={1920}
        defaultProps={{ reel: r, total: REELS.length }} />
    ))}
  </>
);
