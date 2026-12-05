import { buildAsymmetrischeSynthese } from "./finalist-geometry"
import { buildOffeneKranzSynthese } from "./multicolor-geometry"
import {
  buildIris,
  buildLibelle,
  buildSynthese,
} from "./wild-geometry"

export type DraftStyleId =
  | "asym_synthese"
  | "offene_kranz_synthese"
  | "synthese"
  | "iris"
  | "libelle"
  | "peitschenhieb"

export type PaletteId =
  | "koralle"
  | "salbei_multi"
  | "tuerkis"
  | "sage"
  | "terrakotta"
  | "pfau"
  | "pergament"
  | "spring"
  | "autumn"
  | "summer"
  | "winter"

export type FrameScale = "card" | "tile" | "button"

export type ColorToken =
  | "ink"
  | "stem"
  | "leaf"
  | "petalPrimary"
  | "petalSecondary"
  | "center"
  | "none"

export interface ColoredSvgLayer {
  d: string
  fill?: ColorToken
  fillOpacity?: number
  stroke?: ColorToken
  strokeWidth?: number
  strokeOpacity?: number
}

export interface DraftPalette {
  id: PaletteId
  label: string
  subtitle: string
  group: "multi" | "poster" | "season"
  isDark?: boolean
  pageBg: string
  surface: string
  surfaceHover: string
  stroke: string
  strokeAccent: string
  accentFill: string
  text: string
  mutedText: string
  pillBg: string
  pillText: string
  // Multi-color botanical lithograph tokens
  stem: string
  leaf: string
  petalPrimary: string
  petalSecondary: string
  center: string
}

