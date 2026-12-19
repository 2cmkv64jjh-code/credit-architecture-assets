import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
import fs from "fs";
const ids = process.argv.slice(2);
fs.mkdirSync("out/lab", { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = "/usr/bin/google-chrome";
for (const id of ids) {
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  await renderStill({ composition, serveUrl, output: `out/lab/${id.toLowerCase()}.jpg`, frame: 0, browserExecutable, imageFormat: "jpeg", jpegQuality: 92 });
}
console.log("ok");
