// usage: node scripts/render480.mjs <out.mp4> <from> <to> [concurrency]
import fs from "node:fs"; import path from "node:path";
fs.mkdirSync("/home/user/remotion-tmp", { recursive: true }); process.env.TEMP = process.env.TMP = process.env.TMPDIR = "/home/user/remotion-tmp";
const { bundle } = await import("@remotion/bundler"); const { renderMedia, selectComposition } = await import("@remotion/renderer");
const [out, from, to, conc = "4"] = process.argv.slice(2);
const browserExecutable = "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", chromiumOptions = { gl: "swangle" };
const inputProps = { post: { dpr: 0.5, ...JSON.parse(process.env.POST || "{}") } };
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRY || "src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "BridgeShort", browserExecutable, chromiumOptions, inputProps });
const t0 = Date.now();
await renderMedia({ composition, serveUrl, codec: "h264", crf: 20, outputLocation: out, scale: Number(process.env.SCALE || 0.5), frameRange: [Number(from), Number(to)],
  concurrency: Number(conc), browserExecutable, chromiumOptions, inputProps, timeoutInMilliseconds: 300000,
  onProgress: ({ renderedFrames }) => { if (renderedFrames % 30 === 0) console.log("frames", renderedFrames, ((Date.now() - t0) / 1000).toFixed(0) + "s"); } });
console.log("done", ((Date.now() - t0) / 1000).toFixed(1) + "s");
