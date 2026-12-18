import fs from "fs";
const src = fs.readFileSync("src/reels.ts", "utf8").replace(/^export type[\s\S]*?\n\n(?=const T)/m, "").replace(/export const REELS: Reel\[\]/, "const REELS").replace(/^\/\/.*$/m, "");
const REELS = eval(src + "\nREELS");
const base = "https://raw.githubusercontent.com/2cmkv64jjh-code/credit-architecture-assets/main/reels/";
const pages = "https://2cmkv64jjh-code.github.io/credit-architecture-assets/reels/";
const out = REELS.map(r => {
  const nn = String(r.n).padStart(2, "0");
  const caption = `${r.caption}\n\nSave this and follow for one blueprint a day.\n\n${r.tags}`;
  const first = r.caption.split("\n")[0];
  const prompt = `Publish ONE Instagram Reel for @credit_architecture (Instagram account id 17841459388574632) with the Windsor.ai for Social Media connector (tools named mcp__Windsor_ai_for_Social_Media__*; load them with ToolSearch query "windsor social media instagram" if they are not loaded). Gabriel approved this exact Reel on 2026-12-18 (Blueprint in 15, Reel ${r.n} of 24, scheduled for ${r.date} at 7:30 PM ET). Do not change the video or the caption.

Steps:
1. Duplicate check: get_data with connector "instagram", accounts ["17841459388574632"], fields ["date","media_caption"], date_preset "last_7dT". If any caption starts with ${JSON.stringify(first)}, this Reel is already live: do NOT post again; report "Reel ${r.n} already posted" and stop.
2. Verify the video URL below with curl -sI: it must return HTTP 200 and a content-length over 100000. If it fails, wait 2 minutes and retry, up to 5 attempts. If it still fails, do NOT post; report the failure.
3. Publish exactly once: execute_action with connector "instagram", action "create_video_post", account "17841459388574632", params {"video_url": the video URL below, "caption": the caption below exactly as written with its line breaks, "thumb_offset": 1800, "share_to_feed": true}. Instagram can take a few minutes to process a video; wait for the action's result.
4. If the call errors: wait 2 minutes and run the duplicate check from step 1 again (a Reel can go through even when the call reports an error). If it is not live and the error is about the media (format, download, content type or processing), retry once with the fallback URL below instead. Otherwise retry once with the same URL. Never post twice.
5. Report the media id or permalink, which URL worked, or the error.

Video URL: ${base}reel${nn}.mp4
Fallback URL (GitHub Pages, works only if Pages is enabled on the repo): ${pages}reel${nn}.mp4

Caption (everything between the markers, without the markers):
<<<CAPTION
${caption}
CAPTION>>>`;
  return { name: `IG Reel ${r.n} - ${first.replace(/[^\w ?'$%,.-]/g, "").trim().slice(0, 40)}`, at: `${r.date}T19:30:00[America/New_York]`, prompt, nn, caption, src: r.src };
});
fs.writeFileSync("/home/claude/reeltrig.json", JSON.stringify(out, null, 1));
console.log(out.length, out[0].name, out[23].name); console.log(out[1].prompt.slice(-700));
