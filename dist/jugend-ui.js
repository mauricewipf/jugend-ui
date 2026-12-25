(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  function __accessProp(key) {
    return this[key];
  }
  var __toCommonJS = (from) => {
    var entry = (__moduleCache ??= new WeakMap).get(from), desc;
    if (entry)
      return entry;
    entry = __defProp({}, "__esModule", { value: true });
    if (from && typeof from === "object" || typeof from === "function") {
      for (var key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(entry, key))
          __defProp(entry, key, {
            get: __accessProp.bind(from, key),
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
    }
    __moduleCache.set(from, entry);
    return entry;
  };
  var __moduleCache;
  var __returnValue = (v) => v;
  function __exportSetter(name, newValue) {
    this[name] = __returnValue.bind(null, newValue);
  }
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, {
        get: all[name],
        enumerable: true,
        configurable: true,
        set: __exportSetter.bind(all, name)
      });
  };

  // standalone/jugend-ui.ts
  var exports_jugend_ui = {};
  __export(exports_jugend_ui, {
    JugendUI: () => JugendUI
  });

  // lib/jugend-frame/geometry.ts
  var f = (n) => Number(n.toFixed(2));
  function isCompactScale(scale) {
    return scale === "button" || scale === "badge";
  }
  function computeFlags(opts) {
    const { width, height, scale, forceTopCrest, forceSideFlourish } = opts;
    if (isCompactScale(scale)) {
      return {
        hasTopCrest: false,
        hasSideFlourish: false,
        hasBottomCrest: false
      };
    }
    const hasTopCrest = forceTopCrest !== undefined ? forceTopCrest : width >= 300 && height >= 120;
    const hasSideFlourish = forceSideFlourish !== undefined ? forceSideFlourish : height >= 200 && width >= 250;
    const hasBottomCrest = forceTopCrest !== undefined ? forceTopCrest && height >= 175 : width >= 310 && height >= 180;
    return { hasTopCrest, hasSideFlourish, hasBottomCrest };
  }
  function leafShape(lx, ly, dx, dy, sz) {
    return `M ${f(lx)} ${f(ly)} C ${f(lx + dx * sz * 0.4 - dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 + dx * sz * 0.35)}, ${f(lx + dx * sz * 0.9 - dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 + dx * sz * 0.25)}, ${f(lx + dx * sz * 1.25)} ${f(ly + dy * sz * 1.25)} C ${f(lx + dx * sz * 0.9 + dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 - dx * sz * 0.25)}, ${f(lx + dx * sz * 0.4 + dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 - dx * sz * 0.35)}, ${f(lx)} ${f(ly)} Z`;
  }
  function leafD(lx, ly, dx, dy, len, wid = 0.42) {
    const px = -dy;
    const py = dx;
    const ex = lx + dx * len;
    const ey = ly + dy * len;
    return [
      `M ${f(lx)} ${f(ly)}`,
      `C ${f(lx + dx * len * 0.35 + px * len * wid)} ${f(ly + dy * len * 0.35 + py * len * wid)},`,
      `${f(lx + dx * len * 0.78 + px * len * wid * 0.6)} ${f(ly + dy * len * 0.78 + py * len * wid * 0.6)},`,
      `${f(ex)} ${f(ey)}`,
      `C ${f(lx + dx * len * 0.78 - px * len * wid * 0.6)} ${f(ly + dy * len * 0.78 - py * len * wid * 0.6)},`,
      `${f(lx + dx * len * 0.35 - px * len * wid)} ${f(ly + dy * len * 0.35 - py * len * wid)},`,
      `${f(lx)} ${f(ly)} Z`
    ].join(" ");
  }
  function pushBlossom(layers, cx, cy, radius, petals, petalToken, rotation = 0, withVeins = true) {
    const step = Math.PI * 2 / petals;
    for (let i = 0;i < petals; i++) {
      const a = rotation + i * step;
      const dx = Math.cos(a);
      const dy = Math.sin(a);
      const px = -dy;
      const py = dx;
      const tipX = cx + dx * radius;
      const tipY = cy + dy * radius;
      const w = radius * 0.42;
      const d = [
        `M ${f(cx)} ${f(cy)}`,
        `C ${f(cx + dx * radius * 0.42 + px * w)} ${f(cy + dy * radius * 0.42 + py * w)},`,
        `${f(cx + dx * radius * 0.88 + px * w * 0.72)} ${f(cy + dy * radius * 0.88 + py * w * 0.72)},`,
        `${f(tipX)} ${f(tipY)}`,
        `C ${f(cx + dx * radius * 0.88 - px * w * 0.72)} ${f(cy + dy * radius * 0.88 - py * w * 0.72)},`,
        `${f(cx + dx * radius * 0.42 - px * w)} ${f(cy + dy * radius * 0.42 - py * w)},`,
        `${f(cx)} ${f(cy)} Z`
      ].join(" ");
      layers.push({
        d,
        fill: petalToken,
        stroke: "ink",
        strokeWidth: radius > 12 ? 0.95 : 0.75
      });
      if (withVeins && radius >= 10) {
        layers.push({
          d: `M ${f(cx + dx * radius * 0.25)} ${f(cy + dy * radius * 0.25)} L ${f(cx + dx * radius * 0.65)} ${f(cy + dy * radius * 0.65)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.45,
          strokeOpacity: 0.45
        });
      }
    }
    const cr = Math.max(2.6, radius * 0.27);
    layers.push({
      d: `M ${f(cx - cr)} ${f(cy)} a ${f(cr)} ${f(cr)} 0 1 0 ${f(cr * 2)} 0 a ${f(cr)} ${f(cr)} 0 1 0 ${f(-cr * 2)} 0`,
      fill: "center",
      stroke: "ink",
      strokeWidth: 0.85
    });
  }
  function pushIrisBloom(layers, bx, by, angleDeg, sz, petalToken) {
    const rad = angleDeg * Math.PI / 180;
    const rot = (deg) => {
      const a = rad + deg * Math.PI / 180;
      return { dx: Math.cos(a), dy: Math.sin(a) };
    };
    const cDir = rot(0);
    const lDir = rot(-34);
    const rDir = rot(34);
    layers.push({
      d: leafShape(bx, by, lDir.dx, lDir.dy, sz * 0.96),
      fill: petalToken,
      fillOpacity: 0.42,
      stroke: "ink",
      strokeWidth: sz > 10 ? 1.3 : 1
    });
    layers.push({
      d: leafShape(bx, by, rDir.dx, rDir.dy, sz * 0.96),
      fill: petalToken,
      fillOpacity: 0.42,
      stroke: "ink",
      strokeWidth: sz > 10 ? 1.3 : 1
    });
    layers.push({
      d: leafShape(bx, by, cDir.dx, cDir.dy, sz * 1.16),
      fill: petalToken,
      fillOpacity: 0.56,
      stroke: "ink",
      strokeWidth: sz > 10 ? 1.35 : 1.05
    });
  }
  function pushTopCrestAccents(layers, cx, y0, cw, ch, budToken) {
    layers.push({
      d: `M ${f(cx - cw * 0.52)} ${f(y0 + 3.5)} C ${f(cx - cw * 0.25)} ${f(y0 + 3.5)}, ${f(cx - cw * 0.16)} ${f(y0 - ch * 0.25)}, ${f(cx)} ${f(y0 - ch * 0.52)} C ${f(cx + cw * 0.16)} ${f(y0 - ch * 0.25)}, ${f(cx + cw * 0.25)} ${f(y0 + 3.5)}, ${f(cx + cw * 0.52)} ${f(y0 + 3.5)}`,
      fill: "none",
      stroke: "stem",
      strokeWidth: 1.25
    });
    layers.push({
      d: `M ${f(cx)} ${f(y0 - ch * 0.96)} C ${f(cx + 3.5)} ${f(y0 - ch * 0.52)}, ${f(cx + 3)} ${f(y0 - ch * 0.16)}, ${f(cx)} ${f(y0 - ch * 0.1)} C ${f(cx - 3)} ${f(y0 - ch * 0.16)}, ${f(cx - 3.5)} ${f(y0 - ch * 0.52)}, ${f(cx)} ${f(y0 - ch * 0.96)} Z`,
      fill: budToken,
      fillOpacity: 0.6,
      stroke: "ink",
      strokeWidth: 1.05
    });
  }
  function pushBottomFan(layers, cx, y1, petalToken, accentToken) {
    const by = y1 + 1;
    layers.push({
      d: `M ${f(cx - 48)} ${f(y1)} C ${f(cx - 26)} ${f(y1 - 9.5)}, ${f(cx - 13)} ${f(y1 + 5)}, ${f(cx)} ${f(y1 - 2)} C ${f(cx + 13)} ${f(y1 + 5)}, ${f(cx + 26)} ${f(y1 - 9.5)}, ${f(cx + 48)} ${f(y1)}`,
      fill: "none",
      stroke: "stem",
      strokeWidth: 1.35
    });
    const specs = [
      [-4.5, -0.88, -0.47, 10.5, accentToken],
      [4.5, 0.88, -0.47, 10.5, accentToken],
      [-2, -0.52, -0.85, 12, petalToken],
      [2, 0.52, -0.85, 12, petalToken],
      [0, 0, -1, 13.5, petalToken]
    ];
    for (const [ox, dx, dy, sz, tok] of specs) {
      layers.push({
        d: leafShape(cx + ox, by - 1.5, dx, dy, sz),
        fill: tok,
        fillOpacity: 0.48,
        stroke: "ink",
        strokeWidth: 1.15
      });
    }
  }
  function buildJugend(opts) {
    const { width: w, height: h, scale } = opts;
    const { hasTopCrest, hasBottomCrest } = computeFlags(opts);
    const compact = isCompactScale(scale);
    const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12;
    const x0 = m;
    const x1 = Math.max(x0 + 20, w - m);
    const y0 = m;
    const y1 = Math.max(y0 + 16, h - m);
    const cx = (x0 + x1) / 2;
    const innerW = x1 - x0;
    const innerH = y1 - y0;
    const c = scale === "badge" ? Math.min(7, innerH * 0.34, innerW * 0.16) : scale === "button" ? Math.min(12, innerH * 0.34, innerW * 0.15) : Math.min(24, innerH * 0.24, innerW * 0.16);
    const r = c * 0.52;
    const showTop = hasTopCrest && innerW >= 240;
    const showBot = hasBottomCrest && innerW >= 250;
    const segs = [];
    segs.push(`M ${f(x0 + c)} ${f(y0)}`);
    const cw = Math.min(72, innerW * 0.22);
    const ch = Math.min(17, cw * 0.24);
    const topCrestSegs = showTop ? [
      `L ${f(cx - cw)} ${f(y0)}`,
      `C ${f(cx - cw * 0.65)} ${f(y0)}, ${f(cx - cw * 0.48)} ${f(y0 - ch)}, ${f(cx - cw * 0.24)} ${f(y0 - ch * 0.72)}`,
      `C ${f(cx - cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx - cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx)} ${f(y0 - ch * 1.25)}`,
      `C ${f(cx + cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx + cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx + cw * 0.24)} ${f(y0 - ch * 0.72)}`,
      `C ${f(cx + cw * 0.48)} ${f(y0 - ch)}, ${f(cx + cw * 0.65)} ${f(y0)}, ${f(cx + cw)} ${f(y0)}`
    ] : [];
    segs.push(...topCrestSegs);
    segs.push(`L ${f(x1 - c)} ${f(y0)}`);
    segs.push(`C ${f(x1 - c * 0.22)} ${f(y0)}, ${f(x1 + r * 0.45)} ${f(y0)}, ${f(x1 + r * 0.85)} ${f(y0 - r * 0.44)}`, `C ${f(x1 + r * 1.14)} ${f(y0 - r * 0.82)}, ${f(x1 + r * 0.52)} ${f(y0 - r * 1.22)}, ${f(x1 + r * 0.14)} ${f(y0 - r * 0.76)}`, `C ${f(x1 - r * 0.15)} ${f(y0 - r * 0.38)}, ${f(x1)} ${f(y0 + c * 0.28)}, ${f(x1)} ${f(y0 + c)}`);
    segs.push(`L ${f(x1)} ${f(y1 - c)}`);
    segs.push(`C ${f(x1)} ${f(y1 - c * 0.22)}, ${f(x1)} ${f(y1 + r * 0.45)}, ${f(x1 + r * 0.44)} ${f(y1 + r * 0.85)}`, `C ${f(x1 + r * 0.82)} ${f(y1 + r * 1.14)}, ${f(x1 + r * 1.22)} ${f(y1 + r * 0.52)}, ${f(x1 + r * 0.76)} ${f(y1 + r * 0.14)}`, `C ${f(x1 + r * 0.38)} ${f(y1 - r * 0.15)}, ${f(x1 - c * 0.28)} ${f(y1)}, ${f(x1 - c)} ${f(y1)}`);
    segs.push(`L ${f(x0 + c)} ${f(y1)}`);
    segs.push(`C ${f(x0 + c * 0.22)} ${f(y1)}, ${f(x0 - r * 0.45)} ${f(y1)}, ${f(x0 - r * 0.85)} ${f(y1 + r * 0.44)}`, `C ${f(x0 - r * 1.14)} ${f(y1 + r * 0.82)}, ${f(x0 - r * 0.52)} ${f(y1 + r * 1.22)}, ${f(x0 - r * 0.14)} ${f(y1 + r * 0.76)}`, `C ${f(x0 + r * 0.15)} ${f(y1 + r * 0.38)}, ${f(x0)} ${f(y1 - c * 0.28)}, ${f(x0)} ${f(y1 - c)}`);
    segs.push(`L ${f(x0)} ${f(y0 + c)}`);
    segs.push(`C ${f(x0)} ${f(y0 + c * 0.22)}, ${f(x0)} ${f(y0 - r * 0.45)}, ${f(x0 - r * 0.44)} ${f(y0 - r * 0.85)}`, `C ${f(x0 - r * 0.82)} ${f(y0 - r * 1.14)}, ${f(x0 - r * 1.22)} ${f(y0 - r * 0.52)}, ${f(x0 - r * 0.76)} ${f(y0 - r * 0.14)}`, `C ${f(x0 - r * 0.38)} ${f(y0 + r * 0.15)}, ${f(x0 + c * 0.28)} ${f(y0)}, ${f(x0 + c)} ${f(y0)} Z`);
    const vc = c * 0.82;
    const accentStrokes = scale === "badge" ? [] : [
      `M ${f(x0 + vc * 1.15)} ${f(y0 + 3.5)} C ${f(x0 + vc * 0.42)} ${f(y0 + 3.5)}, ${f(x0 + 3.5)} ${f(y0 + vc * 0.42)}, ${f(x0 + 3.5)} ${f(y0 + vc * 1.1)}`,
      `M ${f(x1 - vc * 1.15)} ${f(y0 + 3.5)} C ${f(x1 - vc * 0.42)} ${f(y0 + 3.5)}, ${f(x1 - 3.5)} ${f(y0 + vc * 0.42)}, ${f(x1 - 3.5)} ${f(y0 + vc * 1.1)}`,
      `M ${f(x1 - vc * 1.05)} ${f(y1 - 3.5)} C ${f(x1 - vc * 0.38)} ${f(y1 - 3.5)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.38)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.95)}`,
      `M ${f(x0 + vc * 1.05)} ${f(y1 - 3.5)} C ${f(x0 + vc * 0.38)} ${f(y1 - 3.5)}, ${f(x0 + 3.5)} ${f(y1 - vc * 0.38)}, ${f(x0 + 3.5)} ${f(y1 - vc * 0.95)}`
    ];
    if (!compact) {
      accentStrokes.push(`M ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.3)} C ${f(x0 + vc * 0.3)} ${f(y0 + vc * 0.24)}, ${f(x0 + vc * 0.22)} ${f(y0 + vc * 0.72)}, ${f(x0 + vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.64)}, ${f(x0 + vc * 0.68)} ${f(y0 + vc * 0.44)}, ${f(x0 + vc * 0.5)} ${f(y0 + vc * 0.48)}`, `M ${f(x1 - vc * 0.74)} ${f(y0 + vc * 0.3)} C ${f(x1 - vc * 0.3)} ${f(y0 + vc * 0.24)}, ${f(x1 - vc * 0.22)} ${f(y0 + vc * 0.72)}, ${f(x1 - vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x1 - vc * 0.74)} ${f(y0 + vc * 0.64)}, ${f(x1 - vc * 0.68)} ${f(y0 + vc * 0.44)}, ${f(x1 - vc * 0.5)} ${f(y0 + vc * 0.48)}`);
    }
    const accentFills = [];
    const colorLayers = [];
    if (showTop) {
      pushTopCrestAccents(colorLayers, cx, y0, cw, ch, "petalPrimary");
    }
    if (showBot) {
      const by = y1 + 1;
      accentFills.push(leafShape(cx, by - 1.5, 0, -1, 13), leafShape(cx - 2, by - 1.5, -0.52, -0.85, 11.5), leafShape(cx + 2, by - 1.5, 0.52, -0.85, 11.5), leafShape(cx - 4.5, by - 1.5, -0.88, -0.47, 10.5), leafShape(cx + 4.5, by - 1.5, 0.88, -0.47, 10.5));
      accentStrokes.push(`M ${f(cx - 46)} ${f(y1)} C ${f(cx - 26)} ${f(y1 - 9.5)}, ${f(cx - 13)} ${f(y1 + 5)}, ${f(cx)} ${f(y1 - 2)} C ${f(cx + 13)} ${f(y1 + 5)}, ${f(cx + 26)} ${f(y1 - 9.5)}, ${f(cx + 46)} ${f(y1)}`);
    }
    const br = scale === "badge" ? 4 : scale === "button" ? 5 : 9;
    const fillPath = [
      `M ${f(x0 + br)} ${f(y0)}`,
      ...topCrestSegs,
      `L ${f(x1 - br)} ${f(y0)}`,
      `Q ${f(x1)} ${f(y0)} ${f(x1)} ${f(y0 + br)}`,
      `L ${f(x1)} ${f(y1 - br)}`,
      `Q ${f(x1)} ${f(y1)} ${f(x1 - br)} ${f(y1)}`,
      `L ${f(x0 + br)} ${f(y1)}`,
      `Q ${f(x0)} ${f(y1)} ${f(x0)} ${f(y1 - br)}`,
      `L ${f(x0)} ${f(y0 + br)}`,
      `Q ${f(x0)} ${f(y0)} ${f(x0 + br)} ${f(y0)} Z`
    ].join(" ");
    return {
      fillPath,
      primaryStrokes: [segs.join(" ")],
      accentStrokes,
      accentFills,
      solidFills: [],
      colorLayers,
      strokeWidth: scale === "badge" ? 1.35 : scale === "button" ? 1.6 : 1.95,
      accentStrokeWidth: compact ? 1 : 1.25,
      hasTopCrest: showTop,
      hasSideFlourish: false,
      hasBottomCrest: showBot
    };
  }
  function buildWhiplash(opts) {
    const { width: w, height: h, scale } = opts;
    const { hasTopCrest, hasBottomCrest } = computeFlags(opts);
    const compact = isCompactScale(scale);
    const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12;
    const x0 = m;
    const x1 = Math.max(x0 + 24, w - m);
    const y0 = m;
    const y1 = Math.max(y0 + 18, h - m);
    const cx = (x0 + x1) / 2;
    const innerW = x1 - x0;
    const innerH = y1 - y0;
    const showTop = hasTopCrest && innerW >= 245;
    const showBot = hasBottomCrest && innerW >= 255;
    const rBig = compact ? 13 : Math.min(30, innerH * 0.24);
    const cLoop = compact ? Math.min(11, innerH * 0.34, innerW * 0.14) : Math.min(22, innerH * 0.22, innerW * 0.15);
    const rL = cLoop * 0.52;
    const p = [`M ${f(x0 + rBig)} ${f(y0)}`];
    const cw = Math.min(70, innerW * 0.22);
    const ch = Math.min(17, cw * 0.24);
    const topCrestSegs = showTop ? [
      `L ${f(cx - cw)} ${f(y0)}`,
      `C ${f(cx - cw * 0.65)} ${f(y0)}, ${f(cx - cw * 0.48)} ${f(y0 - ch)}, ${f(cx - cw * 0.24)} ${f(y0 - ch * 0.72)}`,
      `C ${f(cx - cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx - cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx)} ${f(y0 - ch * 1.25)}`,
      `C ${f(cx + cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx + cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx + cw * 0.24)} ${f(y0 - ch * 0.72)}`,
      `C ${f(cx + cw * 0.48)} ${f(y0 - ch)}, ${f(cx + cw * 0.65)} ${f(y0)}, ${f(cx + cw)} ${f(y0)}`
    ] : [];
    p.push(...topCrestSegs, `L ${f(x1 - cLoop)} ${f(y0)}`);
    p.push(`C ${f(x1 - cLoop * 0.22)} ${f(y0)}, ${f(x1 + rL * 0.45)} ${f(y0)}, ${f(x1 + rL * 0.85)} ${f(y0 - rL * 0.44)}`, `C ${f(x1 + rL * 1.14)} ${f(y0 - rL * 0.82)}, ${f(x1 + rL * 0.52)} ${f(y0 - rL * 1.22)}, ${f(x1 + rL * 0.14)} ${f(y0 - rL * 0.76)}`, `C ${f(x1 - rL * 0.15)} ${f(y0 - rL * 0.38)}, ${f(x1)} ${f(y0 + cLoop * 0.28)}, ${f(x1)} ${f(y0 + cLoop)}`, `L ${f(x1)} ${f(y1 - rBig)}`, `C ${f(x1)} ${f(y1 - rBig * 0.24)}, ${f(x1 - rBig * 0.24)} ${f(y1)}, ${f(x1 - rBig)} ${f(y1)}`, `L ${f(x0 + cLoop)} ${f(y1)}`, `C ${f(x0 + cLoop * 0.22)} ${f(y1)}, ${f(x0 - rL * 0.45)} ${f(y1)}, ${f(x0 - rL * 0.85)} ${f(y1 + rL * 0.44)}`, `C ${f(x0 - rL * 1.14)} ${f(y1 + rL * 0.82)}, ${f(x0 - rL * 0.52)} ${f(y1 + rL * 1.22)}, ${f(x0 - rL * 0.14)} ${f(y1 + rL * 0.76)}`, `C ${f(x0 + rL * 0.15)} ${f(y1 + rL * 0.38)}, ${f(x0)} ${f(y1 - cLoop * 0.28)}, ${f(x0)} ${f(y1 - cLoop)}`, `L ${f(x0)} ${f(y0 + rBig)}`, `C ${f(x0)} ${f(y0 + rBig * 0.24)}, ${f(x0 + rBig * 0.24)} ${f(y0)}, ${f(x0 + rBig)} ${f(y0)} Z`);
    const fillPath = [
      `M ${f(x0 + rBig)} ${f(y0)}`,
      ...topCrestSegs,
      `L ${f(x1 - 8)} ${f(y0)}`,
      `Q ${f(x1)} ${f(y0)} ${f(x1)} ${f(y0 + 8)}`,
      `L ${f(x1)} ${f(y1 - rBig)}`,
      `C ${f(x1)} ${f(y1 - rBig * 0.24)}, ${f(x1 - rBig * 0.24)} ${f(y1)}, ${f(x1 - rBig)} ${f(y1)}`,
      `L ${f(x0 + 8)} ${f(y1)}`,
      `Q ${f(x0)} ${f(y1)} ${f(x0)} ${f(y1 - 8)}`,
      `L ${f(x0)} ${f(y0 + rBig)}`,
      `C ${f(x0)} ${f(y0 + rBig * 0.24)}, ${f(x0 + rBig * 0.24)} ${f(y0)}, ${f(x0 + rBig)} ${f(y0)} Z`
    ].join(" ");
    const sw = showTop ? Math.min(115, innerW * 0.28) : Math.min(38, innerW * 0.24);
    const sh = showTop ? Math.min(62, innerH * 0.3) : Math.min(22, innerH * 0.5);
    const thick = compact ? 3.8 : showTop ? 6.8 : 4.8;
    const solidFills = [
      [
        `M ${f(x0 - 1.5)} ${f(y0 + sh)}`,
        `C ${f(x0 - 2.5)} ${f(y0 + sh * 0.22)}, ${f(x0 + sw * 0.08)} ${f(y0 - 3)}, ${f(x0 + sw * 0.44)} ${f(y0 - 2)}`,
        `C ${f(x0 + sw * 0.74)} ${f(y0 - 1.5)}, ${f(x0 + sw * 0.9)} ${f(y0)}, ${f(x0 + sw)} ${f(y0)}`,
        `C ${f(x0 + sw * 0.7)} ${f(y0 + 2.5)}, ${f(x0 + sw * 0.45)} ${f(y0 + thick * 0.82)}, ${f(x0 + sw * 0.24)} ${f(y0 + thick * 1.05)}`,
        `C ${f(x0 + thick * 1.05)} ${f(y0 + thick * 1.2)}, ${f(x0 + thick * 0.78)} ${f(y0 + sh * 0.42)}, ${f(x0 + 0.8)} ${f(y0 + sh)} Z`
      ].join(" "),
      [
        `M ${f(x1 + 1.5)} ${f(y1 - sh * 0.9)}`,
        `C ${f(x1 + 2.5)} ${f(y1 - sh * 0.2)}, ${f(x1 - sw * 0.08)} ${f(y1 + 3)}, ${f(x1 - sw * 0.44)} ${f(y1 + 2)}`,
        `C ${f(x1 - sw * 0.74)} ${f(y1 + 1.5)}, ${f(x1 - sw * 0.9)} ${f(y1)}, ${f(x1 - sw)} ${f(y1)}`,
        `C ${f(x1 - sw * 0.7)} ${f(y1 - 2.5)}, ${f(x1 - sw * 0.45)} ${f(y1 - thick * 0.82)}, ${f(x1 - sw * 0.24)} ${f(y1 - thick * 1.05)}`,
        `C ${f(x1 - thick * 1.05)} ${f(y1 - thick * 1.2)}, ${f(x1 - thick * 0.78)} ${f(y1 - sh * 0.38)}, ${f(x1 - 0.8)} ${f(y1 - sh * 0.9)} Z`
      ].join(" ")
    ];
    const colorLayers = [];
    if (showTop) {
      pushTopCrestAccents(colorLayers, cx, y0, cw, ch, "petalPrimary");
    }
    if (!compact) {
      if (showTop) {
        pushIrisBloom(colorLayers, x0 + 8, y0 + 6, -125, 13.5, "petalPrimary");
        pushIrisBloom(colorLayers, x1 - 8, y1 - 6, 55, 10.5, "petalSecondary");
      } else {
        pushIrisBloom(colorLayers, x0 + 6, y0 + 5, -128, 8.8, "petalPrimary");
      }
    }
    if (showBot) {
      pushBottomFan(colorLayers, cx, y1, "petalSecondary", "petalPrimary");
    }
    return {
      fillPath,
      primaryStrokes: [p.join(" ")],
      accentStrokes: [],
      accentFills: [],
      solidFills,
      colorLayers,
      strokeWidth: compact ? 1.5 : 1.85,
      accentStrokeWidth: 1.2,
      hasTopCrest: showTop,
      hasSideFlourish: false,
      hasBottomCrest: showBot
    };
  }
  function buildCanopy(opts) {
    const { width: w, height: h, scale } = opts;
    const { hasTopCrest } = computeFlags(opts);
    const compact = isCompactScale(scale);
    const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12;
    const x0 = m;
    const x1 = Math.max(x0 + 24, w - m);
    const y0 = m;
    const y1 = Math.max(y0 + 18, h - m);
    const cx = (x0 + x1) / 2;
    const innerW = x1 - x0;
    const innerH = y1 - y0;
    const showCrown = hasTopCrest && innerW >= 250;
    const colorLayers = [];
    if (compact) {
      const r = Math.min(10, innerH * 0.32, Math.max(4, innerW * 0.16));
      const topSpan = Math.min(r * 2.2, innerW * 0.44);
      const domeY = y0 - 2.2;
      const foot = 6;
      const footRise = Math.min(10, innerH * 0.38);
      const footTopY = Math.max(y0 + r, y1 - footRise);
      const topArchSegs = [
        `C ${f(x0)} ${f(y0 + r * 0.2)}, ${f(x0 + r * 0.25)} ${f(domeY)}, ${f(x0 + r * 0.9)} ${f(domeY)}`,
        `C ${f(x0 + r * 1.4)} ${f(domeY)}, ${f(x0 + topSpan - r * 0.45)} ${f(y0)}, ${f(x0 + topSpan)} ${f(y0)}`,
        `L ${f(x1 - topSpan)} ${f(y0)}`,
        `C ${f(x1 - topSpan + r * 0.45)} ${f(y0)}, ${f(x1 - r * 1.4)} ${f(domeY)}, ${f(x1 - r * 0.9)} ${f(domeY)}`,
        `C ${f(x1 - r * 0.25)} ${f(domeY)}, ${f(x1)} ${f(y0 + r * 0.2)}, ${f(x1)} ${f(y0 + r)}`
      ];
      const buttonFillPath = [
        `M ${f(x0)} ${f(y0 + r)}`,
        ...topArchSegs,
        `L ${f(x1)} ${f(y1 - 4)}`,
        `L ${f(x0)} ${f(y1 - 4)} Z`
      ].join(" ");
      colorLayers.push({
        d: [
          `M ${f(x0 - foot * 0.65)} ${f(y1 + 2)}`,
          `C ${f(x0 - foot * 0.12)} ${f(y1 + 5)}, ${f(x0)} ${f(y1 - (y1 - footTopY) * 0.5)}, ${f(x0)} ${f(footTopY)}`,
          `L ${f(x0)} ${f(y0 + r)}`,
          ...topArchSegs,
          `L ${f(x1)} ${f(footTopY)}`,
          `C ${f(x1)} ${f(y1 - (y1 - footTopY) * 0.5)}, ${f(x1 + foot * 0.12)} ${f(y1 + 5)}, ${f(x1 + foot * 0.65)} ${f(y1 + 2)}`
        ].join(" "),
        fill: "none",
        stroke: "ink",
        strokeWidth: 1.55
      });
      if (innerW >= 56) {
        const bx = Math.min(8, r * 0.8);
        const by = Math.min(5, r * 0.5);
        pushBlossom(colorLayers, x0 + bx, y0 + by, 4.4, 5, "petalPrimary", 0.2, false);
        pushBlossom(colorLayers, x1 - bx, y0 + by, 4.4, 5, "petalPrimary", -0.2, false);
      }
      return {
        fillPath: buttonFillPath,
        fadeDirection: "bottom",
        primaryStrokes: [],
        accentStrokes: [],
        accentFills: [],
        colorLayers,
        strokeWidth: 1.5,
        accentStrokeWidth: 1,
        hasTopCrest: false,
        hasSideFlourish: false,
        hasBottomCrest: false
      };
    }
    const loopR = showCrown ? 26 : Math.min(14, innerH * 0.28);
    const archLift = showCrown ? 9 : 3;
    const foot = showCrown ? 20 : 10;
    const footRise = Math.min(26, Math.max(8, innerH * 0.32));
    const footTopY = Math.max(y0 + loopR, y1 - footRise);
    const fillPath = [
      `M ${f(x0)} ${f(y0 + loopR)}`,
      `Q ${f(x0)} ${f(y0 + 1)} ${f(x0 + loopR * 0.75)} ${f(y0 + 2)}`,
      `C ${f(x0 + loopR * 0.95)} ${f(y0 - 2)}, ${f(cx - innerW * 0.16)} ${f(y0 - archLift)}, ${f(cx)} ${f(y0 - archLift)}`,
      `C ${f(cx + innerW * 0.16)} ${f(y0 - archLift)}, ${f(x1 - loopR * 0.95)} ${f(y0 - 2)}, ${f(x1 - loopR * 0.75)} ${f(y0 + 2)}`,
      `Q ${f(x1)} ${f(y0 + 1)} ${f(x1)} ${f(y0 + loopR)}`,
      `L ${f(x1)} ${f(y1 - 4)}`,
      `L ${f(x0)} ${f(y1 - 4)} Z`
    ].join(" ");
    const openRail = [
      `M ${f(x0 - foot * 0.65)} ${f(y1 + 2)}`,
      `C ${f(x0 - foot * 0.12)} ${f(y1 + 5)}, ${f(x0)} ${f(y1 - (y1 - footTopY) * 0.46)}, ${f(x0)} ${f(footTopY)}`,
      `L ${f(x0)} ${f(y0 + loopR)}`,
      `C ${f(x0)} ${f(y0 - 8)}, ${f(x0 + loopR * 1.4)} ${f(y0 - 8)}, ${f(x0 + loopR * 1.35)} ${f(y0 + loopR * 0.42)}`,
      `C ${f(x0 + loopR * 1.3)} ${f(y0 + loopR * 0.92)}, ${f(x0 + loopR * 0.42)} ${f(y0 + loopR * 0.72)}, ${f(x0 + loopR * 0.75)} ${f(y0 + 2)}`,
      `C ${f(x0 + loopR * 0.95)} ${f(y0 - 2)}, ${f(cx - innerW * 0.16)} ${f(y0 - archLift)}, ${f(cx)} ${f(y0 - archLift)}`,
      `C ${f(cx + innerW * 0.16)} ${f(y0 - archLift)}, ${f(x1 - loopR * 0.95)} ${f(y0 - 2)}, ${f(x1 - loopR * 0.75)} ${f(y0 + 2)}`,
      `C ${f(x1 - loopR * 0.42)} ${f(y0 + loopR * 0.72)}, ${f(x1 - loopR * 1.3)} ${f(y0 + loopR * 0.92)}, ${f(x1 - loopR * 1.35)} ${f(y0 + loopR * 0.42)}`,
      `C ${f(x1 - loopR * 1.4)} ${f(y0 - 8)}, ${f(x1)} ${f(y0 - 8)}, ${f(x1)} ${f(y0 + loopR)}`,
      `L ${f(x1)} ${f(footTopY)}`,
      `C ${f(x1)} ${f(y1 - (y1 - footTopY) * 0.46)}, ${f(x1 + foot * 0.12)} ${f(y1 + 5)}, ${f(x1 + foot * 0.65)} ${f(y1 + 2)}`
    ].join(" ");
    colorLayers.push({
      d: openRail,
      fill: "none",
      stroke: "ink",
      strokeWidth: 1.85
    });
    const rSz = showCrown ? 13 : 8.5;
    colorLayers.push({
      d: leafD(x0 + 8, y0 + 18, 0.3, 0.95, showCrown ? 24 : 13, 0.36),
      fill: "stem",
      stroke: "ink",
      strokeWidth: 0.8
    }, {
      d: leafD(x1 - 8, y0 + 18, -0.3, 0.95, showCrown ? 24 : 13, 0.36),
      fill: "stem",
      stroke: "ink",
      strokeWidth: 0.8
    });
    pushBlossom(colorLayers, x0 + 6, y0 + 6, rSz, 6, "petalPrimary", 0.25);
    pushBlossom(colorLayers, x1 - 6, y0 + 6, rSz, 6, "petalPrimary", -0.25);
    if (showCrown) {
      const sy = y0 - 13;
      colorLayers.push({
        d: `M ${f(cx - 4)} ${f(sy + 10)} C ${f(cx - 18)} ${f(sy + 4)}, ${f(cx - 32)} ${f(sy + 16)}, ${f(cx - 38)} ${f(sy + 9)} C ${f(cx - 42)} ${f(sy + 3)}, ${f(cx - 34)} ${f(sy - 2)}, ${f(cx - 30)} ${f(sy + 4)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 1.9
      }, {
        d: `M ${f(cx + 4)} ${f(sy + 10)} C ${f(cx + 18)} ${f(sy + 4)}, ${f(cx + 32)} ${f(sy + 16)}, ${f(cx + 38)} ${f(sy + 9)} C ${f(cx + 42)} ${f(sy + 3)}, ${f(cx + 34)} ${f(sy - 2)}, ${f(cx + 30)} ${f(sy + 4)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 1.9
      }, {
        d: leafD(cx, sy + 8, -0.75, -0.66, 15, 0.32),
        fill: "petalSecondary",
        stroke: "ink",
        strokeWidth: 0.9
      }, {
        d: leafD(cx, sy + 8, 0.75, -0.66, 15, 0.32),
        fill: "petalSecondary",
        stroke: "ink",
        strokeWidth: 0.9
      }, {
        d: leafD(cx, sy + 8, -0.38, -0.92, 17, 0.32),
        fill: "petalPrimary",
        stroke: "ink",
        strokeWidth: 0.9
      }, {
        d: leafD(cx, sy + 8, 0.38, -0.92, 17, 0.32),
        fill: "petalPrimary",
        stroke: "ink",
        strokeWidth: 0.9
      }, {
        d: leafD(cx, sy + 8, 0, -1, 19, 0.34),
        fill: "center",
        stroke: "ink",
        strokeWidth: 0.95
      });
    }
    return {
      fillPath,
      fadeDirection: "bottom",
      primaryStrokes: [],
      accentStrokes: [],
      accentFills: [],
      colorLayers,
      strokeWidth: 1.6,
      accentStrokeWidth: 1.1,
      hasTopCrest: showCrown,
      hasSideFlourish: false,
      hasBottomCrest: false
    };
  }
  function buildIris(opts) {
    const { width: w, height: h, scale } = opts;
    const { hasTopCrest, hasSideFlourish } = computeFlags(opts);
    const compact = isCompactScale(scale);
    const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12;
    const x0 = m;
    const x1 = Math.max(x0 + 24, w - m);
    const y0 = m;
    const y1 = Math.max(y0 + 18, h - m);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const innerW = x1 - x0;
    const innerH = y1 - y0;
    const showFullStalks = hasTopCrest && innerW >= 240;
    const showWaistLeaves = hasSideFlourish && innerH >= 165;
    const br = compact ? 10 : 14;
    const primaryStrokes = [];
    const accentStrokes = [];
    const accentFills = [];
    if (compact) {
      const stem = Math.min(12, innerW * 0.14);
      const buttonFillPath = [
        `M ${f(x0 + stem * 0.4)} ${f(y0 + 2)}`,
        `L ${f(x1 - stem * 0.4)} ${f(y0 + 2)}`,
        `C ${f(x1 + 2)} ${f(cy)}, ${f(x1 - 2)} ${f(y1)}, ${f(x1 - stem)} ${f(y1)}`,
        `L ${f(x0 + stem)} ${f(y1)}`,
        `C ${f(x0 + 2)} ${f(y1)}, ${f(x0 - 2)} ${f(cy)}, ${f(x0 + stem * 0.4)} ${f(y0 + 2)} Z`
      ].join(" ");
      primaryStrokes.push(`M ${f(x0 + stem * 0.4)} ${f(y0 + 4)} C ${f(x0 - 2)} ${f(cy)}, ${f(x0 + 2)} ${f(y1)}, ${f(x0 + stem)} ${f(y1)} L ${f(x1 - stem)} ${f(y1)} C ${f(x1 - 2)} ${f(y1)}, ${f(x1 + 2)} ${f(cy)}, ${f(x1 - stem * 0.4)} ${f(y0 + 4)}`);
      accentStrokes.push(`M ${f(x0 + stem * 1.1)} ${f(y0 + 2)} Q ${f(cx)} ${f(y0 - 2)} ${f(x1 - stem * 1.1)} ${f(y0 + 2)}`);
      accentFills.push(leafShape(x0 + stem * 0.35, y0 + 5, -0.3, -1, 6.5), leafShape(x1 - stem * 0.35, y0 + 5, 0.3, -1, 6.5));
      return {
        fillPath: buttonFillPath,
        fadeDirection: "top",
        primaryStrokes,
        accentStrokes,
        accentFills,
        solidFills: [],
        strokeWidth: 1.7,
        accentStrokeWidth: 1,
        hasTopCrest: false,
        hasSideFlourish: false,
        hasBottomCrest: false
      };
    }
    const budY = y0 + 14;
    const archH = showFullStalks ? 10 : 5;
    const stemPath = [
      `M ${f(x0 + 2)} ${f(budY)}`,
      `C ${f(x0 + 1)} ${f(cy - 18)}, ${f(x0 + 3)} ${f(y1 - 38)}, ${f(x0 + 2)} ${f(y1 - br)}`,
      `Q ${f(x0 + 2)} ${f(y1)} ${f(x0 + br + 2)} ${f(y1)}`,
      `C ${f(cx - innerW * 0.16)} ${f(y1)}, ${f(cx - innerW * 0.08)} ${f(y1 - archH)}, ${f(cx)} ${f(y1 - archH)}`,
      `C ${f(cx + innerW * 0.08)} ${f(y1 - archH)}, ${f(cx + innerW * 0.16)} ${f(y1)}, ${f(x1 - br - 2)} ${f(y1)}`,
      `Q ${f(x1 - 2)} ${f(y1)} ${f(x1 - 2)} ${f(y1 - br)}`,
      `C ${f(x1 - 3)} ${f(y1 - 38)}, ${f(x1 - 1)} ${f(cy - 18)}, ${f(x1 - 2)} ${f(budY)}`
    ].join(" ");
    primaryStrokes.push(stemPath);
    const cardFillPath = `${stemPath} Z`;
    const bSz = showFullStalks ? 14 : 9.5;
    const drawIrisCrown = (bx, by) => {
      accentFills.push(leafShape(bx, by + 2, 0, -1, bSz * 1.15), leafShape(bx - 1, by + 3, -0.58, -0.82, bSz), leafShape(bx + 1, by + 3, 0.58, -0.82, bSz));
    };
    drawIrisCrown(x0 + 2, budY);
    drawIrisCrown(x1 - 2, budY);
    const drawSideBud = (sx, attachY, dir, twigW, twigH, budSz) => {
      const bx = sx + dir * twigW;
      const by = attachY - twigH;
      primaryStrokes.push(`M ${f(sx)} ${f(attachY)} C ${f(sx)} ${f(attachY - twigH * 0.65)}, ${f(sx + dir * twigW * 0.55)} ${f(by + twigH * 0.15)}, ${f(bx)} ${f(by)}`);
      accentFills.push(leafShape(bx, by, dir * 0.72, -0.68, budSz));
    };
    if (showWaistLeaves) {
      const budSpecs = [
        { t: 0.27, side: "out", twigW: 7, twigH: 12, budSz: 6.5 },
        { t: 0.46, side: "in", twigW: 11.5, twigH: 18, budSz: 11 },
        { t: 0.66, side: "out", twigW: 9, twigH: 15, budSz: 9 },
        { t: 0.83, side: "in", twigW: 8, twigH: 13, budSz: 7.5 }
      ];
      for (const spec of budSpecs) {
        const ay = y0 + innerH * spec.t;
        const leftDir = spec.side === "in" ? 1 : -1;
        const rightDir = spec.side === "in" ? -1 : 1;
        drawSideBud(x0 + 2, ay, leftDir, spec.twigW, spec.twigH, spec.budSz);
        drawSideBud(x1 - 2, ay, rightDir, spec.twigW, spec.twigH, spec.budSz);
      }
    } else if (innerH >= 80) {
      drawSideBud(x0 + 2, y0 + innerH * 0.48, -1, 5.5, 9, 5.5);
      drawSideBud(x1 - 2, y0 + innerH * 0.48, 1, 5.5, 9, 5.5);
      drawSideBud(x0 + 2, y0 + innerH * 0.76, 1, 7, 11, 7);
      drawSideBud(x1 - 2, y0 + innerH * 0.76, -1, 7, 11, 7);
    }
    return {
      fillPath: cardFillPath,
      fadeDirection: "top",
      primaryStrokes,
      accentStrokes,
      accentFills,
      solidFills: [],
      strokeWidth: 2,
      accentStrokeWidth: 1.3,
      hasTopCrest: showFullStalks,
      hasSideFlourish: showWaistLeaves,
      hasBottomCrest: false
    };
  }
  function buildDragonfly(opts) {
    const { width: w, height: h, scale } = opts;
    const { hasTopCrest, hasBottomCrest } = computeFlags(opts);
    const compact = isCompactScale(scale);
    const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12;
    const x0 = m;
    const x1 = Math.max(x0 + 24, w - m);
    const y0 = m;
    const y1 = Math.max(y0 + 18, h - m);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const innerW = x1 - x0;
    const innerH = y1 - y0;
    const showWings = hasTopCrest && innerW >= 240;
    const showBot = hasBottomCrest && innerW >= 250;
    if (compact) {
      const ampX = 2.4;
      const ampY = 2.2;
      const r = 10;
      const mainContour = [
        `M ${f(x0 + r)} ${f(y0)}`,
        `C ${f(x0 + innerW * 0.25)} ${f(y0 - ampX * 1.4)}, ${f(cx - innerW * 0.12)} ${f(y0 + ampX * 1.2)}, ${f(cx)} ${f(y0 - ampX * 0.4)}`,
        `C ${f(cx + innerW * 0.12)} ${f(y0 - ampX * 1.6)}, ${f(x1 - innerW * 0.25)} ${f(y0 + ampX * 1.3)}, ${f(x1 - r)} ${f(y0)}`,
        `Q ${f(x1 + 2)} ${f(y0 - 1)} ${f(x1)} ${f(y0 + r)}`,
        `C ${f(x1 + ampY * 1.3)} ${f(y0 + innerH * 0.34)}, ${f(x1 - ampY * 1.3)} ${f(y0 + innerH * 0.66)}, ${f(x1)} ${f(y1 - r)}`,
        `Q ${f(x1 + 1)} ${f(y1 + 2)} ${f(x1 - r)} ${f(y1)}`,
        `C ${f(x1 - innerW * 0.25)} ${f(y1 + ampX * 1.4)}, ${f(cx + innerW * 0.12)} ${f(y1 - ampX * 1.2)}, ${f(cx)} ${f(y1 + ampX * 0.4)}`,
        `C ${f(cx - innerW * 0.12)} ${f(y1 + ampX * 1.6)}, ${f(x0 + innerW * 0.25)} ${f(y1 - ampX * 1.3)}, ${f(x0 + r)} ${f(y1)}`,
        `Q ${f(x0 - 2)} ${f(y1 + 1)} ${f(x0)} ${f(y1 - r)}`,
        `C ${f(x0 - ampY * 1.3)} ${f(y1 - innerH * 0.34)}, ${f(x0 + ampY * 1.3)} ${f(y1 - innerH * 0.66)}, ${f(x0)} ${f(y0 + r)}`,
        `Q ${f(x0 - 1)} ${f(y0 - 2)} ${f(x0 + r)} ${f(y0)} Z`
      ].join(" ");
      const accentStrokes = innerW >= 56 ? [
        `M ${f(x0 + 2)} ${f(cy)} C ${f(x0 - 5)} ${f(cy - 5)}, ${f(x0 - 5)} ${f(cy + 5)}, ${f(x0 + 3)} ${f(cy + 3)}`,
        `M ${f(x1 - 2)} ${f(cy)} C ${f(x1 + 5)} ${f(cy + 5)}, ${f(x1 + 5)} ${f(cy - 5)}, ${f(x1 - 3)} ${f(cy - 3)}`
      ] : [];
      return {
        fillPath: mainContour,
        primaryStrokes: [mainContour],
        accentStrokes,
        accentFills: [],
        solidFills: [],
        strokeWidth: 1.6,
        accentStrokeWidth: 1.15,
        hasTopCrest: false,
        hasSideFlourish: false,
        hasBottomCrest: false
      };
    }
    const r = Math.min(26, innerH * 0.24);
    const taper = showWings ? 7 : 2.5;
    const cw = Math.min(76, innerW * 0.23);
    const ch = 11;
    const contourSegs = [`M ${f(x0 + r)} ${f(y0)}`];
    if (showWings) {
      contourSegs.push(`L ${f(cx - cw)} ${f(y0)}`, `C ${f(cx - cw * 0.62)} ${f(y0)}, ${f(cx - cw * 0.36)} ${f(y0 - ch)}, ${f(cx)} ${f(y0 - ch)}`, `C ${f(cx + cw * 0.36)} ${f(y0 - ch)}, ${f(cx + cw * 0.62)} ${f(y0)}, ${f(cx + cw)} ${f(y0)}`);
    }
    contourSegs.push(`L ${f(x1 - r)} ${f(y0)}`, `C ${f(x1 - r * 0.22)} ${f(y0)}, ${f(x1)} ${f(y0 + r * 0.26)}, ${f(x1)} ${f(y0 + r)}`, `L ${f(x1 - taper)} ${f(y1 - r)}`, `C ${f(x1 - taper)} ${f(y1 - r * 0.26)}, ${f(x1 - r)} ${f(y1)}, ${f(x1 - r * 1.25)} ${f(y1)}`, `L ${f(x0 + r * 1.25)} ${f(y1)}`, `C ${f(x0 + r)} ${f(y1)}, ${f(x0 + taper)} ${f(y1 - r * 0.26)}, ${f(x0 + taper)} ${f(y1 - r)}`, `L ${f(x0)} ${f(y0 + r)}`, `C ${f(x0)} ${f(y0 + r * 0.26)}, ${f(x0 + r * 0.22)} ${f(y0)}, ${f(x0 + r)} ${f(y0)} Z`);
    const contour = contourSegs.join(" ");
    const primaryStrokes = [contour];
    const colorLayers = [];
    const drawCornerWings = (wx, wy, dir, big) => {
      const wl = big ? 36 : 17;
      const wh = big ? 24 : 11;
      colorLayers.push({
        d: [
          `M ${f(wx)} ${f(wy)}`,
          `C ${f(wx - dir * wl * 0.35)} ${f(wy - wh * 0.62)}, ${f(wx - dir * wl * 0.92)} ${f(wy - wh * 0.96)}, ${f(wx - dir * wl)} ${f(wy - wh * 0.44)}`,
          `C ${f(wx - dir * wl * 1.04)} ${f(wy - wh * 0.05)}, ${f(wx - dir * wl * 0.62)} ${f(wy + wh * 0.32)}, ${f(wx)} ${f(wy + 3.5)} Z`
        ].join(" "),
        fill: "stem",
        fillOpacity: 0.32,
        stroke: "ink",
        strokeWidth: big ? 1.25 : 1
      }, {
        d: `M ${f(wx)} ${f(wy + 1)} C ${f(wx - dir * wl * 0.38)} ${f(wy - wh * 0.36)}, ${f(wx - dir * wl * 0.74)} ${f(wy - wh * 0.56)}, ${f(wx - dir * wl * 0.95)} ${f(wy - wh * 0.38)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: big ? 0.8 : 0.65,
        strokeOpacity: 0.65
      }, {
        d: `M ${f(wx)} ${f(wy + 2.2)} C ${f(wx - dir * wl * 0.34)} ${f(wy - wh * 0.08)}, ${f(wx - dir * wl * 0.66)} ${f(wy - wh * 0.14)}, ${f(wx - dir * wl * 0.86)} ${f(wy - wh * 0.12)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: big ? 0.65 : 0.55,
        strokeOpacity: 0.5
      });
      if (big) {
        colorLayers.push({
          d: `M ${f(wx - dir * wl * 0.42)} ${f(wy - wh * 0.38)} L ${f(wx - dir * wl * 0.36)} ${f(wy + wh * 0.06)} M ${f(wx - dir * wl * 0.68)} ${f(wy - wh * 0.52)} L ${f(wx - dir * wl * 0.62)} ${f(wy - wh * 0.06)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.55,
          strokeOpacity: 0.45
        }, {
          d: `M ${f(wx - dir * wl * 0.72)} ${f(wy - wh * 0.6)} C ${f(wx - dir * wl * 0.84)} ${f(wy - wh * 0.68)}, ${f(wx - dir * wl * 0.92)} ${f(wy - wh * 0.56)}, ${f(wx - dir * wl * 0.84)} ${f(wy - wh * 0.46)} C ${f(wx - dir * wl * 0.76)} ${f(wy - wh * 0.48)}, ${f(wx - dir * wl * 0.7)} ${f(wy - wh * 0.54)}, ${f(wx - dir * wl * 0.72)} ${f(wy - wh * 0.6)} Z`,
          fill: "petalPrimary",
          fillOpacity: 0.65,
          stroke: "none"
        }, {
          d: [
            `M ${f(wx)} ${f(wy + 5)}`,
            `C ${f(wx - dir * wl * 0.45)} ${f(wy + wh * 0.16)}, ${f(wx - dir * wl * 0.82)} ${f(wy + wh * 0.42)}, ${f(wx - dir * wl * 0.72)} ${f(wy + wh * 0.88)}`,
            `C ${f(wx - dir * wl * 0.62)} ${f(wy + wh * 1.24)}, ${f(wx - dir * wl * 0.2)} ${f(wy + wh * 1.12)}, ${f(wx - dir * 1)} ${f(wy + 13)} Z`
          ].join(" "),
          fill: "leaf",
          fillOpacity: 0.28,
          stroke: "ink",
          strokeWidth: 1.15
        }, {
          d: `M ${f(wx)} ${f(wy + 7)} C ${f(wx - dir * wl * 0.34)} ${f(wy + wh * 0.42)}, ${f(wx - dir * wl * 0.56)} ${f(wy + wh * 0.62)}, ${f(wx - dir * wl * 0.66)} ${f(wy + wh * 0.8)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.65,
          strokeOpacity: 0.5
        }, {
          d: `M ${f(wx - dir * wl * 0.34)} ${f(wy + wh * 0.42)} L ${f(wx - dir * wl * 0.24)} ${f(wy + wh * 0.82)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.5,
          strokeOpacity: 0.42
        });
      }
      const jr = big ? 2.5 : 1.75;
      colorLayers.push({
        d: `M ${f(wx - jr)} ${f(wy + 2.5)} a ${f(jr)} ${f(jr)} 0 1 0 ${f(jr * 2)} 0 a ${f(jr)} ${f(jr)} 0 1 0 ${f(-jr * 2)} 0`,
        fill: "center",
        stroke: "ink",
        strokeWidth: big ? 0.95 : 0.75
      });
    };
    const wingY = showWings ? y0 + 18 : Math.min(y0 + 14, cy);
    drawCornerWings(x0 + 2, wingY, 1, showWings);
    drawCornerWings(x1 - 2, wingY, -1, showWings);
    if (showWings) {
      const dy = y0 - ch;
      for (const side of [-1, 1]) {
        colorLayers.push({
          d: [
            `M ${f(cx + side * 3)} ${f(dy - 1)}`,
            `C ${f(cx + side * 14)} ${f(dy - 11)}, ${f(cx + side * 34)} ${f(dy - 12)}, ${f(cx + side * 38)} ${f(dy - 4.5)}`,
            `C ${f(cx + side * 40)} ${f(dy + 1.5)}, ${f(cx + side * 22)} ${f(dy + 4)}, ${f(cx + side * 3.5)} ${f(dy + 2.5)} Z`
          ].join(" "),
          fill: "stem",
          fillOpacity: 0.4,
          stroke: "ink",
          strokeWidth: 1.15
        }, {
          d: `M ${f(cx + side * 4)} ${f(dy + 0.5)} C ${f(cx + side * 16)} ${f(dy - 5)}, ${f(cx + side * 28)} ${f(dy - 6.5)}, ${f(cx + side * 35)} ${f(dy - 4)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.65,
          strokeOpacity: 0.6
        }, {
          d: [
            `M ${f(cx + side * 3)} ${f(dy + 2.5)}`,
            `C ${f(cx + side * 14)} ${f(dy + 3)}, ${f(cx + side * 28)} ${f(dy + 4.5)}, ${f(cx + side * 27)} ${f(dy + 9.5)}`,
            `C ${f(cx + side * 26)} ${f(dy + 13.5)}, ${f(cx + side * 12)} ${f(dy + 10)}, ${f(cx + side * 2.5)} ${f(dy + 6)} Z`
          ].join(" "),
          fill: "petalSecondary",
          fillOpacity: 0.42,
          stroke: "ink",
          strokeWidth: 1
        }, {
          d: `M ${f(cx + side * 4)} ${f(dy + 4)} Q ${f(cx + side * 16)} ${f(dy + 7)} ${f(cx + side * 24)} ${f(dy + 8.5)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.55,
          strokeOpacity: 0.55
        }, {
          d: `M ${f(cx + side * 2)} ${f(dy - 7)} C ${f(cx + side * 5)} ${f(dy - 14)}, ${f(cx + side * 13)} ${f(dy - 16)}, ${f(cx + side * 16)} ${f(dy - 12)} C ${f(cx + side * 17.5)} ${f(dy - 10)}, ${f(cx + side * 14.5)} ${f(dy - 8.5)}, ${f(cx + side * 13.5)} ${f(dy - 10.5)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.95
        });
      }
      colorLayers.push({
        d: `M ${f(cx - 2.4)} ${f(dy + 6)} C ${f(cx - 2.1)} ${f(dy + 13)}, ${f(cx - 1.1)} ${f(dy + 19)}, ${f(cx)} ${f(dy + 23.5)} C ${f(cx + 1.1)} ${f(dy + 19)}, ${f(cx + 2.1)} ${f(dy + 13)}, ${f(cx + 2.4)} ${f(dy + 6)} Z`,
        fill: "stem",
        fillOpacity: 0.85,
        stroke: "ink",
        strokeWidth: 1
      }, {
        d: `M ${f(cx - 1.9)} ${f(dy + 11)} L ${f(cx + 1.9)} ${f(dy + 11)} M ${f(cx - 1.5)} ${f(dy + 15.5)} L ${f(cx + 1.5)} ${f(dy + 15.5)} M ${f(cx - 1)} ${f(dy + 19.5)} L ${f(cx + 1)} ${f(dy + 19.5)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.7,
        strokeOpacity: 0.7
      }, {
        d: `M ${f(cx)} ${f(dy - 4.5)} C ${f(cx + 4.4)} ${f(dy - 4.5)}, ${f(cx + 4.2)} ${f(dy + 6.5)}, ${f(cx)} ${f(dy + 7)} C ${f(cx - 4.2)} ${f(dy + 6.5)}, ${f(cx - 4.4)} ${f(dy - 4.5)}, ${f(cx)} ${f(dy - 4.5)} Z`,
        fill: "petalPrimary",
        fillOpacity: 0.88,
        stroke: "ink",
        strokeWidth: 1.15
      }, {
        d: `M ${f(cx)} ${f(dy - 2.2)} C ${f(cx + 1.8)} ${f(dy - 2.2)}, ${f(cx + 1.8)} ${f(dy + 3.2)}, ${f(cx)} ${f(dy + 3.4)} C ${f(cx - 1.8)} ${f(dy + 3.2)}, ${f(cx - 1.8)} ${f(dy - 2.2)}, ${f(cx)} ${f(dy - 2.2)} Z`,
        fill: "center",
        fillOpacity: 0.75,
        stroke: "none"
      }, {
        d: `M ${f(cx - 2.8)} ${f(dy - 6.2)} a 2.8 2.4 0 1 0 5.6 0 a 2.8 2.4 0 1 0 -5.6 0`,
        fill: "center",
        stroke: "ink",
        strokeWidth: 1
      });
    }
    if (showBot) {
      colorLayers.push({
        d: leafShape(cx - 3, y1, -0.88, -0.42, 11),
        fill: "leaf",
        fillOpacity: 0.45,
        stroke: "ink",
        strokeWidth: 0.95
      }, {
        d: leafShape(cx + 3, y1, 0.88, -0.42, 11),
        fill: "leaf",
        fillOpacity: 0.45,
        stroke: "ink",
        strokeWidth: 0.95
      }, {
        d: `M ${f(cx)} ${f(y1 - 6)} C ${f(cx + 3.6)} ${f(y1 - 1.5)}, ${f(cx + 3.2)} ${f(y1 + 4.5)}, ${f(cx)} ${f(y1 + 9)} C ${f(cx - 3.2)} ${f(y1 + 4.5)}, ${f(cx - 3.6)} ${f(y1 - 1.5)}, ${f(cx)} ${f(y1 - 6)} Z`,
        fill: "petalPrimary",
        fillOpacity: 0.78,
        stroke: "ink",
        strokeWidth: 1.05
      }, {
        d: `M ${f(cx - 1.5)} ${f(y1 + 0.5)} a 1.5 1.5 0 1 0 3 0 a 1.5 1.5 0 1 0 -3 0`,
        fill: "center",
        stroke: "none"
      });
    }
    return {
      fillPath: contour,
      primaryStrokes,
      accentStrokes: [],
      accentFills: [],
      solidFills: [],
      colorLayers,
      strokeWidth: 1.75,
      accentStrokeWidth: 1.05,
      hasTopCrest: showWings,
      hasSideFlourish: false,
      hasBottomCrest: showBot
    };
  }
  function buildPanel(opts) {
    const { width: w, height: h } = opts;
    const m = 10;
    const x0 = m;
    const x1 = Math.max(x0 + 24, w - m);
    const y0 = m;
    const y1 = Math.max(y0 + 18, h - m);
    const innerW = x1 - x0;
    const innerH = y1 - y0;
    const rBig = Math.min(24, innerH * 0.16, innerW * 0.12);
    const contour = [
      `M ${f(x0)} ${f(y0)}`,
      `L ${f(x1 - rBig)} ${f(y0)}`,
      `C ${f(x1 - rBig * 0.24)} ${f(y0)}, ${f(x1)} ${f(y0 + rBig * 0.24)}, ${f(x1)} ${f(y0 + rBig)}`,
      `L ${f(x1)} ${f(y1)}`,
      `L ${f(x0 + rBig)} ${f(y1)}`,
      `C ${f(x0 + rBig * 0.24)} ${f(y1)}, ${f(x0)} ${f(y1 - rBig * 0.24)}, ${f(x0)} ${f(y1 - rBig)}`,
      `L ${f(x0)} ${f(y0)} Z`
    ].join(" ");
    const sw = Math.min(48, innerW * 0.24);
    const sh = Math.min(34, innerH * 0.12);
    const thick = 5.4;
    const solidFills = [
      [
        `M ${f(x1 + 1.5)} ${f(y0 + sh)}`,
        `C ${f(x1 + 2.5)} ${f(y0 + sh * 0.22)}, ${f(x1 - sw * 0.08)} ${f(y0 - 3)}, ${f(x1 - sw * 0.44)} ${f(y0 - 2)}`,
        `C ${f(x1 - sw * 0.74)} ${f(y0 - 1.5)}, ${f(x1 - sw * 0.9)} ${f(y0)}, ${f(x1 - sw)} ${f(y0)}`,
        `C ${f(x1 - sw * 0.7)} ${f(y0 + 2.5)}, ${f(x1 - sw * 0.45)} ${f(y0 + thick * 0.82)}, ${f(x1 - sw * 0.24)} ${f(y0 + thick * 1.05)}`,
        `C ${f(x1 - thick * 1.05)} ${f(y0 + thick * 1.2)}, ${f(x1 - thick * 0.78)} ${f(y0 + sh * 0.42)}, ${f(x1 - 0.8)} ${f(y0 + sh)} Z`
      ].join(" "),
      [
        `M ${f(x0 - 1.5)} ${f(y1 - sh * 0.9)}`,
        `C ${f(x0 - 2.5)} ${f(y1 - sh * 0.2)}, ${f(x0 + sw * 0.08)} ${f(y1 + 3)}, ${f(x0 + sw * 0.44)} ${f(y1 + 2)}`,
        `C ${f(x0 + sw * 0.74)} ${f(y1 + 1.5)}, ${f(x0 + sw * 0.9)} ${f(y1)}, ${f(x0 + sw)} ${f(y1)}`,
        `C ${f(x0 + sw * 0.7)} ${f(y1 - 2.5)}, ${f(x0 + sw * 0.45)} ${f(y1 - thick * 0.82)}, ${f(x0 + sw * 0.24)} ${f(y1 - thick * 1.05)}`,
        `C ${f(x0 + thick * 1.05)} ${f(y1 - thick * 1.2)}, ${f(x0 + thick * 0.78)} ${f(y1 - sh * 0.38)}, ${f(x0 + 0.8)} ${f(y1 - sh * 0.9)} Z`
      ].join(" ")
    ];
    const c = Math.min(24, innerH * 0.24, innerW * 0.16);
    const vc = c * 0.82;
    const accentStrokes = [
      `M ${f(x0 + vc * 1.15)} ${f(y0 + 3.5)} C ${f(x0 + vc * 0.42)} ${f(y0 + 3.5)}, ${f(x0 + 3.5)} ${f(y0 + vc * 0.42)}, ${f(x0 + 3.5)} ${f(y0 + vc * 1.1)}`,
      `M ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.3)} C ${f(x0 + vc * 0.3)} ${f(y0 + vc * 0.24)}, ${f(x0 + vc * 0.22)} ${f(y0 + vc * 0.72)}, ${f(x0 + vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.64)}, ${f(x0 + vc * 0.68)} ${f(y0 + vc * 0.44)}, ${f(x0 + vc * 0.5)} ${f(y0 + vc * 0.48)}`,
      `M ${f(x1 - vc * 1.15)} ${f(y1 - 3.5)} C ${f(x1 - vc * 0.42)} ${f(y1 - 3.5)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.42)}, ${f(x1 - 3.5)} ${f(y1 - vc * 1.1)}`,
      `M ${f(x1 - vc * 0.74)} ${f(y1 - vc * 0.3)} C ${f(x1 - vc * 0.3)} ${f(y1 - vc * 0.24)}, ${f(x1 - vc * 0.22)} ${f(y1 - vc * 0.72)}, ${f(x1 - vc * 0.56)} ${f(y1 - vc * 0.68)} C ${f(x1 - vc * 0.74)} ${f(y1 - vc * 0.64)}, ${f(x1 - vc * 0.68)} ${f(y1 - vc * 0.44)}, ${f(x1 - vc * 0.5)} ${f(y1 - vc * 0.48)}`
    ];
    return {
      fillPath: contour,
      primaryStrokes: [contour],
      accentStrokes,
      accentFills: [],
      solidFills,
      strokeWidth: 1.95,
      accentStrokeWidth: 1.25,
      hasTopCrest: false,
      hasSideFlourish: false,
      hasBottomCrest: false
    };
  }
  function buildJugendFramePaths(style, opts) {
    switch (style) {
      case "jugend":
        return buildJugend(opts);
      case "whiplash":
        return buildWhiplash(opts);
      case "canopy":
        return buildCanopy(opts);
      case "iris":
        return buildIris(opts);
      case "dragonfly":
        return buildDragonfly(opts);
      case "panel":
        return buildPanel(opts);
    }
  }

  // lib/jugend-frame/teaser-paths.ts
  var TEASER_SVG_PATHS = [
    [
      "surface",
      "m25.1 9.4h95.5c5.5 0 8.6 5.7 8.3 11.1l-1.1 0.3c4.6-1.3 8.1 2.8 8.1 7.6l-0.1 160c0 6.5-5 8.4-9 7.4-0.2 6.3-4.3 9.3-8.4 9.3l-71 0.3h-22.6c-4.3 0-8.2-2.9-8.5-9.5-3.8 0.9-8.3-1.2-8.4-7.3l0.7-160.2c0-5.8 3.9-8.1 7.7-7.9 0.2-5.8 2.9-11.1 8.8-11.1z"
    ],
    [
      "frame",
      "m128.9 20.5c0.3-5.4-2.8-11.1-8.3-11.1h-95.5c-5.6 0-8.5 4.4-7.6 14.2-2.7-2.3-8.5-2.2-8.5 4.3v160.1c0 5.5 5.2 7.2 8.1 4.8-0.8 6 2.4 10.7 7.1 10.7h22.5l0.7 1.9h-22.6c-4.3 0-8.2-2.9-8.5-9.5-3.8 0.9-8.3-1.2-8.4-7.3l0.7-160.2c0-5.8 3.9-8.1 7.7-7.9 0.2-5.8 2.9-11.1 8.8-11.1h92.7c6.4 0 9.7 0.8 9.7 9l1.4 2.1z"
    ],
    [
      "frame",
      "m127 23.6c3.6-2.8 6.9-1.9 6.9 4.2v160.2c0 5.1-4.7 7.4-9.1 4.8 0.7 6.4-1.9 10.7-6.9 10.7l-24.2-0.4-1.9 2h26.6c4.1 0 8.2-3 8.4-9.3 4 1 9-0.9 9-7.4l0.1-160c0-4.8-3.5-8.9-8.1-7.6l-0.8 2.8z"
    ],
    [
      "frame",
      "m121.7 9.4c4.2 0 6 3.7 5.8 5.4l-0.2 4.9c0-4.5-2-8.2-6.1-8.2h-31.6l3.8-2.1h28.3z"
    ],
    [
      "frame",
      "m122.5 34.7 7.5-0.1v3.4h-7.4l-0.1-3.3z"
    ],
    [
      "frame",
      "m122.6 38h7.7l-0.4 0.4h-7.3v-0.4z"
    ],
    [
      "frame",
      "m122.6 34.1c-5.1 0-8.8-2.7-11.6-7.4l-4.4-1.3c3.2 2 6 9.3 14.4 9.3h1.6v-0.6z"
    ],
    [
      "frame",
      "m22.9 34.7-9.1-0.1 0.1 3.4h8.7l0.3-3.3z"
    ],
    [
      "frame",
      "m22.6 34.1c-2.7 0.1 0.6 3.8-7.3 3.8h-1.3l-0.1 0.5h8.7v-4.3z"
    ],
    [
      "frame",
      "m22.6 34.7c4.3-0.2 8.8-2.5 12.8-9.3l-2 1c-2.8 4.4-6.5 7.4-10.8 7.5v0.8z"
    ],
    [
      "frame",
      "m122.6 205.1c3.1 0 5.3-3.3 5.2-4.5l-0.7-2.4c-0.5 3.3-3.1 5-5.9 5h-28.6l1.2 1.8 28.8 0.1z"
    ],
    [
      "frame",
      "m114.8 13.9c-4.7-1-11.9 0.1-10.7 6.5 1.2 4.2 4.6 6 7.3 6 7.3 0 8.2-6.5 4.8-4.8-0.9 0.3-4-3.6 2.8-1.7 0.6-0.9 0.9-4.7-4.2-6zm-5.9 10.2c-2.8-0.9-6.5-9.5 1.7-9.5 6.2-0.2 8 5.3 3.8 6.6l-5.5 2.9z"
    ],
    [
      "frame",
      "m29.6 13.9c-7.4 0.3-7.2 7.2-2.7 7.7 1.7 0.1 1.2 2.8 4.6 4.3 4.5 0.8 8.6-2.7 7.6-7.9-0.5-3-3.5-4.6-9.5-4.1zm4.3 10.2c-5.3 1.6-9.1-3-7.7-7.1 1.7-3.4 11.9-3.8 11.4 2.7l-3.7 4.4z"
    ],
    [
      "frame",
      "m39.2 17.4c1.2-1.5 3-2.7 5.9-3-5.5-0.4-6.5 2.2-6.5 2.2l0.6 0.8z"
    ],
    [
      "frame",
      "m38.7 16.7c-0.8-1.5-0.8-3.6 0.9-3.6l16.8-0.2h-16.3c-2.9 0-2.2 2.5-1.4 3.8z"
    ],
    [
      "frame",
      "m102.4 14.1c1 0.3 1 1.8 0.1 2.5-1.4-1.4-3.1-2-5.6-2.2l5.5-0.3z"
    ],
    [
      "frame",
      "m102.5 13-1.4 0.1 1.1 0.1c1.9 0 1.3 2.9 0.6 3.4l0.3 0.4c1-0.9 1.5-4-0.6-4z"
    ],
    [
      "frame",
      "m13.2 37.8 1.3 0.1-0.3 0.5c-0.7 0-0.2 3.2-0.3 7.7l-0.7 0.8v-9.1z"
    ],
    [
      "frame",
      "m13.2 170.6v7.2l7.7-0.2-0.1-1.2h-3.7c-3.5-0.2-2.6-2.5-2.6-5.5l-1.3-0.3z"
    ],
    [
      "frame",
      "m122.6 181.1h7.3l-0.1-0.5-7.2-0.2v0.7z"
    ],
    [
      "frame",
      "m122.6 177.9h7.7l-0.4-0.5h-7.3v0.5z"
    ],
    [
      "frame",
      "m130.3 37.8c3.1 0 2.8-3.1 1.2-3.1 2.9-1.1 3.1 2.7-1.3 2.7l0.1 0.4z"
    ],
    [
      "frame",
      "m14.5 37.8c-3.1 0-3.4-3.1-1.6-3.1-2.8-1.1-3.8 2.7 1.6 3.1z"
    ],
    [
      "frame",
      "m13.2 177.8c-3.1 0-3.7 2.8-1.1 2.8-1.2-1.8 1.5-2.2 2.4-2l-1.3-0.8z"
    ],
    [
      "frame",
      "m130.3 177.4c3.1 0 2.9 2 0.3 1.7 3 2.7 5.5 0.3 1.5-1.5l-1.8-0.2z"
    ],
    [
      "frame",
      "m122.6 203.1-31.2 0.1 0.5 0.7 29.3-0.1 1.4-0.7z"
    ],
    [
      "frame",
      "m93.4 9.4h-68.3c1.2 1.4 2.9 2.1 4.9 2.1h59.6l3.8-2.1z"
    ],
    [
      "frame",
      "m92.6 203.2-45.9 0.3 0.7 1.9 46.4-0.4z"
    ],
    [
      "frame",
      "m130.3 38c0.8 0 0.1 3.1 0 3.1 0.5 0-0.9-2.3-2.2-2.2l-1.1-0.9h3.3z"
    ],
    [
      "frame",
      "m130.3 177.9c0.7 0 0.3 1.5 0 2.5h-3.3l1.2-0.5c1.3 0.1 2.6-1.5 1.7-2h0.4z"
    ],
    [
      "frame",
      "m13.9 177.9c-0.9 0 0.1 1.5 0.3 2.5h3.4l-1.2-0.5c-1.3 0.1-2.5-1.5-2.2-2h-0.3z"
    ],
    [
      "frame",
      "m11.9 57.6c-0.4 2.5-2 5.5-2.7 5.3l0.3 2.2c1-1 3.4-6.2 4-7.7l-1.6 0.2z"
    ],
    [
      "frame",
      "m21.1 34.1-0.2 5.5 1.5-1 0.2-4.5h-1.5z"
    ],
    [
      "frame",
      "m122.1 188.4 0.3 1.2c0 1.3 2 3 1.6 0.5 0.2-1.1 1.5-0.2 1.3 1 2.8 1.1 4.5-2.7 4.3-4.2-0.2-2-1.8-4.5-4.8-4.5-4.4-0.2-7.8 0.7-13.8 7.5l-1.8-0.3c2.8-2.7 5.2-8.4 11.8-8.5h1.9l1.3-0.2v-146.3h-1.6v-0.5l2.2-1.1 0.1 148.4c3 1 3.2 5-2.8 7z"
    ],
    [
      "leaf",
      "m107.4 126.4c3 4.2 5.4 11 3.4 19.8-2.9 6.9-5.5 13.7-6.2 22.6l2 0.8c0.5-7.7 2.9-13.4 7-20 6.2-9.7 16.3-25.5 16-36.2l-2.6 10.5-15 22.3c1.9-6.6 0-14.1-4.1-20.1l-0.5 0.3z"
    ],
    [
      "leaf",
      "m97.4 164.1c1 2.3 1.6 4.5 1.3 6.5h1.4c0.4-2-0.2-4.2-1.4-6.6l-1.3 0.1z"
    ],
    [
      "leaf",
      "m94.2 172.9c1.9 0.3 2.7 3.7 2.4 6.2-0.2 5.8-4 13-6 15.6l1 2.1c4-4.4 7.5-12.1 8.5-20l-5.9-3.9z"
    ],
    [
      "butterfly",
      "m103.6 56.4c1-6.5-2.7-17.8-5.7-16.5l-1 5.5c-2.5-2.8-10.3-9.3-11-4.8l1 7c-0.7 3.8 0.7 8.5 3.2 8.1-2.5 0.5-3 4.7-1.9 7.4-0.3 2.9-3.7 2-3.8 3.5-0.2 1.6 1.7 1.4 2.5 0 1-1.5 2.7-2.6 4-1.2 1.1 1 3.3 0.5 4 0.2 2.7-1 3.5-5 5.5-6.4-0.5 1.2-2.5 4.7-2.5 4.7l3.2-5c-0.6 2.5-1 4.7-1 4.7l1-3.2c-0.1 1.5-1 3-0.7 3.5 0.2 0.5 0.2 0 0.2-0.5-0.1-2 1.3-3.7 2.3-4.8l0.7-2.2z"
    ],
    [
      "butterflyVein",
      "m90.9 55.7c2.5 0.2 4.2 0 4.2 0l-1.7-2.3 3.2 2.5 5 1c-1.7-1.2-6.7-4.5-8.7-4.3-2.3 0.5-4-2.2-6-2.5"
    ],
    [
      "butterflyVein",
      "m86.9 43.6c3.5-0.5 6.7 1.8 7.7 3.1"
    ],
    [
      "butterflyVein",
      "m86.9 46.6c2.5-0.5 7.2 2.3 8.5 3.3"
    ],
    [
      "butterflyVein",
      "m87.2 46.6s2.3 0.3 4.2 1"
    ],
    [
      "butterflyVein",
      "m87.2 47.1c2.7 0 5.4 2 7.4 3"
    ],
    [
      "butterflyVein",
      "m87.2 49.1c2.3-0.5 5.2 1 6.7 1.5"
    ],
    [
      "butterflyVein",
      "m87.4 49.7c3-0.8 5 1.2 6.5 0.7l7.5 6.7"
    ],
    [
      "butterflyVein",
      "m94.4 46.9c1.2-1.5 5.2 3.2 8.1 9.7"
    ],
    [
      "butterflyVein",
      "m96.9 44.1c2.5 1.3 5.1 6.5 5.5 9.3"
    ],
    [
      "butterflyVein",
      "m96.9 43.1c1.5 1 4.2 3.6 4.2 5.3"
    ],
    [
      "butterflyVein",
      "m96.9 42.4c1.8 1 4 3.7 4 5.2 0.5-1.5 1.3-0.9 1.5 0.3"
    ],
    [
      "butterflyVein",
      "m88.4 58.9c0.7-2 4.7-1.5 6.7-1.8h4.8"
    ],
    [
      "butterflyVein",
      "m88.1 59.9c0.3-0.7 2.5-1.5 4.8-1.5l4-0.3-4.3 1.5h-3.5l-0.9 1.3-0.1-1z"
    ],
    [
      "butterflyVein",
      "m88.1 61.1 4.5-0.7 1-0.5c-1.7 2-0.2 1 0 1.7-1.7 0.3-2.1 2-3.2 1.8-0.9-0.2-0.3-1.8-2-1.5l-0.3-0.8z"
    ],
    [
      "butterflyVein",
      "m89.1 64.4c1.3-1.5 2.8-3.5 4.5-2.8l6.3-3c-1.5 1.1-7.3 4.8-7 7-1.3-0.7-2.8 0-2.8 0"
    ],
    [
      "butterfly",
      "m103.1 56.6c-2 0.3-2.6 3.3-0.6 2.3 0.6 0.5 2.9-2 1.9-3l-1.3 0.7z"
    ],
    [
      "butterflyVein",
      "m103.6 55.4c1.3-1.5 3.3 0.5 0.8 1.5"
    ],
    [
      "butterflyVein",
      "m103.9 55.7c1.7-1.8 2.2-6.6 0.7-6.3"
    ],
    [
      "butterflyVein",
      "m104.6 55.6c1.5-0.2 3.8-4.7 0-6.2"
    ],
    [
      "butterfly",
      "m103.6 55.9 0.8-0.2 0.2-0.1 0.8 0.3-0.8 0.5-1-0.5z"
    ],
    [
      "frame",
      "m122.5 186.1-1.6 2.9 2.7-0.9-1.1-2z"
    ],
    [
      "frame",
      "m124.9 188.4 2.2-2-0.7-1.5-1.5 3.5z"
    ],
    [
      "butterfly",
      "m104.1 57.6 1.3 1.6 0.5-0.8-1.3-1.5-0.5 0.7z"
    ],
    [
      "butterfly",
      "m104.4 58.1 1.7 1.6 1.3-0.8-2.3-1.5-0.7 0.7z"
    ],
    [
      "frame",
      "m122.6 189.4h2l0.3-1-2.3 0.2v0.8z"
    ],
    [
      "frame",
      "m125.1 189 1.8-0.6-0.5-1-1.3 1.6z"
    ],
    [
      "accent",
      "m19.6 33.2c-5-2.6-3-8 0.3-8.8l2.7 1 0.5-1c1.5 1.5 1.3 2.3 0.5 3.2l2.4-1.2c0 1.7-0.9 3-2.4 2.7l2 0.5-1 1.8 0.3 1c-1 1.2-4 1.2-5.3 0.8z"
    ],
    [
      "accent",
      "m21.1 32.4c-3.2-0.7-1.6-3.5 1.5-3 1.8 0.3 2 3.7-1.5 3z"
    ],
    [
      "frame",
      "m19.6 41.4c-3.1 1-10.2 4.7-9 12.5l3 3 2-6.3c0.3-4 1.9-6.7 5.3-8.5l-1.3-0.7z"
    ],
    [
      "accent",
      "m16.5 31.6 2.6 1.5c-1 1.5-2.2 1.5-3.7 1-1.3 0.3-1.2 3.8-1.4 3.5-0.8-0.7-0.8-1.5 0-2.2-0.4-2.3 0.9-3.8 2.5-3.8z"
    ],
    [
      "petal",
      "m121.2 26.4-0.2 0.2c0.1 1.8 1.1 2.3 2.9 2.8l-2.2-0.5-3.1 0.5 2.5 0.2c-1.2 1.5 0 1.5 0.3 2.5-0.8 0.5-1.6 0.5-2 0.5 4 1.5 7.6 0 7-1.7l-0.9-3 0.6-3.5c-1.3-0.5-2.5 1-2.1 2l-0.8-2.5c-1.1 0.7-3.6 4 1.2 5.2l-3.2-2.7z"
    ],
    [
      "petal",
      "m124 23.9c-1.9 2.5 2.9 3 2.4 5.7-0.4 1.5-2.3 3-3.3 2.1-1.5-2.1 1.4-3.3 2.4-2.1l-1.5-5.7z"
    ],
    [
      "petal",
      "m126.4 24.4c3.7 1.3 3.1 6.7 0.2 7.5l-0.2-2.5-3-2 3-3z"
    ],
    [
      "petal",
      "m124.9 32.9c1.5-0.3 2-1.3 2.7-1.3l-1.7 2-1-0.7z"
    ],
    [
      "petal",
      "m124.9 32.9c1.5-0.3 2.6-1.5 3-2.3l1 1c0.5-0.7 1.5 0 0.5 0.5 1-0.2 1.6 0.5 0.5 0.8 1.5-0.5 1.1 0.7 0 0.7 0.7 0.5 0 1.1-0.7 0.8l-1.6-0.3-2.7-1.2z"
    ],
    [
      "frame",
      "m128.9 33.9c1.9-0.5 0.5-0.8-0.3-1"
    ],
    [
      "frame",
      "m129.9 33.6c1.2-0.7 0.5-1.2-0.3-1.2"
    ],
    [
      "frame",
      "m129.9 32.9c1.5-0.3 1.5 0.7 0.7 1"
    ],
    [
      "frame",
      "m130.6 33.6c0.9 0.3 0.8 1-0.2 1"
    ],
    [
      "leaf",
      "m18.5 175.1c-4-2.7-8.5-5.2-9.6-9.9l1.5-8.6 5.2 3.3 0.4 6.7c0.5 4.5 2.5 6.5 5.1 8.5h-2.6z"
    ],
    [
      "frame",
      "m15.6 50.1c-1-0.5-5.1 1-2.1 6.8 1.4-0.3 1.4-3.5 2.6-4l-0.5-2.8z"
    ],
    [
      "leaf",
      "m13.4 58.2c-2.9-0.6-6.5-4.6-1.9-10.8l5.9-4.8c-1.9 1.5-2.3 4.1-1.3 7.1l-0.5 3.2c-3.1 1.2-1.4 3.5 0 4 0.4 2.2-0.2 1.7-2.2 1.3z"
    ],
    [
      "frame",
      "m15.6 50.1c-3.5 1-6.1 4.6-1.5 8l1.5-8z"
    ],
    [
      "vein",
      "m24.4 26.6c-4.3 0.3-6.3 3-4.5 5"
    ],
    [
      "vein",
      "m24.4 27.9c-1.9 1.2-4.9-0.8-5.8 2.5"
    ],
    [
      "vein",
      "m22.6 25.4c-0.7 1-3.2 1-4.2 3.7"
    ],
    [
      "vein",
      "m16.9 31.9c-0.5 0.2-0.9 0.2-1.4 0.5"
    ],
    [
      "vein",
      "m15.9 32.6c-0.5 0-1.3 0-1.7 0.5"
    ],
    [
      "vein",
      "m15.5 33.4c-0.6 0-1.4 0.2-1.6 0.7"
    ],
    [
      "frame",
      "m20.9 34.1v7l1.7-2.5v-4.5h-1.7z"
    ],
    [
      "secondary",
      "m110.6 189.4c-5.5 1-8.6 7-5.5 10.2 1 1.3 2.5 2.5 5.7 2.5 9.8 0.3 8.6-9 3-12l-3.2-0.7zm-1 11c-5-1.8-4.2-8.5 1.2-9.3 5.4-0.7 8.8 5 4.6 8.8l-5.8 0.5z"
    ],
    [
      "secondary",
      "m109.1 191.1c-2.5 1-5.2 5.5-1 6.5 4.3 1 7-4.2 3.8-6l-2.8-0.5z"
    ],
    [
      "frame",
      "m113.1 191.6c2.8 2-0.5 5.8-3 5.6l3-5.6z"
    ],
    [
      "frame",
      "m102.9 199.4-5.3 1.5 4.8 0.2c2 0 1.7-2 1.2-2.7l-0.7 1z"
    ],
    [
      "frame",
      "m113.6 196.9c1.8-0.8 2.5-4.1-0.5-5.3l0.5 5.3z"
    ],
    [
      "frame",
      "m113.8 193.2 0.6 1.2 0.2 1 1-1.3-1.8-0.9z"
    ],
    [
      "frame",
      "m114 193.4 0.6 1.2 1-0.5-1.6-0.7z"
    ],
    [
      "frame",
      "m113.4 195.4 0.2 0.7 1-0.7h-1.2z"
    ],
    [
      "frame",
      "m113.6 193.4 0.5 0.7h1.5l-2-0.7z"
    ],
    [
      "frame",
      "m39.2 198.2c1.3 1.7 3.3 2.4 5.9 2.7l-4.6 0.2c-2.1 0-1.9-2-1.3-2.9z"
    ],
    [
      "frame",
      "m39.2 198.6c0-4-0.8-7-5-9l-2-0.5c-4.6-0.2-10.6 4.8-6.6 10.5 2.6 3.5 13.3 4 12.6-2.4l1 1.4zm-2.8-0.7c-1.5 5.2-11.8 4.2-10-2.5l3-3.5c4.8-1.8 8 3.2 7 6z"
    ],
    [
      "petal",
      "m34.6 191.9c-4.7-2.3-7.5 4.2-3.5 5.5h3.5l2-1.3-0.2-2.2-1.8-2z"
    ],
    [
      "frame",
      "m31.5 197.4c-3.1-2-1.1-6 1.5-6l-1.5 6z"
    ],
    [
      "frame",
      "m31.9 189.4c-0.8-1.3-4.8-7-9.8-6.5-5.2 0-3.5 3.7 2.1 4-2.7-3.8 0-4-4.3-4.3l1-6.5 1.5 0.5 0.2 4.3c5.5 0 9.6 3.2 12.5 8.2l-3.2 0.3z"
    ],
    [
      "accent",
      "m24.2 186.9c0.7-1.3-3.1-3.7 1.2-3.8l-4-0.5c-6.9-0.2-2.8 7 1.5 5.8l2.7 0.7-1.4-2.2z"
    ],
    [
      "accent",
      "m22.9 188.4c0.5 1.7-0.3 3-0.7 3.5-0.3 0.5-0.6-2-1.1-1.3-1.5 2.3-4.2 0-4.2-2.7 0.2-2 1.7-5 4.5-5.3 0 0 3.5 0 2.8 2l1.2 1.3-0.8 0.5 1.5 2.7-3.2-0.7z"
    ],
    [
      "frame",
      "m30.9 192.4c-2 2 0.6 5.2 2.7 5.2l-2.7-5.2z"
    ],
    [
      "frame",
      "m28.9 192.6-1.3 2.8-1-1.3-0.5-0.7 2.8-0.8z"
    ],
    [
      "frame",
      "m27.9 193.4-0.5 1.2-1.3-0.5 1.8-0.7z"
    ],
    [
      "frame",
      "m28.6 195.4-0.4 0.7-0.8-0.7h1.2z"
    ],
    [
      "frame",
      "m28.4 193.4-0.8 0.7h-1.5l2.3-0.7z"
    ],
    [
      "accent",
      "m19.1 182.9c-2.2 2 0.3 5.2 2 4.5"
    ],
    [
      "frame",
      "m44.5 202.1h-19.4l-0.5 1.8h22.8l-1.3-1.8h-1.6z"
    ],
    [
      "frame",
      "m37.9 199.1c-0.5 2.5 0.3 3.3 1.7 3h6.3l0.2 0.5h-5.9c-2.6 0-2.6-1-2.3-3.5z"
    ],
    [
      "frame",
      "m17.6 39.1h-1.1c-2.4 0-2.6 1-2.6 5.6l-0.7 0.7v-4.5c-0.2-2.8 1.4-2.5 4.4-2.5v0.7z"
    ],
    [
      "frame",
      "m130.4 38.4c1 0-0.5 0.7 0 0.7h-3.4v-0.7h3.4z"
    ],
    [
      "frame",
      "m130.3 39.1c0.8 0 0 1 0 1-0.8 0-2.2-1-3.3-1h3.3z"
    ],
    [
      "frame",
      "m129.8 39.1c1.6 0 0.1 1 0.5 1-0.8 0-2.2-1-3.3-1h2.8z"
    ],
    [
      "frame",
      "m129.6 38.4c1 0 0.2 0.7 0.3 0.7h0.4c1.1 0-0.4 1 0 1 1.1 0-0.4-1 0.6-1 0.6 0-1-0.7-1.3-0.7z"
    ],
    [
      "frame",
      "m129.8 39.1c1.7 0-0.2 1 0.5 1 1.1 0-0.4-1 0.8-1h-1.3z"
    ],
    [
      "frame",
      "m129.9 38.4c1.1 0 0 0.7 0.4 0.7h0.6c0.6 0-1.3 1-0.6 1 1.1 0-0.4-1 0.7-1 0.6 0-0.9-0.7-1.1-0.7z"
    ],
    [
      "frame",
      "m129.9 176.4h0.4c0.8 0 0 1 0 1h-3.3l0.1-1h2.8z"
    ],
    [
      "frame",
      "m129.6 177.4h0.7c0.8 0-0.4-1 0-1 1.1 0-0.4 1 0.7 1h-1.4z"
    ],
    [
      "frame",
      "m130.3 176.4c1.1 0-0.7 1 0 1 1.1 0-0.4-1 0.8-1h-0.8z"
    ],
    [
      "frame",
      "m129.9 177.4c1.6 0 0-1 1-1 0.6 0-0.8 1-1 1z"
    ],
    [
      "frame",
      "m130.3 176.4c1.1 0-0.4 1 0 1 1.1 0-0.4-1 0.8-1h-0.8z"
    ],
    [
      "leaf",
      "m87.9 202.4c-3 2-3.5 1-7.5 1l1.5-1c2.5 0.7 4.2-1.5 6 0z"
    ],
    [
      "frame",
      "m129.9 39.1c1.5 0 0 1 0.4 1 0.7 0-0.4-1 0.6-1h-1z"
    ],
    [
      "frame",
      "m130.3 177.4c1.1 0-0.4-1 0-1 0.7 0-0.4 1 0.6 1h-0.6z"
    ],
    [
      "leaf",
      "m89.1 203.4c7.8-3.3 14.1-12.3 14.8-30l2.5-0.8c-1 14-6.9 26.8-15.8 31.3l-1.5-0.5z"
    ],
    [
      "frame",
      "m129.4 176.4c2.1 0 1.2 1 0.9 1 0.7 0-0.4-1 0.6-1h-1.5z"
    ],
    [
      "frame",
      "m129.9 38.4c1.5 0 0 0.7 0.4 0.7 0.6 0-0.4-0.7 0.6-0.7h-1z"
    ],
    [
      "frame",
      "m129.8 177.4c1.7 0 0.1-1 1.1-1 0.6 0-0.8 1-1.1 1z"
    ],
    [
      "frame",
      "m130.3 39.1c1.1 0-0.4-0.7 0.6-0.7 0.6 0-0.8 0.7-0.6 0.7z"
    ],
    [
      "frame",
      "m130.3 176.4c1.1 0-0.4 1 0.6 1 0.5 0-1-1-0.6-1z"
    ],
    [
      "frame",
      "m129.6 38.4c1.8 0 0.3 0.7 0.7 0.7 0.6 0-0.4-0.7 0.6-0.7h-1.3z"
    ],
    [
      "frame",
      "m130.3 177.4c1.1 0-0.4-1 0.6-1 0.7 0-0.8 1-0.6 1z"
    ],
    [
      "frame",
      "m129.9 39.1c1.6 0 0-0.7 1-0.7 0.5 0-0.8 0.7-1 0.7z"
    ],
    [
      "frame",
      "m129.9 176.4c1.6 0 0 1 1 1 0.6 0-0.8-1-1-1z"
    ],
    [
      "frame",
      "m130.3 38.4c1.1 0-0.4 0.7 0 0.7 0.7 0-0.4-0.7 0.6-0.7h-0.6z"
    ],
    [
      "frame",
      "m130.3 177.4c1.1 0-0.4-1 0.6-1 0.5 0-1 1-0.6 1z"
    ],
    [
      "petal",
      "m104.1 172.4c0.3 4-3.1 4-5.7 6.5-1.5-0.3 1.5-3.3-3.8-6.3 3.8-0.7 8-6.5 9.8-4.5 2.7 1.5 1.2 4.5-0.3 4.3z"
    ],
    [
      "leaf",
      "m88.1 167.4c-6.2 0.7-8.7 11.2-3.6 13.6 3.4 1.1 4.5-2.6 2.6-2.8 0.8 2.2-3 3.4-3.5 0.2-0.7-4.3 2.6-7 6.5-5.5l3.3 0.5c3.2-0.3 7-5 3.2-3-2.5-0.8-6-5.2-8.5-3.3v0.3z"
    ],
    [
      "leaf",
      "m105.9 173.4c1.7-3 2.8-4 4.2-5.3 2.8-2.5 0.3-9.9 5.5-14.7v3.7 4.8l-2.5 5.5c-1.5 0.7-6.7 7.5-7.2 6z"
    ],
    [
      "leaf",
      "m105.4 172.4c1.2-0.5 0.2-4.3-3-3.3-1.8 0.5-5.8 3.5-8.8 4-4.6 0.5-6-4.5-5.5-6 3.3-2 6.5 4 9.3 3.5l5-2.5c4-1.5 5 2.8 3 4.3z"
    ],
    [
      "vein",
      "m95.6 172.4c2.3 1 3 4.5 2.5 6.2 0.8-4 2-6.5 4-8.2"
    ],
    [
      "leaf",
      "m108.9 170.6 1.7-2.2c0.8-0.8 2.8-0.5 2.8-0.5 1.7 1.5 3.7 1.7 4.2 1.5 4.8 0-2.5-1.5 1.8-0.8 5 0.5 7.5-2.5 8-3 1.2-1.2 2.2-3.7-0.3-4.7l0.3-1.8c3.2-0.7 2.7-3 5-5.2 1-0.8 1.2-4.5 0.7-3.8l-7-0.5c-2.7-1.2-7.2 1-10.5 5.8l-5 12.7-1.7 2.5z"
    ],
    [
      "vein",
      "m110.6 167.4c2.5-2 3.8-4.5 8.5-5.3h5.3l3.2-0.7"
    ],
    [
      "vein",
      "m110.6 167.4c2.5-3 6.3-8 13-10.5 4-1.5 8.5-3 9.8-5.3"
    ],
    [
      "vein",
      "m116.6 152.6c-2 3.3-4.2 7.3-4.7 12.5"
    ],
    [
      "vein",
      "m122.1 151.1c-2 2.3-4.2 5.8-5.5 10.3"
    ],
    [
      "accent",
      "m117.4 152.1-0.3 2.3c3-4.5 6.1-6 6.8-5.3h-0.3 0.4-0.4v0.3-0.3h0.3l0.7-0.2-1 0.2 1.8-0.2c-1.3 4.5 5.5 3.7 8 1 0.5-0.5 0 0.7-3 4.5-0.5 2.5-3 5.2-3 5.2h0.7"
    ],
    [
      "frame",
      "m130.3 176.4c2.1 0 0 1 0 1 1.1 0-0.7-1 0-1z"
    ],
    [
      "frame",
      "m129.9 39.1c1.6 0 0-0.7 1-0.7 0.5 0-0.8 0.7-1 0.7z"
    ],
    [
      "leaf",
      "m106.4 58.4c6.5 2.2 17.7 10.7 21.7 25l1 2.5c-2.5-6.3 2.5-13.8 6-22.5l1.3-1-0.5 2.7 0.5 53.8-1.5 1.5v-54.3c-3.3 1.8-4.5 9.3-5.8 19.8 2.3 7 2 20.5-0.2 32.5 1.5-13.5-0.3-23-10.3-31l1.8-1c4.2 3 7.5 8 8.2 11.7l-1.2-7.5c-1.8-7.7-9.3-24.7-21.5-30.5l0.5-1.7z"
    ],
    [
      "petal",
      "m97.9 158.1c1.7-1.2 1.2-0.5 2.2-2 1-1.7 4-1.7 2.5-8l-0.2-2.5c-1.8 0.3-3.3 4.5-3.3 4.5l-1.2 8z"
    ],
    [
      "petal",
      "m96.4 139.6c-1.8 0.5-2.3 4.5-1 5.5l2.7 5.3 2-1.8c-0.5-4.7-5.6-5-3.7-9z"
    ],
    [
      "petal",
      "m89.6 141.4 0.5 1-1.5-1.3 0.3 2-1.3-0.5 0.5 1.3-2.6 0.2c1.1 1 0.4 4.5 0.4 4.5v3.8l2.5 5.5 5 2.7 3.2 3.3c2 2 4 0.7 2.5-3.3l-1.2-2 1.5-6.5c-0.8-4.7-3.3-6.7-9-10.7h-0.8z"
    ],
    [
      "leaf",
      "m86.6 148.1c-2.1-2-5.2-2.7-6.5-0.2 2.8-1.3 3.3 4 4.5 5.7l2 3 3.3 3.8 5.7-0.3-3.2-1c-5-1.5-7.5-4.7-5.8-11z"
    ],
    [
      "vein",
      "m88.6 142.6c-2.2 9.5-3.1 16.5 7.5 17.8"
    ],
    [
      "vein",
      "m91.1 145.9c0.8 3.2-3.2 11.7 5 14.5"
    ],
    [
      "vein",
      "m92.6 153.9c-0.2 3.2 1.8 5.2 4 6"
    ],
    [
      "vein",
      "m92.1 147.1c-0.2 5.3 4.5 6.3 4.5 7.8v5c4.5-4.3 2-10.3-5.5-14"
    ],
    [
      "vein",
      "m89.9 141.6c0.2 4.8 8.7 3.5 8.7 11.8"
    ],
    [
      "vein",
      "m89.1 141.6c2.8 4.3 10.3 4.3 10 12.3"
    ],
    [
      "leaf",
      "m79.4 153.9c4.5-0.3 5.1 8.5 13.2 6.5-4.5-2.3-6-1.3-8.5-4.8-1.5-2.2-3-2.2-4.7-1.7z"
    ],
    [
      "secondary",
      "m103.6 80.6c3-0.7 3.3 3 5.5 3.5v0.5c-4 0.8-8.5 4.8-7.5 8.8 1 3 3.8 1 3-0.5-3.2 1.5-2.5-3 1.3-5 2.5-1.3 2.5 0.5 5 0.5 3 0 2.5-2 5-2s7.5 3.5 8.7 5.2l-1.2-2.5-5.8-4v-0.5l-0.5-2.7-4.7-3.5-1.5 1.7-7.3 0.5z"
    ],
    [
      "vein",
      "m109.1 84.6c4.8 0 7.5-1 10.8 1.8"
    ],
    [
      "vein",
      "m108.1 80.4c2.8 0.7 6 2.5 8.3 3.7"
    ],
    [
      "secondary",
      "m103.6 80.4c1.3-2 4.3-2.3 7.5-1l0.5-1c1.3 2 5.3 0.2 6 4.7l-0.5 2.3-4.5-1.3-5 0.8 4-0.8c-1.7 0-4-3-4.5-3.2l-3.5-0.5z"
    ],
    [
      "accent",
      "m122.9 133.6c1 0.8 2.2-0.2 2.7-1.5 2.5-3.7 3-1 3.3 1.3 0.7 2.2 2.2 3.5 2.7 3.5h-0.5 0.5-0.5 0.5l2.5 0.7v-1c1 0.8 5.5 2.8 6 2.3-1.5-1.8-2.5-6-2-6.3h1c-2.5-6.7-7.7-6.5-13.5-3.2l-2.7 4.2z"
    ],
    [
      "vein",
      "m125.6 129.9c5-0.3 6.8 0.7 8.5 6.7"
    ],
    [
      "vein",
      "m130.6 129.4c2.5 1.5 6 4 7.3 6.7"
    ],
    [
      "vein",
      "m131.1 130.9c3.3-0.3 5.8 0.5 6.8 0.7"
    ],
    [
      "leaf",
      "m120.4 51.6c-4.8-1.7-6.5 6.3-3.3 5.8 1.5 0 2.3-2.5 3.5-2.5l-0.2-3.3z"
    ],
    [
      "leaf",
      "m119.1 53.9c-4.5-2.5-5-7 0.5-9.5l2.3-2 0.2-2.3 2.3 0.8-0.5 2.5 0.5 4-5.3 6.5z"
    ],
    [
      "leaf",
      "m117.1 52.6c-1.7-4.5 4.8-8.2 6.5-10.2l-0.2-2c1.5 2.7 0.7 2.7 1.2 3l-7.5 9.2z"
    ],
    [
      "leaf",
      "m116.9 51.6c-0.8-4.2 5-6.7 6.7-9.2v-2c0.5 1.7 1.3 2.5 2 2.2l-8.7 9z"
    ],
    [
      "leaf",
      "m117.6 52.6c-1-5 4.8-7.2 6.5-9l1.8-1.5 0.2 0.5 0.3-1.5v2.5l-1.3 6.3-6 4-1.5-1.3z"
    ],
    [
      "leaf",
      "m125.1 42.4-0.7 1.2c-4.8 3-9.8 5.3-7.3 9l2 1.3 6-11.5z"
    ],
    [
      "leaf",
      "m124.9 41.9 0.7 0.2 0.8 0.5v-1.5l-0.5 2.3 1.2-1.3-0.2 1.8 1.2-2.8-0.7 2.3-1 3.5-4.5 7-3.8-0.3c-2-4.5 3.5-7 6.8-9.2v-2.5z"
    ],
    [
      "leaf",
      "m125.1 43.4 1-1-0.2 1.5 1.7-2.5-1.2 2.5 1.2-1-1.2 2.5-6 8.7-2.8-1.5c-0.7-3.7 4-6.2 7.5-9.2z"
    ],
    [
      "leaf",
      "m117.9 53.9c-1.8-4.8 3.7-7 7.2-9.5l0.8-1.3 0.5 0.5v-1.5l-0.3 2.3 1.3-1.5-0.5 2.2-0.5 1.8-6 7h-2.5z"
    ],
    [
      "leaf",
      "m124.9 43.4 0.7-0.5-0.2 1.5 0.5-1 0.2 0.7 0.8-1.2-0.5 1.5v2l-5.8 7.7-3-1.5c-1-3.2 3.8-6.2 7.3-9.2z"
    ],
    [
      "leaf",
      "m125.1 43.4 1-0.8-0.2 1.3 1.7-1.3-1.7 2.3 1.7-1.3-1.5 1.8-5.5 8.5-2.5-1.3c-1-3.2 3.8-6.2 7-9.2z"
    ],
    [
      "leaf",
      "m125.6 43.4 0.3 0.2 1-0.7-0.5 1.5v1.7l-5.8 7.8-2.5-1.3c-1-3.2 4.3-6.2 7.5-9.2z"
    ],
    [
      "vein",
      "m117.1 51.6c-0.5-3.7 5.3-5.7 7.8-8.2l0.2-1 0.5 0.2"
    ],
    [
      "leaf",
      "m124.6 45.4c0.8-1 2.5-2.5 1.5-2 0.3-1 0.3-0.8 0.3 0.2l1-1-0.3 1 1-1-1.2 1.8 0.5-0.8-0.5 1.8h-2.3z"
    ],
    [
      "leaf",
      "m124.9 54.4 0.2-9 0.5-1.8c0.8 0 0.5-0.2 1.3-0.7l-0.5 1.2 0.5-0.5 0.5-0.2-2.5 11z"
    ],
    [
      "leaf",
      "m118.1 53.6c2 1.5 7 2.5 9.3-1 1.2-1.7 3-4.2 3-4.2l-1-0.3-8.3 5.8-3-0.3z"
    ],
    [
      "leaf",
      "m118.1 53.6c3.8 2 5 1 6.8 0.3 2-0.8 4.2-4.5 5.5-5.5v-0.5 0.5-0.5 0.5c0.2-0.8 0-0.5 0 0v-0.5 0.5-0.5l0.2 0.5-0.2-0.5 0.2 0.5-0.2-0.5 0.2 0.5h-0.2c0.2 0 0 0 0 0"
    ],
    [
      "leaf",
      "m118.1 53.6c5.5 0.5 9.5-2.7 7.5-9.5l-1 1.3c-1.2 2.2 1.3 5.7-6.5 8.2z"
    ],
    [
      "leaf",
      "m125.1 43.6 0.5-0.2-0.7 2c1.2-0.8 2.5-2 2.5-2.8l-0.5 1.5 0.2-0.2 0.5-0.8-2.5 0.5z"
    ],
    [
      "leaf",
      "m125.6 43.9c0.5-0.5 0-0.5 0.8-1.3l-0.3 1.3 0.8-0.5-0.5 1-0.8-0.5z"
    ],
    [
      "leaf",
      "m124.9 45.4c1.5-1.5 3-2.5 2.7-2.3 2 4 0 8-3.5 9.8l-3.5 1.2c4.5-3 0.8-6.2 4.3-8.7z"
    ],
    [
      "leaf",
      "m119.1 53.9c2.3 0.7 4.8-1.3 6-2l-1.5 1.7-2.2 0.3h-2.3z"
    ],
    [
      "leaf",
      "m117.9 56.6c-1.8 5.5-0.3 9.8 3.5 14l2 2.5-2.3-1.5-4.2-6.2c-1.5-3.3-1.5-8 0-9l1 0.2z"
    ],
    [
      "leaf",
      "m128.6 73.9c-1.2-4.8 0.5-7.3 1.8-8.3l1.2-1.5 0.5 1.3 2-2 1-0.5-1 7.7-3 11-1.2 2.5-6.5-12.2v-1.3c1.7-1.5 3 2.8 4 3.3h1.2z"
    ],
    [
      "vein",
      "m129.9 81.6c1.5-9.7 6.7-19.2 13.2-18.2"
    ],
    [
      "accent",
      "m133.4 63.9 2.7-0.8c3.8-2.5 6.3-1.7 7.3 0.3-3.3-0.8-8.3 1-7 3.2l-0.8 4.8 1.5-0.8c-1.2 3.5-1.2 9.3-6 10.5l-3.2 0.5 1-4.7 1.5-10.8 3-2.2z"
    ],
    [
      "vein",
      "m128.6 79.1c2-3.2 4.8-5.5 7.3-7"
    ],
    [
      "vein",
      "m128.4 73.6c2.5-2.2 5-4.7 7.5-5.7"
    ],
    [
      "leaf",
      "m120.6 53.9c4 1.7 5.8-1.3 8.8-3.8 1.7-2.5 1.7-2.5 1-1.7 2.2-1 0 0 0 0v-0.5 0.5h0.2-0.2 0.5-0.5 0.7-0.7 0.7-0.7 0.7-0.7 0.7-0.7 0.7-0.7 0.7-0.7 0.7-0.7 0.7-0.7c0.2 0 0 0 0 0"
    ],
    [
      "leaf",
      "m97.6 121.1-3.5-4c-1.5-4.5-3.3-3-4.7-3 3.5 0 2.2 4 5 5.8l3.2 1.2z"
    ],
    [
      "leaf",
      "m97.6 124.6c-4.5-0.7-5-7-8.5-4.5 2.5-3.7 5.5 0.5 5.5 0.5 2.8 4.3 6 3.3 8.5 2.8l0.5 0.2-6 1z"
    ],
    [
      "petal",
      "m93.6 113.9c1.5 0.7 0.5 6.2 6.3 9l3.5 0.5 0.2 0.2 1.5 2.5 1.3 0.8c1.2 0.7 4 1 1.7-4l-2.5-3.3-5.5-7.5-7-1.2 0.5 3z"
    ],
    [
      "vein",
      "m94.6 109.1c2.3 5.5-3 13.5 8 14"
    ],
    [
      "vein",
      "m94.6 108.4c3.5 4.5-1.7 12.7 8 14.5"
    ],
    [
      "vein",
      "m95.6 107.9c4 4.5-1.2 12.2 7.8 15"
    ],
    [
      "petal",
      "m95.6 107.9c1.3 5.5 4.8 3.5 4 10.2l3.8 4.8 2.5 1 1.2-5-0.2-7.5-8.8-4.5-0.5 1.5-0.5-1-0.2 1.5-0.8-1.3 0.3 1.5-0.8-1.2z"
    ],
    [
      "vein",
      "m96.9 108.9c1.7 5.2 8.5 2.5 8.7 11"
    ],
    [
      "vein",
      "m97.6 108.4c1.8 4 9.5 2.7 8 11.5"
    ],
    [
      "vein",
      "m98.1 107.1c1.5 3.8 9.8-0.2 8.8 11.8"
    ],
    [
      "petal",
      "m104.1 123.6 2 3.3c2 1.5 3.3-0.5 3.3-0.5 1.2-2.8-3.3-5.3-3-6.8l-2.3 4z"
    ],
    [
      "leaf",
      "m106.4 120.6c1.7-2.7 2.7-5.2 0.7-8.7l-0.2-1.5 1.5 1.5c1.7 2.5 0.7 7-2 8.7z"
    ],
    [
      "petal",
      "m106.4 120.6c6.5-7.5-1.3-11.5-2.3-11.5l-3.5-1.2-2.5-1 2 3 6.3 5.2v5.5z"
    ],
    [
      "petal",
      "m105.6 122.6c2-3 2.8-8.2-2.5-11.7l-3-1.5-2-2.5-0.5 2.5c0.3 4.7 7 8.5 7 10.5l1 2.7z"
    ],
    [
      "leaf",
      "m105.6 122.6c0-6.5-6.2-3.7-7-8.7l-3-6 2 3 8 6.2v5.5z"
    ],
    [
      "butterfly",
      "m102.6 57.1c-4.2-0.2-12.5-2.5-14-2.2l1.5 0.7 2.5 0.3 2.5 1.2h7.5z"
    ],
    [
      "secondary",
      "m105.1 121.6c0 1.5 4.3-2 3.3-8.7 2 2.7-1.8 7.5-2 7.7l-1.3 1z"
    ],
    [
      "secondary",
      "m105.1 120.6c2.8-2.7 4-11.5-4.5-12.2l4 1.2c3 2 3.8 5.3 2.5 8l-2 3z"
    ],
    [
      "secondary",
      "m105.6 120.6c2.3-1.2 3.8-6.5 2.5-9-0.7-4.2 2-4 1-3.2-2.5 2 2.5 6.2-3.5 12.2z"
    ],
    [
      "leaf",
      "m120.4 53.9c1.7-0.3 4.7-1.8 4.7-8.5"
    ]
  ];

  // lib/jugend-frame/types.ts
  function isJugendFrameStyle(value) {
    return value === "jugend" || value === "whiplash" || value === "canopy" || value === "iris" || value === "dragonfly";
  }

  // standalone/jugend-ui.ts
  var SVG_NS = "http://www.w3.org/2000/svg";
  var COLOR_TOKEN_VARS = {
    ink: "var(--jugend-ink)",
    stem: "var(--jugend-stem)",
    leaf: "var(--jugend-leaf)",
    petalPrimary: "var(--jugend-petal-primary)",
    petalSecondary: "var(--jugend-petal-secondary)",
    center: "var(--jugend-center)",
    none: "none"
  };
  var VALID_SCALES = new Set(["card", "tile", "button", "badge"]);
  var uidCounter = 0;
  function nextUid(prefix) {
    uidCounter += 1;
    return `jugend-${prefix}-${uidCounter}`;
  }
  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined)
          node.setAttribute(k, String(v));
      }
    }
    return node;
  }
  function resolveColorToken(token) {
    if (!token)
      return "none";
    return COLOR_TOKEN_VARS[token];
  }
  function parseFrameStyle(value) {
    if (!value)
      return null;
    if (value === "panel")
      return "panel";
    return isJugendFrameStyle(value) ? value : null;
  }
  function parseScale(value) {
    if (!value)
      return null;
    return VALID_SCALES.has(value) ? value : null;
  }
  function isInButtonGroup(el) {
    return Boolean(el.parentElement?.classList.contains("btn-group"));
  }
  function getFrameConfig(el) {
    const attrFrame = el.getAttribute("data-jugend-frame");
    if (attrFrame === "none")
      return null;
    const explicitStyle = parseFrameStyle(attrFrame);
    const explicitScale = parseScale(el.getAttribute("data-jugend-scale"));
    const attrEmphasized = el.hasAttribute("data-jugend-emphasized") || el.getAttribute("data-emphasized") === "true" || el.classList.contains("btn-emphasized") || el.classList.contains("badge-emphasized");
    const attrSplit = el.hasAttribute("data-jugend-split-layers");
    const attrHideAccent = el.hasAttribute("data-jugend-hide-accent-strokes");
    const attrForceTop = el.getAttribute("data-jugend-force-top-crest");
    const forceTopCrest = attrForceTop === "true" ? true : attrForceTop === "false" ? false : undefined;
    if (el.classList.contains("btn") && !isInButtonGroup(el)) {
      return {
        frameStyle: explicitStyle ?? "jugend",
        scale: explicitScale ?? "button",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: true
      };
    }
    if (el.classList.contains("btn-group")) {
      return {
        frameStyle: explicitStyle ?? "jugend",
        scale: explicitScale ?? "button",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: true,
        hideAccentStrokes: true,
        trackHover: false
      };
    }
    if (el.classList.contains("card") && !el.classList.contains("card-teaser")) {
      const isSm = el.classList.contains("card-sm") || el.getAttribute("data-size") === "sm";
      return {
        frameStyle: explicitStyle ?? "jugend",
        scale: explicitScale ?? (isSm ? "tile" : "card"),
        emphasized: attrEmphasized,
        forceTopCrest: forceTopCrest ?? (isSm ? false : undefined),
        splitLayers: true,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("badge")) {
      return {
        frameStyle: explicitStyle ?? "whiplash",
        scale: explicitScale ?? "badge",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("alert")) {
      return {
        frameStyle: explicitStyle ?? "panel",
        scale: explicitScale ?? "tile",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("blockquote")) {
      return {
        frameStyle: explicitStyle ?? "whiplash",
        scale: explicitScale ?? "tile",
        emphasized: attrEmphasized,
        forceTopCrest: forceTopCrest ?? false,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("empty")) {
      return {
        frameStyle: explicitStyle ?? "jugend",
        scale: explicitScale ?? "card",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("table-wrap")) {
      return {
        frameStyle: explicitStyle ?? "jugend",
        scale: explicitScale ?? "card",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("accordion")) {
      return {
        frameStyle: explicitStyle ?? "iris",
        scale: explicitScale ?? "card",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("tab-trigger")) {
      return {
        frameStyle: explicitStyle ?? "jugend",
        scale: explicitScale ?? "button",
        emphasized: true,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("tab-content")) {
      return {
        frameStyle: explicitStyle ?? "jugend",
        scale: explicitScale ?? "card",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("pagination-link") && (el.getAttribute("aria-current") === "page" || el.classList.contains("active") || el.getAttribute("data-active") === "true")) {
      return {
        frameStyle: explicitStyle ?? "whiplash",
        scale: explicitScale ?? "button",
        emphasized: true,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("heading-dragonfly")) {
      return {
        frameStyle: explicitStyle ?? "dragonfly",
        scale: explicitScale ?? "button",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (el.classList.contains("progress") && !el.classList.contains("progress-iris") && el.getAttribute("data-variant") !== "iris") {
      return {
        frameStyle: explicitStyle ?? "jugend",
        scale: explicitScale ?? "badge",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: true,
        hideAccentStrokes: attrHideAccent,
        trackHover: false
      };
    }
    if (explicitStyle) {
      return {
        frameStyle: explicitStyle,
        scale: explicitScale ?? "card",
        emphasized: attrEmphasized,
        forceTopCrest,
        splitLayers: attrSplit,
        hideAccentStrokes: attrHideAccent,
        trackHover: el.tagName === "BUTTON" || el.tagName === "A"
      };
    }
    return null;
  }
  var frameStates = new WeakMap;
  var internallyRemovedNodes = new WeakSet;
  var resizeCallbacks = new WeakMap;
  var sharedResizeObserver = null;
  function removeInternalNode(node) {
    if (!node)
      return;
    internallyRemovedNodes.add(node);
    node.remove();
  }
  function isJugendInjectedNode(node) {
    return node instanceof Element && (node.hasAttribute("data-jugend-svg") || node.hasAttribute("data-jugend-ornament"));
  }
  function getResizeObserver() {
    if (typeof window === "undefined" || typeof ResizeObserver === "undefined") {
      return null;
    }
    if (!sharedResizeObserver) {
      sharedResizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const cb = resizeCallbacks.get(entry.target);
          if (cb)
            cb();
        }
      });
    }
    return sharedResizeObserver;
  }
  function observeResize(el, cb) {
    const ro = getResizeObserver();
    if (!ro)
      return;
    resizeCallbacks.set(el, cb);
    ro.observe(el);
  }
  function resolveFillColor(emphasized, hovered) {
    return emphasized ? hovered ? "var(--jugend-emphasized-hover)" : "var(--jugend-emphasized-bg)" : hovered ? "var(--jugend-surface-hover)" : "var(--jugend-surface)";
  }
  function appendForegroundPaths(target, paths) {
    for (const d of paths.accentFills) {
      target.appendChild(svgEl("path", {
        d,
        fill: "var(--jugend-accent-fill)",
        stroke: "var(--jugend-ink)",
        "stroke-width": Math.max(0.8, paths.accentStrokeWidth * 0.72),
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }));
    }
    for (const d of paths.primaryStrokes) {
      target.appendChild(svgEl("path", {
        d,
        fill: "none",
        stroke: "var(--jugend-ink)",
        "stroke-width": paths.strokeWidth,
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }));
    }
    if (paths.solidFills) {
      for (const d of paths.solidFills) {
        target.appendChild(svgEl("path", { d, fill: "var(--jugend-ink)" }));
      }
    }
    if (paths.colorLayers) {
      for (const layer of paths.colorLayers) {
        target.appendChild(svgEl("path", {
          d: layer.d,
          fill: resolveColorToken(layer.fill),
          "fill-opacity": layer.fillOpacity,
          stroke: resolveColorToken(layer.stroke),
          "stroke-width": layer.strokeWidth,
          "stroke-opacity": layer.strokeOpacity,
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        }));
      }
    }
  }
  function updateFrameFillOnly(el) {
    const state = frameStates.get(el);
    const config = getFrameConfig(el);
    if (!state || !config)
      return;
    const color = resolveFillColor(config.emphasized, state.hovered);
    if (state.gradientStops.length > 0) {
      for (const stop of state.gradientStops) {
        stop.setAttribute("stop-color", color);
      }
    } else if (state.fillPathEl) {
      state.fillPathEl.setAttribute("fill", color);
    }
  }
  function renderFrame(el, force = false) {
    const config = getFrameConfig(el);
    let state = frameStates.get(el);
    if (!config) {
      if (state) {
        removeInternalNode(state.bgSvg);
        removeInternalNode(state.fgSvg);
        state.bgSvg = null;
        state.fgSvg = null;
      }
      return;
    }
    if (!state) {
      state = {
        width: 0,
        height: 0,
        hovered: false,
        gradientId: nextUid("grad"),
        bgSvg: null,
        fgSvg: null,
        fillPathEl: null,
        gradientStops: [],
        hoverBound: false
      };
      frameStates.set(el, state);
    }
    if (config.trackHover && !state.hoverBound) {
      state.hoverBound = true;
      el.addEventListener("mouseenter", () => {
        const s = frameStates.get(el);
        if (!s)
          return;
        s.hovered = true;
        updateFrameFillOnly(el);
      });
      el.addEventListener("mouseleave", () => {
        const s = frameStates.get(el);
        if (!s)
          return;
        s.hovered = false;
        updateFrameFillOnly(el);
      });
    }
    const rect = el.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1)
      return;
    if (!force && state.bgSvg && state.bgSvg.isConnected && (!config.splitLayers || Boolean(state.fgSvg?.isConnected)) && Math.abs(state.width - rect.width) < 0.5 && Math.abs(state.height - rect.height) < 0.5) {
      return;
    }
    state.width = rect.width;
    state.height = rect.height;
    const safeW = Math.max(24, rect.width);
    const safeH = Math.max(20, rect.height);
    const paths = buildJugendFramePaths(config.frameStyle, {
      width: safeW,
      height: safeH,
      scale: config.scale,
      forceTopCrest: config.forceTopCrest
    });
    const fillColor = resolveFillColor(config.emphasized, state.hovered);
    if (!state.bgSvg || !state.bgSvg.isConnected) {
      state.bgSvg = svgEl("svg", {
        "aria-hidden": "true",
        "data-jugend-svg": "bg",
        class: "jugend-frame-svg jugend-frame-bg",
        preserveAspectRatio: "none"
      });
      el.prepend(state.bgSvg);
    }
    state.bgSvg.setAttribute("viewBox", `0 0 ${safeW} ${safeH}`);
    state.bgSvg.replaceChildren();
    state.gradientStops = [];
    if (paths.fadeDirection) {
      const defs = svgEl("defs");
      const grad = svgEl("linearGradient", {
        id: state.gradientId,
        x1: "0",
        y1: paths.fadeDirection === "bottom" ? "0" : "1",
        x2: "0",
        y2: paths.fadeDirection === "bottom" ? "1" : "0"
      });
      const stopsSpec = [
        ["0%", 1],
        ["35%", 0.92],
        ["65%", 0.55],
        ["85%", 0.18],
        ["100%", 0]
      ];
      for (const [offset, opacity] of stopsSpec) {
        const stop = svgEl("stop", {
          offset,
          "stop-color": fillColor,
          "stop-opacity": opacity
        });
        grad.appendChild(stop);
        state.gradientStops.push(stop);
      }
      defs.appendChild(grad);
      state.bgSvg.appendChild(defs);
    }
    const fillEl = svgEl("path", {
      d: paths.fillPath,
      fill: paths.fadeDirection ? `url(#${state.gradientId})` : fillColor,
      class: "jugend-frame-fill"
    });
    state.fillPathEl = fillEl;
    state.bgSvg.appendChild(fillEl);
    if (!config.hideAccentStrokes) {
      for (const d of paths.accentStrokes) {
        state.bgSvg.appendChild(svgEl("path", {
          d,
          fill: "none",
          stroke: "var(--jugend-stroke-accent)",
          "stroke-width": paths.accentStrokeWidth,
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        }));
      }
    }
    if (config.splitLayers) {
      if (!state.fgSvg || !state.fgSvg.isConnected) {
        state.fgSvg = svgEl("svg", {
          "aria-hidden": "true",
          "data-jugend-svg": "fg",
          class: "jugend-frame-svg jugend-frame-fg",
          preserveAspectRatio: "none"
        });
        el.appendChild(state.fgSvg);
      }
      state.fgSvg.setAttribute("viewBox", `0 0 ${safeW} ${safeH}`);
      state.fgSvg.replaceChildren();
      appendForegroundPaths(state.fgSvg, paths);
      state.fgSvg.classList.add("is-measured");
    } else {
      if (state.fgSvg) {
        removeInternalNode(state.fgSvg);
        state.fgSvg = null;
      }
      appendForegroundPaths(state.bgSvg, paths);
    }
    state.bgSvg.classList.add("is-measured");
  }
  function getTeaserPathStyle(role) {
    switch (role) {
      case "surface":
        return { fill: "var(--jugend-surface)", stroke: "none", class: "jugend-teaser-surface" };
      case "frame":
        return { fill: "var(--jugend-stem)", stroke: "var(--jugend-ink)", "stroke-width": 0.4 };
      case "leaf":
        return { fill: "var(--jugend-leaf)", stroke: "var(--jugend-ink)", "stroke-width": 0.28 };
      case "petal":
        return { fill: "var(--jugend-petal-primary)", stroke: "var(--jugend-ink)", "stroke-width": 0.28 };
      case "accent":
        return { fill: "var(--jugend-petal-secondary)", stroke: "var(--jugend-ink)", "stroke-width": 0.28 };
      case "secondary":
        return { fill: "var(--jugend-stem)", stroke: "var(--jugend-ink)", "stroke-width": 0.28 };
      case "butterfly":
        return { fill: "var(--jugend-center)", stroke: "var(--jugend-ink)", "stroke-width": 0.32 };
      case "butterflyVein":
        return { fill: "none", stroke: "var(--jugend-ink)", "stroke-width": 0.2, "stroke-opacity": 0.68 };
      case "vein":
        return { fill: "none", stroke: "var(--jugend-ink)", "stroke-width": 0.18, "stroke-opacity": 0.62 };
    }
  }
  function enhanceTeaser(el) {
    if (el.querySelector(':scope > [data-jugend-ornament="teaser"]'))
      return;
    const svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-svg": "",
      "data-jugend-ornament": "teaser",
      viewBox: "0 0 150 218",
      class: "jugend-teaser-svg",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    });
    for (const [role, d] of TEASER_SVG_PATHS) {
      svg.appendChild(svgEl("path", { d, ...getTeaserPathStyle(role) }));
    }
    el.prepend(svg);
  }
  function enhanceAvatar(el) {
    if (!el.querySelector(':scope > [data-jugend-ornament="avatar"]')) {
      const svg = svgEl("svg", {
        "aria-hidden": "true",
        "data-jugend-svg": "",
        "data-jugend-ornament": "avatar",
        viewBox: "0 0 100 100",
        class: "jugend-avatar-ring",
        fill: "none"
      });
      svg.innerHTML = `
      <circle cx="50" cy="50" r="45.5" stroke="var(--jugend-ink)" stroke-width="1.8" />
      <circle cx="50" cy="50" r="41" stroke="var(--jugend-stem)" stroke-width="1.2" stroke-dasharray="16 6" />
      <circle cx="50" cy="50" r="37.5" stroke="var(--jugend-ink)" stroke-width="1.1" />
      <path d="M50 0.5 C53 4.5, 53 8.5, 50 11.5 C47 8.5, 47 4.5, 50 0.5 Z" fill="var(--jugend-petal-primary)" stroke="var(--jugend-ink)" stroke-width="1.1" />
      <path d="M44 7.5 C38 6, 33 8, 29 12.5 M56 7.5 C62 6, 67 8, 71 12.5" stroke="var(--jugend-stem)" stroke-width="1.25" stroke-linecap="round" />
      <path d="M50 99.5 C52.5 96, 52.5 92.5, 50 90 C47.5 92.5, 47.5 96, 50 99.5 Z" fill="var(--jugend-petal-secondary)" stroke="var(--jugend-ink)" stroke-width="1.05" />
      <circle cx="4.5" cy="50" r="2.6" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="1.0" />
      <circle cx="95.5" cy="50" r="2.6" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="1.0" />
    `;
      el.appendChild(svg);
    }
    const img = el.querySelector(".avatar-img, img");
    if (img && !img.dataset.jugendBound) {
      img.dataset.jugendBound = "1";
      const hideOnError = () => {
        img.style.display = "none";
      };
      img.addEventListener("error", hideOnError);
      if (img.complete && img.naturalWidth === 0)
        hideOnError();
    }
  }
  function enhanceBlockquote(el) {
    if (el.querySelector(':scope > [data-jugend-ornament="quote"]'))
      return;
    const svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-ornament": "quote",
      viewBox: "0 0 28 20",
      class: "jugend-quote-ornament",
      fill: "currentColor"
    });
    svg.innerHTML = `
    <path d="M11 3 C6 3 2.5 6.8 2.5 11.5 C2.5 15.2 5 17.8 8.2 17.8 C10.8 17.8 12.6 16 12.6 13.6 C12.6 11.4 10.9 9.8 8.7 9.8 C7.9 9.8 7.2 10 6.6 10.4 C7.1 7.4 9.2 5.4 12.2 4.6 Z" />
    <path d="M24.5 3 C19.5 3 16 6.8 16 11.5 C16 15.2 18.5 17.8 21.7 17.8 C24.3 17.8 26.1 16 26.1 13.6 C26.1 11.4 24.4 9.8 22.2 9.8 C21.4 9.8 20.7 10 20.1 10.4 C20.6 7.4 22.7 5.4 25.7 4.6 Z" />
  `;
    const bgSvg = el.querySelector(':scope > [data-jugend-svg="bg"]');
    if (bgSvg) {
      bgSvg.after(svg);
    } else {
      el.prepend(svg);
    }
  }
  function enhanceHeadingWhiplash(el) {
    if (el.querySelector(':scope > [data-jugend-ornament="flourish"]'))
      return;
    const svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-ornament": "flourish",
      viewBox: "0 0 220 16",
      preserveAspectRatio: "none",
      class: "jugend-heading-flourish",
      fill: "none"
    });
    svg.innerHTML = `
    <path d="M4 8 H88 C96 8 101 2.2 110 2.2 C119 2.2 124 8 132 8 H216" stroke="var(--jugend-ink)" stroke-width="1.15" stroke-linecap="round" vector-effect="non-scaling-stroke" />
    <path d="M22 8 C46 8 68 13.5 92 10.8 C101 9.8 105 13.5 110 13.5 C115 13.5 119 9.8 128 10.8 C152 13.5 174 8 198 8" stroke="var(--jugend-stem)" stroke-width="1.5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
    <polygon points="110,2 116,8 110,14 104,8" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="0.9" vector-effect="non-scaling-stroke" />
    <polygon points="12,5.5 15,8 12,10.5 9,8" fill="var(--jugend-petal-primary)" stroke="var(--jugend-ink)" stroke-width="0.7" vector-effect="non-scaling-stroke" />
    <polygon points="208,5.5 211,8 208,10.5 205,8" fill="var(--jugend-petal-primary)" stroke="var(--jugend-ink)" stroke-width="0.7" vector-effect="non-scaling-stroke" />
  `;
    el.appendChild(svg);
  }
  function enhanceAccordionTrigger(el) {
    if (el.querySelector(':scope > [data-jugend-ornament="disclosure"]'))
      return;
    const svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-ornament": "disclosure",
      viewBox: "0 0 22 22",
      class: "jugend-disclosure-icon",
      fill: "none"
    });
    svg.innerHTML = `
    <circle cx="11" cy="11" r="9" fill="var(--jugend-pill-bg)" stroke="currentColor" stroke-width="1.15" />
    <path d="M6.5 8.8 C8.5 9.1 9.8 10.8 11 13.6 C12.2 10.8 13.5 9.1 15.5 8.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
  `;
    el.appendChild(svg);
  }
  function createOrganicArrowSvg(direction) {
    const svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-ornament": "arrow",
      viewBox: "0 0 18 12",
      class: direction === "left" ? "jugend-organic-arrow jugend-organic-arrow-left" : "jugend-organic-arrow",
      fill: "none"
    });
    svg.innerHTML = `
    <path d="M1 6 C4.5 3.5, 8 8.5, 13.5 6" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
    <path d="M11.5 3.4 L16 6 L11.5 8.6" stroke="var(--jugend-ink)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" />
  `;
    return svg;
  }
  function enhanceBreadcrumbOrPagination(el) {
    if (el.classList.contains("breadcrumb-separator") && el.childElementCount === 0 && !el.textContent?.trim()) {
      el.appendChild(createOrganicArrowSvg("right"));
    } else if ((el.classList.contains("breadcrumb-ellipsis") || el.classList.contains("pagination-ellipsis")) && !el.querySelector('[data-jugend-ornament="ellipsis"]')) {
      const dots = document.createElement("span");
      dots.setAttribute("aria-hidden", "true");
      dots.setAttribute("data-jugend-ornament", "ellipsis");
      dots.className = "jugend-ellipsis-dots";
      dots.innerHTML = `<span></span><span class="jugend-ellipsis-center"></span><span></span>`;
      el.prepend(dots);
    } else if (el.classList.contains("pagination-prev") && !el.querySelector("svg")) {
      el.prepend(createOrganicArrowSvg("left"));
    } else if (el.classList.contains("pagination-next") && !el.querySelector("svg")) {
      el.appendChild(createOrganicArrowSvg("right"));
    }
  }
  function irisLeafPath(lx, ly, dx, dy, sz) {
    const f = (n) => n.toFixed(2);
    return `M ${f(lx)} ${f(ly)} C ${f(lx + dx * sz * 0.4 - dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 + dx * sz * 0.35)}, ${f(lx + dx * sz * 0.9 - dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 + dx * sz * 0.25)}, ${f(lx + dx * sz * 1.25)} ${f(ly + dy * sz * 1.25)} C ${f(lx + dx * sz * 0.9 + dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 - dx * sz * 0.25)}, ${f(lx + dx * sz * 0.4 + dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 - dx * sz * 0.35)}, ${f(lx)} ${f(ly)} Z`;
  }
  function renderIrisSeparator(el) {
    const vertical = el.classList.contains("separator-vertical") || el.getAttribute("aria-orientation") === "vertical";
    const rect = el.getBoundingClientRect();
    const w = Math.max(80, vertical ? 40 : rect.width || 640);
    const h = Math.max(40, vertical ? rect.height || 260 : 40);
    const f = (n) => n.toFixed(2);
    const strokes = [];
    const fills = [];
    const centerPetals = [];
    if (!vertical) {
      const cy = h * 0.58;
      const cx = w / 2;
      const endPad = 18;
      const x0 = endPad;
      const x1 = w - endPad;
      const halfLen = Math.max(20, cx - endPad);
      strokes.push(`M ${f(x0)} ${f(cy)} L ${f(x1)} ${f(cy)}`);
      const fanSpecs = [
        [-4.5, -0.88, -0.47, 10.5, "var(--jugend-petal-primary)", 0.52],
        [4.5, 0.88, -0.47, 10.5, "var(--jugend-petal-primary)", 0.52],
        [-2, -0.52, -0.85, 12, "var(--jugend-petal-secondary)", 0.72],
        [2, 0.52, -0.85, 12, "var(--jugend-petal-secondary)", 0.72],
        [0, 0, -1, 13.5, "var(--jugend-petal-secondary)", 0.72]
      ];
      for (const [ox, dx, dy, sz, fill, fillOpacity] of fanSpecs) {
        centerPetals.push({ d: irisLeafPath(cx + ox, cy - 0.5, dx, dy, sz), fill, fillOpacity });
      }
      const bSz = 11.5;
      for (const dir of [-1, 1]) {
        const bx = dir === -1 ? x0 : x1;
        fills.push(irisLeafPath(bx - dir * 1.5, cy, dir, 0, bSz * 1.15), irisLeafPath(bx - dir * 2, cy - 1, dir * 0.82, -0.58, bSz), irisLeafPath(bx - dir * 2, cy + 1, dir * 0.82, 0.58, bSz));
      }
      const budCount = Math.min(4, Math.max(1, Math.floor((halfLen - 34) / 85)));
      const budPattern = [
        { twigL: 13, twigOff: 7.5, sz: 7.5 },
        { twigL: 16, twigOff: 9.5, sz: 9.5 },
        { twigL: 14, twigOff: 8.5, sz: 8.2 },
        { twigL: 11, twigOff: 6.5, sz: 6.4 }
      ];
      for (let i = 0;i < budCount; i++) {
        const t = (i + 0.85) / (budCount + 0.7);
        const dist = 24 + t * Math.max(10, halfLen - 46);
        const spec = budPattern[i % budPattern.length];
        const sideY = i % 2 === 0 ? -1 : 1;
        for (const dirX of [-1, 1]) {
          const sx = cx + dirX * dist;
          const bx = sx + dirX * spec.twigL;
          const by = cy + sideY * spec.twigOff;
          strokes.push(`M ${f(sx)} ${f(cy)} C ${f(sx + dirX * spec.twigL * 0.65)} ${f(cy)}, ${f(bx - dirX * spec.twigL * 0.15)} ${f(cy + sideY * spec.twigOff * 0.55)}, ${f(bx)} ${f(by)}`);
          fills.push(irisLeafPath(bx, by, dirX * 0.74, sideY * 0.66, spec.sz));
        }
      }
    } else {
      const cx = w * 0.58;
      const cy = h / 2;
      const endPad = 18;
      const y0 = endPad;
      const y1 = h - endPad;
      const halfLen = Math.max(20, cy - endPad);
      strokes.push(`M ${f(cx)} ${f(y0)} L ${f(cx)} ${f(y1)}`);
      const fanSpecs = [
        [-5, -0.35, -0.92, 11, "var(--jugend-petal-primary)", 0.52],
        [5, -0.35, 0.92, 11, "var(--jugend-petal-primary)", 0.52],
        [-2, -0.85, -0.55, 12, "var(--jugend-petal-secondary)", 0.72],
        [2, -0.85, 0.55, 12, "var(--jugend-petal-secondary)", 0.72],
        [0, -1, 0, 13.5, "var(--jugend-petal-secondary)", 0.72]
      ];
      for (const [oy, dx, dy, sz, fill, fillOpacity] of fanSpecs) {
        centerPetals.push({ d: irisLeafPath(cx, cy + oy, dx, dy, sz), fill, fillOpacity });
      }
      const bSz = 11.5;
      for (const dir of [-1, 1]) {
        const by = dir === -1 ? y0 : y1;
        fills.push(irisLeafPath(cx, by - dir * 1.5, 0, dir, bSz * 1.15), irisLeafPath(cx - 1, by - dir * 2, -0.58, dir * 0.82, bSz), irisLeafPath(cx + 1, by - dir * 2, 0.58, dir * 0.82, bSz));
      }
      const budCount = Math.min(4, Math.max(1, Math.floor((halfLen - 34) / 85)));
      const budPattern = [
        { twigL: 13, twigOff: 7.5, sz: 7.5 },
        { twigL: 16, twigOff: 9.5, sz: 9.5 },
        { twigL: 14, twigOff: 8.5, sz: 8.2 },
        { twigL: 11, twigOff: 6.5, sz: 6.4 }
      ];
      for (let i = 0;i < budCount; i++) {
        const t = (i + 0.85) / (budCount + 0.7);
        const dist = 24 + t * Math.max(10, halfLen - 46);
        const spec = budPattern[i % budPattern.length];
        const sideX = i % 2 === 0 ? -1 : 1;
        for (const dirY of [-1, 1]) {
          const sy = cy + dirY * dist;
          const bx = cx + sideX * spec.twigOff;
          const by = sy + dirY * spec.twigL;
          strokes.push(`M ${f(cx)} ${f(sy)} C ${f(cx)} ${f(sy + dirY * spec.twigL * 0.65)}, ${f(cx + sideX * spec.twigOff * 0.55)} ${f(by - dirY * spec.twigL * 0.15)}, ${f(bx)} ${f(by)}`);
          fills.push(irisLeafPath(bx, by, sideX * 0.66, dirY * 0.74, spec.sz));
        }
      }
    }
    let svg = el.querySelector(':scope > [data-jugend-ornament="separator-iris"]');
    if (!svg) {
      svg = svgEl("svg", {
        "aria-hidden": "true",
        "data-jugend-ornament": "separator-iris",
        class: "jugend-separator-iris-svg",
        fill: "none"
      });
      el.replaceChildren(svg);
    }
    svg.setAttribute("viewBox", `0 0 ${f(w)} ${f(h)}`);
    svg.replaceChildren();
    strokes.forEach((d, i) => {
      svg.appendChild(svgEl("path", {
        d,
        stroke: "var(--jugend-ink)",
        "stroke-width": i === 0 ? 1.7 : 1.35,
        "stroke-linecap": "round"
      }));
    });
    for (const d of fills) {
      svg.appendChild(svgEl("path", {
        d,
        fill: "var(--jugend-accent-fill)",
        stroke: "var(--jugend-ink)",
        "stroke-width": 1,
        "stroke-linejoin": "round"
      }));
    }
    for (const p of centerPetals) {
      svg.appendChild(svgEl("path", {
        d: p.d,
        fill: p.fill,
        "fill-opacity": p.fillOpacity,
        stroke: "var(--jugend-ink)",
        "stroke-width": 1.1,
        "stroke-linejoin": "round"
      }));
    }
  }
  function enhanceSeparator(el) {
    const variant = el.getAttribute("data-variant") ?? (el.classList.contains("separator-iris") ? "iris" : el.classList.contains("separator-dragonfly") ? "dragonfly" : el.classList.contains("separator-canopy") ? "canopy" : "jugend");
    if (variant === "iris") {
      renderIrisSeparator(el);
      observeResize(el, () => renderIrisSeparator(el));
      return;
    }
    if (el.querySelector("[data-jugend-ornament='separator']"))
      return;
    if (variant === "dragonfly") {
      const cx = 46;
      const dy = 19;
      let wings = "";
      for (const side of [-1, 1]) {
        wings += `
        <path d="M ${cx + side * 3} ${dy - 1} C ${cx + side * 14} ${dy - 11}, ${cx + side * 34} ${dy - 12}, ${cx + side * 38} ${dy - 4.5} C ${cx + side * 40} ${dy + 1.5}, ${cx + side * 22} ${dy + 4}, ${cx + side * 3.5} ${dy + 2.5} Z" fill="var(--jugend-stem)" fill-opacity="0.4" stroke="var(--jugend-ink)" stroke-width="1.15" />
        <path d="M ${cx + side * 4} ${dy + 0.5} C ${cx + side * 16} ${dy - 5}, ${cx + side * 28} ${dy - 6.5}, ${cx + side * 35} ${dy - 4}" stroke="var(--jugend-ink)" stroke-width="0.65" stroke-opacity="0.6" />
        <path d="M ${cx + side * 3} ${dy + 2.5} C ${cx + side * 14} ${dy + 3}, ${cx + side * 28} ${dy + 4.5}, ${cx + side * 27} ${dy + 9.5} C ${cx + side * 26} ${dy + 13.5}, ${cx + side * 12} ${dy + 10}, ${cx + side * 2.5} ${dy + 6} Z" fill="var(--jugend-petal-secondary)" fill-opacity="0.42" stroke="var(--jugend-ink)" stroke-width="1.0" />
        <path d="M ${cx + side * 4} ${dy + 4} Q ${cx + side * 16} ${dy + 7} ${cx + side * 24} ${dy + 8.5}" stroke="var(--jugend-ink)" stroke-width="0.55" stroke-opacity="0.55" />
        <path d="M ${cx + side * 2} ${dy - 7} C ${cx + side * 5} ${dy - 14}, ${cx + side * 13} ${dy - 16}, ${cx + side * 16} ${dy - 12} C ${cx + side * 17.5} ${dy - 10}, ${cx + side * 14.5} ${dy - 8.5}, ${cx + side * 13.5} ${dy - 10.5}" stroke="var(--jugend-ink)" stroke-width="0.95" />
      `;
      }
      el.innerHTML = `
      <span class="jugend-sep-dragonfly-wrap" data-jugend-ornament="separator">
        <span class="jugend-sep-dragonfly-line" aria-hidden="true"></span>
        <svg aria-hidden="true" viewBox="0 0 92 44" class="jugend-sep-dragonfly-svg" fill="none">
          ${wings}
          <path d="M ${cx - 2.4} ${dy + 6} C ${cx - 2.1} ${dy + 13}, ${cx - 1.1} ${dy + 19}, ${cx} ${dy + 23.5} C ${cx + 1.1} ${dy + 19}, ${cx + 2.1} ${dy + 13}, ${cx + 2.4} ${dy + 6} Z" fill="var(--jugend-stem)" fill-opacity="0.85" stroke="var(--jugend-ink)" stroke-width="1.0" />
          <path d="M ${cx - 1.9} ${dy + 11} L ${cx + 1.9} ${dy + 11} M ${cx - 1.5} ${dy + 15.5} L ${cx + 1.5} ${dy + 15.5} M ${cx - 1} ${dy + 19.5} L ${cx + 1} ${dy + 19.5}" stroke="var(--jugend-ink)" stroke-width="0.7" stroke-opacity="0.7" />
          <path d="M ${cx} ${dy - 4.5} C ${cx + 4.4} ${dy - 4.5}, ${cx + 4.2} ${dy + 6.5}, ${cx} ${dy + 7} C ${cx - 4.2} ${dy + 6.5}, ${cx - 4.4} ${dy - 4.5}, ${cx} ${dy - 4.5} Z" fill="var(--jugend-petal-primary)" fill-opacity="0.88" stroke="var(--jugend-ink)" stroke-width="1.15" />
          <path d="M ${cx} ${dy - 2.2} C ${cx + 1.8} ${dy - 2.2}, ${cx + 1.8} ${dy + 3.2}, ${cx} ${dy + 3.4} C ${cx - 1.8} ${dy + 3.2}, ${cx - 1.8} ${dy - 2.2}, ${cx} ${dy - 2.2} Z" fill="var(--jugend-center)" fill-opacity="0.75" />
          <path d="M ${cx - 2.8} ${dy - 6.2} a 2.8 2.4 0 1 0 5.6 0 a 2.8 2.4 0 1 0 -5.6 0" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="1.0" />
        </svg>
      </span>
    `;
      return;
    }
    const centerSvg = variant === "canopy" ? `<svg aria-hidden="true" viewBox="0 0 64 20" class="jugend-sep-medallion jugend-sep-fleuron" fill="none">
          <path d="M2 10 C10 10 14 4 21 5 C25 5.6 27 8 32 10 C27 12 25 14.4 21 15 C14 16 10 10 2 10 Z" fill="var(--jugend-stem)" stroke="var(--jugend-ink)" stroke-width="0.9" />
          <path d="M62 10 C54 10 50 4 43 5 C39 5.6 37 8 32 10 C37 12 39 14.4 43 15 C50 16 54 10 62 10 Z" fill="var(--jugend-stem)" stroke="var(--jugend-ink)" stroke-width="0.9" />
          <polygon points="32,3 38,10 32,17 26,10" fill="var(--jugend-petal-primary)" stroke="var(--jugend-ink)" stroke-width="0.95" />
          <circle cx="32" cy="10" r="2.2" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="0.75" />
        </svg>` : `<svg aria-hidden="true" viewBox="0 0 36 14" class="jugend-sep-medallion jugend-sep-finial" fill="none">
          <path d="M1 7 C6 7, 10 3, 18 7 C26 11, 30 7, 35 7" stroke="var(--jugend-ink)" stroke-width="1.2" stroke-linecap="round" />
          <path d="M12 7 C14.5 3.5, 21.5 3.5, 24 7 C21.5 10.5, 14.5 10.5, 12 7 Z" fill="var(--jugend-accent-fill)" stroke="var(--jugend-ink)" stroke-width="1.0" />
          <circle cx="18" cy="7" r="1.8" fill="var(--jugend-center)" />
        </svg>`;
    el.innerHTML = `
    <span class="jugend-sep-line jugend-sep-line-start" aria-hidden="true" data-jugend-ornament="separator"></span>
    ${centerSvg}
    <span class="jugend-sep-line jugend-sep-line-end" aria-hidden="true"></span>
  `;
  }
  function damaskMedallionMarkup(x, y) {
    let sides = "";
    for (const s of [-1, 1]) {
      sides += `
      <path d="M ${s * 2.2} -11 C ${s * 2.4} 2, ${s * 2.4} 16, ${s * 5.2} 22 C ${s * 7.6} 26.5, ${s * 12} 25, ${s * 11.2} 21" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.34" stroke-width="1.35" stroke-linecap="round" />
      <path d="M ${s * 3.5} 18 C ${s * 12} 13, ${s * 18.5} 4, ${s * 17} -6 C ${s * 16} -12.5, ${s * 12.5} -15, ${s * 10} -13" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.3" stroke-width="1.25" stroke-linecap="round" />
      <path d="M ${s * 3.2} 12 C ${s * 9.5} 8, ${s * 13} 1, ${s * 11.2} -6.5" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.26" stroke-width="0.95" stroke-linecap="round" />
      <path d="M ${s * 11.2} -6.5 C ${s * 8.2} -8.5, ${s * 8} -13.2, ${s * 10.8} -15.6 C ${s * 13.8} -13.2, ${s * 14.2} -8.5, ${s * 11.2} -6.5 Z" fill="var(--jugend-stem)" fill-opacity="0.26" stroke="var(--jugend-ink)" stroke-opacity="0.2" stroke-width="0.6" />
      <path d="M ${s * 2} 10 C ${s * 5.2} 7.5, ${s * 6.5} 4.5, ${s * 6.2} 2" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.3" stroke-width="0.9" stroke-linecap="round" />
      <path d="M ${s * 6.2} 2 C ${s * 4.2} 0.8, ${s * 4.2} -2.2, ${s * 6.2} -3.6 C ${s * 8.2} -2.2, ${s * 8.2} 0.8, ${s * 6.2} 2 Z" fill="var(--jugend-stem)" fill-opacity="0.24" stroke="var(--jugend-ink)" stroke-opacity="0.18" stroke-width="0.55" />
      <path d="M ${s * 1.4} -14 C ${s * 6.5} -14.2, ${s * 11} -16.8, ${s * 12.2} -21.2 C ${s * 8.5} -22.2, ${s * 4.2} -19.2, ${s * 1.4} -14 Z" fill="var(--jugend-stem)" fill-opacity="0.24" stroke="var(--jugend-ink)" stroke-opacity="0.22" stroke-width="0.65" />
      <path d="M ${s * 0.8} -14.2 C ${s * 4.6} -17.5, ${s * 7.8} -22.5, ${s * 7.2} -27.2 C ${s * 3.8} -26.2, ${s * 1.6} -20.8, ${s * 0.8} -14.2 Z" fill="var(--jugend-stem)" fill-opacity="0.28" stroke="var(--jugend-ink)" stroke-opacity="0.22" stroke-width="0.65" />
    `;
    }
    return `
    <g transform="translate(${x} ${y})">
      <path d="M 0 -13 L 0 26" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.36" stroke-width="1.45" stroke-linecap="round" />
      ${sides}
      <path d="M 0 -14.2 C -3 -19.5, -2.8 -26.2, 0 -30.5 C 2.8 -26.2, 3 -19.5, 0 -14.2 Z" fill="var(--jugend-stem)" fill-opacity="0.32" stroke="var(--jugend-ink)" stroke-opacity="0.24" stroke-width="0.65" />
      <path d="M 0 5.5 C -2.6 3.5, -2.5 -0.8, 0 -3.2 C 2.5 -0.8, 2.6 3.5, 0 5.5 Z" fill="var(--jugend-petal-primary)" fill-opacity="0.24" stroke="var(--jugend-ink)" stroke-opacity="0.2" stroke-width="0.6" />
      <circle cx="0" cy="-13.8" r="1.5" fill="var(--jugend-petal-primary)" fill-opacity="0.34" />
    </g>
  `;
  }
  function enhanceSkeleton(el) {
    if (el.querySelector(':scope > [data-jugend-ornament="skeleton"]'))
      return;
    const pattern = el.getAttribute("data-pattern") ?? (el.classList.contains("skeleton-waves") ? "waves" : el.classList.contains("skeleton-scallops") ? "scallops" : el.classList.contains("skeleton-diamonds") ? "diamonds" : "damask");
    const animation = el.getAttribute("data-animation") ?? (pattern === "damask" ? "shimmer" : "breathe");
    el.setAttribute("data-animation", animation);
    if (pattern !== "none") {
      const pid = nextUid("skel");
      let patternMarkup = "";
      if (pattern === "damask") {
        patternMarkup = `<pattern id="${pid}" width="64" height="80" patternUnits="userSpaceOnUse">
        ${damaskMedallionMarkup(32, 40)}
        ${damaskMedallionMarkup(0, 0)}
        ${damaskMedallionMarkup(64, 0)}
        ${damaskMedallionMarkup(0, 80)}
        ${damaskMedallionMarkup(64, 80)}
      </pattern>`;
      } else if (pattern === "waves") {
        patternMarkup = `<pattern id="${pid}" width="48" height="16" patternUnits="userSpaceOnUse">
        <path d="M 0 8 C 12 2.5, 12 2.5, 24 8 C 36 13.5, 36 13.5, 48 8" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.34" stroke-width="1.2" stroke-linecap="round" />
        <path d="M 0 10.5 C 12 5.5, 12 5.5, 24 10.5 C 36 15, 36 15, 48 10.5" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.18" stroke-width="0.8" stroke-linecap="round" />
      </pattern>`;
      } else if (pattern === "scallops") {
        patternMarkup = `<pattern id="${pid}" width="28" height="20" patternUnits="userSpaceOnUse">
        <path d="M 0 10 A 14 10 0 0 1 28 10" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.32" stroke-width="1.05" />
        <path d="M 4.5 10 A 9.5 6.5 0 0 1 23.5 10" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.18" stroke-width="0.8" />
        <line x1="14" y1="10" x2="14" y2="4" stroke="var(--jugend-stem)" stroke-opacity="0.2" stroke-width="0.8" />
        <path d="M 0 10 A 14 10 0 0 1 14 20 M 14 20 A 14 10 0 0 1 28 10" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.32" stroke-width="1.05" />
        <path d="M 0 13.5 A 9.5 6.5 0 0 1 9.5 20 M 18.5 20 A 9.5 6.5 0 0 1 28 13.5" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.18" stroke-width="0.8" />
        <line x1="0" y1="20" x2="0" y2="14" stroke="var(--jugend-stem)" stroke-opacity="0.2" stroke-width="0.8" />
        <line x1="28" y1="20" x2="28" y2="14" stroke="var(--jugend-stem)" stroke-opacity="0.2" stroke-width="0.8" />
      </pattern>`;
      } else if (pattern === "diamonds") {
        patternMarkup = `<pattern id="${pid}" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 12 0 L 24 12 L 12 24 L 0 12 Z" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.3" stroke-width="1" />
        <path d="M 12 4.5 L 19.5 12 L 12 19.5 L 4.5 12 Z" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.16" stroke-width="0.75" />
        <circle cx="12" cy="12" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
        <circle cx="0" cy="0" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
        <circle cx="24" cy="0" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
        <circle cx="0" cy="24" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
        <circle cx="24" cy="24" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
      </pattern>`;
      }
      const svg = svgEl("svg", {
        "aria-hidden": "true",
        "data-jugend-svg": "",
        "data-jugend-ornament": "skeleton",
        class: "jugend-skeleton-svg"
      });
      svg.innerHTML = `<defs>${patternMarkup}</defs><rect width="100%" height="100%" fill="url(#${pid})" />`;
      el.appendChild(svg);
    }
    if (animation === "shimmer") {
      const shimmer = document.createElement("span");
      shimmer.setAttribute("aria-hidden", "true");
      shimmer.className = "jugend-skeleton-shimmer";
      el.appendChild(shimmer);
    }
  }
  var IRIS_PROGRESS_BUDS = [
    { t: 0.09, side: -1, twigX: 8, twigY: 4.8, budSz: 4.6, dx: 0.78, dy: -0.62 },
    { t: 0.22, side: 1, twigX: 16, twigY: 9.2, budSz: 9.4, dx: 0.68, dy: 0.73 },
    { t: 0.31, side: -1, twigX: 11, twigY: 6.8, budSz: 6.8, dx: 0.62, dy: -0.78 },
    { t: 0.47, side: -1, twigX: 15, twigY: 8.8, budSz: 8.8, dx: 0.74, dy: -0.67 },
    { t: 0.56, side: 1, twigX: 8.5, twigY: 5, budSz: 4.8, dx: 0.8, dy: 0.6 },
    { t: 0.66, side: 1, twigX: 14, twigY: 8.2, budSz: 8.2, dx: 0.66, dy: 0.75 },
    { t: 0.81, side: -1, twigX: 13, twigY: 7.6, budSz: 7.6, dx: 0.7, dy: -0.71 },
    { t: 0.91, side: 1, twigX: 9, twigY: 5.2, budSz: 5.2, dx: 0.78, dy: 0.62 }
  ];
  function renderProgress(el) {
    const raw = Number(el.getAttribute("data-value") ?? el.getAttribute("aria-valuenow") ?? "0");
    const value = Math.max(0, Math.min(100, Number.isFinite(raw) ? raw : 0));
    const isIris = el.classList.contains("progress-iris") || el.getAttribute("data-variant") === "iris";
    let track = el.querySelector(":scope > .progress-track");
    if (!track) {
      track = document.createElement("div");
      track.className = "progress-track";
      const indicator = document.createElement("div");
      indicator.className = "progress-indicator";
      track.appendChild(indicator);
      el.appendChild(track);
    }
    const indicator = track.querySelector(".progress-indicator");
    if (indicator) {
      indicator.style.width = `${value}%`;
    }
    if (!isIris)
      return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1)
      return;
    const safeW = Math.max(80, rect.width);
    const safeH = Math.max(32, rect.height);
    const x0 = 12;
    const x1 = Math.max(x0 + 24, safeW - 4);
    const y0 = 12;
    const y1 = safeH - 12;
    const barW = x1 - x0;
    const barH = y1 - y0;
    const rightRadius = Math.min(6, barH * 0.4);
    const f = (n) => Number(n.toFixed(2));
    const frameD = [
      `M ${f(x0)} ${f(y0)}`,
      `L ${f(x1 - rightRadius)} ${f(y0)}`,
      `Q ${f(x1)} ${f(y0)} ${f(x1)} ${f(y0 + rightRadius)}`,
      `L ${f(x1)} ${f(y1 - rightRadius)}`,
      `Q ${f(x1)} ${f(y1)} ${f(x1 - rightRadius)} ${f(y1)}`,
      `L ${f(x0)} ${f(y1)} Z`
    ].join(" ");
    const leftBloomH = barH * 1.47;
    const leftBloomCenterSz = leftBloomH / 1.25;
    const leftBloomSideSz = leftBloomH * 0.92 / (0.88 * 1.25);
    const leftBloomPetals = [
      irisLeafPath(x0, y1, 0, -1, leftBloomCenterSz),
      irisLeafPath(x0 - 0.5, y1, -0.48, -0.88, leftBloomSideSz),
      irisLeafPath(x0 + 0.5, y1, 0.48, -0.88, leftBloomSideSz)
    ];
    let svg = el.querySelector(':scope > [data-jugend-ornament="progress-iris"]');
    if (!svg) {
      svg = svgEl("svg", {
        "aria-hidden": "true",
        "data-jugend-svg": "",
        "data-jugend-ornament": "progress-iris",
        class: "jugend-frame-svg jugend-frame-fg is-measured",
        preserveAspectRatio: "none"
      });
      el.appendChild(svg);
    }
    svg.setAttribute("viewBox", `0 0 ${safeW} ${safeH}`);
    let inner = `<path d="${frameD}" fill="none" stroke="var(--jugend-ink)" stroke-width="1.35" stroke-linejoin="round" />`;
    for (const d of leftBloomPetals) {
      inner += `<path d="${d}" fill="var(--jugend-surface)" /><path d="${d}" fill="var(--jugend-accent-fill)" stroke="var(--jugend-ink)" stroke-width="0.95" stroke-linecap="round" stroke-linejoin="round" />`;
    }
    const filledX = x0 + barW * (value / 100);
    for (const spec of IRIS_PROGRESS_BUDS) {
      const ax = x0 + barW * spec.t;
      const ay = spec.side < 0 ? y0 : y1;
      const bx = ax + spec.twigX;
      const by = ay + spec.side * spec.twigY;
      const tipX = bx + spec.dx * spec.budSz * 1.25;
      const visible = filledX >= Math.min(x1, tipX + 4);
      const twigD = `M ${f(ax)} ${f(ay)} C ${f(ax + spec.twigX * 0.55)} ${f(ay)}, ${f(ax + spec.twigX * 0.85)} ${f(ay + spec.side * spec.twigY * 0.45)}, ${f(bx)} ${f(by)}`;
      const budD = irisLeafPath(bx, by, spec.dx, spec.dy, spec.budSz);
      inner += `<g style="transition: opacity 300ms; opacity: ${visible ? 1 : 0}">
      <path d="${twigD}" fill="none" stroke="var(--jugend-ink)" stroke-width="1.15" stroke-linecap="round" />
      <path d="${budD}" fill="var(--jugend-accent-fill)" stroke="var(--jugend-ink)" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
    </g>`;
    }
    svg.innerHTML = inner;
  }
  var ACTIVE_BTN_SELECTOR = '.btn[aria-pressed="true"], .btn[data-active="true"], .btn.active, .btn[data-emphasized="true"], .btn.btn-emphasized';
  function updateButtonGroupAccents(container) {
    const activeEl = container.querySelector(ACTIVE_BTN_SELECTOR);
    let overlay = container.querySelector(':scope > [data-jugend-ornament="btn-group-accents"]');
    if (!activeEl) {
      removeInternalNode(overlay);
      return;
    }
    const cBox = container.getBoundingClientRect();
    const aBox = activeEl.getBoundingClientRect();
    if (aBox.width < 1 || aBox.height < 1)
      return;
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.setAttribute("aria-hidden", "true");
      overlay.setAttribute("data-jugend-ornament", "btn-group-accents");
      overlay.className = "jugend-btn-group-accents";
      const corners = [
        { pos: "top:0;left:0", d: "M 11.3 3.5 C 4.1 3.5, 3.5 4.1, 3.5 10.8" },
        { pos: "top:0;right:0", d: "M 2.7 3.5 C 9.9 3.5, 10.5 4.1, 10.5 10.8" },
        { pos: "bottom:0;right:0", d: "M 2.7 10.5 C 9.9 10.5, 10.5 9.9, 10.5 3.2" },
        { pos: "bottom:0;left:0", d: "M 11.3 10.5 C 4.1 10.5, 3.5 9.9, 3.5 3.2" }
      ];
      overlay.innerHTML = corners.map(({ pos, d }) => `<svg aria-hidden="true" data-jugend-svg="" viewBox="0 0 14 14" style="position:absolute;width:14px;height:14px;overflow:visible;${pos}" fill="none"><path d="${d}" stroke="var(--jugend-stroke-accent)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" /></svg>`).join("");
      container.appendChild(overlay);
    }
    overlay.style.left = `${Math.round((aBox.left - cBox.left) * 10) / 10}px`;
    overlay.style.top = `${Math.round((aBox.top - cBox.top) * 10) / 10}px`;
    overlay.style.width = `${Math.round(aBox.width * 10) / 10}px`;
    overlay.style.height = `${Math.round(aBox.height * 10) / 10}px`;
  }
  var ENHANCE_SELECTOR = [
    "[data-jugend-frame]",
    ".btn",
    ".btn-group",
    ".card",
    ".badge",
    ".alert",
    ".blockquote",
    ".empty",
    ".table-wrap",
    ".accordion",
    ".accordion-trigger",
    ".tab-trigger",
    ".tab-content",
    ".pagination-link",
    ".pagination-prev",
    ".pagination-next",
    ".pagination-ellipsis",
    ".breadcrumb-separator",
    ".breadcrumb-ellipsis",
    ".heading-whiplash",
    ".heading-dragonfly",
    ".avatar",
    ".separator",
    ".skeleton",
    ".progress"
  ].join(",");
  function enhanceElement(el, forceFrame = false) {
    if (el.classList.contains("card-teaser")) {
      enhanceTeaser(el);
    }
    if (el.classList.contains("avatar")) {
      enhanceAvatar(el);
    }
    if (el.classList.contains("heading-whiplash")) {
      enhanceHeadingWhiplash(el);
    }
    if (el.classList.contains("accordion-trigger")) {
      enhanceAccordionTrigger(el);
    }
    if (el.classList.contains("breadcrumb-separator") || el.classList.contains("breadcrumb-ellipsis") || el.classList.contains("pagination-ellipsis") || el.classList.contains("pagination-prev") || el.classList.contains("pagination-next")) {
      enhanceBreadcrumbOrPagination(el);
    }
    if (el.classList.contains("separator")) {
      enhanceSeparator(el);
    }
    if (el.classList.contains("skeleton")) {
      enhanceSkeleton(el);
    }
    if (el.classList.contains("progress")) {
      renderProgress(el);
      if (el.classList.contains("progress-iris") || el.getAttribute("data-variant") === "iris") {
        observeResize(el, () => renderProgress(el));
      }
    }
    const frameConfig = getFrameConfig(el);
    if (frameConfig) {
      renderFrame(el, forceFrame);
      observeResize(el, () => {
        renderFrame(el);
        if (el.classList.contains("btn-group")) {
          updateButtonGroupAccents(el);
        }
      });
    }
    if (el.classList.contains("blockquote")) {
      enhanceBlockquote(el);
    }
    if (el.classList.contains("btn-group")) {
      updateButtonGroupAccents(el);
    }
  }
  function scan(root = document) {
    if (root instanceof HTMLElement && root.matches(ENHANCE_SELECTOR)) {
      enhanceElement(root);
    }
    const nodes = root.querySelectorAll(ENHANCE_SELECTOR);
    for (const node of nodes) {
      enhanceElement(node);
    }
  }
  var mutationObserver = null;
  function startMutationObserver() {
    if (mutationObserver || typeof MutationObserver === "undefined" || !document.body) {
      return;
    }
    mutationObserver = new MutationObserver((records) => {
      const targetsToReenhance = new Set;
      for (const rec of records) {
        if (rec.type === "childList") {
          for (const node of rec.addedNodes) {
            if (node instanceof HTMLElement) {
              if (isJugendInjectedNode(node)) {
                continue;
              }
              scan(node);
            }
          }
          if (rec.removedNodes.length > 0 && rec.target instanceof HTMLElement && rec.target.isConnected && rec.target.matches(ENHANCE_SELECTOR)) {
            for (const removed of rec.removedNodes) {
              if (isJugendInjectedNode(removed) && !internallyRemovedNodes.has(removed)) {
                targetsToReenhance.add(rec.target);
                break;
              }
            }
          }
        } else if (rec.type === "attributes" && rec.target instanceof HTMLElement) {
          const target = rec.target;
          if (target.classList.contains("progress")) {
            renderProgress(target);
          }
          if (target.classList.contains("btn") && target.parentElement?.classList.contains("btn-group")) {
            updateButtonGroupAccents(target.parentElement);
          } else if (target.matches(ENHANCE_SELECTOR)) {
            targetsToReenhance.add(target);
          }
        }
      }
      for (const target of targetsToReenhance) {
        if (target.isConnected) {
          enhanceElement(target, true);
        }
      }
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "data-jugend-frame",
        "data-jugend-scale",
        "data-jugend-emphasized",
        "data-jugend-split-layers",
        "data-jugend-hide-accent-strokes",
        "data-jugend-force-top-crest",
        "data-emphasized",
        "data-value",
        "aria-valuenow",
        "aria-pressed",
        "aria-current",
        "data-active",
        "class"
      ]
    });
  }
  function setTheme(theme, target = document.documentElement) {
    target.setAttribute("data-jugend-theme", theme);
  }
  function setMode(mode, target = document.documentElement) {
    target.setAttribute("data-jugend-mode", mode);
    target.classList.toggle("dark", mode === "dark");
  }
  function init(root = document) {
    scan(root);
    startMutationObserver();
  }
  function refresh(el) {
    if (el) {
      enhanceElement(el, true);
    } else {
      const nodes = document.querySelectorAll(ENHANCE_SELECTOR);
      for (const node of nodes) {
        enhanceElement(node, true);
      }
    }
  }
  var JugendUI = {
    init,
    refresh,
    setTheme,
    setMode
  };
  if (typeof window !== "undefined") {
    window.JugendUI = JugendUI;
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => init(), { once: true });
    } else {
      init();
    }
  }
})();
