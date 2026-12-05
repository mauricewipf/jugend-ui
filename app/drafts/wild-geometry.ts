import type {
  ColoredSvgLayer,
  FrameBuildOptions,
  FramePaths,
} from "./frame-geometry"

const f = (n: number) => Number(n.toFixed(2))

function computeWildFlags(opts: FrameBuildOptions) {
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

const leafShape = (
  lx: number,
  ly: number,
  dx: number,
  dy: number,
  sz: number
) =>
  `M ${f(lx)} ${f(ly)} C ${f(lx + dx * sz * 0.7 - dy * sz * 0.35)} ${f(ly + dy * sz * 0.7 + dx * sz * 0.35)}, ${f(lx + dx * sz * 1.15 - dy * sz * 0.15)} ${f(ly + dy * sz * 1.15 + dx * sz * 0.15)}, ${f(lx + dx * sz * 1.25)} ${f(ly + dy * sz * 1.25)} C ${f(lx + dx * sz * 0.85 + dy * sz * 0.4)} ${f(ly + dy * sz * 0.85 - dx * sz * 0.4)}, ${f(lx + dx * sz * 0.3 + dy * sz * 0.35)} ${f(ly + dy * sz * 0.3 - dx * sz * 0.35)}, ${f(lx)} ${f(ly)} Z`

/**
 * Draft 06: "Jugend-Synthese" (User's Favorite Mix!)
 * Combines:
 * - Hybrid open-loop + volute corners (from Draft 01 & Draft 02)
 * - Draft 02's beloved top-center wave crest + teardrop bud + inner ribbon
 * - Draft 03's beloved 5-petal fan-palmette + sweeping tendrils at bottom center
 */
export function buildSynthese(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest, hasBottomCrest } = computeWildFlags(opts)

  const m = scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 28, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 22, h - m)
  const cx = (x0 + x1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const c =
    scale === "button"
      ? Math.min(12, innerH * 0.34, innerW * 0.15)
      : Math.min(24, innerH * 0.24, innerW * 0.16)
  const r = c * 0.52

  const showTop = hasTopCrest && innerW >= 240
  const showBot = hasBottomCrest && innerW >= 250

  // Continuous outer frame with Draft 01 open crossing loops + Draft 02 top crest
  const segs: string[] = []
  segs.push(`M ${f(x0 + c)} ${f(y0)}`)

  // TOP EDGE with Draft 20 wave crest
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

  // TOP-RIGHT open loop
  segs.push(
    `C ${f(x1 - c * 0.22)} ${f(y0)}, ${f(x1 + r * 0.45)} ${f(y0)}, ${f(x1 + r * 0.85)} ${f(y0 - r * 0.44)}`
  )
  segs.push(
    `C ${f(x1 + r * 1.14)} ${f(y0 - r * 0.82)}, ${f(x1 + r * 0.52)} ${f(y0 - r * 1.22)}, ${f(x1 + r * 0.14)} ${f(y0 - r * 0.76)}`
  )
  segs.push(
    `C ${f(x1 - r * 0.15)} ${f(y0 - r * 0.38)}, ${f(x1)} ${f(y0 + c * 0.28)}, ${f(x1)} ${f(y0 + c)}`
  )

  segs.push(`L ${f(x1)} ${f(y1 - c)}`)

  // BOTTOM-RIGHT open loop
  segs.push(
    `C ${f(x1)} ${f(y1 - c * 0.22)}, ${f(x1)} ${f(y1 + r * 0.45)}, ${f(x1 + r * 0.44)} ${f(y1 + r * 0.85)}`
  )
  segs.push(
    `C ${f(x1 + r * 0.82)} ${f(y1 + r * 1.14)}, ${f(x1 + r * 1.22)} ${f(y1 + r * 0.52)}, ${f(x1 + r * 0.76)} ${f(y1 + r * 0.14)}`
  )
  segs.push(
    `C ${f(x1 + r * 0.38)} ${f(y1 - r * 0.15)}, ${f(x1 - c * 0.28)} ${f(y1)}, ${f(x1 - c)} ${f(y1)}`
  )

  segs.push(`L ${f(x0 + c)} ${f(y1)}`)

  // BOTTOM-LEFT open loop
  segs.push(
    `C ${f(x0 + c * 0.22)} ${f(y1)}, ${f(x0 - r * 0.45)} ${f(y1)}, ${f(x0 - r * 0.85)} ${f(y1 + r * 0.44)}`
  )
  segs.push(
    `C ${f(x0 - r * 1.14)} ${f(y1 + r * 0.82)}, ${f(x0 - r * 0.52)} ${f(y1 + r * 1.22)}, ${f(x0 - r * 0.14)} ${f(y1 + r * 0.76)}`
  )
  segs.push(
    `C ${f(x0 + r * 0.15)} ${f(y1 + r * 0.38)}, ${f(x0)} ${f(y1 - c * 0.28)}, ${f(x0)} ${f(y1 - c)}`
  )

  segs.push(`L ${f(x0)} ${f(y0 + c)}`)

  // TOP-LEFT open loop
  segs.push(
    `C ${f(x0)} ${f(y0 + c * 0.22)}, ${f(x0)} ${f(y0 - r * 0.45)}, ${f(x0 - r * 0.44)} ${f(y0 - r * 0.85)}`
  )
  segs.push(
    `C ${f(x0 - r * 0.82)} ${f(y0 - r * 1.14)}, ${f(x0 - r * 1.22)} ${f(y0 - r * 0.52)}, ${f(x0 - r * 0.76)} ${f(y0 - r * 0.14)}`
  )
  segs.push(
    `C ${f(x0 - r * 0.38)} ${f(y0 + r * 0.15)}, ${f(x0 + c * 0.28)} ${f(y0)}, ${f(x0 + c)} ${f(y0)} Z`
  )

  // Inner Draft 02 volute corner accents
  const vc = c * 0.82
  const accentStrokes: string[] = [
    // TL inner volute
    `M ${f(x0 + vc * 1.15)} ${f(y0 + 3.5)} C ${f(x0 + vc * 0.42)} ${f(y0 + 3.5)}, ${f(x0 + 3.5)} ${f(y0 + vc * 0.42)}, ${f(x0 + 3.5)} ${f(y0 + vc * 1.1)}`,
    // TR inner volute
    `M ${f(x1 - vc * 1.15)} ${f(y0 + 3.5)} C ${f(x1 - vc * 0.42)} ${f(y0 + 3.5)}, ${f(x1 - 3.5)} ${f(y0 + vc * 0.42)}, ${f(x1 - 3.5)} ${f(y0 + vc * 1.1)}`,
    // BR inner arc
    `M ${f(x1 - vc * 1.05)} ${f(y1 - 3.5)} C ${f(x1 - vc * 0.38)} ${f(y1 - 3.5)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.38)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.95)}`,
    // BL inner arc
    `M ${f(x0 + vc * 1.05)} ${f(y1 - 3.5)} C ${f(x0 + vc * 0.38)} ${f(y1 - 3.5)}, ${f(x0 + 3.5)} ${f(y1 - vc * 0.38)}, ${f(x0 + 3.5)} ${f(y1 - vc * 0.95)}`,
  ]

  if (scale !== "button") {
    // Delicate inner spiral dots in TL & TR (Draft 02 touch)
    accentStrokes.push(
      `M ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.3)} C ${f(x0 + vc * 0.3)} ${f(y0 + vc * 0.24)}, ${f(x0 + vc * 0.22)} ${f(y0 + vc * 0.72)}, ${f(x0 + vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x0 + vc * 0.74)} ${f(y0 + vc * 0.64)}, ${f(x0 + vc * 0.68)} ${f(y0 + vc * 0.44)}, ${f(x0 + vc * 0.5)} ${f(y0 + vc * 0.48)}`
    )
    accentStrokes.push(
      `M ${f(x1 - vc * 0.74)} ${f(y0 + vc * 0.3)} C ${f(x1 - vc * 0.3)} ${f(y0 + vc * 0.24)}, ${f(x1 - vc * 0.22)} ${f(y0 + vc * 0.72)}, ${f(x1 - vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x1 - vc * 0.74)} ${f(y0 + vc * 0.64)}, ${f(x1 - vc * 0.68)} ${f(y0 + vc * 0.44)}, ${f(x1 - vc * 0.5)} ${f(y0 + vc * 0.48)}`
    )
  }

  const accentFills: string[] = []
  const colorLayers: ColoredSvgLayer[] = []

  // Top crest inner ribbon + teardrop bud (exact Draft 20 ornament)
  if (showTop) {
    colorLayers.push({
      d: `M ${f(cx - cw * 0.52)} ${f(y0 + 3.5)} C ${f(cx - cw * 0.25)} ${f(y0 + 3.5)}, ${f(cx - cw * 0.16)} ${f(y0 - ch * 0.25)}, ${f(cx)} ${f(y0 - ch * 0.52)} C ${f(cx + cw * 0.16)} ${f(y0 - ch * 0.25)}, ${f(cx + cw * 0.25)} ${f(y0 + 3.5)}, ${f(cx + cw * 0.52)} ${f(y0 + 3.5)}`,
      fill: "none",
      stroke: "stem",
      strokeWidth: 1.25,
    })
    colorLayers.push({
      d: `M ${f(cx)} ${f(y0 - ch * 0.96)} C ${f(cx + 3.5)} ${f(y0 - ch * 0.52)}, ${f(cx + 3)} ${f(y0 - ch * 0.16)}, ${f(cx)} ${f(y0 - ch * 0.1)} C ${f(cx - 3)} ${f(y0 - ch * 0.16)}, ${f(cx - 3.5)} ${f(y0 - ch * 0.52)}, ${f(cx)} ${f(y0 - ch * 0.96)} Z`,
      fill: "petalPrimary",
      fillOpacity: 0.6,
      stroke: "ink",
      strokeWidth: 1.05,
    })
  }

  // Bottom 5-petal fan-palmette + sweeping tendrils (Draft 03)
  if (showBot) {
    const by = y1 + 1
    accentFills.push(leafShape(cx, by - 1, 0, -1, 13))
    accentFills.push(leafShape(cx - 2, by - 1, -0.55, -0.85, 11.5))
    accentFills.push(leafShape(cx + 2, by - 1, 0.55, -0.85, 11.5))
    accentFills.push(leafShape(cx - 5, by - 1, -0.92, -0.35, 11))
    accentFills.push(leafShape(cx + 5, by - 1, 0.92, -0.35, 11))
    accentStrokes.push(
      `M ${f(cx - 46)} ${f(y1)} C ${f(cx - 26)} ${f(y1 - 9.5)}, ${f(cx - 13)} ${f(y1 + 5)}, ${f(cx)} ${f(y1 - 2)} C ${f(cx + 13)} ${f(y1 + 5)}, ${f(cx + 26)} ${f(y1 - 9.5)}, ${f(cx + 46)} ${f(y1)}`
    )
  }

  const br = scale === "button" ? 5 : 9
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
    strokeWidth: scale === "button" ? 1.6 : 1.95,
    accentStrokeWidth: scale === "button" ? 1.0 : 1.25,
    hasTopCrest: showTop,
    hasSideFlourish: false,
    hasBottomCrest: showBot,
  }
}

