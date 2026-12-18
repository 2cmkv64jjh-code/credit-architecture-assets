import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "path"; import fs from "fs";
const ids = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = "/usr/bin/google-chrome";
for (const id of ids) {
  const out = `out/reels/${id}.mp4`;
  if (fs.existsSync(out)) continue;
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  const t = Date.now();
  await renderMedia({ composition, serveUrl, codec: "h264", outputLocation: out + ".tmp.mp4", browserExecutable,
    concurrency: 2, imageFormat: "jpeg", jpegQuality: 90, crf: 20, pixelFormat: "yuv420p", logLevel: "error" });
  fs.renameSync(out + ".tmp.mp4", out);
  console.log(id, ((Date.now() - t) / 1000).toFixed(0) + "s");
}
console.log("DONE");