export const DRAFT_PALETTES: Record<PaletteId, DraftPalette> = {
  koralle: {
    id: "koralle",
    label: "Mucha Koralle",
    subtitle: "Farben Bild 1 · Creme, Salbei & Koralle",
    group: "multi",
    pageBg: "#F7F2E7",
    surface: "#FFFDF7",
    surfaceHover: "#F9F1E1",
    stroke: "#2B3F3B",
    strokeAccent: "#77A195",
    accentFill: "#E56C38",
    text: "#22312E",
    mutedText: "#566862",
    pillBg: "#E6EFEA",
    pillText: "#253D37",
    stem: "#739E92",
    leaf: "#A3C4B8",
    petalPrimary: "#E56C38",
    petalSecondary: "#F6D3AA",
    center: "#E4AC3E",
  },
  salbei_multi: {
    id: "salbei_multi",
    label: "Salbei · Bunt",
    subtitle: "Poster Salbei + Koralle & Creme",
    group: "multi",
    isDark: true,
    pageBg: "#48574A",
    surface: "#556657",
    surfaceHover: "#607262",
    stroke: "#EAE2B7",
    strokeAccent: "#93BEA8",
    accentFill: "#EB8254",
    text: "#F7F3DC",
    mutedText: "#D5D4BE",
    pillBg: "#435245",
    pillText: "#EFE7BF",
    stem: "#88B69F",
    leaf: "#6E9883",
    petalPrimary: "#EA8152",
    petalSecondary: "#F7DFB6",
    center: "#F0C55A",
  },
  tuerkis: {
    id: "tuerkis",
    label: "Anemone Türkis",
    subtitle: "Farben Bild 5 · Türkis, Weiß & Gold",
    group: "multi",
    pageBg: "#F9F6EE",
    surface: "#FFFDF9",
    surfaceHover: "#F2F7F5",
    stroke: "#264B48",
    strokeAccent: "#3E9C92",
    accentFill: "#E9B338",
    text: "#1D3836",
    mutedText: "#4F6C69",
    pillBg: "#E0F0EC",
    pillText: "#1E4A46",
    stem: "#3B9A90",
    leaf: "#9ACBC0",
    petalPrimary: "#FAF5E8",
    petalSecondary: "#E9F3EF",
    center: "#EAB336",
  },
  sage: {
    id: "sage",
    label: "Poster Salbei",
    subtitle: "Favorit · Salbei & Creme",
    group: "poster",
    isDark: true,
    pageBg: "#49584B",
    surface: "#566758",
    surfaceHover: "#617363",
    stroke: "#EAE2B7",
    strokeAccent: "#D6CC96",
    accentFill: "#EAE2B7",
    text: "#F7F3DC",
    mutedText: "#D5D4BE",
    pillBg: "#455347",
    pillText: "#ECE4BC",
    stem: "#9BB89F",
    leaf: "#7D9B82",
    petalPrimary: "#EAE2B7",
    petalSecondary: "#D9CE98",
    center: "#F2D379",
  },
  terrakotta: {
    id: "terrakotta",
    label: "Mucha Bordeaux",
    subtitle: "Weinrot & Champagnergold",
    group: "poster",
    isDark: true,
    pageBg: "#4B2B2A",
    surface: "#593533",
    surfaceHover: "#663E3C",
    stroke: "#EED9A8",
    strokeAccent: "#D4B374",
    accentFill: "#EED9A8",
    text: "#FBF1DC",
    mutedText: "#DFC8B4",
    pillBg: "#432524",
    pillText: "#F2DFB4",
    stem: "#8CA692",
    leaf: "#6E8775",
    petalPrimary: "#E78C5E",
    petalSecondary: "#F3DDB0",
    center: "#F2C864",
  },
  pfau: {
    id: "pfau",
    label: "Mitternacht Pfau",
    subtitle: "Tiefes Petrol & Messing",
    group: "poster",
    isDark: true,
    pageBg: "#1E383F",
    surface: "#26454E",
    surfaceHover: "#2F535D",
    stroke: "#E7D7A5",
    strokeAccent: "#BFC48F",
    accentFill: "#E7D7A5",
    text: "#F5EED8",
    mutedText: "#BFD0CE",
    pillBg: "#1A3036",
    pillText: "#EDE0B5",
    stem: "#569D96",
    leaf: "#3C7D78",
    petalPrimary: "#E58756",
    petalSecondary: "#F2E2B8",
    center: "#F0C352",
  },
  pergament: {
    id: "pergament",
    label: "Atelier Pergament",
    subtitle: "Warmes Leinen & Olive-Bronze",
    group: "poster",
    pageBg: "#F3EDE0",
    surface: "#FAF6EC",
    surfaceHover: "#EFE6D4",
    stroke: "#465137",
    strokeAccent: "#9D8444",
    accentFill: "#C7AF6E",
    text: "#252B1E",
    mutedText: "#5A614E",
    pillBg: "#E6DEC9",
    pillText: "#363F29",
    stem: "#7E946C",
    leaf: "#AAB999",
    petalPrimary: "#D97546",
    petalSecondary: "#F2D59B",
    center: "#D99F32",
  },
  spring: {
    id: "spring",
    label: "Spring",
    subtitle: "Frisches Blattgrün",
    group: "season",
    pageBg: "#FAFDF8",
    surface: "#F2FAEE",
    surfaceHover: "#E7F5DF",
    stroke: "#466B2B",
    strokeAccent: "#7EB34E",
    accentFill: "#98C868",
    text: "#1D3013",
    mutedText: "#4B633B",
    pillBg: "#E2F1D7",
    pillText: "#284417",
    stem: "#6FA346",
    leaf: "#A9D282",
    petalPrimary: "#F08C5B",
    petalSecondary: "#FCE6B8",
    center: "#EAB43B",
  },
  autumn: {
    id: "autumn",
    label: "Autumn",
    subtitle: "Warmes Ocker & Gold",
    group: "season",
    pageBg: "#FDFBF7",
    surface: "#FBF3E4",
    surfaceHover: "#F5E7CC",
    stroke: "#6D4619",
    strokeAccent: "#B88435",
    accentFill: "#D4A44C",
    text: "#2C1D0D",
    mutedText: "#6E5334",
    pillBg: "#F1E1C2",
    pillText: "#4B2F0E",
    stem: "#9A7E46",
    leaf: "#C7AF76",
    petalPrimary: "#D45D2E",
    petalSecondary: "#F2C785",
    center: "#E8A62E",
  },
  summer: {
    id: "summer",
    label: "Summer",
    subtitle: "Sonnengold & Bernstein",
    group: "season",
    pageBg: "#FFFEF9",
    surface: "#FFFCEB",
    surfaceHover: "#FDF5CC",
    stroke: "#8A5E08",
    strokeAccent: "#D9A426",
    accentFill: "#F2C64D",
    text: "#302004",
    mutedText: "#735822",
    pillBg: "#FAF0C5",
    pillText: "#573B06",
    stem: "#88A85B",
    leaf: "#BDD48E",
    petalPrimary: "#E97B35",
    petalSecondary: "#FCE28D",
    center: "#E0911E",
  },
  winter: {
    id: "winter",
    label: "Winter",
    subtitle: "Eisblau & Schiefer",
    group: "season",
    pageBg: "#F8FBFD",
    surface: "#EFF7FC",
    surfaceHover: "#E1F0F9",
    stroke: "#295477",
    strokeAccent: "#5F96BD",
    accentFill: "#89BADB",
    text: "#13273B",
    mutedText: "#44627B",
    pillBg: "#DCECF7",
    pillText: "#1C3D5A",
    stem: "#5C8FB5",
    leaf: "#9EC2DD",
    petalPrimary: "#D97C6C",
    petalSecondary: "#EBF4FB",
    center: "#E5BA5A",
  },
}

