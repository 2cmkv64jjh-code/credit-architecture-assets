# ca-motion — animated social content for @credit_architecture

Animation toolkit (GitHub): remotion-dev/skills, motiondivision/motion, airbnb/lottie-web, juliangarnier/anime, motion-canvas/motion-canvas, ManimCommunity/manim, jonobr1/two.js, konvajs/konva, CreateJS/TweenJS, lume/lume, mattdesl/gifenc, jeremyckahn/shifty, franciscop/ola, flohoeller/affectui, blender/blender. Use Remotion for vertical 9:16 videos, Manim for chart/math explainers. Export 1080x1920 MP4 for TikTok/Reels, 1080x1350 for IG feed, 1920x1080 or 1080x1080 for X.

## Project notes
- Remotion skills are installed in `.claude/skills/` (from `npx remotion skills add`). Read `remotion-best-practices` before writing compositions.
- Compositions live in `src/`; entry is `src/index.ts`.
- Render: `npx remotion render src/index.ts <CompositionId> out/<name>.mp4`
- Manim scenes live in `manim/`; render with `manim -qh --resolution 1080,1920 manim/<file>.py <Scene>`.
- Brand: series "Credit Architecture — one blueprint a day". Every claim on screen must be fact-checked against an official source (CFPB, FTC, myFICO, Experian) before it ships.
