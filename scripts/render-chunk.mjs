// CI chunk renderer: node scripts/render-chunk.mjs <index> <count> <out.mp4>
// env: COMP (default BridgeShort540), FRAMES (default all), POST (JSON post toggles)
import path from "node:path";
const { bundle } = await import("@remotion/bundler");
const { renderMedia, selectComposition, ensureBrowser } = await import("@remotion/renderer");
const [idx, count, out] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4]];
const chromiumOptions = { gl: "swangle" };
const inputProps = { post: JSON.parse(process.env.POST || '{"msaa":0,"noshadow":true,"bloom":false}') };
await ensureBrowser();
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "BridgeShort540", chromiumOptions, inputProps });
const total = Math.min(Number(process.env.FRAMES || composition.durationInFrames), composition.durationInFrames);
const per = Math.ceil(total / count), from = idx * per, to = Math.min(total, from + per) - 1;
if (from > to) { console.log("nothing to render"); process.exit(0); }
console.log(`chunk ${idx}/${count}: frames ${from}-${to}`);
const t0 = Date.now();
await renderMedia({ composition, serveUrl, codec: "h264", crf: 18, outputLocation: out, frameRange: [from, to], concurrency: 1,
  chromiumOptions, inputProps, timeoutInMilliseconds: 300000, muted: true,
  onProgress: ({ renderedFrames }) => { if (renderedFrames % 15 === 0) console.log("frames", renderedFrames, ((Date.now() - t0) / 1000).toFixed(0) + "s"); } });
console.log("done", ((Date.now() - t0) / 1000).toFixed(1) + "s");