export interface DraftStyleMeta {
  id: DraftStyleId
  number: string
  name: string
  badge?: string
  group: "finalist" | "new" | "classic"
  tagline: string
  inspiration: string
  responsiveNotes: string
}

export const DRAFT_STYLES: DraftStyleMeta[] = [
  {
    id: "asym_synthese",
    number: "18",
    name: "Asymmetrische Synthese",
    badge: "Finalist · 06 + 08 + 09",
    group: "finalist",
    tagline: "Pinsel-Asymmetrie + offene Schleifen + Iris-Blüten + Krone & Fächer",
    inspiration:
      "Vereint exakt alle deine Favoriten: Draft 08 Pinsel-Schwung diagonal (OL & UR), Draft 06 offene Eckschlaufen (OR & UL), Wellenkrone oben, 5-Blatt-Fächer unten und die grafischen 3-Blatt-Irisblüten aus Draft 09.",
    responsiveNotes:
      "Große Cards tragen volle Krone, Fächer und zwei asymmetrische Iris-Blüten; kleine Kacheln & Buttons reduzieren sich auf den dynamischen diagonalen Schwung + eine zarte Iris-Knospe.",
  },
  {
    id: "offene_kranz_synthese",
    number: "21",
    name: "Offene Kranz-Synthese",
    badge: "Finalist · 17 + 19",
    group: "finalist",
    tagline: "Obere Schleifen-Rosetten aus 17 + offene Peitschen-Füße aus 19",
    inspiration:
      "Vereint die beiden geschwungenen oberen Schleifen-Ecken, Blüten-Rosetten & Muschelkrone aus Draft 17 mit den nach außen ausschwingenden offenen Füßen unten aus Draft 19.",
    responsiveNotes:
      "Große Cards tragen oben Schleifen-Rosetten & Muschelkrone und öffnen sich unten mit nach außen geschwungenen Peitschen-Füßen; kleine Kacheln & Buttons behalten die oberen Blüten-Ecken und offenen Füße unten.",
  },
  {
    id: "synthese",
    number: "06",
    name: "Jugend-Synthese",
    badge: "Favoriten-Mix",
    group: "new",
    tagline: "Ecken aus 01 & 02 + Krone aus 02 + Fächerblatt aus 03",
    inspiration:
      "Direkt nach deinem Feedback kombiniert: offene Eckschlaufen + Innen-Voluten, Wellenkrone oben mit Tropfenknospe und 5-Blatt-Fächer unten.",
    responsiveNotes:
      "Große Cards zeigen Krone oben & Fächer unten; kleine Kacheln und Buttons reduzieren sich sauber auf die geschwungenen Hybrid-Ecken.",
  },
  {
    id: "iris",
    number: "09",
    name: "Iris-Säulen",
    badge: "Verrückt · Oben offen",
    group: "new",
    tagline: "Zwei Blumen-Stängel ohne Oberkante & geflochtener Wurzelbogen",
    inspiration:
      "Direkt inspiriert vom ausgefallenen Rahmen unten (3. v. l.) im Referenz-Set: oben völlig offen für die Typografie, seitlich blühende Iris-Säulen, unten ein verflochtener Bogen.",
    responsiveNotes:
      "Große Cards zeigen hohe Stängel mit Seitenblättern & doppeltem Wurzelbogen; kleine Kacheln und Buttons werden zu luftigen botanischen Klammern.",
  },
  {
    id: "libelle",
    number: "10",
    name: "Libelle",
    badge: "Verrückt · Juwelierkunst",
    group: "new",
    tagline: "Plique-à-jour Libellen-Krone, geäderte Flügel & Wellen-Buttons",
    inspiration:
      "Inspiriert von René Laliques berühmten Jugendstil-Broschen: plastische Libelle mit Korallen-Cabochon, Fühlern & fein geäderten Emaille-Flügeln auf dem Scheitelbogen sowie geschwungenen Flügel-Ecken.",
    responsiveNotes:
      "Große Cards tragen die komplette Libellen-Krone, Doppel-Flügelpaare und Schwanz-Juwel; kleine Kacheln schrumpfen auf zarte Einzelflügel und Buttons nutzen das flüssige Wellenband mit eingerollten Enden.",
  },
  {
    id: "peitschenhieb",
    number: "02",
    name: "Peitschenhieb",
    group: "classic",
    tagline: "Organischer Jugendstil-Schwung mit Voluten-Ecken",
    inspiration:
      "Inspiriert vom Referenz-Bogen (oben links & unten links) — fließende S-Kurven statt harter Ecken",
    responsiveNotes:
      "Bei großen Cards öffnet sich oben eine symmetrische Wellen-Krone und unten ein feiner Gegenschwung. Kompakt schrumpft der Rahmen auf schlanke Voluten-Ecken.",
  },
]

