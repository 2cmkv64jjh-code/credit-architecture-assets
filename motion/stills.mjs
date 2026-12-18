import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const shots = JSON.parse(process.argv[2]); // [[id, frame, out]]
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = "/usr/bin/google-chrome";
for (const [id, frame, out] of shots) {
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  await renderStill({ composition, serveUrl, output: out, frame, browserExecutable, imageFormat: "jpeg", jpegQuality: 80, scale: 0.4 });
}
console.log("ok");
