import fs from "node:fs"; import path from "node:path";
process.env.TEMP = process.env.TMP = process.env.TMPDIR = "/home/user/remotion-tmp";
const { bundle } = await import("@remotion/bundler"); const { renderStill, selectComposition } = await import("@remotion/renderer");
const browserExecutable = "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", chromiumOptions = { gl: "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const variants = JSON.parse(process.argv[2]); const frame = Number(process.argv[3] || 300);
for (const [name, post] of Object.entries(variants)) {
  const inputProps = { post: { dpr: 0.5, ...post } };
  const composition = await selectComposition({ serveUrl, id: process.env.COMP || "BridgeShort", browserExecutable, chromiumOptions, inputProps });
  for (const f of [frame, frame + 1]) { const t = Date.now();
    await renderStill({ composition, serveUrl, frame: f, output: `/home/user/remotion-tmp/ts_${name}_${f}.jpg`, imageFormat: "jpeg", scale: Number(process.env.SCALE || 0.5), browserExecutable, chromiumOptions, inputProps, timeoutInMilliseconds: 600000 });
    console.log(name, f, ((Date.now() - t) / 1000).toFixed(1) + "s"); }
}
