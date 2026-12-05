import type {
  ColoredSvgLayer,
  ColorToken,
  FrameBuildOptions,
  FramePaths,
  JugendFrameStyle,
} from "./types"

const f = (n: number) => Number(n.toFixed(2))

function isCompactScale(scale: FrameBuildOptions["scale"]): boolean {
  return scale === "button" || scale === "badge"
}

function computeFlags(opts: FrameBuildOptions) {
  const { width, height, scale, forceTopCrest, forceSideFlourish } = opts
  if (isCompactScale(scale)) {
    return {
      hasTopCrest: false,
      hasSideFlourish: false,
      hasBottomCrest: false,
    }
  }
  const hasTopCrest =
    forceTopCrest !== undefined ? forceTopCrest : width >= 300 && height >= 120
  const hasSideFlourish =
    forceSideFlourish !== undefined
      ? forceSideFlourish
      : height >= 200 && width >= 250
  const hasBottomCrest =
    forceTopCrest !== undefined
      ? forceTopCrest && height >= 175
      : width >= 310 && height >= 180
  return { hasTopCrest, hasSideFlourish, hasBottomCrest }
}

/** Pointed sculptural petal/leaf shape from (lx, ly) along vector (dx, dy) */
function leafShape(
  lx: number,
  ly: number,
  dx: number,
  dy: number,
  sz: number
): string {
  return `M ${f(lx)} ${f(ly)} C ${f(lx + dx * sz * 0.4 - dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 + dx * sz * 0.35)}, ${f(lx + dx * sz * 0.9 - dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 + dx * sz * 0.25)}, ${f(lx + dx * sz * 1.25)} ${f(ly + dy * sz * 1.25)} C ${f(lx + dx * sz * 0.9 + dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 - dx * sz * 0.25)}, ${f(lx + dx * sz * 0.4 + dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 - dx * sz * 0.35)}, ${f(lx)} ${f(ly)} Z`
}

/** Organic pointed leaf shape for Canopy rosettes & shell crest */
function leafD(
  lx: number,
  ly: number,
  dx: number,
  dy: number,
  len: number,
  wid = 0.42
): string {
  const px = -dy
  const py = dx
  const ex = lx + dx * len
  const ey = ly + dy * len
  return [
    `M ${f(lx)} ${f(ly)}`,
    `C ${f(lx + dx * len * 0.35 + px * len * wid)} ${f(ly + dy * len * 0.35 + py * len * wid)},`,
    `${f(lx + dx * len * 0.78 + px * len * wid * 0.6)} ${f(ly + dy * len * 0.78 + py * len * wid * 0.6)},`,
    `${f(ex)} ${f(ey)}`,
    `C ${f(lx + dx * len * 0.78 - px * len * wid * 0.6)} ${f(ly + dy * len * 0.78 - py * len * wid * 0.6)},`,
    `${f(lx + dx * len * 0.35 - px * len * wid)} ${f(ly + dy * len * 0.35 - py * len * wid)},`,
    `${f(lx)} ${f(ly)} Z`,
  ].join(" ")
}