/**
 * Draft 09: "Iris-Säulen" (Open-Top Botanical Flower-Stalk Pillars!)
 * Directly inspired by the wildest frame in reference sheet Row 3 Col 3:
 * - Large cards: Completely OPEN TOP (no top horizontal bar!), framed on left & right by
 *   two tall botanical stems crowned with blooming Art Nouveau iris/tulip buds, curving inward
 *   with waist leaves, and braiding together into an interlaced root-arch along the bottom!
 * - Small tiles & buttons: Airy open-top/open-side twin-stem botanical parentheses with tiny buds!
 */
export function buildIris(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest, hasSideFlourish } = computeWildFlags(opts)

  const m = scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 30, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 22, h - m)
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const showFullStalks = hasTopCrest && innerW >= 240
  const showWaistLeaves = hasSideFlourish && innerH >= 165

  // Soft ground aligned inside the side stems, fading cleanly upward to 100% transparency
  const br = scale === "button" ? 10 : 14
  const fillPath = `M ${f(x0 + 2)} ${f(y0 + 10)} L ${f(x1 - 2)} ${f(y0 + 10)} L ${f(x1 - 2)} ${f(y1 - br)} Q ${f(x1 - 2)} ${f(y1)} ${f(x1 - br - 2)} ${f(y1)} L ${f(x0 + br + 2)} ${f(y1)} Q ${f(x0 + 2)} ${f(y1)} ${f(x0 + 2)} ${f(y1 - br)} Z`

  const primaryStrokes: string[] = []
  const accentStrokes: string[] = []
  const accentFills: string[] = []

  if (scale === "button") {
    // Open-top botanical cradle: curved left & right stems with tiny buds + upward transparency fade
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
    // Light top arch hint connecting gently on hover/visual balance
    accentStrokes.push(
      `M ${f(x0 + stem * 1.1)} ${f(y0 + 2)} Q ${f(cx)} ${f(y0 - 2)} ${f(x1 - stem * 1.1)} ${f(y0 + 2)}`
    )
    // Tiny left & right flower buds at top tips of the stems
    accentFills.push(leafShape(x0 + stem * 0.35, y0 + 5, -0.3, -1, 6.5))
    accentFills.push(leafShape(x1 - stem * 0.35, y0 + 5, 0.3, -1, 6.5))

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

  // Left & Right tall vertical flower stems + braided root-arch bottom!
  const budY = y0 + 14
  const archH = showFullStalks ? 24 : 10

  // Left main stem curving gracefully into bottom braided arch across to right!
  primaryStrokes.push(
    `M ${f(x0 + 2)} ${f(budY)} C ${f(x0 + 1)} ${f(cy - 18)}, ${f(x0 + 3)} ${f(y1 - 38)}, ${f(x0 + 2)} ${f(y1 - 14)} C ${f(x0 + 2)} ${f(y1 + 2)}, ${f(x0 + 18)} ${f(y1 + 2)}, ${f(cx - innerW * 0.14)} ${f(y1 - 4)} C ${f(cx)} ${f(y1 - archH)}, ${f(cx + innerW * 0.18)} ${f(y1 + 2)}, ${f(x1 - 14)} ${f(y1)}`
  )
  // Right main stem mirroring into the intertwined bottom arch across to left!
  primaryStrokes.push(
    `M ${f(x1 - 2)} ${f(budY)} C ${f(x1 - 1)} ${f(cy - 18)}, ${f(x1 - 3)} ${f(y1 - 38)}, ${f(x1 - 2)} ${f(y1 - 14)} C ${f(x1 - 2)} ${f(y1 + 2)}, ${f(x1 - 18)} ${f(y1 + 2)}, ${f(cx + innerW * 0.14)} ${f(y1 - 4)} C ${f(cx)} ${f(y1 - archH)}, ${f(cx - innerW * 0.18)} ${f(y1 + 2)}, ${f(x0 + 14)} ${f(y1)}`
  )

  // Stylized blooming Art Nouveau Tulip / Iris Crowns atop BOTH pillars!
  const bSz = showFullStalks ? 14 : 9.5
  const drawIrisCrown = (bx: number, by: number, dir: number) => {
    // Center upright petal
    accentFills.push(leafShape(bx, by + 2, 0, -1, bSz * 1.15))
    // Outer cupping petals
    accentFills.push(leafShape(bx - 1, by + 3, -0.58, -0.82, bSz))
    accentFills.push(leafShape(bx + 1, by + 3, 0.58, -0.82, bSz))
    // Graceful curled sepal tendril curving gently inward toward the open top
    accentStrokes.push(
      `M ${f(bx)} ${f(by + 6)} C ${f(bx + dir * 10)} ${f(by - 4)}, ${f(bx + dir * 24)} ${f(by - 8)}, ${f(bx + dir * (showFullStalks ? 38 : 18))} ${f(by - 2)}`
    )
  }

  drawIrisCrown(x0 + 2, budY, 1)
  drawIrisCrown(x1 - 2, budY, -1)

  // Mid-stalk inward-curving botanical leaves (ONLY on tall cards, just like Ref Row 3 Col 3!)
  if (showWaistLeaves) {
    // Left stalk curling leaf
    primaryStrokes.push(
      `M ${f(x0 + 2)} ${f(cy + 14)} C ${f(x0 + 2)} ${f(cy - 4)}, ${f(x0 + 16)} ${f(cy - 10)}, ${f(x0 + 22)} ${f(cy - 16)}`
    )
    accentFills.push(leafShape(x0 + 12, cy - 8, 0.72, -0.68, 10))
    // Right stalk curling leaf
    primaryStrokes.push(
      `M ${f(x1 - 2)} ${f(cy + 14)} C ${f(x1 - 2)} ${f(cy - 4)}, ${f(x1 - 16)} ${f(cy - 10)}, ${f(x1 - 22)} ${f(cy - 16)}`
    )
    accentFills.push(leafShape(x1 - 12, cy - 8, -0.72, -0.68, 10))
  }

  // Extra braided secondary arch ring at bottom center on large cards
  if (showFullStalks) {
    accentStrokes.push(
      `M ${f(cx - 52)} ${f(y1 + 1)} C ${f(cx - 24)} ${f(y1 - archH * 1.15)}, ${f(cx + 24)} ${f(y1 - archH * 1.15)}, ${f(cx + 52)} ${f(y1 + 1)}`
    )
  }

  return {
    fillPath,
    fadeDirection: "top",
    primaryStrokes,
    accentStrokes,
    accentFills,
    solidFills: [],
    strokeWidth: 2.0,
    accentStrokeWidth: 1.3,
    hasTopCrest: showFullStalks,
    hasSideFlourish: showWaistLeaves,
    hasBottomCrest: showFullStalks,
  }
}