export interface FramePaths {
  fillPath: string
  fadeDirection?: "bottom" | "top"
  primaryStrokes: string[]
  accentStrokes: string[]
  accentFills: string[]
  solidFills?: string[]
  colorLayers?: ColoredSvgLayer[]
  strokeWidth: number
  accentStrokeWidth: number
  hasTopCrest: boolean
  hasSideFlourish: boolean
  hasBottomCrest: boolean
}

export interface FrameBuildOptions {
  width: number
  height: number
  scale: FrameScale
  forceTopCrest?: boolean
  forceSideFlourish?: boolean
}

const f = (n: number) => Number(n.toFixed(2))

function computeFlags(opts: FrameBuildOptions) {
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
      : height >= 205 && width >= 250
  const hasBottomCrest =
    forceTopCrest !== undefined
      ? forceTopCrest && height >= 180
      : width >= 330 && height >= 190
  return { hasTopCrest, hasSideFlourish, hasBottomCrest }
}

/**
 * Draft 02: "Peitschenhieb"
 * Inspired by reference sheet Row 1 Col 1 & Row 3 Col 1:
 * - Sweeping whiplash corner volutes with calligraphic ribbon thickness accents
 * - Large cards: expressive Art Nouveau wave-crest at top center & subtle swell at bottom center
 * - Small tiles / buttons: pure whiplash corner scrolls, unbroken connecting line
 */