/** Multi-petal Art Nouveau blossom with golden stamen core */
function pushBlossom(
  layers: ColoredSvgLayer[],
  cx: number,
  cy: number,
  radius: number,
  petals: number,
  petalToken: "petalPrimary" | "petalSecondary",
  rotation = 0,
  withVeins = true
) {
  const step = (Math.PI * 2) / petals
  for (let i = 0; i < petals; i++) {
    const a = rotation + i * step
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    const px = -dy
    const py = dx
    const tipX = cx + dx * radius
    const tipY = cy + dy * radius
    const w = radius * 0.42
    const d = [
      `M ${f(cx)} ${f(cy)}`,
      `C ${f(cx + dx * radius * 0.42 + px * w)} ${f(cy + dy * radius * 0.42 + py * w)},`,
      `${f(cx + dx * radius * 0.88 + px * w * 0.72)} ${f(cy + dy * radius * 0.88 + py * w * 0.72)},`,
      `${f(tipX)} ${f(tipY)}`,
      `C ${f(cx + dx * radius * 0.88 - px * w * 0.72)} ${f(cy + dy * radius * 0.88 - py * w * 0.72)},`,
      `${f(cx + dx * radius * 0.42 - px * w)} ${f(cy + dy * radius * 0.42 - py * w)},`,
      `${f(cx)} ${f(cy)} Z`,
    ].join(" ")
    layers.push({
      d,
      fill: petalToken,
      stroke: "ink",
      strokeWidth: radius > 12 ? 0.95 : 0.75,
    })
    if (withVeins && radius >= 10) {
      layers.push({
        d: `M ${f(cx + dx * radius * 0.25)} ${f(cy + dy * radius * 0.25)} L ${f(cx + dx * radius * 0.65)} ${f(cy + dy * radius * 0.65)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.45,
        strokeOpacity: 0.45,
      })
    }
  }
  const cr = Math.max(2.6, radius * 0.27)
  layers.push({
    d: `M ${f(cx - cr)} ${f(cy)} a ${f(cr)} ${f(cr)} 0 1 0 ${f(cr * 2)} 0 a ${f(cr)} ${f(cr)} 0 1 0 ${f(-cr * 2)} 0`,
    fill: "center",
    stroke: "ink",
    strokeWidth: 0.85,
  })
}

/** 3-petal sculptural Art Nouveau iris blossom */
function pushIrisBloom(
  layers: ColoredSvgLayer[],
  bx: number,
  by: number,
  angleDeg: number,
  sz: number,
  petalToken: ColorToken
) {
  const rad = (angleDeg * Math.PI) / 180
  const rot = (deg: number) => {
    const a = rad + (deg * Math.PI) / 180
    return { dx: Math.cos(a), dy: Math.sin(a) }
  }
  const cDir = rot(0)
  const lDir = rot(-34)
  const rDir = rot(34)

  layers.push({
    d: leafShape(bx, by, lDir.dx, lDir.dy, sz * 0.96),
    fill: petalToken,
    fillOpacity: 0.42,
    stroke: "ink",
    strokeWidth: sz > 10 ? 1.3 : 1.0,
  })
  layers.push({
    d: leafShape(bx, by, rDir.dx, rDir.dy, sz * 0.96),
    fill: petalToken,
    fillOpacity: 0.42,
    stroke: "ink",
    strokeWidth: sz > 10 ? 1.3 : 1.0,
  })
  layers.push({
    d: leafShape(bx, by, cDir.dx, cDir.dy, sz * 1.16),
    fill: petalToken,
    fillOpacity: 0.56,
    stroke: "ink",
    strokeWidth: sz > 10 ? 1.35 : 1.05,
  })
}

/** Top-center wave crest inner ribbon + teardrop bud */
function pushTopCrestAccents(
  layers: ColoredSvgLayer[],
  cx: number,
  y0: number,
  cw: number,
  ch: number,
  budToken: ColorToken
) {
  layers.push({
    d: `M ${f(cx - cw * 0.52)} ${f(y0 + 3.5)} C ${f(cx - cw * 0.25)} ${f(y0 + 3.5)}, ${f(cx - cw * 0.16)} ${f(y0 - ch * 0.25)}, ${f(cx)} ${f(y0 - ch * 0.52)} C ${f(cx + cw * 0.16)} ${f(y0 - ch * 0.25)}, ${f(cx + cw * 0.25)} ${f(y0 + 3.5)}, ${f(cx + cw * 0.52)} ${f(y0 + 3.5)}`,
    fill: "none",
    stroke: "stem",
    strokeWidth: 1.25,
  })
  layers.push({
    d: `M ${f(cx)} ${f(y0 - ch * 0.96)} C ${f(cx + 3.5)} ${f(y0 - ch * 0.52)}, ${f(cx + 3)} ${f(y0 - ch * 0.16)}, ${f(cx)} ${f(y0 - ch * 0.1)} C ${f(cx - 3)} ${f(y0 - ch * 0.16)}, ${f(cx - 3.5)} ${f(y0 - ch * 0.52)}, ${f(cx)} ${f(y0 - ch * 0.96)} Z`,
    fill: budToken,
    fillOpacity: 0.6,
    stroke: "ink",
    strokeWidth: 1.05,
  })
}

/** 5-petal bottom fan-palmette + sweeping tendrils */
function pushBottomFan(
  layers: ColoredSvgLayer[],
  cx: number,
  y1: number,
  petalToken: ColorToken,
  accentToken: ColorToken
) {
  const by = y1 + 1
  layers.push({
    d: `M ${f(cx - 48)} ${f(y1)} C ${f(cx - 26)} ${f(y1 - 9.5)}, ${f(cx - 13)} ${f(y1 + 5)}, ${f(cx)} ${f(y1 - 2)} C ${f(cx + 13)} ${f(y1 + 5)}, ${f(cx + 26)} ${f(y1 - 9.5)}, ${f(cx + 48)} ${f(y1)}`,
    fill: "none",
    stroke: "stem",
    strokeWidth: 1.35,
  })
  const specs: Array<[number, number, number, number, ColorToken]> = [
    [-4.5, -0.88, -0.47, 10.5, accentToken],
    [4.5, 0.88, -0.47, 10.5, accentToken],
    [-2, -0.52, -0.85, 12, petalToken],
    [2, 0.52, -0.85, 12, petalToken],
    [0, 0, -1, 13.5, petalToken],
  ]
  for (const [ox, dx, dy, sz, tok] of specs) {
    layers.push({
      d: leafShape(cx + ox, by - 1.5, dx, dy, sz),
      fill: tok,
      fillOpacity: 0.48,
      stroke: "ink",
      strokeWidth: 1.15,
    })
  }
}

/**
 * 1. "jugend" (Default House Style across all 22 components)
 * Symmetrical closed Art Nouveau frame with open crossing corner loops,
 * inner volutes, top-center wave crest & teardrop bud, and 5-petal bottom fan.
 */
function buildJugend(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest, hasBottomCrest } = computeFlags(opts)
  const compact = isCompactScale(scale)

  const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 20, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 16, h - m)
  const cx = (x0 + x1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const c =
    scale === "badge"
      ? Math.min(7, innerH * 0.34, innerW * 0.16)
      : scale === "button"
        ? Math.min(12, innerH * 0.34, innerW * 0.15)
        : Math.min(24, innerH * 0.24, innerW * 0.16)
  const r = c * 0.52

  const showTop = hasTopCrest && innerW >= 240
  const showBot = hasBottomCrest && innerW >= 250

  const segs: string[] = []
  segs.push(`M ${f(x0 + c)} ${f(y0)}`)

  const cw = Math.min(72, innerW * 0.22)
  const ch = Math.min(17, cw * 0.24)
  const topCrestSegs = showTop
    ? [
        `L ${f(cx - cw)} ${f(y0)}`,
        `C ${f(cx - cw * 0.65)} ${f(y0)}, ${f(cx - cw * 0.48)} ${f(y0 - ch)}, ${f(cx - cw * 0.24)} ${f(y0 - ch * 0.72)}`,
        `C ${f(cx - cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx - cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx)} ${f(y0 - ch * 1.25)}`,
        `C ${f(cx + cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx + cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx + cw * 0.24)} ${f(y0 - ch * 0.72)}`,
        `C ${f(cx + cw * 0.48)} ${f(y0 - ch)}, ${f(cx + cw * 0.65)} ${f(y0)}, ${f(cx + cw)} ${f(y0)}`,
      ]
    : []
  segs.push(...topCrestSegs)
  segs.push(`L ${f(x1 - c)} ${f(y0)}`)

  // TR open loop
  segs.push(
    `C ${f(x1 - c * 0.22)} ${f(y0)}, ${f(x1 + r * 0.45)} ${f(y0)}, ${f(x1 + r * 0.85)} ${f(y0 - r * 0.44)}`,
    `C ${f(x1 + r * 1.14)} ${f(y0 - r * 0.82)}, ${f(x1 + r * 0.52)} ${f(y0 - r * 1.22)}, ${f(x1 + r * 0.14)} ${f(y0 - r * 0.76)}`,
    `C ${f(x1 - r * 0.15)} ${f(y0 - r * 0.38)}, ${f(x1)} ${f(y0 + c * 0.28)}, ${f(x1)} ${f(y0 + c)}`
  )
  segs.push(`L ${f(x1)} ${f(y1 - c)}`)

  // BR open loop
  segs.push(
    `C ${f(x1)} ${f(y1 - c * 0.22)}, ${f(x1)} ${f(y1 + r * 0.45)}, ${f(x1 + r * 0.44)} ${f(y1 + r * 0.85)}`,
    `C ${f(x1 + r * 0.82)} ${f(y1 + r * 1.14)}, ${f(x1 + r * 1.22)} ${f(y1 + r * 0.52)}, ${f(x1 + r * 0.76)} ${f(y1 + r * 0.14)}`,
    `C ${f(x1 + r * 0.38)} ${f(y1 - r * 0.15)}, ${f(x1 - c * 0.28)} ${f(y1)}, ${f(x1 - c)} ${f(y1)}`
  )
  segs.push(`L ${f(x0 + c)} ${f(y1)}`)

  // BL open loop
  segs.push(
    `C ${f(x0 + c * 0.22)} ${f(y1)}, ${f(x0 - r * 0.45)} ${f(y1)}, ${f(x0 - r * 0.85)} ${f(y1 + r * 0.44)}`,
    `C ${f(x0 - r * 1.14)} ${f(y1 + r * 0.82)}, ${f(x0 - r * 0.52)} ${f(y1 + r * 1.22)}, ${f(x0 - r * 0.14)} ${f(y1 + r * 0.76)}`,
    `C ${f(x0 + r * 0.15)} ${f(y1 + r * 0.38)}, ${f(x0)} ${f(y1 - c * 0.28)}, ${f(x0)} ${f(y1 - c)}`
  )
  segs.push(`L ${f(x0)} ${f(y0 + c)}`)

  // TL open loop
  segs.push(
    `C ${f(x0)} ${f(y0 + c * 0.22)}, ${f(x0)} ${f(y0 - r * 0.45)}, ${f(x0 - r * 0.44)} ${f(y0 - r * 0.85)}`,
    `C ${f(x0 - r * 0.82)} ${f(y0 - r * 1.14)}, ${f(x0 - r * 1.22)} ${f(y0 - r * 0.52)}, ${f(x0 - r * 0.76)} ${f(y0 - r * 0.14)}`,
    `C ${f(x0 - r * 0.38)} ${f(y0 + r * 0.15)}, ${f(x0 + c * 0.28)} ${f(y0)}, ${f(x0 + c)} ${f(y0)} Z`
  )

  const vc = c * 0.82
  const accentStrokes: string[] =
    scale === "badge"
      ? []
      : [
          `M ${f(x0 + vc * 1.15)} ${f(y0 + 3.5)} C ${f(x0 + vc * 0.42)} ${f(y0 + 3.5)}, ${f(x0 + 3.5)} ${f(y0 + vc * 0.42)}, ${f(x0 + 3.5)} ${f(y0 + vc * 1.1)}`,
          `M ${f(x1 - vc * 1.15)} ${f(y0 + 3.5)} C ${f(x1 - vc * 0.42)} ${f(y0 + 3.5)}, ${f(x1 - 3.5)} ${f(y0 + vc * 0.42)}, ${f(x1 - 3.5)} ${f(y0 + vc * 1.1)}`,
          `M ${f(x1 - vc * 1.05)} ${f(y1 - 3.5)} C ${f(x1 - vc * 0.38)} ${f(y1 - 3.5)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.38)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.95)}`,
          `M ${f(x0 + vc * 1.05)} ${f(y1 - 3.5)} C ${f(x0 + vc * 0.38)} ${f(y1 - 3.5)}, ${f(x0 + 3.5)} ${f(y1 - vc * 0.38)}, ${f(x0 + 3.5)} ${f(y1 - vc * 0.95)}`,
        ]

  if (!compact) {
    accentStrokes.push(
      `M ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.3)} C ${f(x0 + vc * 0.3)} ${f(y0 + vc * 0.24)}, ${f(x0 + vc * 0.22)} ${f(y0 + vc * 0.72)}, ${f(x0 + vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.64)}, ${f(x0 + vc * 0.68)} ${f(y0 + vc * 0.44)}, ${f(x0 + vc * 0.5)} ${f(y0 + vc * 0.48)}`,
      `M ${f(x1 - vc * 0.74)} ${f(y0 + vc * 0.3)} C ${f(x1 - vc * 0.3)} ${f(y0 + vc * 0.24)}, ${f(x1 - vc * 0.22)} ${f(y0 + vc * 0.72)}, ${f(x1 - vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x1 - vc * 0.74)} ${f(y0 + vc * 0.64)}, ${f(x1 - vc * 0.68)} ${f(y0 + vc * 0.44)}, ${f(x1 - vc * 0.5)} ${f(y0 + vc * 0.48)}`
    )
  }

  const accentFills: string[] = []
  const colorLayers: ColoredSvgLayer[] = []

  if (showTop) {
    pushTopCrestAccents(colorLayers, cx, y0, cw, ch, "petalPrimary")
  }

  if (showBot) {
    const by = y1 + 1
    accentFills.push(
      leafShape(cx, by - 1.5, 0, -1, 13),
      leafShape(cx - 2, by - 1.5, -0.52, -0.85, 11.5),
      leafShape(cx + 2, by - 1.5, 0.52, -0.85, 11.5),
      leafShape(cx - 4.5, by - 1.5, -0.88, -0.47, 10.5),
      leafShape(cx + 4.5, by - 1.5, 0.88, -0.47, 10.5)
    )
    accentStrokes.push(
      `M ${f(cx - 46)} ${f(y1)} C ${f(cx - 26)} ${f(y1 - 9.5)}, ${f(cx - 13)} ${f(y1 + 5)}, ${f(cx)} ${f(y1 - 2)} C ${f(cx + 13)} ${f(y1 + 5)}, ${f(cx + 26)} ${f(y1 - 9.5)}, ${f(cx + 46)} ${f(y1)}`
    )
  }

  const br = scale === "badge" ? 4 : scale === "button" ? 5 : 9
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
    `Q ${f(x0)} ${f(y0)} ${f(x0 + br)} ${f(y0)} Z`,
  ].join(" ")

  return {
    fillPath,
    primaryStrokes: [segs.join(" ")],
    accentStrokes,
    accentFills,
    solidFills: [],
    colorLayers,
    strokeWidth: scale === "badge" ? 1.35 : scale === "button" ? 1.6 : 1.95,
    accentStrokeWidth: compact ? 1.0 : 1.25,
    hasTopCrest: showTop,
    hasSideFlourish: false,
    hasBottomCrest: showBot,
  }
}

/**
 * 2. "whiplash" (Asymmetric calligraphic brush swells + open loops + iris blooms)
 */
function buildWhiplash(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest, hasBottomCrest } = computeFlags(opts)
  const compact = isCompactScale(scale)

  const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 24, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 18, h - m)
  const cx = (x0 + x1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const showTop = hasTopCrest && innerW >= 245
  const showBot = hasBottomCrest && innerW >= 255

  const rBig = compact ? 13 : Math.min(30, innerH * 0.24)
  const cLoop = compact
    ? Math.min(11, innerH * 0.34, innerW * 0.14)
    : Math.min(22, innerH * 0.22, innerW * 0.15)
  const rL = cLoop * 0.52

  const p: string[] = [`M ${f(x0 + rBig)} ${f(y0)}`]
  const cw = Math.min(70, innerW * 0.22)
  const ch = Math.min(17, cw * 0.24)
  const topCrestSegs = showTop
    ? [
        `L ${f(cx - cw)} ${f(y0)}`,
        `C ${f(cx - cw * 0.65)} ${f(y0)}, ${f(cx - cw * 0.48)} ${f(y0 - ch)}, ${f(cx - cw * 0.24)} ${f(y0 - ch * 0.72)}`,
        `C ${f(cx - cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx - cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx)} ${f(y0 - ch * 1.25)}`,
        `C ${f(cx + cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx + cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx + cw * 0.24)} ${f(y0 - ch * 0.72)}`,
        `C ${f(cx + cw * 0.48)} ${f(y0 - ch)}, ${f(cx + cw * 0.65)} ${f(y0)}, ${f(cx + cw)} ${f(y0)}`,
      ]
    : []
  p.push(...topCrestSegs, `L ${f(x1 - cLoop)} ${f(y0)}`)

  p.push(
    `C ${f(x1 - cLoop * 0.22)} ${f(y0)}, ${f(x1 + rL * 0.45)} ${f(y0)}, ${f(x1 + rL * 0.85)} ${f(y0 - rL * 0.44)}`,
    `C ${f(x1 + rL * 1.14)} ${f(y0 - rL * 0.82)}, ${f(x1 + rL * 0.52)} ${f(y0 - rL * 1.22)}, ${f(x1 + rL * 0.14)} ${f(y0 - rL * 0.76)}`,
    `C ${f(x1 - rL * 0.15)} ${f(y0 - rL * 0.38)}, ${f(x1)} ${f(y0 + cLoop * 0.28)}, ${f(x1)} ${f(y0 + cLoop)}`,
    `L ${f(x1)} ${f(y1 - rBig)}`,
    `C ${f(x1)} ${f(y1 - rBig * 0.24)}, ${f(x1 - rBig * 0.24)} ${f(y1)}, ${f(x1 - rBig)} ${f(y1)}`,
    `L ${f(x0 + cLoop)} ${f(y1)}`,
    `C ${f(x0 + cLoop * 0.22)} ${f(y1)}, ${f(x0 - rL * 0.45)} ${f(y1)}, ${f(x0 - rL * 0.85)} ${f(y1 + rL * 0.44)}`,
    `C ${f(x0 - rL * 1.14)} ${f(y1 + rL * 0.82)}, ${f(x0 - rL * 0.52)} ${f(y1 + rL * 1.22)}, ${f(x0 - rL * 0.14)} ${f(y1 + rL * 0.76)}`,
    `C ${f(x0 + rL * 0.15)} ${f(y1 + rL * 0.38)}, ${f(x0)} ${f(y1 - cLoop * 0.28)}, ${f(x0)} ${f(y1 - cLoop)}`,
    `L ${f(x0)} ${f(y0 + rBig)}`,
    `C ${f(x0)} ${f(y0 + rBig * 0.24)}, ${f(x0 + rBig * 0.24)} ${f(y0)}, ${f(x0 + rBig)} ${f(y0)} Z`
  )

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
    `C ${f(x0)} ${f(y0 + rBig * 0.24)}, ${f(x0 + rBig * 0.24)} ${f(y0)}, ${f(x0 + rBig)} ${f(y0)} Z`,
  ].join(" ")

  const sw = showTop ? Math.min(115, innerW * 0.28) : Math.min(38, innerW * 0.24)
  const sh = showTop ? Math.min(62, innerH * 0.3) : Math.min(22, innerH * 0.5)
  const thick = compact ? 3.8 : showTop ? 6.8 : 4.8

  const solidFills: string[] = [
    [
      `M ${f(x0 - 1.5)} ${f(y0 + sh)}`,
      `C ${f(x0 - 2.5)} ${f(y0 + sh * 0.22)}, ${f(x0 + sw * 0.08)} ${f(y0 - 3)}, ${f(x0 + sw * 0.44)} ${f(y0 - 2)}`,
      `C ${f(x0 + sw * 0.74)} ${f(y0 - 1.5)}, ${f(x0 + sw * 0.9)} ${f(y0)}, ${f(x0 + sw)} ${f(y0)}`,
      `C ${f(x0 + sw * 0.7)} ${f(y0 + 2.5)}, ${f(x0 + sw * 0.45)} ${f(y0 + thick * 0.82)}, ${f(x0 + sw * 0.24)} ${f(y0 + thick * 1.05)}`,
      `C ${f(x0 + thick * 1.05)} ${f(y0 + thick * 1.2)}, ${f(x0 + thick * 0.78)} ${f(y0 + sh * 0.42)}, ${f(x0 + 0.8)} ${f(y0 + sh)} Z`,
    ].join(" "),
    [
      `M ${f(x1 + 1.5)} ${f(y1 - sh * 0.9)}`,
      `C ${f(x1 + 2.5)} ${f(y1 - sh * 0.2)}, ${f(x1 - sw * 0.08)} ${f(y1 + 3)}, ${f(x1 - sw * 0.44)} ${f(y1 + 2)}`,
      `C ${f(x1 - sw * 0.74)} ${f(y1 + 1.5)}, ${f(x1 - sw * 0.9)} ${f(y1)}, ${f(x1 - sw)} ${f(y1)}`,
      `C ${f(x1 - sw * 0.7)} ${f(y1 - 2.5)}, ${f(x1 - sw * 0.45)} ${f(y1 - thick * 0.82)}, ${f(x1 - sw * 0.24)} ${f(y1 - thick * 1.05)}`,
      `C ${f(x1 - thick * 1.05)} ${f(y1 - thick * 1.2)}, ${f(x1 - thick * 0.78)} ${f(y1 - sh * 0.38)}, ${f(x1 - 0.8)} ${f(y1 - sh * 0.9)} Z`,
    ].join(" "),
  ]

  const colorLayers: ColoredSvgLayer[] = []
  if (showTop) {
    pushTopCrestAccents(colorLayers, cx, y0, cw, ch, "petalPrimary")
  }
  if (!compact) {
    if (showTop) {
      pushIrisBloom(colorLayers, x0 + 8, y0 + 6, -125, 13.5, "petalPrimary")
      pushIrisBloom(colorLayers, x1 - 8, y1 - 6, 55, 10.5, "petalSecondary")
    } else {
      pushIrisBloom(colorLayers, x0 + 6, y0 + 5, -128, 8.8, "petalPrimary")
    }
  }
  if (showBot) {
    pushBottomFan(colorLayers, cx, y1, "petalSecondary", "petalPrimary")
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
    hasBottomCrest: showBot,
  }
}

/**
 * 3. "canopy" (Open-bottom overhanging ribbon loops, rosettes, shell crest & outward feet)
 */
function buildCanopy(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest } = computeFlags(opts)
  const compact = isCompactScale(scale)

  const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 24, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 18, h - m)
  const cx = (x0 + x1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const showCrown = hasTopCrest && innerW >= 250
  const colorLayers: ColoredSvgLayer[] = []

  if (compact) {
    const r = Math.min(10, innerH * 0.32, Math.max(4, innerW * 0.16))
    const topSpan = Math.min(r * 2.2, innerW * 0.44)
    const domeY = y0 - 2.2
    const foot = 6
    const footRise = Math.min(10, innerH * 0.38)
    const footTopY = Math.max(y0 + r, y1 - footRise)

    const topArchSegs = [
      `C ${f(x0)} ${f(y0 + r * 0.2)}, ${f(x0 + r * 0.25)} ${f(domeY)}, ${f(x0 + r * 0.9)} ${f(domeY)}`,
      `C ${f(x0 + r * 1.4)} ${f(domeY)}, ${f(x0 + topSpan - r * 0.45)} ${f(y0)}, ${f(x0 + topSpan)} ${f(y0)}`,
      `L ${f(x1 - topSpan)} ${f(y0)}`,
      `C ${f(x1 - topSpan + r * 0.45)} ${f(y0)}, ${f(x1 - r * 1.4)} ${f(domeY)}, ${f(x1 - r * 0.9)} ${f(domeY)}`,
      `C ${f(x1 - r * 0.25)} ${f(domeY)}, ${f(x1)} ${f(y0 + r * 0.2)}, ${f(x1)} ${f(y0 + r)}`,
    ]

    const buttonFillPath = [
      `M ${f(x0)} ${f(y0 + r)}`,
      ...topArchSegs,
      `L ${f(x1)} ${f(y1 - 4)}`,
      `L ${f(x0)} ${f(y1 - 4)} Z`,
    ].join(" ")

    colorLayers.push({
      d: [
        `M ${f(x0 - foot * 0.65)} ${f(y1 + 2)}`,
        `C ${f(x0 - foot * 0.12)} ${f(y1 + 5)}, ${f(x0)} ${f(y1 - (y1 - footTopY) * 0.5)}, ${f(x0)} ${f(footTopY)}`,
        `L ${f(x0)} ${f(y0 + r)}`,
        ...topArchSegs,
        `L ${f(x1)} ${f(footTopY)}`,
        `C ${f(x1)} ${f(y1 - (y1 - footTopY) * 0.5)}, ${f(x1 + foot * 0.12)} ${f(y1 + 5)}, ${f(x1 + foot * 0.65)} ${f(y1 + 2)}`,
      ].join(" "),
      fill: "none",
      stroke: "ink",
      strokeWidth: 1.55,
    })
    if (innerW >= 56) {
      const bx = Math.min(8, r * 0.8)
      const by = Math.min(5, r * 0.5)
      pushBlossom(colorLayers, x0 + bx, y0 + by, 4.4, 5, "petalPrimary", 0.2, false)
      pushBlossom(colorLayers, x1 - bx, y0 + by, 4.4, 5, "petalPrimary", -0.2, false)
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
      hasBottomCrest: false,
    }
  }

  const loopR = showCrown ? 26 : Math.min(14, innerH * 0.28)
  const archLift = showCrown ? 9 : 3
  const foot = showCrown ? 20 : 10
  const footRise = Math.min(26, Math.max(8, innerH * 0.32))
  const footTopY = Math.max(y0 + loopR, y1 - footRise)

  const fillPath = [
    `M ${f(x0)} ${f(y0 + loopR)}`,
    `Q ${f(x0)} ${f(y0 + 1)} ${f(x0 + loopR * 0.75)} ${f(y0 + 2)}`,
    `C ${f(x0 + loopR * 0.95)} ${f(y0 - 2)}, ${f(cx - innerW * 0.16)} ${f(y0 - archLift)}, ${f(cx)} ${f(y0 - archLift)}`,
    `C ${f(cx + innerW * 0.16)} ${f(y0 - archLift)}, ${f(x1 - loopR * 0.95)} ${f(y0 - 2)}, ${f(x1 - loopR * 0.75)} ${f(y0 + 2)}`,
    `Q ${f(x1)} ${f(y0 + 1)} ${f(x1)} ${f(y0 + loopR)}`,
    `L ${f(x1)} ${f(y1 - 4)}`,
    `L ${f(x0)} ${f(y1 - 4)} Z`,
  ].join(" ")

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
    `C ${f(x1)} ${f(y1 - (y1 - footTopY) * 0.46)}, ${f(x1 + foot * 0.12)} ${f(y1 + 5)}, ${f(x1 + foot * 0.65)} ${f(y1 + 2)}`,
  ].join(" ")

  colorLayers.push({
    d: openRail,
    fill: "none",
    stroke: "ink",
    strokeWidth: 1.85,
  })

  const rSz = showCrown ? 13 : 8.5
  colorLayers.push(
    {
      d: leafD(x0 + 8, y0 + 18, 0.3, 0.95, showCrown ? 24 : 13, 0.36),
      fill: "stem",
      stroke: "ink",
      strokeWidth: 0.8,
    },
    {
      d: leafD(x1 - 8, y0 + 18, -0.3, 0.95, showCrown ? 24 : 13, 0.36),
      fill: "stem",
      stroke: "ink",
      strokeWidth: 0.8,
    }
  )
  pushBlossom(colorLayers, x0 + 6, y0 + 6, rSz, 6, "petalPrimary", 0.25)
  pushBlossom(colorLayers, x1 - 6, y0 + 6, rSz, 6, "petalPrimary", -0.25)

  if (showCrown) {
    const sy = y0 - 13
    colorLayers.push(
      {
        d: `M ${f(cx - 4)} ${f(sy + 10)} C ${f(cx - 18)} ${f(sy + 4)}, ${f(cx - 32)} ${f(sy + 16)}, ${f(cx - 38)} ${f(sy + 9)} C ${f(cx - 42)} ${f(sy + 3)}, ${f(cx - 34)} ${f(sy - 2)}, ${f(cx - 30)} ${f(sy + 4)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 1.9,
      },
      {
        d: `M ${f(cx + 4)} ${f(sy + 10)} C ${f(cx + 18)} ${f(sy + 4)}, ${f(cx + 32)} ${f(sy + 16)}, ${f(cx + 38)} ${f(sy + 9)} C ${f(cx + 42)} ${f(sy + 3)}, ${f(cx + 34)} ${f(sy - 2)}, ${f(cx + 30)} ${f(sy + 4)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 1.9,
      },
      {
        d: leafD(cx, sy + 8, -0.75, -0.66, 15, 0.32),
        fill: "petalSecondary",
        stroke: "ink",
        strokeWidth: 0.9,
      },
      {
        d: leafD(cx, sy + 8, 0.75, -0.66, 15, 0.32),
        fill: "petalSecondary",
        stroke: "ink",
        strokeWidth: 0.9,
      },
      {
        d: leafD(cx, sy + 8, -0.38, -0.92, 17, 0.32),
        fill: "petalPrimary",
        stroke: "ink",
        strokeWidth: 0.9,
      },
      {
        d: leafD(cx, sy + 8, 0.38, -0.92, 17, 0.32),
        fill: "petalPrimary",
        stroke: "ink",
        strokeWidth: 0.9,
      },
      {
        d: leafD(cx, sy + 8, 0, -1, 19, 0.34),
        fill: "center",
        stroke: "ink",
        strokeWidth: 0.95,
      }
    )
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
    hasBottomCrest: false,
  }
}

/**
 * 4. "iris" (Open-top twin botanical stalks with iris crowns & varied side buds)
 */
function buildIris(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest, hasSideFlourish } = computeFlags(opts)
  const compact = isCompactScale(scale)

  const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 24, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 18, h - m)
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const showFullStalks = hasTopCrest && innerW >= 240
  const showWaistLeaves = hasSideFlourish && innerH >= 165
  const br = compact ? 10 : 14

  const primaryStrokes: string[] = []
  const accentStrokes: string[] = []
  const accentFills: string[] = []

  if (compact) {
    const stem = Math.min(12, innerW * 0.14)
    const buttonFillPath = [
      `M ${f(x0 + stem * 0.4)} ${f(y0 + 2)}`,
      `L ${f(x1 - stem * 0.4)} ${f(y0 + 2)}`,
      `C ${f(x1 + 2)} ${f(cy)}, ${f(x1 - 2)} ${f(y1)}, ${f(x1 - stem)} ${f(y1)}`,
      `L ${f(x0 + stem)} ${f(y1)}`,
      `C ${f(x0 + 2)} ${f(y1)}, ${f(x0 - 2)} ${f(cy)}, ${f(x0 + stem * 0.4)} ${f(y0 + 2)} Z`,
    ].join(" ")

    primaryStrokes.push(
      `M ${f(x0 + stem * 0.4)} ${f(y0 + 4)} C ${f(x0 - 2)} ${f(cy)}, ${f(x0 + 2)} ${f(y1)}, ${f(x0 + stem)} ${f(y1)} L ${f(x1 - stem)} ${f(y1)} C ${f(x1 - 2)} ${f(y1)}, ${f(x1 + 2)} ${f(cy)}, ${f(x1 - stem * 0.4)} ${f(y0 + 4)}`
    )
    accentStrokes.push(
      `M ${f(x0 + stem * 1.1)} ${f(y0 + 2)} Q ${f(cx)} ${f(y0 - 2)} ${f(x1 - stem * 1.1)} ${f(y0 + 2)}`
    )
    accentFills.push(
      leafShape(x0 + stem * 0.35, y0 + 5, -0.3, -1, 6.5),
      leafShape(x1 - stem * 0.35, y0 + 5, 0.3, -1, 6.5)
    )

    return {
      fillPath: buttonFillPath,
      fadeDirection: "top",
      primaryStrokes,
      accentStrokes,
      accentFills,
      solidFills: [],
      strokeWidth: 1.7,
      accentStrokeWidth: 1.0,
      hasTopCrest: false,
      hasSideFlourish: false,
      hasBottomCrest: false,
    }
  }

  const budY = y0 + 14
  const archH = showFullStalks ? 10 : 5

  const stemPath = [
    `M ${f(x0 + 2)} ${f(budY)}`,
    `C ${f(x0 + 1)} ${f(cy - 18)}, ${f(x0 + 3)} ${f(y1 - 38)}, ${f(x0 + 2)} ${f(y1 - br)}`,
    `Q ${f(x0 + 2)} ${f(y1)} ${f(x0 + br + 2)} ${f(y1)}`,
    `C ${f(cx - innerW * 0.16)} ${f(y1)}, ${f(cx - innerW * 0.08)} ${f(y1 - archH)}, ${f(cx)} ${f(y1 - archH)}`,
    `C ${f(cx + innerW * 0.08)} ${f(y1 - archH)}, ${f(cx + innerW * 0.16)} ${f(y1)}, ${f(x1 - br - 2)} ${f(y1)}`,
    `Q ${f(x1 - 2)} ${f(y1)} ${f(x1 - 2)} ${f(y1 - br)}`,
    `C ${f(x1 - 3)} ${f(y1 - 38)}, ${f(x1 - 1)} ${f(cy - 18)}, ${f(x1 - 2)} ${f(budY)}`,
  ].join(" ")
  primaryStrokes.push(stemPath)

  const cardFillPath = `${stemPath} Z`

  const bSz = showFullStalks ? 14 : 9.5
  const drawIrisCrown = (bx: number, by: number) => {
    accentFills.push(
      leafShape(bx, by + 2, 0, -1, bSz * 1.15),
      leafShape(bx - 1, by + 3, -0.58, -0.82, bSz),
      leafShape(bx + 1, by + 3, 0.58, -0.82, bSz)
    )
  }
  drawIrisCrown(x0 + 2, budY)
  drawIrisCrown(x1 - 2, budY)

  const drawSideBud = (
    sx: number,
    attachY: number,
    dir: number,
    twigW: number,
    twigH: number,
    budSz: number
  ) => {
    const bx = sx + dir * twigW
    const by = attachY - twigH
    primaryStrokes.push(
      `M ${f(sx)} ${f(attachY)} C ${f(sx)} ${f(attachY - twigH * 0.65)}, ${f(sx + dir * twigW * 0.55)} ${f(by + twigH * 0.15)}, ${f(bx)} ${f(by)}`
    )
    accentFills.push(leafShape(bx, by, dir * 0.72, -0.68, budSz))
  }

  if (showWaistLeaves) {
    const budSpecs: Array<{
      t: number
      side: "in" | "out"
      twigW: number
      twigH: number
      budSz: number
    }> = [
      { t: 0.27, side: "out", twigW: 7, twigH: 12, budSz: 6.5 },
      { t: 0.46, side: "in", twigW: 11.5, twigH: 18, budSz: 11 },
      { t: 0.66, side: "out", twigW: 9, twigH: 15, budSz: 9 },
      { t: 0.83, side: "in", twigW: 8, twigH: 13, budSz: 7.5 },
    ]
    for (const spec of budSpecs) {
      const ay = y0 + innerH * spec.t
      const leftDir = spec.side === "in" ? 1 : -1
      const rightDir = spec.side === "in" ? -1 : 1
      drawSideBud(x0 + 2, ay, leftDir, spec.twigW, spec.twigH, spec.budSz)
      drawSideBud(x1 - 2, ay, rightDir, spec.twigW, spec.twigH, spec.budSz)
    }
  } else if (innerH >= 80) {
    drawSideBud(x0 + 2, y0 + innerH * 0.48, -1, 5.5, 9, 5.5)
    drawSideBud(x1 - 2, y0 + innerH * 0.48, 1, 5.5, 9, 5.5)
    drawSideBud(x0 + 2, y0 + innerH * 0.76, 1, 7, 11, 7)
    drawSideBud(x1 - 2, y0 + innerH * 0.76, -1, 7, 11, 7)
  }

  return {
    fillPath: cardFillPath,
    fadeDirection: "top",
    primaryStrokes,
    accentStrokes,
    accentFills,
    solidFills: [],
    strokeWidth: 2.0,
    accentStrokeWidth: 1.3,
    hasTopCrest: showFullStalks,
    hasSideFlourish: showWaistLeaves,
    hasBottomCrest: false,
  }
}

/**
 * 5. "dragonfly" (René Lalique dragonfly crown, gossamer corner wings & wave buttons)
 */
function buildDragonfly(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest, hasBottomCrest } = computeFlags(opts)
  const compact = isCompactScale(scale)

  const m = scale === "badge" ? 4 : scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 24, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 18, h - m)
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const showWings = hasTopCrest && innerW >= 240
  const showBot = hasBottomCrest && innerW >= 250

  if (compact) {
    const ampX = 2.4
    const ampY = 2.2
    const r = 10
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
      `Q ${f(x0 - 1)} ${f(y0 - 2)} ${f(x0 + r)} ${f(y0)} Z`,
    ].join(" ")

    const accentStrokes =
      innerW >= 56
        ? [
            `M ${f(x0 + 2)} ${f(cy)} C ${f(x0 - 5)} ${f(cy - 5)}, ${f(x0 - 5)} ${f(cy + 5)}, ${f(x0 + 3)} ${f(cy + 3)}`,
            `M ${f(x1 - 2)} ${f(cy)} C ${f(x1 + 5)} ${f(cy + 5)}, ${f(x1 + 5)} ${f(cy - 5)}, ${f(x1 - 3)} ${f(cy - 3)}`,
          ]
        : []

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
      hasBottomCrest: false,
    }
  }

  const r = Math.min(26, innerH * 0.24)
  const taper = showWings ? 7 : 2.5
  const cw = Math.min(76, innerW * 0.23)
  const ch = 11

  const contourSegs: string[] = [`M ${f(x0 + r)} ${f(y0)}`]
  if (showWings) {
    contourSegs.push(
      `L ${f(cx - cw)} ${f(y0)}`,
      `C ${f(cx - cw * 0.62)} ${f(y0)}, ${f(cx - cw * 0.36)} ${f(y0 - ch)}, ${f(cx)} ${f(y0 - ch)}`,
      `C ${f(cx + cw * 0.36)} ${f(y0 - ch)}, ${f(cx + cw * 0.62)} ${f(y0)}, ${f(cx + cw)} ${f(y0)}`
    )
  }
  contourSegs.push(
    `L ${f(x1 - r)} ${f(y0)}`,
    `C ${f(x1 - r * 0.22)} ${f(y0)}, ${f(x1)} ${f(y0 + r * 0.26)}, ${f(x1)} ${f(y0 + r)}`,
    `L ${f(x1 - taper)} ${f(y1 - r)}`,
    `C ${f(x1 - taper)} ${f(y1 - r * 0.26)}, ${f(x1 - r)} ${f(y1)}, ${f(x1 - r * 1.25)} ${f(y1)}`,
    `L ${f(x0 + r * 1.25)} ${f(y1)}`,
    `C ${f(x0 + r)} ${f(y1)}, ${f(x0 + taper)} ${f(y1 - r * 0.26)}, ${f(x0 + taper)} ${f(y1 - r)}`,
    `L ${f(x0)} ${f(y0 + r)}`,
    `C ${f(x0)} ${f(y0 + r * 0.26)}, ${f(x0 + r * 0.22)} ${f(y0)}, ${f(x0 + r)} ${f(y0)} Z`
  )
  const contour = contourSegs.join(" ")

  const primaryStrokes: string[] = [contour]
  const colorLayers: ColoredSvgLayer[] = []

  const drawCornerWings = (wx: number, wy: number, dir: number, big: boolean) => {
    const wl = big ? 36 : 17
    const wh = big ? 24 : 11

    colorLayers.push(
      {
        d: [
          `M ${f(wx)} ${f(wy)}`,
          `C ${f(wx - dir * wl * 0.35)} ${f(wy - wh * 0.62)}, ${f(wx - dir * wl * 0.92)} ${f(wy - wh * 0.96)}, ${f(wx - dir * wl)} ${f(wy - wh * 0.44)}`,
          `C ${f(wx - dir * wl * 1.04)} ${f(wy - wh * 0.05)}, ${f(wx - dir * wl * 0.62)} ${f(wy + wh * 0.32)}, ${f(wx)} ${f(wy + 3.5)} Z`,
        ].join(" "),
        fill: "stem",
        fillOpacity: 0.32,
        stroke: "ink",
        strokeWidth: big ? 1.25 : 1.0,
      },
      {
        d: `M ${f(wx)} ${f(wy + 1)} C ${f(wx - dir * wl * 0.38)} ${f(wy - wh * 0.36)}, ${f(wx - dir * wl * 0.74)} ${f(wy - wh * 0.56)}, ${f(wx - dir * wl * 0.95)} ${f(wy - wh * 0.38)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: big ? 0.8 : 0.65,
        strokeOpacity: 0.65,
      },
      {
        d: `M ${f(wx)} ${f(wy + 2.2)} C ${f(wx - dir * wl * 0.34)} ${f(wy - wh * 0.08)}, ${f(wx - dir * wl * 0.66)} ${f(wy - wh * 0.14)}, ${f(wx - dir * wl * 0.86)} ${f(wy - wh * 0.12)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: big ? 0.65 : 0.55,
        strokeOpacity: 0.5,
      }
    )

    if (big) {
      colorLayers.push(
        {
          d: `M ${f(wx - dir * wl * 0.42)} ${f(wy - wh * 0.38)} L ${f(wx - dir * wl * 0.36)} ${f(wy + wh * 0.06)} M ${f(wx - dir * wl * 0.68)} ${f(wy - wh * 0.52)} L ${f(wx - dir * wl * 0.62)} ${f(wy - wh * 0.06)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.55,
          strokeOpacity: 0.45,
        },
        {
          d: `M ${f(wx - dir * wl * 0.72)} ${f(wy - wh * 0.6)} C ${f(wx - dir * wl * 0.84)} ${f(wy - wh * 0.68)}, ${f(wx - dir * wl * 0.92)} ${f(wy - wh * 0.56)}, ${f(wx - dir * wl * 0.84)} ${f(wy - wh * 0.46)} C ${f(wx - dir * wl * 0.76)} ${f(wy - wh * 0.48)}, ${f(wx - dir * wl * 0.7)} ${f(wy - wh * 0.54)}, ${f(wx - dir * wl * 0.72)} ${f(wy - wh * 0.6)} Z`,
          fill: "petalPrimary",
          fillOpacity: 0.65,
          stroke: "none",
        },
        {
          d: [
            `M ${f(wx)} ${f(wy + 5)}`,
            `C ${f(wx - dir * wl * 0.45)} ${f(wy + wh * 0.16)}, ${f(wx - dir * wl * 0.82)} ${f(wy + wh * 0.42)}, ${f(wx - dir * wl * 0.72)} ${f(wy + wh * 0.88)}`,
            `C ${f(wx - dir * wl * 0.62)} ${f(wy + wh * 1.24)}, ${f(wx - dir * wl * 0.2)} ${f(wy + wh * 1.12)}, ${f(wx - dir * 1)} ${f(wy + 13)} Z`,
          ].join(" "),
          fill: "leaf",
          fillOpacity: 0.28,
          stroke: "ink",
          strokeWidth: 1.15,
        },
        {
          d: `M ${f(wx)} ${f(wy + 7)} C ${f(wx - dir * wl * 0.34)} ${f(wy + wh * 0.42)}, ${f(wx - dir * wl * 0.56)} ${f(wy + wh * 0.62)}, ${f(wx - dir * wl * 0.66)} ${f(wy + wh * 0.8)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.65,
          strokeOpacity: 0.5,
        },
        {
          d: `M ${f(wx - dir * wl * 0.34)} ${f(wy + wh * 0.42)} L ${f(wx - dir * wl * 0.24)} ${f(wy + wh * 0.82)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.5,
          strokeOpacity: 0.42,
        }
      )
    }

    const jr = big ? 2.5 : 1.75
    colorLayers.push({
      d: `M ${f(wx - jr)} ${f(wy + 2.5)} a ${f(jr)} ${f(jr)} 0 1 0 ${f(jr * 2)} 0 a ${f(jr)} ${f(jr)} 0 1 0 ${f(-jr * 2)} 0`,
      fill: "center",
      stroke: "ink",
      strokeWidth: big ? 0.95 : 0.75,
    })
  }

  const wingY = showWings ? y0 + 18 : Math.min(y0 + 14, cy)
  drawCornerWings(x0 + 2, wingY, 1, showWings)
  drawCornerWings(x1 - 2, wingY, -1, showWings)

  if (showWings) {
    const dy = y0 - ch
    for (const side of [-1, 1]) {
      colorLayers.push(
        {
          d: [
            `M ${f(cx + side * 3)} ${f(dy - 1)}`,
            `C ${f(cx + side * 14)} ${f(dy - 11)}, ${f(cx + side * 34)} ${f(dy - 12)}, ${f(cx + side * 38)} ${f(dy - 4.5)}`,
            `C ${f(cx + side * 40)} ${f(dy + 1.5)}, ${f(cx + side * 22)} ${f(dy + 4)}, ${f(cx + side * 3.5)} ${f(dy + 2.5)} Z`,
          ].join(" "),
          fill: "stem",
          fillOpacity: 0.4,
          stroke: "ink",
          strokeWidth: 1.15,
        },
        {
          d: `M ${f(cx + side * 4)} ${f(dy + 0.5)} C ${f(cx + side * 16)} ${f(dy - 5)}, ${f(cx + side * 28)} ${f(dy - 6.5)}, ${f(cx + side * 35)} ${f(dy - 4)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.65,
          strokeOpacity: 0.6,
        },
        {
          d: [
            `M ${f(cx + side * 3)} ${f(dy + 2.5)}`,
            `C ${f(cx + side * 14)} ${f(dy + 3)}, ${f(cx + side * 28)} ${f(dy + 4.5)}, ${f(cx + side * 27)} ${f(dy + 9.5)}`,
            `C ${f(cx + side * 26)} ${f(dy + 13.5)}, ${f(cx + side * 12)} ${f(dy + 10)}, ${f(cx + side * 2.5)} ${f(dy + 6)} Z`,
          ].join(" "),
          fill: "petalSecondary",
          fillOpacity: 0.42,
          stroke: "ink",
          strokeWidth: 1.0,
        },
        {
          d: `M ${f(cx + side * 4)} ${f(dy + 4)} Q ${f(cx + side * 16)} ${f(dy + 7)} ${f(cx + side * 24)} ${f(dy + 8.5)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.55,
          strokeOpacity: 0.55,
        },
        {
          d: `M ${f(cx + side * 2)} ${f(dy - 7)} C ${f(cx + side * 5)} ${f(dy - 14)}, ${f(cx + side * 13)} ${f(dy - 16)}, ${f(cx + side * 16)} ${f(dy - 12)} C ${f(cx + side * 17.5)} ${f(dy - 10)}, ${f(cx + side * 14.5)} ${f(dy - 8.5)}, ${f(cx + side * 13.5)} ${f(dy - 10.5)}`,
          fill: "none",
          stroke: "ink",
          strokeWidth: 0.95,
        }
      )
    }

    colorLayers.push(
      {
        d: `M ${f(cx - 2.4)} ${f(dy + 6)} C ${f(cx - 2.1)} ${f(dy + 13)}, ${f(cx - 1.1)} ${f(dy + 19)}, ${f(cx)} ${f(dy + 23.5)} C ${f(cx + 1.1)} ${f(dy + 19)}, ${f(cx + 2.1)} ${f(dy + 13)}, ${f(cx + 2.4)} ${f(dy + 6)} Z`,
        fill: "stem",
        fillOpacity: 0.85,
        stroke: "ink",
        strokeWidth: 1.0,
      },
      {
        d: `M ${f(cx - 1.9)} ${f(dy + 11)} L ${f(cx + 1.9)} ${f(dy + 11)} M ${f(cx - 1.5)} ${f(dy + 15.5)} L ${f(cx + 1.5)} ${f(dy + 15.5)} M ${f(cx - 1.0)} ${f(dy + 19.5)} L ${f(cx + 1.0)} ${f(dy + 19.5)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.7,
        strokeOpacity: 0.7,
      },
      {
        d: `M ${f(cx)} ${f(dy - 4.5)} C ${f(cx + 4.4)} ${f(dy - 4.5)}, ${f(cx + 4.2)} ${f(dy + 6.5)}, ${f(cx)} ${f(dy + 7)} C ${f(cx - 4.2)} ${f(dy + 6.5)}, ${f(cx - 4.4)} ${f(dy - 4.5)}, ${f(cx)} ${f(dy - 4.5)} Z`,
        fill: "petalPrimary",
        fillOpacity: 0.88,
        stroke: "ink",
        strokeWidth: 1.15,
      },
      {
        d: `M ${f(cx)} ${f(dy - 2.2)} C ${f(cx + 1.8)} ${f(dy - 2.2)}, ${f(cx + 1.8)} ${f(dy + 3.2)}, ${f(cx)} ${f(dy + 3.4)} C ${f(cx - 1.8)} ${f(dy + 3.2)}, ${f(cx - 1.8)} ${f(dy - 2.2)}, ${f(cx)} ${f(dy - 2.2)} Z`,
        fill: "center",
        fillOpacity: 0.75,
        stroke: "none",
      },
      {
        d: `M ${f(cx - 2.8)} ${f(dy - 6.2)} a 2.8 2.4 0 1 0 5.6 0 a 2.8 2.4 0 1 0 -5.6 0`,
        fill: "center",
        stroke: "ink",
        strokeWidth: 1.0,
      }
    )
  }

  if (showBot) {
    colorLayers.push(
      {
        d: leafShape(cx - 3, y1, -0.88, -0.42, 11),
        fill: "leaf",
        fillOpacity: 0.45,
        stroke: "ink",
        strokeWidth: 0.95,
      },
      {
        d: leafShape(cx + 3, y1, 0.88, -0.42, 11),
        fill: "leaf",
        fillOpacity: 0.45,
        stroke: "ink",
        strokeWidth: 0.95,
      },
      {
        d: `M ${f(cx)} ${f(y1 - 6)} C ${f(cx + 3.6)} ${f(y1 - 1.5)}, ${f(cx + 3.2)} ${f(y1 + 4.5)}, ${f(cx)} ${f(y1 + 9)} C ${f(cx - 3.2)} ${f(y1 + 4.5)}, ${f(cx - 3.6)} ${f(y1 - 1.5)}, ${f(cx)} ${f(y1 - 6)} Z`,
        fill: "petalPrimary",
        fillOpacity: 0.78,
        stroke: "ink",
        strokeWidth: 1.05,
      },
      {
        d: `M ${f(cx - 1.5)} ${f(y1 + 0.5)} a 1.5 1.5 0 1 0 3 0 a 1.5 1.5 0 1 0 -3 0`,
        fill: "center",
        stroke: "none",
      }
    )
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
    hasBottomCrest: showBot,
  }
}

/**
 * Dedicated "panel" overlay/drawer frame (used by Sheet, DropdownMenu, etc.):
 * - TL & BR: crisp 90° dark corners with Jugend inner blue/teal volute ornament
 * - TR: Whiplash top-left calligraphic brush swell mirrored to top-right (no flower)
 * - BL: Whiplash small bottom-right calligraphic brush swell mirrored to bottom-left
 * - Center top & bottom: clean straight edges, no crests
 */
function buildPanel(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h } = opts
  const m = 10
  const x0 = m
  const x1 = Math.max(x0 + 24, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 18, h - m)
  const innerW = x1 - x0
  const innerH = y1 - y0

  const rBig = Math.min(24, innerH * 0.16, innerW * 0.12)

  // Crisp TL & BR corners; smooth rounded TR & BL corners matching Whiplash brush swells
  const contour = [
    `M ${f(x0)} ${f(y0)}`,
    `L ${f(x1 - rBig)} ${f(y0)}`,
    `C ${f(x1 - rBig * 0.24)} ${f(y0)}, ${f(x1)} ${f(y0 + rBig * 0.24)}, ${f(x1)} ${f(y0 + rBig)}`,
    `L ${f(x1)} ${f(y1)}`,
    `L ${f(x0 + rBig)} ${f(y1)}`,
    `C ${f(x0 + rBig * 0.24)} ${f(y1)}, ${f(x0)} ${f(y1 - rBig * 0.24)}, ${f(x0)} ${f(y1 - rBig)}`,
    `L ${f(x0)} ${f(y0)} Z`,
  ].join(" ")

  // Calligraphic brush swells (Whiplash small proportions)
  const sw = Math.min(48, innerW * 0.24)
  const sh = Math.min(34, innerH * 0.12)
  const thick = 5.4

  const solidFills: string[] = [
    // TR: Whiplash TL brush swell mirrored horizontally (no flower)
    [
      `M ${f(x1 + 1.5)} ${f(y0 + sh)}`,
      `C ${f(x1 + 2.5)} ${f(y0 + sh * 0.22)}, ${f(x1 - sw * 0.08)} ${f(y0 - 3)}, ${f(x1 - sw * 0.44)} ${f(y0 - 2)}`,
      `C ${f(x1 - sw * 0.74)} ${f(y0 - 1.5)}, ${f(x1 - sw * 0.9)} ${f(y0)}, ${f(x1 - sw)} ${f(y0)}`,
      `C ${f(x1 - sw * 0.7)} ${f(y0 + 2.5)}, ${f(x1 - sw * 0.45)} ${f(y0 + thick * 0.82)}, ${f(x1 - sw * 0.24)} ${f(y0 + thick * 1.05)}`,
      `C ${f(x1 - thick * 1.05)} ${f(y0 + thick * 1.2)}, ${f(x1 - thick * 0.78)} ${f(y0 + sh * 0.42)}, ${f(x1 - 0.8)} ${f(y0 + sh)} Z`,
    ].join(" "),
    // BL: Whiplash small BR brush swell mirrored horizontally
    [
      `M ${f(x0 - 1.5)} ${f(y1 - sh * 0.9)}`,
      `C ${f(x0 - 2.5)} ${f(y1 - sh * 0.2)}, ${f(x0 + sw * 0.08)} ${f(y1 + 3)}, ${f(x0 + sw * 0.44)} ${f(y1 + 2)}`,
      `C ${f(x0 + sw * 0.74)} ${f(y1 + 1.5)}, ${f(x0 + sw * 0.9)} ${f(y1)}, ${f(x0 + sw)} ${f(y1)}`,
      `C ${f(x0 + sw * 0.7)} ${f(y1 - 2.5)}, ${f(x0 + sw * 0.45)} ${f(y1 - thick * 0.82)}, ${f(x0 + sw * 0.24)} ${f(y1 - thick * 1.05)}`,
      `C ${f(x0 + thick * 1.05)} ${f(y1 - thick * 1.2)}, ${f(x0 + thick * 0.78)} ${f(y1 - sh * 0.38)}, ${f(x0 + 0.8)} ${f(y1 - sh * 0.9)} Z`,
    ].join(" "),
  ]

  // Jugend inner blue/teal volute ornament in TL and mirrored 180° in BR
  const c = Math.min(24, innerH * 0.24, innerW * 0.16)
  const vc = c * 0.82
  const accentStrokes: string[] = [
    // TL corner arc + volute
    `M ${f(x0 + vc * 1.15)} ${f(y0 + 3.5)} C ${f(x0 + vc * 0.42)} ${f(y0 + 3.5)}, ${f(x0 + 3.5)} ${f(y0 + vc * 0.42)}, ${f(x0 + 3.5)} ${f(y0 + vc * 1.1)}`,
    `M ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.3)} C ${f(x0 + vc * 0.3)} ${f(y0 + vc * 0.24)}, ${f(x0 + vc * 0.22)} ${f(y0 + vc * 0.72)}, ${f(x0 + vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.64)}, ${f(x0 + vc * 0.68)} ${f(y0 + vc * 0.44)}, ${f(x0 + vc * 0.5)} ${f(y0 + vc * 0.48)}`,
    // BR corner arc + volute (180° rotation of TL)
    `M ${f(x1 - vc * 1.15)} ${f(y1 - 3.5)} C ${f(x1 - vc * 0.42)} ${f(y1 - 3.5)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.42)}, ${f(x1 - 3.5)} ${f(y1 - vc * 1.1)}`,
    `M ${f(x1 - vc * 0.74)} ${f(y1 - vc * 0.3)} C ${f(x1 - vc * 0.3)} ${f(y1 - vc * 0.24)}, ${f(x1 - vc * 0.22)} ${f(y1 - vc * 0.72)}, ${f(x1 - vc * 0.56)} ${f(y1 - vc * 0.68)} C ${f(x1 - vc * 0.74)} ${f(y1 - vc * 0.64)}, ${f(x1 - vc * 0.68)} ${f(y1 - vc * 0.44)}, ${f(x1 - vc * 0.5)} ${f(y1 - vc * 0.48)}`,
  ]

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
    hasBottomCrest: false,
  }
}

export function buildJugendFramePaths(
  style: JugendFrameStyle | "panel",
  opts: FrameBuildOptions
): FramePaths {
  switch (style) {
    case "jugend":
      return buildJugend(opts)
    case "whiplash":
      return buildWhiplash(opts)
    case "canopy":
      return buildCanopy(opts)
    case "iris":
      return buildIris(opts)
    case "dragonfly":
      return buildDragonfly(opts)
    case "panel":
      return buildPanel(opts)
  }
}
