import type {
  ColoredSvgLayer,
  FrameBuildOptions,
  FramePaths,
} from "./frame-geometry"

const f = (n: number) => Number(n.toFixed(2))

function computeMultiFlags(opts: FrameBuildOptions) {
  const { width, height, scale, forceTopCrest, forceSideFlourish } = opts
  if (scale === "button") {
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

/** Draw an organic pointed leaf shape from (lx, ly) along unit vector (dx, dy) */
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

/**
 * Push a layered multi-petal Art Nouveau blossom (like Image 1 & Image 5)
 * with outer petals, delicate inner vein strokes, and a golden stamen center!
 */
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
  // Petals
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
  // Golden-ochre stamen core
  const cr = Math.max(2.6, radius * 0.27)
  layers.push({
    d: `M ${f(cx - cr)} ${f(cy)} a ${f(cr)} ${f(cr)} 0 1 0 ${f(cr * 2)} 0 a ${f(cr)} ${f(cr)} 0 1 0 ${f(-cr * 2)} 0`,
    fill: "center",
    stroke: "ink",
    strokeWidth: 0.85,
  })
}

/**
 * Draft 21: "Offene Kranz-Synthese" (Combination of Draft 17 top corners + Draft 19 bottom corners)
 * - Top corners & crown from Draft 17: sweeping calligraphic ribbon loops, multi-color rosettes,
 *   trailing leaves & shell-fan crest
 * - Bottom corners from Draft 19: open-bottom outward-flaring whiplash feet paired with
 *   delicate inner companion stems curving inward
 */
export function buildOffeneKranzSynthese(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest } = computeMultiFlags(opts)

  const m = scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 32, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 22, h - m)
  const cx = (x0 + x1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const showCrown = hasTopCrest && innerW >= 250

  const colorLayers: ColoredSvgLayer[] = []

  if (scale === "button") {
    // Draft 17 top corners + rosettes combined with Draft 19 outward-flaring bottom feet
    const r = Math.min(10, innerH * 0.32, Math.max(4, innerW * 0.16))
    const topSpan = Math.min(r + 8, innerW * 0.42)
    const foot = 6
    const footRise = Math.min(10, innerH * 0.38)
    const footTopY = Math.max(y0 + r, y1 - footRise)

    const buttonFillPath = [
      `M ${f(x0)} ${f(y0 + r)}`,
      `C ${f(x0)} ${f(y0 - 4)}, ${f(x0 + r + 4)} ${f(y0 - 4)}, ${f(x0 + topSpan)} ${f(y0)}`,
      `L ${f(x1 - topSpan)} ${f(y0)}`,
      `C ${f(x1 - r - 4)} ${f(y0 - 4)}, ${f(x1)} ${f(y0 - 4)}, ${f(x1)} ${f(y0 + r)}`,
      `L ${f(x1)} ${f(y1 - 4)}`,
      `L ${f(x0)} ${f(y1 - 4)} Z`,
    ].join(" ")

    colorLayers.push({
      d: [
        // Bottom-left outward foot (Draft 19)
        `M ${f(x0 - foot * 0.65)} ${f(y1 + 2)}`,
        `C ${f(x0 - foot * 0.12)} ${f(y1 + 5)}, ${f(x0)} ${f(y1 - (y1 - footTopY) * 0.5)}, ${f(x0)} ${f(footTopY)}`,
        // Left stem & top-left corner curve (Draft 17)
        `L ${f(x0)} ${f(y0 + r)}`,
        `C ${f(x0)} ${f(y0 - 4)}, ${f(x0 + r + 4)} ${f(y0 - 4)}, ${f(x0 + topSpan)} ${f(y0)}`,
        // Top rail & top-right corner curve (Draft 17)
        `L ${f(x1 - topSpan)} ${f(y0)}`,
        `C ${f(x1 - r - 4)} ${f(y0 - 4)}, ${f(x1)} ${f(y0 - 4)}, ${f(x1)} ${f(y0 + r)}`,
        // Right stem & bottom-right outward foot (Draft 19)
        `L ${f(x1)} ${f(footTopY)}`,
        `C ${f(x1)} ${f(y1 - (y1 - footTopY) * 0.5)}, ${f(x1 + foot * 0.12)} ${f(y1 + 5)}, ${f(x1 + foot * 0.65)} ${f(y1 + 2)}`,
      ].join(" "),
      fill: "none",
      stroke: "ink",
      strokeWidth: 1.55,
    })
    pushBlossom(colorLayers, x0 + 5, y0 + 4, 5.5, 5, "petalPrimary", 0.2, false)
    pushBlossom(colorLayers, x1 - 5, y0 + 4, 5.5, 5, "petalPrimary", -0.2, false)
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

  // Open-bottom sweeping arch: Draft 17 top ribbon loops + Draft 19 outward whiplash feet
  const loopR = showCrown ? 26 : Math.min(14, innerH * 0.28)
  const archLift = showCrown ? 9 : 3
  const foot = showCrown ? 20 : 10
  const footRise = Math.min(26, Math.max(8, innerH * 0.32))
  const footTopY = Math.max(y0 + loopR, y1 - footRise)

  // Arched fill following the exact top border curve so there is no gap beneath the arch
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
    // Left open bottom outward-curled whiplash foot (Draft 19)
    `M ${f(x0 - foot * 0.65)} ${f(y1 + 2)}`,
    `C ${f(x0 - foot * 0.12)} ${f(y1 + 5)}, ${f(x0)} ${f(y1 - (y1 - footTopY) * 0.46)}, ${f(x0)} ${f(footTopY)}`,
    // Left side stem up
    `L ${f(x0)} ${f(y0 + loopR)}`,
    // Grand sweeping top-left ribbon loop (Draft 17)
    `C ${f(x0)} ${f(y0 - 8)}, ${f(x0 + loopR * 1.4)} ${f(y0 - 8)}, ${f(x0 + loopR * 1.35)} ${f(y0 + loopR * 0.42)}`,
    `C ${f(x0 + loopR * 1.3)} ${f(y0 + loopR * 0.92)}, ${f(x0 + loopR * 0.42)} ${f(y0 + loopR * 0.72)}, ${f(x0 + loopR * 0.75)} ${f(y0 + 2)}`,
    `C ${f(x0 + loopR * 0.95)} ${f(y0 - 2)}, ${f(cx - innerW * 0.16)} ${f(y0 - archLift)}, ${f(cx)} ${f(y0 - archLift)}`,
    // Grand sweeping top-right ribbon loop (Draft 17)
    `C ${f(cx + innerW * 0.16)} ${f(y0 - archLift)}, ${f(x1 - loopR * 0.95)} ${f(y0 - 2)}, ${f(x1 - loopR * 0.75)} ${f(y0 + 2)}`,
    `C ${f(x1 - loopR * 0.42)} ${f(y0 + loopR * 0.72)}, ${f(x1 - loopR * 1.3)} ${f(y0 + loopR * 0.92)}, ${f(x1 - loopR * 1.35)} ${f(y0 + loopR * 0.42)}`,
    `C ${f(x1 - loopR * 1.4)} ${f(y0 - 8)}, ${f(x1)} ${f(y0 - 8)}, ${f(x1)} ${f(y0 + loopR)}`,
    // Right side stem down to right open bottom outward-curled whiplash foot (Draft 19)
    `L ${f(x1)} ${f(footTopY)}`,
    `C ${f(x1)} ${f(y1 - (y1 - footTopY) * 0.46)}, ${f(x1 + foot * 0.12)} ${f(y1 + 5)}, ${f(x1 + foot * 0.65)} ${f(y1 + 2)}`,
  ].join(" ")

  // Crisp border outline
  colorLayers.push({
    d: openRail,
    fill: "none",
    stroke: "ink",
    strokeWidth: 1.85,
  })

  // Top-corner multi-color rosettes & trailing leaves (Draft 17)
  const rSz = showCrown ? 13 : 8.5
  colorLayers.push({
    d: leafD(x0 + 8, y0 + 18, 0.3, 0.95, showCrown ? 24 : 13, 0.36),
    fill: "stem",
    stroke: "ink",
    strokeWidth: 0.8,
  })
  colorLayers.push({
    d: leafD(x1 - 8, y0 + 18, -0.3, 0.95, showCrown ? 24 : 13, 0.36),
    fill: "stem",
    stroke: "ink",
    strokeWidth: 0.8,
  })
  pushBlossom(colorLayers, x0 + 6, y0 + 6, rSz, 6, "petalPrimary", 0.25)
  pushBlossom(colorLayers, x1 - 6, y0 + 6, rSz, 6, "petalPrimary", -0.25)

  // Top-center shell-fan & twin S-scrolls (Draft 17, raised onto the top arch)
  if (showCrown) {
    const sy = y0 - 13
    colorLayers.push({
      d: `M ${f(cx - 4)} ${f(sy + 10)} C ${f(cx - 18)} ${f(sy + 4)}, ${f(cx - 32)} ${f(sy + 16)}, ${f(cx - 38)} ${f(sy + 9)} C ${f(cx - 42)} ${f(sy + 3)}, ${f(cx - 34)} ${f(sy - 2)}, ${f(cx - 30)} ${f(sy + 4)}`,
      fill: "none",
      stroke: "ink",
      strokeWidth: 1.9,
    })
    colorLayers.push({
      d: `M ${f(cx + 4)} ${f(sy + 10)} C ${f(cx + 18)} ${f(sy + 4)}, ${f(cx + 32)} ${f(sy + 16)}, ${f(cx + 38)} ${f(sy + 9)} C ${f(cx + 42)} ${f(sy + 3)}, ${f(cx + 34)} ${f(sy - 2)}, ${f(cx + 30)} ${f(sy + 4)}`,
      fill: "none",
      stroke: "ink",
      strokeWidth: 1.9,
    })
    colorLayers.push({
      d: leafD(cx, sy + 8, -0.75, -0.66, 15, 0.32),
      fill: "petalSecondary",
      stroke: "ink",
      strokeWidth: 0.9,
    })
    colorLayers.push({
      d: leafD(cx, sy + 8, 0.75, -0.66, 15, 0.32),
      fill: "petalSecondary",
      stroke: "ink",
      strokeWidth: 0.9,
    })
    colorLayers.push({
      d: leafD(cx, sy + 8, -0.38, -0.92, 17, 0.32),
      fill: "petalPrimary",
      stroke: "ink",
      strokeWidth: 0.9,
    })
    colorLayers.push({
      d: leafD(cx, sy + 8, 0.38, -0.92, 17, 0.32),
      fill: "petalPrimary",
      stroke: "ink",
      strokeWidth: 0.9,
    })
    colorLayers.push({
      d: leafD(cx, sy + 8, 0, -1, 19, 0.34),
      fill: "center",
      stroke: "ink",
      strokeWidth: 0.95,
    })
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
