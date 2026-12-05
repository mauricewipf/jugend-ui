export type JugendFrameStyle =
  | "jugend"
  | "whiplash"
  | "canopy"
  | "iris"
  | "dragonfly"

export type JugendThemeId = "spring" | "summer" | "autumn" | "winter"

export type JugendMode = "light" | "dark"

export type FrameScale = "card" | "tile" | "button" | "badge"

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

export interface FrameBuildOptions {
  width: number
  height: number
  scale: FrameScale
  forceTopCrest?: boolean
  forceSideFlourish?: boolean
}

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

export interface JugendThemeMeta {
  id: JugendThemeId
  label: string
  lightName: string
  darkName: string
  swatches: {
    light: [string, string, string]
    dark: [string, string, string]
  }
}

export const JUGEND_THEMES: JugendThemeMeta[] = [
  {
    id: "spring",
    label: "Spring",
    lightName: "Mucha Koralle",
    darkName: "Salbei · Bunt",
    swatches: {
      light: ["#F7F2E7", "#739E92", "#E56C38"],
      dark: ["#48574A", "#88B69F", "#EA8152"],
    },
  },
  {
    id: "summer",
    label: "Summer",
    lightName: "Atelier Pergament",
    darkName: "Nacht Bernstein",
    swatches: {
      light: ["#F3EDE0", "#7E916B", "#D9743F"],
      dark: ["#251E16", "#8FA072", "#E2834A"],
    },
  },
  {
    id: "autumn",
    label: "Autumn",
    lightName: "Autumn",
    darkName: "Mucha Bordeaux",
    swatches: {
      light: ["#FCF4E3", "#8B7E4F", "#CF6A37"],
      dark: ["#4B2B2A", "#8CA692", "#E78C5E"],
    },
  },
  {
    id: "winter",
    label: "Winter",
    lightName: "Winter",
    darkName: "Mitternacht Pfau",
    swatches: {
      light: ["#EFF7FC", "#5C8FB5", "#D97C6C"],
      dark: ["#1E383F", "#569D96", "#E58756"],
    },
  },
]

export interface JugendStyleMeta {
  id: JugendFrameStyle
  label: string
  badge: string
  description: string
}

export const JUGEND_STYLES: JugendStyleMeta[] = [
  {
    id: "jugend",
    label: "Jugend",
    badge: "Default · Symmetrical",
    description:
      "Signature symmetrical Art Nouveau frame with open corner loops, inner volutes, top wave crest, and 5-petal bottom fan.",
  },
  {
    id: "whiplash",
    label: "Whiplash",
    badge: "Asymmetric",
    description:
      "Diagonal calligraphic brush swells paired with open corner loops, 3-petal iris blooms, top crest, and bottom fan.",
  },
  {
    id: "canopy",
    label: "Canopy",
    badge: "Open Bottom",
    description:
      "Overhanging top ribbon loops, multi-color rosettes, and shell crest with open outward-sweeping feet fading downward.",
  },
  {
    id: "iris",
    label: "Iris",
    badge: "Open Top",
    description:
      "Open-top twin botanical stalks crowned with blooming iris buds and staggered side buds along both stems.",
  },
  {
    id: "dragonfly",
    label: "Dragonfly",
    badge: "Jewelry",
    description:
      "René Lalique inspired dragonfly jewel crown, translucent gossamer corner wings, and liquid-wave buttons.",
  },
]

export const JUGEND_FRAME_STYLES: readonly JugendFrameStyle[] = [
  "jugend",
  "whiplash",
  "canopy",
  "iris",
  "dragonfly",
] as const

export function isJugendFrameStyle(
  value: string | null | undefined
): value is JugendFrameStyle {
  return (
    value === "jugend" ||
    value === "whiplash" ||
    value === "canopy" ||
    value === "iris" ||
    value === "dragonfly"
  )
}