function buildPeitschenhieb(opts: FrameBuildOptions): FramePaths {
  const { width: w, height: h, scale } = opts
  const { hasTopCrest, hasBottomCrest } = computeFlags(opts)

  const m = scale === "button" ? 5 : 11
  const x0 = m
  const x1 = Math.max(x0 + 28, w - m)
  const y0 = m
  const y1 = Math.max(y0 + 22, h - m)
  const cx = (x0 + x1) / 2
  const innerW = x1 - x0
  const innerH = y1 - y0

  const c =
    scale === "button"
      ? Math.min(13, innerH * 0.36, innerW * 0.16)
      : Math.min(28, innerH * 0.25, innerW * 0.18)
  const s = c * 0.36 // outward whiplash swell

  // Main outer flowing frame path (rounded organic whiplash silhouette)
  const main: string[] = []
  main.push(`M ${f(x0 + c)} ${f(y0)}`)

  // Top edge with responsive whiplash wave crest
  const showTop = hasTopCrest && innerW >= 240
  if (showTop) {
    const cw = Math.min(68, innerW * 0.22)
    const ch = Math.min(16, cw * 0.24)
    main.push(`L ${f(cx - cw)} ${f(y0)}`)
    main.push(
      `C ${f(cx - cw * 0.65)} ${f(y0)}, ${f(cx - cw * 0.48)} ${f(y0 - ch)}, ${f(cx - cw * 0.24)} ${f(y0 - ch * 0.72)}`
    )
    main.push(
      `C ${f(cx - cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx - cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx)} ${f(y0 - ch * 1.25)}`
    )
    main.push(
      `C ${f(cx + cw * 0.08)} ${f(y0 - ch * 1.15)}, ${f(cx + cw * 0.1)} ${f(y0 - ch * 0.55)}, ${f(cx + cw * 0.24)} ${f(y0 - ch * 0.72)}`
    )
    main.push(
      `C ${f(cx + cw * 0.48)} ${f(y0 - ch)}, ${f(cx + cw * 0.65)} ${f(y0)}, ${f(cx + cw)} ${f(y0)}`
    )
  }
  main.push(`L ${f(x1 - c)} ${f(y0)}`)

  // Top-right whiplash ear
  main.push(
    `C ${f(x1 - c * 0.35)} ${f(y0)}, ${f(x1 - c * 0.12)} ${f(y0 - s)}, ${f(x1 + s * 0.65)} ${f(y0 - s * 0.65)}`
  )
  main.push(
    `C ${f(x1 + s * 1.15)} ${f(y0 - s * 0.18)}, ${f(x1 + s * 0.7)} ${f(y0 + c * 0.42)}, ${f(x1)} ${f(y0 + c * 0.68)}`
  )
  main.push(`C ${f(x1 - s * 0.2)} ${f(y0 + c * 0.78)}, ${f(x1)} ${f(y0 + c * 0.92)}, ${f(x1)} ${f(y0 + c * 1.15)}`)

  // Right vertical rail
  main.push(`L ${f(x1)} ${f(y1 - c * 1.05)}`)

  // Bottom-right whiplash ear
  main.push(
    `C ${f(x1)} ${f(y1 - c * 0.4)}, ${f(x1 + s * 0.95)} ${f(y1 - s * 0.15)}, ${f(x1 + s * 0.55)} ${f(y1 + s * 0.6)}`
  )
  main.push(
    `C ${f(x1 + s * 0.15)} ${f(y1 + s * 1.05)}, ${f(x1 - c * 0.4)} ${f(y1 + s * 0.35)}, ${f(x1 - c)} ${f(y1)}`
  )

  // Bottom edge with optional subtle companion dip
  const showBot = hasBottomCrest && innerW >= 260
  if (showBot) {
    const bw = Math.min(48, innerW * 0.16)
    const bh = 9
    main.push(`L ${f(cx + bw)} ${f(y1)}`)
    main.push(
      `C ${f(cx + bw * 0.55)} ${f(y1)}, ${f(cx + bw * 0.35)} ${f(y1 + bh)}, ${f(cx)} ${f(y1 + bh * 0.45)}`
    )
    main.push(
      `C ${f(cx - bw * 0.35)} ${f(y1 + bh)}, ${f(cx - bw * 0.55)} ${f(y1)}, ${f(cx - bw)} ${f(y1)}`
    )
  }
  main.push(`L ${f(x0 + c)} ${f(y1)}`)

  // Bottom-left whiplash ear
  main.push(
    `C ${f(x0 + c * 0.4)} ${f(y1 + s * 0.35)}, ${f(x0 - s * 0.15)} ${f(y1 + s * 1.05)}, ${f(x0 - s * 0.55)} ${f(y1 + s * 0.6)}`
  )
  main.push(
    `C ${f(x0 - s * 0.95)} ${f(y1 - s * 0.15)}, ${f(x0)} ${f(y1 - c * 0.4)}, ${f(x0)} ${f(y1 - c * 1.05)}`
  )

  // Left vertical rail
  main.push(`L ${f(x0)} ${f(y0 + c * 1.15)}`)

  // Top-left whiplash ear
  main.push(
    `C ${f(x0)} ${f(y0 + c * 0.92)}, ${f(x0 + s * 0.2)} ${f(y0 + c * 0.78)}, ${f(x0)} ${f(y0 + c * 0.68)}`
  )
  main.push(
    `C ${f(x0 - s * 0.7)} ${f(y0 + c * 0.42)}, ${f(x0 - s * 1.15)} ${f(y0 - s * 0.18)}, ${f(x0 - s * 0.65)} ${f(y0 - s * 0.65)}`
  )
  main.push(
    `C ${f(x0 + c * 0.12)} ${f(y0 - s)}, ${f(x0 + c * 0.35)} ${f(y0)}, ${f(x0 + c)} ${f(y0)} Z`
  )

  // Inner calligraphic volute curls at all 4 corners (give lush Jugendstil motion)
  const accentStrokes: string[] = []
  const vc = c * 0.78
  // TL volute curl
  accentStrokes.push(
    `M ${f(x0 + vc * 1.25)} ${f(y0 + 3.5)} C ${f(x0 + vc * 0.45)} ${f(y0 + 3.5)}, ${f(x0 + 3.5)} ${f(y0 + vc * 0.45)}, ${f(x0 + 3.5)} ${f(y0 + vc * 1.15)}`
  )
  accentStrokes.push(
    `M ${f(x0 + vc * 0.72)} ${f(y0 + vc * 0.28)} C ${f(x0 + vc * 0.26)} ${f(y0 + vc * 0.2)}, ${f(x0 + vc * 0.18)} ${f(y0 + vc * 0.72)}, ${f(x0 + vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x0 + vc * 0.76)} ${f(y0 + vc * 0.65)}, ${f(x0 + vc * 0.7)} ${f(y0 + vc * 0.42)}, ${f(x0 + vc * 0.5)} ${f(y0 + vc * 0.46)}`
  )
  // TR volute curl
  accentStrokes.push(
    `M ${f(x1 - vc * 1.25)} ${f(y0 + 3.5)} C ${f(x1 - vc * 0.45)} ${f(y0 + 3.5)}, ${f(x1 - 3.5)} ${f(y0 + vc * 0.45)}, ${f(x1 - 3.5)} ${f(y0 + vc * 1.15)}`
  )
  accentStrokes.push(
    `M ${f(x1 - vc * 0.72)} ${f(y0 + vc * 0.28)} C ${f(x1 - vc * 0.26)} ${f(y0 + vc * 0.2)}, ${f(x1 - vc * 0.18)} ${f(y0 + vc * 0.72)}, ${f(x1 - vc * 0.56)} ${f(y0 + vc * 0.68)} C ${f(x1 - vc * 0.76)} ${f(y0 + vc * 0.65)}, ${f(x1 - vc * 0.7)} ${f(y0 + vc * 0.42)}, ${f(x1 - vc * 0.5)} ${f(y0 + vc * 0.46)}`
  )
  // BR volute curl
  accentStrokes.push(
    `M ${f(x1 - vc * 1.1)} ${f(y1 - 3.5)} C ${f(x1 - vc * 0.4)} ${f(y1 - 3.5)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.4)}, ${f(x1 - 3.5)} ${f(y1 - vc * 0.95)}`
  )
  // BL volute curl
  accentStrokes.push(
    `M ${f(x0 + vc * 1.1)} ${f(y1 - 3.5)} C ${f(x0 + vc * 0.4)} ${f(y1 - 3.5)}, ${f(x0 + 3.5)} ${f(y1 - vc * 0.4)}, ${f(x0 + 3.5)} ${f(y1 - vc * 0.95)}`
  )

  const accentFills: string[] = []
  if (showTop) {
    const cw = Math.min(68, innerW * 0.22)
    const ch = Math.min(16, cw * 0.24)
    // Inner ribbon scroll beneath top crest
    accentStrokes.push(
      `M ${f(cx - cw * 0.52)} ${f(y0 + 3.5)} C ${f(cx - cw * 0.25)} ${f(y0 + 3.5)}, ${f(cx - cw * 0.16)} ${f(y0 - ch * 0.25)}, ${f(cx)} ${f(y0 - ch * 0.52)} C ${f(cx + cw * 0.16)} ${f(y0 - ch * 0.25)}, ${f(cx + cw * 0.25)} ${f(y0 + 3.5)}, ${f(cx + cw * 0.52)} ${f(y0 + 3.5)}`
    )
    // Small calligraphic droplet in top crest
    accentFills.push(
      `M ${f(cx)} ${f(y0 - ch * 0.96)} C ${f(cx + 3.2)} ${f(y0 - ch * 0.52)}, ${f(cx + 2.8)} ${f(y0 - ch * 0.18)}, ${f(cx)} ${f(y0 - ch * 0.12)} C ${f(cx - 2.8)} ${f(y0 - ch * 0.18)}, ${f(cx - 3.2)} ${f(y0 - ch * 0.52)}, ${f(cx)} ${f(y0 - ch * 0.96)} Z`
    )
  }

  const mainPath = main.join(" ")
  return {
    fillPath: mainPath,
    primaryStrokes: [mainPath],
    accentStrokes,
    accentFills,
    strokeWidth: scale === "button" ? 1.65 : 2.1,
    accentStrokeWidth: scale === "button" ? 1.0 : 1.25,
    hasTopCrest: showTop,
    hasSideFlourish: false,
    hasBottomCrest: showBot,
  }
}

export function buildDraftFramePaths(
  style: DraftStyleId,
  opts: FrameBuildOptions
): FramePaths {
  switch (style) {
    case "asym_synthese":
      return buildAsymmetrischeSynthese(opts)
    case "offene_kranz_synthese":
      return buildOffeneKranzSynthese(opts)
    case "synthese":
      return buildSynthese(opts)
    case "iris":
      return buildIris(opts)
    case "libelle":
      return buildLibelle(opts)
    case "peitschenhieb":
      return buildPeitschenhieb(opts)
  }
}