/**
 * Draft 10: "Libelle" (René Lalique Dragonfly Wings & Plique-à-jour Jewel Filigree)
 * Art Nouveau jewelry aesthetic:
 * - Large cards: Sculpted Lalique dragonfly centerpiece crowning a vaulted top jewel arch
 *   (translucent plique-à-jour wings, faceted coral/gold thorax, delicate curled antennae &
 *   tapered segmented abdomen), paired with elongated gossamer-veined corner wings and a
 *   winged jewel tail-clasp at the bottom.
 * - Small tiles: Sleek tapered jewel shield with miniature translucent veined corner wings.
 * - Buttons: Undulating liquid-ink wave frame with playful curled side tips (from Draft 12).
 */
export function buildLibelle(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest, hasBottomCrest } = computeWildFlags(opts)

  const m = scale === "button" ? 6 : 12
  const x0 = m
  const x1 = Math.max(x0 + 30, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 22, h - m)
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const showWings = hasTopCrest && innerW >= 240
  const showBot = hasBottomCrest && innerW >= 250

  if (scale === "button") {
    // Undulating liquid-ink wave button with playful curled side tips (exact Draft 12 button)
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

    const accentStrokes = [
      `M ${f(x0 + 2)} ${f(cy)} C ${f(x0 - 5)} ${f(cy - 5)}, ${f(x0 - 5)} ${f(cy + 5)}, ${f(x0 + 3)} ${f(cy + 3)}`,
      `M ${f(x1 - 2)} ${f(cy)} C ${f(x1 + 5)} ${f(cy + 5)}, ${f(x1 + 5)} ${f(cy - 5)}, ${f(x1 - 3)} ${f(cy - 3)}`,
    ]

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

  // Card or Tile contour: tapered Art Nouveau jewel shield with gentle vaulted top arch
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

  // Delicate inner shoulder filigree hairline hugging the tapered shield corners
  const innerInset = 4
  const ir = Math.max(10, r - 4)
  colorLayers.push({
    d: `M ${f(x0 + ir + 12)} ${f(y0 + innerInset)} C ${f(x0 + ir * 0.45)} ${f(y0 + innerInset)}, ${f(x0 + innerInset)} ${f(y0 + ir * 0.45)}, ${f(x0 + innerInset)} ${f(y0 + ir + 16)}`,
    fill: "none",
    stroke: "stem",
    strokeWidth: 1.0,
    strokeOpacity: 0.65,
  })
  colorLayers.push({
    d: `M ${f(x1 - ir - 12)} ${f(y0 + innerInset)} C ${f(x1 - ir * 0.45)} ${f(y0 + innerInset)}, ${f(x1 - innerInset)} ${f(y0 + ir * 0.45)}, ${f(x1 - innerInset)} ${f(y0 + ir + 16)}`,
    fill: "none",
    stroke: "stem",
    strokeWidth: 1.0,
    strokeOpacity: 0.65,
  })

  // Elongated plique-à-jour corner dragonfly wings (dir = +1 points left, dir = -1 points right)
  const drawCornerWings = (wx: number, wy: number, dir: number, big: boolean) => {
    const wl = big ? 36 : 17
    const wh = big ? 24 : 11

    // Slender elongated upper forewing sweeping upward-outward
    colorLayers.push({
      d: [
        `M ${f(wx)} ${f(wy)}`,
        `C ${f(wx - dir * wl * 0.35)} ${f(wy - wh * 0.62)}, ${f(wx - dir * wl * 0.92)} ${f(wy - wh * 0.96)}, ${f(wx - dir * wl)} ${f(wy - wh * 0.44)}`,
        `C ${f(wx - dir * wl * 1.04)} ${f(wy - wh * 0.05)}, ${f(wx - dir * wl * 0.62)} ${f(wy + wh * 0.32)}, ${f(wx)} ${f(wy + 3.5)} Z`,
      ].join(" "),
      fill: "stem",
      fillOpacity: 0.32,
      stroke: "ink",
      strokeWidth: big ? 1.25 : 1.0,
    })

    // Forewing gossamer longitudinal & cross veins
    colorLayers.push({
      d: `M ${f(wx)} ${f(wy + 1)} C ${f(wx - dir * wl * 0.38)} ${f(wy - wh * 0.36)}, ${f(wx - dir * wl * 0.74)} ${f(wy - wh * 0.56)}, ${f(wx - dir * wl * 0.95)} ${f(wy - wh * 0.38)}`,
      fill: "none",
      stroke: "ink",
      strokeWidth: big ? 0.8 : 0.65,
      strokeOpacity: 0.65,
    })
    colorLayers.push({
      d: `M ${f(wx)} ${f(wy + 2.2)} C ${f(wx - dir * wl * 0.34)} ${f(wy - wh * 0.08)}, ${f(wx - dir * wl * 0.66)} ${f(wy - wh * 0.14)}, ${f(wx - dir * wl * 0.86)} ${f(wy - wh * 0.12)}`,
      fill: "none",
      stroke: "ink",
      strokeWidth: big ? 0.65 : 0.55,
      strokeOpacity: 0.5,
    })

    if (big) {
      // Delicate gossamer cross-vein cells inside forewing
      colorLayers.push({
        d: `M ${f(wx - dir * wl * 0.42)} ${f(wy - wh * 0.38)} L ${f(wx - dir * wl * 0.36)} ${f(wy + wh * 0.06)} M ${f(wx - dir * wl * 0.68)} ${f(wy - wh * 0.52)} L ${f(wx - dir * wl * 0.62)} ${f(wy - wh * 0.06)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.55,
        strokeOpacity: 0.45,
      })
      // Iridescent coral/amber pterostigma spot near wing tip
      colorLayers.push({
        d: `M ${f(wx - dir * wl * 0.72)} ${f(wy - wh * 0.6)} C ${f(wx - dir * wl * 0.84)} ${f(wy - wh * 0.68)}, ${f(wx - dir * wl * 0.92)} ${f(wy - wh * 0.56)}, ${f(wx - dir * wl * 0.84)} ${f(wy - wh * 0.46)} C ${f(wx - dir * wl * 0.76)} ${f(wy - wh * 0.48)}, ${f(wx - dir * wl * 0.7)} ${f(wy - wh * 0.54)}, ${f(wx - dir * wl * 0.72)} ${f(wy - wh * 0.6)} Z`,
        fill: "petalPrimary",
        fillOpacity: 0.65,
        stroke: "none",
      })

      // Slender lower hindwing tucking gracefully beneath forewing
      colorLayers.push({
        d: [
          `M ${f(wx)} ${f(wy + 5)}`,
          `C ${f(wx - dir * wl * 0.45)} ${f(wy + wh * 0.16)}, ${f(wx - dir * wl * 0.82)} ${f(wy + wh * 0.42)}, ${f(wx - dir * wl * 0.72)} ${f(wy + wh * 0.88)}`,
          `C ${f(wx - dir * wl * 0.62)} ${f(wy + wh * 1.24)}, ${f(wx - dir * wl * 0.2)} ${f(wy + wh * 1.12)}, ${f(wx - dir * 1)} ${f(wy + 13)} Z`,
        ].join(" "),
        fill: "leaf",
        fillOpacity: 0.28,
        stroke: "ink",
        strokeWidth: 1.15,
      })
      colorLayers.push({
        d: `M ${f(wx)} ${f(wy + 7)} C ${f(wx - dir * wl * 0.34)} ${f(wy + wh * 0.42)}, ${f(wx - dir * wl * 0.56)} ${f(wy + wh * 0.62)}, ${f(wx - dir * wl * 0.66)} ${f(wy + wh * 0.8)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.65,
        strokeOpacity: 0.5,
      })
      colorLayers.push({
        d: `M ${f(wx - dir * wl * 0.34)} ${f(wy + wh * 0.42)} L ${f(wx - dir * wl * 0.24)} ${f(wy + wh * 0.82)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.5,
        strokeOpacity: 0.42,
      })
    }

    // Small golden bezel jewel anchoring the wing root to the shoulder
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

  // Sculpted Lalique Dragonfly Jewel Centerpiece crowning the top arch (large cards)
  if (showWings) {
    const dy = y0 - ch

    // Flanking goldsmith filigree scrolls hugging the underside of the top arch
    colorLayers.push({
      d: `M ${f(cx - 12)} ${f(dy + 6)} C ${f(cx - 26)} ${f(dy + 12)}, ${f(cx - 42)} ${f(y0 + 3)}, ${f(cx - 56)} ${f(y0 + 3.5)}`,
      fill: "none",
      stroke: "stem",
      strokeWidth: 1.25,
    })
    colorLayers.push({
      d: `M ${f(cx + 12)} ${f(dy + 6)} C ${f(cx + 26)} ${f(dy + 12)}, ${f(cx + 42)} ${f(y0 + 3)}, ${f(cx + 56)} ${f(y0 + 3.5)}`,
      fill: "none",
      stroke: "stem",
      strokeWidth: 1.25,
    })

    // Left & right miniature dragonfly forewings + hindwings fanning out from the jewel thorax
    for (const side of [-1, 1]) {
      // Upper sculpted forewing
      colorLayers.push({
        d: [
          `M ${f(cx + side * 3)} ${f(dy - 1)}`,
          `C ${f(cx + side * 14)} ${f(dy - 11)}, ${f(cx + side * 34)} ${f(dy - 12)}, ${f(cx + side * 38)} ${f(dy - 4.5)}`,
          `C ${f(cx + side * 40)} ${f(dy + 1.5)}, ${f(cx + side * 22)} ${f(dy + 4)}, ${f(cx + side * 3.5)} ${f(dy + 2.5)} Z`,
        ].join(" "),
        fill: "stem",
        fillOpacity: 0.4,
        stroke: "ink",
        strokeWidth: 1.15,
      })
      // Forewing central vein
      colorLayers.push({
        d: `M ${f(cx + side * 4)} ${f(dy + 0.5)} C ${f(cx + side * 16)} ${f(dy - 5)}, ${f(cx + side * 28)} ${f(dy - 6.5)}, ${f(cx + side * 35)} ${f(dy - 4)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.65,
        strokeOpacity: 0.6,
      })
      // Lower slender hindwing
      colorLayers.push({
        d: [
          `M ${f(cx + side * 3)} ${f(dy + 2.5)}`,
          `C ${f(cx + side * 14)} ${f(dy + 3)}, ${f(cx + side * 28)} ${f(dy + 4.5)}, ${f(cx + side * 27)} ${f(dy + 9.5)}`,
          `C ${f(cx + side * 26)} ${f(dy + 13.5)}, ${f(cx + side * 12)} ${f(dy + 10)}, ${f(cx + side * 2.5)} ${f(dy + 6)} Z`,
        ].join(" "),
        fill: "petalSecondary",
        fillOpacity: 0.42,
        stroke: "ink",
        strokeWidth: 1.0,
      })
      // Hindwing vein
      colorLayers.push({
        d: `M ${f(cx + side * 4)} ${f(dy + 4)} Q ${f(cx + side * 16)} ${f(dy + 7)} ${f(cx + side * 24)} ${f(dy + 8.5)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.55,
        strokeOpacity: 0.55,
      })
      // Fine curled dragonfly antenna
      colorLayers.push({
        d: `M ${f(cx + side * 2)} ${f(dy - 7)} C ${f(cx + side * 5)} ${f(dy - 14)}, ${f(cx + side * 13)} ${f(dy - 16)}, ${f(cx + side * 16)} ${f(dy - 12)} C ${f(cx + side * 17.5)} ${f(dy - 10)}, ${f(cx + side * 14.5)} ${f(dy - 8.5)}, ${f(cx + side * 13.5)} ${f(dy - 10.5)}`,
        fill: "none",
        stroke: "ink",
        strokeWidth: 0.95,
      })
    }

    // Slender segmented dragonfly abdomen tapering downward into the crest
    colorLayers.push({
      d: `M ${f(cx - 2.4)} ${f(dy + 6)} C ${f(cx - 2.1)} ${f(dy + 13)}, ${f(cx - 1.1)} ${f(dy + 19)}, ${f(cx)} ${f(dy + 23.5)} C ${f(cx + 1.1)} ${f(dy + 19)}, ${f(cx + 2.1)} ${f(dy + 13)}, ${f(cx + 2.4)} ${f(dy + 6)} Z`,
      fill: "stem",
      fillOpacity: 0.85,
      stroke: "ink",
      strokeWidth: 1.0,
    })
    // Delicate abdomen segment rings
    colorLayers.push({
      d: `M ${f(cx - 1.9)} ${f(dy + 11)} L ${f(cx + 1.9)} ${f(dy + 11)} M ${f(cx - 1.5)} ${f(dy + 15.5)} L ${f(cx + 1.5)} ${f(dy + 15.5)} M ${f(cx - 1.0)} ${f(dy + 19.5)} L ${f(cx + 1.0)} ${f(dy + 19.5)}`,
      fill: "none",
      stroke: "ink",
      strokeWidth: 0.7,
      strokeOpacity: 0.7,
    })

    // Faceted oval coral/amber thorax cabochon
    colorLayers.push({
      d: `M ${f(cx)} ${f(dy - 4.5)} C ${f(cx + 4.4)} ${f(dy - 4.5)}, ${f(cx + 4.2)} ${f(dy + 6.5)}, ${f(cx)} ${f(dy + 7)} C ${f(cx - 4.2)} ${f(dy + 6.5)}, ${f(cx - 4.4)} ${f(dy - 4.5)}, ${f(cx)} ${f(dy - 4.5)} Z`,
      fill: "petalPrimary",
      fillOpacity: 0.88,
      stroke: "ink",
      strokeWidth: 1.15,
    })
    // Golden cabochon glint highlight
    colorLayers.push({
      d: `M ${f(cx)} ${f(dy - 2.2)} C ${f(cx + 1.8)} ${f(dy - 2.2)}, ${f(cx + 1.8)} ${f(dy + 3.2)}, ${f(cx)} ${f(dy + 3.4)} C ${f(cx - 1.8)} ${f(dy + 3.2)}, ${f(cx - 1.8)} ${f(dy - 2.2)}, ${f(cx)} ${f(dy - 2.2)} Z`,
      fill: "center",
      fillOpacity: 0.75,
      stroke: "none",
    })
    // Rounded dragonfly head bezel
    colorLayers.push({
      d: `M ${f(cx - 2.8)} ${f(dy - 6.2)} a 2.8 2.4 0 1 0 5.6 0 a 2.8 2.4 0 1 0 -5.6 0`,
      fill: "center",
      stroke: "ink",
      strokeWidth: 1.0,
    })
  }

  // Bottom winged jewel tail-clasp ornament (large cards)
  if (showBot) {
    colorLayers.push({
      d: `M ${f(cx - 42)} ${f(y1)} C ${f(cx - 24)} ${f(y1 - 6)}, ${f(cx - 12)} ${f(y1 + 6)}, ${f(cx)} ${f(y1 + 2)} C ${f(cx + 12)} ${f(y1 + 6)}, ${f(cx + 24)} ${f(y1 - 6)}, ${f(cx + 42)} ${f(y1)}`,
      fill: "none",
      stroke: "stem",
      strokeWidth: 1.3,
    })
    // Twin miniature tail-fins flanking bottom center
    colorLayers.push({
      d: leafShape(cx - 3, y1, -0.88, -0.42, 11),
      fill: "leaf",
      fillOpacity: 0.45,
      stroke: "ink",
      strokeWidth: 0.95,
    })
    colorLayers.push({
      d: leafShape(cx + 3, y1, 0.88, -0.42, 11),
      fill: "leaf",
      fillOpacity: 0.45,
      stroke: "ink",
      strokeWidth: 0.95,
    })
    // Pointed bottom jewel drop
    colorLayers.push({
      d: `M ${f(cx)} ${f(y1 - 6)} C ${f(cx + 3.6)} ${f(y1 - 1.5)}, ${f(cx + 3.2)} ${f(y1 + 4.5)}, ${f(cx)} ${f(y1 + 9)} C ${f(cx - 3.2)} ${f(y1 + 4.5)}, ${f(cx - 3.6)} ${f(y1 - 1.5)}, ${f(cx)} ${f(y1 - 6)} Z`,
      fill: "petalPrimary",
      fillOpacity: 0.78,
      stroke: "ink",
      strokeWidth: 1.05,
    })
    colorLayers.push({
      d: `M ${f(cx - 1.5)} ${f(y1 + 0.5)} a 1.5 1.5 0 1 0 3 0 a 1.5 1.5 0 1 0 -3 0`,
      fill: "center",
      stroke: "none",
    })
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
