(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/videos/bridge/toon.ts
  var INK, SKIN, WHITE, MOUTH, TONGUE, SH_SKIN, SH_CLOTH, SH_FELT, rad, clamp, mul, shade, mix, rnd, rotPts, rotAbout, lerp2, curve, RIFLEMAN, OFFICER, Pen, ellPts, taper, blobPts, headBlob, thickAngle, DEF_LIGHT, FACE, halfLid, eyeKind, lidOf, eye, dmouth, mouth, faceFront, BONNET, BONNET_BRIM, hatBehind, hatOn, BUILD, footStroke, bodyFront;
  var init_toon = __esm({
    "src/videos/bridge/toon.ts"() {
      INK = "#241726";
      SKIN = "#ffe2c2";
      WHITE = "#ffffff";
      MOUTH = "#5a1e28";
      TONGUE = "#e86e78";
      SH_SKIN = [0.96, 0.86, 0.84];
      SH_CLOTH = [0.64, 0.66, 0.74];
      SH_FELT = [0.62, 0.62, 0.7];
      rad = (d) => d * Math.PI / 180;
      clamp = (x, a, b) => Math.max(a, Math.min(b, x));
      mul = (c, m) => {
        const n = parseInt(c.slice(1), 16);
        const ch = (v, k) => Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
        return `#${ch(n >> 16 & 255, m[0])}${ch(n >> 8 & 255, m[1])}${ch(n & 255, m[2])}`;
      };
      shade = (c, k) => mul(c, [k, k, k]);
      mix = (a, b, t) => {
        const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
        const ch = (s) => Math.round((A >> s & 255) * (1 - t) + (B >> s & 255) * t).toString(16).padStart(2, "0");
        return `#${ch(16)}${ch(8)}${ch(0)}`;
      };
      rnd = (seed, k) => {
        const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453;
        return x - Math.floor(x);
      };
      rotPts = (pts, a, cx, cy) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
      rotAbout = (q, a, c) => rotPts([q], a, c[0], c[1])[0];
      lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      curve = (a, k, b, n = 10) => {
        const c = [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], out = [];
        for (let i = 0; i <= n; i++) {
          const t = i / n, s = 1 - t;
          out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]);
        }
        return out;
      };
      RIFLEMAN = { jacket: "#357650", pants: "#3d4440", boots: INK, hat: "shako", belt: "#f1efe6", buttons: "#d9dde0", rifle: true };
      OFFICER = { ...RIFLEMAN, hat: "shako_tall", buttons: "#e8c45a", sash: "#c0353a", sword: true, moustache: "#4a3020", rifle: false, belt: null, build: "stout" };
      Pen = class {
        g;
        ol = 12;
        /** [angle, cx, cy] rotation about (cx, cy), optional post-translation [.., dx, dy] */
        rot = null;
        constructor(g) {
          this.g = g;
        }
        P(x, y) {
          if (!this.rot) return [x, y];
          const r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
          return [cx + (x - cx) * c - (y - cy) * s + dx, cy + (x - cx) * s + (y - cy) * c + dy];
        }
        path(pts, close) {
          const g = this.g;
          g.beginPath();
          pts.forEach((p, i) => {
            const [x, y] = this.P(p[0], p[1]);
            if (i) g.lineTo(x, y);
            else g.moveTo(x, y);
          });
          if (close) g.closePath();
        }
        /** filled shape with an ink outline; fill=null draws the outline only */
        poly(pts, fill, ol) {
          const g = this.g, w = ol ?? this.ol;
          this.path(pts, true);
          if (fill) {
            g.fillStyle = fill;
            g.fill();
          }
          if (w) {
            g.lineWidth = w;
            g.strokeStyle = INK;
            g.lineJoin = "round";
            g.stroke();
          }
        }
        ell(cx, cy, rx, ry, fill, ol, a0 = 0, a1 = 360, rot = 0) {
          this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill, ol);
        }
        /** thick round-capped limb with an ink rim (effects, rope) */
        line(pts, fill, w, ink = true) {
          const g = this.g;
          g.lineCap = "round";
          g.lineJoin = "round";
          if (ink) {
            this.path(pts, false);
            g.strokeStyle = INK;
            g.lineWidth = w + 2 * this.ol * 0.9;
            g.stroke();
          }
          this.path(pts, false);
          g.strokeStyle = fill;
          g.lineWidth = w;
          g.stroke();
        }
        stroke(pts, w, fill = INK) {
          const g = this.g;
          g.lineCap = "round";
          g.lineJoin = "round";
          this.path(pts, false);
          g.strokeStyle = fill;
          g.lineWidth = w;
          g.stroke();
        }
        arc(cx, cy, rx, ry, a0, a1, w, fill = INK) {
          const pts = [];
          for (let i = 0; i <= 24; i++) pts.push([cx + rx * Math.cos(rad(a0 + (a1 - a0) * i / 24)), cy + ry * Math.sin(rad(a0 + (a1 - a0) * i / 24))]);
          this.stroke(pts, w, fill);
        }
        dot(cx, cy, r, fill = INK) {
          const [x, y] = this.P(cx, cy);
          this.g.beginPath();
          this.g.arc(x, y, r, 0, Math.PI * 2);
          this.g.fillStyle = fill;
          this.g.fill();
        }
        /** draw with a closed shape as clip */
        clip(pts, fn) {
          const g = this.g;
          g.save();
          this.path(pts, true);
          g.clip();
          fn();
          g.restore();
        }
        /** flat fill + soft crescent on the side away from the light (light = canvas angle the light comes FROM).
         *  Radial ramp centred `shift` R toward the light: flat out to ~0.6 R on the far side, full shadow by ~0.8 R. */
        shadedFill(pts, base, shadow, light, R, shift = 0.45, r0 = 1.05, r1 = 1.25) {
          const g = this.g, n = pts.length;
          let cx = 0, cy = 0;
          for (const [x, y] of pts) {
            cx += x / n;
            cy += y / n;
          }
          const [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R);
          const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
          gr.addColorStop(0, base);
          gr.addColorStop(r0 / r1, base);
          gr.addColorStop(1, shadow);
          this.path(pts, true);
          g.fillStyle = gr;
          g.fill();
        }
        /** broad gradient across a shape along the light: lit edge = base, far edge = shadow (torsos, coats) */
        gradFill(pts, base, shadow, light, flat = 0.22) {
          const g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length;
          let cx = 0, cy = 0, lo = Infinity, hi = -Infinity;
          for (const [x, y] of pts) {
            cx += x / n;
            cy += y / n;
            const d = x * dx + y * dy;
            lo = Math.min(lo, d);
            hi = Math.max(hi, d);
          }
          const dc = cx * dx + cy * dy;
          const [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc));
          const gr = g.createLinearGradient(ax, ay, bx, by);
          gr.addColorStop(0, base);
          gr.addColorStop(flat, base);
          gr.addColorStop(1, shadow);
          this.path(pts, true);
          g.fillStyle = gr;
          g.fill();
        }
        /** thick-thin ink ring: w(θ) = w0 (1 + k cos(θ − thick)), θ from the contour centroid (canvas angles) */
        inkRing(pts, w0, thick, k = 0.45, col = INK) {
          const n = pts.length;
          let cx = 0, cy = 0;
          for (const [x, y] of pts) {
            cx += x / n;
            cy += y / n;
          }
          const out = [], inn = [];
          pts.forEach((q, i) => {
            const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
            let nx = b[1] - a[1], ny = a[0] - b[0];
            const l = Math.hypot(nx, ny) || 1;
            nx /= l;
            ny /= l;
            const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - thick));
            out.push([q[0] + nx * h, q[1] + ny * h]);
            inn.push([q[0] - nx * h, q[1] - ny * h]);
          });
          const g = this.g;
          const trace = (r) => {
            r.forEach(([x0, y0], i) => {
              const [x, y] = this.P(x0, y0);
              if (i) g.lineTo(x, y);
              else g.moveTo(x, y);
            });
            g.closePath();
          };
          g.beginPath();
          trace(out);
          trace(inn.reverse());
          g.fillStyle = col;
          g.fill("evenodd");
        }
        /** flat strap with a thin ink rim (cross belts, sash, rifle, handles) */
        band(pts, fill, w, rim, cap = "butt") {
          const g = this.g;
          g.lineCap = cap;
          g.lineJoin = "round";
          this.path(pts, false);
          g.strokeStyle = INK;
          g.lineWidth = w + 2 * rim;
          g.stroke();
          this.path(pts, false);
          g.strokeStyle = fill;
          g.lineWidth = w;
          g.stroke();
          g.lineCap = "round";
        }
      };
      ellPts = (cx, cy, rx, ry, a0 = 0, a1 = 360, rot = 0, n = 48) => {
        const r = rad(rot), pts = [];
        for (let i = 0; i <= n; i++) {
          const a = rad(a0 + (a1 - a0) * i / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
          pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
        }
        return pts;
      };
      taper = (p, a, b, wa, wb, col = INK) => {
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
        p.poly([
          [a[0] + nx * wa / 2, a[1] + ny * wa / 2],
          [b[0] + nx * wb / 2, b[1] + ny * wb / 2],
          [b[0] - nx * wb / 2, b[1] - ny * wb / 2],
          [a[0] - nx * wa / 2, a[1] - ny * wa / 2]
        ], col, 0);
        p.dot(a[0], a[1], wa / 2, col);
        p.dot(b[0], b[1], wb / 2, col);
      };
      blobPts = (cx, cy, B, n = 72) => {
        const ph = [rnd(B.seed, 11), rnd(B.seed, 12), rnd(B.seed, 13)].map((v) => v * Math.PI * 2);
        const pts = [];
        for (let i = 0; i < n; i++) {
          const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot);
          let X = Math.sign(c) * Math.abs(c) ** e;
          const Y = Math.sign(s) * Math.abs(s) ** e;
          X *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X));
          const r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2]));
          const x = B.a * X * r, y = B.b * Y * r;
          pts.push([cx + x * Math.cos(B.rot) - y * Math.sin(B.rot), cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)]);
        }
        return pts;
      };
      headBlob = (seed, a = 118, facing = 0) => ({
        a,
        b: a * (0.94 + 0.08 * (rnd(seed, 1) - 0.5)),
        nTop: 1.75 + 0.3 * (rnd(seed, 2) - 0.5),
        nBot: 2.3 + 0.3 * (rnd(seed, 3) - 0.5),
        egg: -0.12 + 0.06 * (rnd(seed, 4) - 0.5),
        asym: (0.06 + 0.04 * rnd(seed, 5)) * (facing || (rnd(seed, 6) < 0.5 ? -1 : 1)),
        rot: rad(8 * (rnd(seed, 7) - 0.5)),
        noise: 8e-3,
        seed
      });
      thickAngle = (light) => Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
      DEF_LIGHT = rad(-120);
      FACE = {
        neutral: { eye: ["lid", "lid"], brow: [0, -1], mouth: "dash" },
        stern: { eye: ["lid", "lid"], brow: [3, -2], mouth: "frown" },
        grin: { eye: ["happy", "happy"], brow: [-3, -3], mouth: "grin" },
        laugh: { eye: ["squeeze", "squeeze"], brow: [-4, -4], mouth: "laugh" },
        whistle: { eye: ["dash", "dash"], brow: [-2, -4], mouth: "o" },
        nervous: { eye: ["small", "small"], brow: [-3, 2], mouth: "wave" },
        shock: { eye: ["shock", "shock"], brow: [-7, -6], mouth: "O" },
        relief: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "smileWide" },
        relief_open: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "grin" },
        dazed: { eye: ["spiral", "spiral"], brow: [-3, 2], mouth: "wave" },
        pained: { eye: ["squeeze", "lid"], brow: [-3, 2], mouth: "teeth" },
        smile: { eye: ["dot", "dot"], brow: [0, -1], mouth: "smirk" },
        smile_closed: { eye: ["happy", "happy"], brow: [0, -1], mouth: "smile" },
        lick: { eye: ["dot", "dot"], brow: [0, -1], mouth: "lick" }
      };
      halfLid = (k) => k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k;
      eyeKind = (k, lid) => lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k;
      lidOf = (b) => b === true ? 1 : Number(b) || 0;
      eye = (p, kind, x, ey, u, side, look, skin) => {
        const lx = x + look * 3 * u, lw = 3.8 * u;
        switch (kind) {
          case "dot":
            p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0);
            break;
          case "small":
            p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0);
            break;
          case "lid":
            p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180);
            p.stroke([[x - 9 * u, ey - u], [x + 9 * u, ey - u]], lw);
            break;
          case "slit":
            p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180);
            p.stroke([[x - 9 * u, ey], [x + 9 * u, ey]], lw);
            break;
          case "happy":
            p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw);
            break;
          case "dash":
            p.stroke([[x - 8.5 * u, ey], [x + 8.5 * u, ey]], lw);
            break;
          case "squeeze":
            p.stroke([[x + 6 * u * side, ey - 5 * u], [x - 6 * u * side, ey], [x + 6 * u * side, ey + 5 * u]], lw);
            break;
          case "shock":
          case "shockHalf":
            p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u);
            p.dot(lx - side * 1.5 * u, ey + 1.5 * u, 3 * u);
            if (kind === "shockHalf") {
              p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360);
              p.stroke([[x - 11 * u, ey], [x + 11 * u, ey]], 2.6 * u);
            }
            break;
          default: {
            const s = [];
            for (let t = 1; t < 15; t++) s.push([x + Math.cos(t * 0.9) * t * 0.55 * u, ey + Math.sin(t * 0.9) * t * 0.55 * u]);
            p.stroke(s, 2.4 * u);
          }
        }
      };
      dmouth = (p, mx, y, rx, ry, u, tongue = false) => {
        p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180);
        p.clip([[mx - rx, y], [mx + rx, y], [mx + rx, y + 3 * u], [mx - rx, y + 3 * u]], () => p.ell(mx, y, rx, ry, WHITE, 0, 0, 180));
        if (tongue) p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0);
        p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
      };
      mouth = (p, kind, mx, my, u, k = 1) => {
        const mw = 4 * u;
        switch (kind) {
          case "dash":
            p.stroke([[mx - 5.5 * u * k, my], [mx + 5.5 * u * k, my - 0.8 * u]], mw);
            break;
          case "frown":
            p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw);
            break;
          case "smirk":
            p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw);
            break;
          case "smile":
            p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
            break;
          case "smileWide":
            p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw);
            break;
          case "grin":
            dmouth(p, mx, my - u, 12 * u * k, 8 * u, u);
            break;
          case "laugh":
            dmouth(p, mx, my, 16 * u * k, 11 * u, u, true);
            break;
          case "o":
            p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u);
            break;
          case "O":
            p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u);
            break;
          case "wave": {
            const s = [];
            for (let i = 0; i <= 12; i++) s.push([mx - 9 * u * k + i * 1.5 * u * k, my + 1.5 * u * Math.sin(i * 1.3)]);
            p.stroke(s, 3 * u);
            break;
          }
          case "teeth":
            p.poly([[mx - 12 * u * k, my - 4 * u], [mx + 12 * u * k, my - 4 * u], [mx + 11 * u * k, my + 4 * u], [mx - 11 * u * k, my + 4 * u]], WHITE, 3 * u);
            for (const j of [-1, 0, 1]) p.stroke([[mx + j * 6 * u * k, my - 4 * u], [mx + j * 6 * u * k, my + 4 * u]], 1.5 * u);
            break;
          case "lick":
            p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
            p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u);
            break;
        }
      };
      faceFront = (p, cx, cy, W, expr, facing, look, lid, brim, skin, moustache, stout = false) => {
        const u = W / 100, F = FACE[expr], fx = cx + 7 * u * facing;
        const ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
        for (const side of [-1, 1]) {
          const x = fx + side * ex;
          const kind = eyeKind(F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
          eye(p, kind, x, ey, u, side, look, skin);
          const [dI, dO] = F.brow, by = ey - (brim ? 17 : 20) * u;
          if (kind === "shock" || kind === "shockHalf") p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
          else taper(p, [x - side * 8.5 * u, by + dI * u], [x + side * 8.5 * u, by + dO * u], 5 * u, 2.5 * u);
        }
        const mx = cx + 8 * u * facing, my = cy + 20 * u;
        mouth(p, F.mouth, mx, my, u);
        if (moustache) for (const s of [-1, 1])
          taper(p, [mx + s * 1.5 * u, cy + 12.5 * u], [mx + s * (stout ? 19 : 15) * u, cy + (stout ? 10.5 : 15) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
        if (expr === "nervous") p.ell(cx + 40 * u * (facing || 1), cy - 22 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
      };
      BONNET = "#e9cf8f";
      BONNET_BRIM = "#d6b46a";
      hatBehind = (p, o, H, cx, hc, light, thick, ow, side) => {
        if (o.hat !== "bonnet") return;
        const bb = blobPts(cx - (side ? 12 : 0) * (H.a / 50), hc - 0.07 * 2 * H.b, { ...H, a: H.a * 1.17, b: H.b * 1.13, asym: 0, egg: 0.04, seed: H.seed + 3 });
        p.shadedFill(bb, BONNET, mul(BONNET, SH_CLOTH), light, H.a * 1.17);
        p.inkRing(bb, ow * 0.85, thick);
      };
      hatOn = (p, o, hp, H, cx, hc, light, seed, facing, side) => {
        const W = 2 * H.a, HH = 2 * H.b, u = W / 100, crown = hc - H.b, ow = 0.85 * 5 * u;
        const a = H.rot + rad(4 * (rnd(seed, 20) - 0.5));
        const R = (pts) => rotPts(pts, a, cx, hc);
        const sag = (yb, wb) => {
          const base = [];
          for (let i = 0; i <= 12; i++) {
            const t = i / 12;
            base.push([cx + wb * (2 * t - 1), yb + 3 * u * (1 - (2 * t - 1) ** 2)]);
          }
          return base;
        };
        if (o.hat === "shako" || o.hat === "shako_tall") {
          const tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u;
          const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
          p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4);
          if (tall) p.clip(body, () => p.band(R([[cx - wt - 5 * u, yb - ht + 0.07 * HH], [cx + wt + 5 * u, yb - ht + 0.07 * HH]]), "#e8c45a", 0.06 * HH, 1.5 * u));
          p.poly(body, null, ow);
          const deg = a * 180 / Math.PI;
          if (side) {
            p.poly(R([[cx + 36 * u, yb - 1 * u], [cx + 60 * u, yb + 8 * u], [cx + 34 * u, yb + 6 * u]]), "#16171b", 2.5 * u);
            const [tx, ty] = R([[cx + 24 * u, yb - ht - 6 * u]])[0];
            p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
          } else {
            const [px, py] = R([[cx + 3 * u * facing, yb + 3 * u]])[0];
            p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg);
            const [bx, by] = R([[cx, yb - 0.45 * ht]])[0];
            p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg);
            p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
            const [tx, ty] = R([[cx, yb - ht - 6 * u]])[0];
            p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
          }
        } else if (o.hat === "cap" || o.hat === "hair") {
          const cut = crown + (o.hat === "cap" ? 0.3 : 0.42) * HH;
          const keep = (x, y) => y < cut || side && o.hat === "hair" && x < cx - 6 * u && y < hc + 0.42 * H.b;
          const n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i) => keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
          const arc = [...hp.slice(startIdx), ...hp.slice(0, startIdx)].filter(([x, y]) => keep(x, y)).map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03]);
          if (arc.length < 3) return;
          if (o.hat === "hair") {
            const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
            for (let i = 1; i < 6; i++) arc.push([x0 + (x1 - x0) * i / 6, y0 + (y1 - y0) * i / 6 + (i % 2 ? 4 * u : 0)]);
          }
          const col = o.hat === "cap" ? o.cap : o.hair;
          p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35);
          p.poly(arc, null, ow);
          if (o.hat === "hair") {
            const s = side ? -1 : facing || 1;
            p.stroke([[cx + s * 10 * u, cut - 30 * u], [cx + s * 2 * u, cut - 12 * u]], 1.2 * u);
          }
          if (o.hat === "cap") {
            const deg = a * 180 / Math.PI;
            if (side) p.poly(R([[cx + 40 * u, cut - 2 * u], [cx + 74 * u, cut + 4 * u], [cx + 40 * u, cut + 6 * u]]), shade(col, 0.8), ow);
            else {
              const s = facing || (rnd(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([[cx + s * 4 * u, cut + 1.5 * u]])[0];
              p.ell(px, py, 32 * u, 0.06 * HH, shade(col, 0.8), ow, 0, 180, deg);
            }
          }
        } else if (o.hat === "tophat") {
          const yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W, wt = 0.33 * W, col = "#2e2a36";
          const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
          p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
          p.clip(body, () => p.band(R([[cx - wt - 4 * u, yb - 0.13 * HH], [cx + wt + 4 * u, yb - 0.13 * HH]]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u));
          p.poly(body, null, ow);
          const [bx, by] = R([[cx, yb + 1 * u]])[0];
          p.ell(bx, by, 0.45 * W, 0.05 * HH, "#1d1b22", ow, 0, 360, a * 180 / Math.PI);
        } else if (o.hat === "bonnet") {
          const [bx, by] = R([[cx + (side ? 6 * u : 0), crown + 0.16 * HH]])[0];
          p.arc(bx, by, 0.5 * W, 0.2 * HH, 200, 340, 7 * u, BONNET_BRIM);
          p.arc(bx, by, 0.5 * W + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
          const cy = hc + H.b * 0.98;
          p.stroke([[cx - 14 * u, cy - 4 * u], [cx, cy + 2 * u], [cx + 14 * u, cy - 4 * u]], 2 * u, BONNET_BRIM);
        }
      };
      BUILD = {
        adult: { a: 118, torso: 1.1, legs: 1.4, tw: 0.8 },
        stout: { a: 118, torso: 1.15, legs: 1.32, tw: 0.92 },
        kid: { a: 112, torso: 0.85, legs: 1, tw: 0.72 },
        muscle: { a: 112, torso: 1.25, legs: 1.35, tw: 1.32 }
      };
      footStroke = (p, a, b, w, col) => {
        if (col !== INK) p.stroke([a, b], w + 3, INK);
        p.stroke([a, b], w, col);
      };
      bodyFront = (p, o, opts) => {
        const {
          phase = 0,
          expr = "neutral",
          mode = "march",
          look = 0,
          blink = false,
          lift = 60,
          prop = null,
          tilt = 0,
          headTilt = 0,
          wave,
          light = DEF_LIGHT,
          facing = 0,
          seed = 1
        } = opts;
        const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
        const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
        const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
        const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
        const torsoBot = mode === "sit" ? sole - 0.2 * HH : sole - Bd.legs * HH + bob;
        const chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hipY = torsoBot - 0.12 * HH;
        const thick = thickAngle(light), ow = 5 * u;
        const legCol = mix(o.pants, INK, 0.55), armCol = mix(o.jacket, INK, 0.5), footCol = o.boots;
        const MUS = o.build === "muscle";
        const legW = (MUS ? 15 : 5.8) * u, footW = (MUS ? 9 : 7.5) * u;
        p.rot = null;
        if (mode === "sit") {
          for (const side of [-1, 1]) {
            const h = [300 + side * 15 * u, hipY], k = [300 + side * 36 * u, hipY + 0.2 * HH], f = [300 + side * 44 * u, sole - 8 * u];
            p.stroke(curve(h, k, f), legW, legCol);
            footStroke(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 12 * u, f[1] - 5 * u], footW, footCol);
          }
        } else if (mode === "fall") {
          const legs = [
            [[300 - 15 * u, hipY], [300 - 46 * u, hipY + 0.5 * HH], [300 - 70 * u, hipY + 0.72 * HH]],
            [[300 + 15 * u, hipY], [300 + 50 * u, hipY + 0.45 * HH], [300 + 76 * u, hipY + 0.22 * HH]]
          ];
          legs.forEach(([h, k, f], i) => {
            p.stroke(curve(h, k, f), legW, legCol);
            footStroke(p, f, [f[0] + (i ? 14 : -14) * u, f[1] + (i ? -6 : 4) * u], footW, footCol);
          });
        } else if (o.dress) {
          for (const side of [-1, 1]) {
            const fx = 300 + side * 12 * u, fy = sole - 4 * u;
            p.stroke([[fx, sole - 0.4 * HH], [fx + side * u, fy]], legW, legCol);
            footStroke(p, [fx - side * 3 * u, fy], [fx + side * 12 * u, fy + u], footW, footCol);
          }
        } else {
          const L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * 0.55 : 0;
          for (const [side, ph] of [[-1, 0], [1, 0.5]]) {
            const up = Math.max(0, Math.sin(two * (phase + ph))) * L;
            const hx = 300 + side * (MUS ? 20 : 15) * u, fx = 300 + side * (MUS ? 28 : 22) * u, fy = sole - 4 * u - up;
            const k = [(hx + fx) / 2 + side * (1.5 * u + up * 0.16), (hipY + fy) / 2 - up * 0.08];
            p.stroke(curve([hx, hipY], k, [fx, fy]), legW, legCol);
            if (MUS) {
              const tx = hx + (k[0] - hx) * 0.55, ty = hipY + (k[1] - hipY) * 0.55;
              p.ell(tx, ty, 13 * u, 0.3 * HH, legCol, 2.6 * u, 0, 360, Math.atan2(k[0] - hx, k[1] - hipY) * -180 / Math.PI);
              const cx2 = k[0] + (fx - k[0]) * 0.35, cy2 = k[1] + (fy - k[1]) * 0.35;
              p.ell(cx2, cy2, 10 * u, 0.2 * HH, legCol, 2.4 * u);
            }
            footStroke(p, [fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u], footW, footCol);
          }
        }
        const sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1 * Math.sin(two * phase) : 0;
        const A = tilt + sway;
        p.rot = A ? [rad(A), 300, hipY] : null;
        const dress = !!o.dress && mode !== "sit" && mode !== "fall";
        const T = {
          a: Bd.tw / 2 * W / 1.06,
          b: 0.5 * (torsoBot - (chin - 0.25 * HH)),
          nTop: MUS ? 3.2 : 2.2,
          nBot: MUS ? 2 : 2.6,
          egg: MUS ? -0.42 : o.build === "stout" ? 0.17 : 0.12,
          asym: 0.04 * facing,
          rot: 0,
          noise: 6e-3,
          seed: seed + 7
        };
        const tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b;
        const vTorso = () => {
          const top = chin - 0.06 * HH, A2 = T.a;
          const half = [
            [0, top],
            [0.55 * A2, top + 0.01 * HH],
            [0.92 * A2, top + 0.08 * HH],
            [1.02 * A2, top + 0.22 * HH],
            [0.95 * A2, top + 0.42 * HH],
            [0.72 * A2, top + 0.7 * HH],
            [0.56 * A2, torsoBot - 0.12 * HH],
            [0.6 * A2, torsoBot + 0.02 * HH],
            [0, torsoBot + 0.05 * HH]
          ];
          const R2 = half.map(([x, y]) => [tcx + x, y]), L2 = half.slice(1, -1).reverse().map(([x, y]) => [tcx - x, y]);
          const loop = [...R2, ...L2];
          const out = [];
          for (let i = 0; i < loop.length; i++) {
            const a = loop[i], b = loop[(i + 1) % loop.length], m = loop[(i + 2) % loop.length];
            for (let k = 0; k < 6; k++) {
              const t2 = k / 6;
              out.push([a[0] + (b[0] - a[0]) * t2 * 1, a[1] + (b[1] - a[1]) * t2]);
            }
            void m;
          }
          let pts = out;
          for (let it = 0; it < 3; it++) {
            const n = [];
            for (let i = 0; i < pts.length; i++) {
              const a = pts[i], b = pts[(i + 1) % pts.length];
              n.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
            }
            pts = n;
          }
          return pts;
        };
        const tp = MUS ? vTorso() : blobPts(tcx, tcy, T);
        const sh = (side) => [tcx + side * (MUS ? 0.95 : 0.85) * T.a, chin + (MUS ? 0.1 : 0.12) * HH];
        const hang = (side, fwd) => {
          const S = sh(side), ex = tcx + side * ((MUS ? 1.22 : 1.12) * T.a + 4 * u);
          const hx = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
          return [S, [ex, S[1] + 0.48 * HH], [hx, chin + 1.04 * HH - Math.abs(fwd) * 9 * u]];
        };
        const sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0;
        const R0 = [300 + 47 * u, torsoBot + 0.12 * HH], R1 = [300 + 64 * u, crown - 0.32 * HH];
        const rifle = !!o.rifle && (mode === "march" || mode === "stand" || mode === "stroll");
        const arms = [];
        if (mode === "sit") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.1 * T.a + 6 * u), sh(side)[1] + 0.4 * HH], [tcx + side * (1.2 * T.a + 10 * u), torsoBot + 0.04 * HH]], front: false });
        else if (mode === "fall") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.15 * T.a + 12 * u), sh(side)[1] - 0.25 * HH], [tcx + side * (1.3 * T.a + 24 * u), sh(side)[1] - 0.68 * HH]], front: false });
        else {
          arms.push({ pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw), front: false });
          if (rifle) {
            const G = lerp2(R0, R1, 0.1);
            arms.push({ pts: [sh(1), [tcx + 1.12 * T.a + 5 * u, sh(1)[1] + 0.45 * HH], G], front: false });
          } else if (wave !== void 0) {
            const S = sh(1);
            arms.push({ pts: [S, [tcx + 1.1 * T.a + 10 * u + 3 * u * wave, S[1] - 0.22 * HH], [tcx + 1.18 * T.a + 16 * u + 12 * u * wave, S[1] - 0.6 * HH]], front: false });
          } else if (prop === "icecream") {
            const S = sh(1);
            arms.push({ pts: [S, [tcx + 1.05 * T.a + 4 * u, S[1] + 0.45 * HH], [tcx + 0.5 * T.a, S[1] + 0.4 * HH]], front: true });
          } else if (Array.isArray(prop)) {
            const S = sh(1), k = clamp(prop[1], 0, 1);
            const E = lerp2([tcx + 1.1 * T.a + 10 * u, S[1] - 0.15 * HH], [tcx + 1.2 * T.a + 10 * u, S[1] + 0.3 * HH], k);
            const Hd = lerp2([tcx + 1.15 * T.a + 14 * u, S[1] - 0.55 * HH], [tcx + 1.45 * T.a + 22 * u, S[1] + 0.35 * HH], k);
            arms.push({ pts: [S, E, Hd], front: true });
          } else arms.push({ pts: hang(1, sw), front: false });
        }
        const aCol = o.sleeveless || o.bare ? skin : armCol;
        const drawArm = (a) => {
          if (!MUS) {
            p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, aCol);
            p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u);
            return;
          }
          const [S, E, Hd] = a.pts, mid = [(S[0] + E[0]) / 2, (S[1] + E[1]) / 2];
          const ang = Math.atan2(E[1] - S[1], E[0] - S[0]) * 180 / Math.PI;
          const aSh = mul(aCol, SH_SKIN);
          p.stroke(curve(S, E, Hd), 14 * u, aCol);
          p.ell(mid[0], mid[1], 0.62 * Math.hypot(E[0] - S[0], E[1] - S[1]), 12.5 * u, aCol, 2.6 * u, 0, 360, ang);
          const fm = [E[0] * 0.6 + Hd[0] * 0.4, E[1] * 0.6 + Hd[1] * 0.4];
          p.ell(fm[0], fm[1], 0.5 * Math.hypot(Hd[0] - E[0], Hd[1] - E[1]), 9.5 * u, aCol, 2.4 * u, 0, 360, Math.atan2(Hd[1] - E[1], Hd[0] - E[0]) * 180 / Math.PI);
          p.arc(mid[0], mid[1] + 2 * u, 0.35 * Math.hypot(E[0] - S[0], E[1] - S[1]), 4 * u, ang + 200, ang + 300, 1.6 * u, aSh);
          p.ell(S[0], S[1] + 3 * u, 16 * u, 14 * u, aCol, 2.6 * u);
          p.dot(Hd[0], Hd[1], 10 * u);
        };
        if (rifle) {
          p.band([R0, R1], "#7a4b2a", 5 * u, 1.5 * u, "round");
          p.band([lerp2(R0, R1, 0.6), R1], "#8d949c", 2.4 * u, 1.2 * u, "round");
        }
        if (o.sword && mode !== "sit") {
          const s0 = [tcx - 0.75 * T.a, torsoBot - 0.2 * HH];
          p.band([s0, [s0[0] - Math.sin(rad(25)) * 0.8 * HH, s0[1] + Math.cos(rad(25)) * 0.8 * HH]], "#c9ccd2", 3 * u, 1.2 * u, "round");
        }
        for (const a of arms) if (!a.front && !MUS) drawArm(a);
        if (dress) {
          const D = { a: 0.5 * W * 0.98, b: 0.5 * (sole - 0.35 * HH - (chin - 0.2 * HH)), nTop: 2, nBot: 3, egg: 0.35, asym: 0.03 * facing, rot: 0, noise: 6e-3, seed: seed + 9 };
          const dp = blobPts(300, sole - 0.35 * HH - D.b, D);
          p.gradFill(dp, o.dress, mul(o.dress, SH_CLOTH), light);
          p.inkRing(dp, ow, thick);
          const Sw = { a: 0.37 * W, b: 0.3 * HH, nTop: 2.2, nBot: 2.4, egg: 0.1, asym: 0, rot: 0, noise: 6e-3, seed: seed + 8 };
          const sp = blobPts(300, chin + 0.12 * HH, Sw);
          p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light);
          p.inkRing(sp, ow * 0.9, thick);
        } else {
          p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
          p.clip(tp, () => {
            if (o.belt) {
              for (const s of [-1, 1]) p.band([[tcx - s * 0.75 * T.a, chin - 0.05 * HH], [tcx + s * 0.8 * T.a, torsoBot - 0.1 * HH]], o.belt, 5.5 * u, 1.8 * u);
              const xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
              p.poly([[xc - 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc + 3.5 * u], [xc - 3.5 * u, yc + 3.5 * u]], "#d9dde0", 1.5 * u);
            }
            if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
            for (let i = 0; i < (MUS ? 0 : 4); i++) {
              const y = chin + 0.12 * HH + i * 0.2 * HH;
              if (o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH) continue;
              p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK);
              p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
            }
          });
          if (o.sash) {
            const s = facing || 1;
            p.poly([[tcx + s * 0.55 * T.a, torsoBot - 0.3 * HH], [tcx + s * 0.75 * T.a, torsoBot + 0.05 * HH], [tcx + s * 0.45 * T.a, torsoBot + 0.02 * HH]], o.sash, 1.6 * u);
          }
          if (MUS) {
            const base = o.bare ? skin : o.jacket, line = mul(base, [0.62, 0.6, 0.66]);
            p.clip(tp, () => {
              const py = chin + 0.36 * HH;
              for (const sd of [-1, 1]) p.arc(tcx + sd * 0.36 * T.a, py - 0.1 * HH, 0.36 * T.a, 0.16 * HH, sd < 0 ? 20 : 20, sd < 0 ? 160 : 160, 2.2 * u, line);
              p.stroke([[tcx, chin + 0.18 * HH], [tcx, py + 0.05 * HH]], 1.8 * u, line);
              if (o.bare) for (let r = 0; r < 3; r++) {
                const y = py + 0.16 * HH + r * 0.14 * HH;
                for (const sd of [-1, 1]) p.ell(tcx + sd * 0.12 * T.a, y, 0.1 * T.a, 0.055 * HH, mul(base, [1.06, 1.05, 1.03]), 0), p.arc(tcx + sd * 0.12 * T.a, y, 0.1 * T.a, 0.055 * HH, 10, 170, 1.8 * u, line);
              }
              p.stroke([[tcx - 0.42 * T.a, torsoBot - 0.18 * HH], [tcx, torsoBot - 0.05 * HH], [tcx + 0.42 * T.a, torsoBot - 0.18 * HH]], 1.8 * u, line);
            });
          }
          p.inkRing(tp, ow, thick);
          if (MUS) {
            const ny = chin - 0.06 * HH;
            const neck = [
              [300 - 0.2 * W, ny - 0.12 * HH],
              [300 + 0.2 * W, ny - 0.12 * HH],
              [300 + 0.24 * W, ny + 0.02 * HH],
              [tcx + 0.62 * T.a, ny + 0.06 * HH],
              [tcx + 0.5 * T.a, ny + 0.12 * HH],
              [tcx - 0.5 * T.a, ny + 0.12 * HH],
              [tcx - 0.62 * T.a, ny + 0.06 * HH],
              [300 - 0.24 * W, ny + 0.02 * HH]
            ];
            p.poly(neck, skin, 2.6 * u);
            if (!o.bare) p.ell(tcx, ny + 0.1 * HH, 0.42 * T.a, 0.06 * HH, o.jacket, 0, 0, 180);
          }
        }
        if (MUS) {
          for (const a of arms) if (!a.front) drawArm(a);
        }
        for (const a of arms) if (a.front) {
          drawArm(a);
          const [hx, hy] = a.pts[2];
          if (prop === "icecream") {
            p.poly([[hx - 8 * u, hy - 12 * u], [hx + 8 * u, hy - 12 * u], [hx, hy + 7 * u]], "#e0a35a", 1.8 * u);
            p.ell(hx, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u);
            p.dot(hx, hy, 5.5 * u);
          } else if (Array.isArray(prop)) {
            const ang = rad(-70 + 105 * clamp(prop[1], 0, 1));
            const Rh = (pts) => rotPts(pts, ang, hx, hy);
            p.band(Rh([[hx, hy + 12 * u], [hx, hy - 44 * u]]), "#8a5a34", 5 * u, 1.5 * u, "round");
            p.poly(Rh([[hx - 12 * u, hy - 58 * u], [hx + 20 * u, hy - 58 * u], [hx + 20 * u, hy - 42 * u], [hx - 12 * u, hy - 42 * u]]), "#7d848c", 2.2 * u);
            p.dot(hx, hy, 5.5 * u);
          }
        }
        if (prop === "shako") {
          const [hx, hy] = arms[0].pts[2];
          p.poly([[hx - 14 * u, hy + 3 * u], [hx + 14 * u, hy + 3 * u], [hx + 16 * u, hy + 30 * u], [hx - 16 * u, hy + 30 * u]], "#3a3d47", 2.2 * u);
          p.ell(hx, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u);
          p.dot(hx, hy, 5.5 * u);
        }
        const Ah = A + headTilt, [cpx, cpy] = rotAbout([300, chin], rad(A), [300, hipY]);
        p.rot = Ah ? [rad(Ah), 300, chin, cpx - 300, cpy - chin] : null;
        hatBehind(p, o, H, 300, hc, light, thick, ow, false);
        const hp = blobPts(300, hc, H);
        p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
        p.inkRing(hp, ow, thick);
        hatOn(p, o, hp, H, 300, hc, light, seed, facing, false);
        const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
        faceFront(p, 300, hc, W, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout");
        p.rot = null;
      };
    }
  });

  // scripts/charlab/entry.ts
  var require_entry = __commonJS({
    "scripts/charlab/entry.ts"() {
      init_toon();
      var TAI = { jacket: "#1f3a7a", pants: "#3e4047", boots: "#2a2b30", skin: "#c99067", hat: "hair", hair: "#141418", build: "muscle", sleeveless: true };
      var BARE = { ...TAI, bare: true, jacket: "#c99067" };
      var BRICK = { jacket: "#e8782a", pants: "#26304d", boots: "#2a2b30", skin: "#f5c9a0", hat: null, build: "muscle", sleeveless: true, moustache: "#b8471c" };
      var NORMAL = { jacket: "#1f3a7a", pants: "#3e4047", boots: "#2a2b30", skin: "#c99067", hat: "hair", hair: "#141418" };
      var list = [[NORMAL, { mode: "stand", expr: "neutral" }], [TAI, { mode: "stand", expr: "stern" }], [BARE, { mode: "stroll", phase: 0.2, expr: "grin" }], [BRICK, { mode: "stand", expr: "laugh", wave: 1 }]];
      var c = document.createElement("canvas");
      c.width = 2400;
      c.height = 1e3;
      document.body.appendChild(c);
      var g = c.getContext("2d");
      g.fillStyle = "#9fd3e8";
      g.fillRect(0, 0, 2400, 1e3);
      list.forEach(([o, opt], i) => {
        g.save();
        g.translate(i * 600, 0);
        bodyFront(new Pen(g), o, { light: -2.2, seed: 3 + i, ...opt });
        g.restore();
      });
      window.DONE = true;
    }
  });
  require_entry();
})();
