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

export type PaletteId =
  | "koralle"
  | "salbei_multi"
  | "tuerkis"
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
  group: "draft" | "season"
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
    group: "draft",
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
    group: "draft",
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
    group: "draft",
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
  terrakotta: {
    id: "terrakotta",
    label: "Mucha Bordeaux",
    subtitle: "Weinrot & Champagnergold",
    group: "draft",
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
    group: "draft",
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
    group: "draft",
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
  tagline: string
  inspiration: string
  responsiveNotes: string
}

export const DRAFT_STYLES: DraftStyleMeta[] = [
  {
    id: "asym_synthese",
    number: "1",
    name: "Asymmetrische Synthese",
    badge: 'variant="asymmetric" · Asymmetrisch · Geschlossen',
    tagline: "Pinsel-Asymmetrie + offene Schleifen + Iris-Blüten + Krone & Fächer",
    inspiration:
      "Kombiniert diagonalen Tusche-Schwung (oben links & unten rechts), offene Eckschlaufen (oben rechts & unten links), Wellenkrone oben, 5-Blatt-Fächer unten und grafische 3-Blatt-Irisblüten.",
    responsiveNotes:
      "Große Cards tragen volle Krone, Fächer und zwei asymmetrische Iris-Blüten; kleine Kacheln tragen eine zarte Iris-Knospe oben links und Buttons reduzieren sich klar auf den diagonalen Schwung mit Eckschlaufen.",
  },
  {
    id: "offene_kranz_synthese",
    number: "2",
    name: "Offene Kranz-Synthese",
    badge: 'variant="crown" · Nach unten offen',
    tagline: "Obere Schleifen-Rosetten, Muschelkrone & offene Peitschen-Füße",
    inspiration:
      "Vereint geschwungene obere Schleifen-Ecken, Blüten-Rosetten und Muschelkrone mit nach außen ausschwingenden offenen Füßen und weich nach unten ausfadendem Hintergrund.",
    responsiveNotes:
      "Große Cards tragen oben Schleifen-Rosetten & Muschelkrone und öffnen sich unten mit nach außen geschwungenen Peitschen-Füßen; kleine Kacheln & Buttons behalten die oberen Blüten-Ecken und offenen Füße unten.",
  },
  {
    id: "synthese",
    number: "3",
    name: "Jugend-Synthese",
    badge: 'variant="synthesis" (jugend) · Symmetrisch · Geschlossen',
    tagline: "Offene Eckschlaufen, Innen-Voluten, Wellenkrone & 5-Blatt-Fächer",
    inspiration:
      "Symmetrischer Jugendstil-Rahmen mit offenen Eckschlaufen, feinen Innen-Voluten, Wellenkrone mit Tropfenknospe oben und einem 5-Blatt-Fächer unten.",
    responsiveNotes:
      "Große Cards zeigen Krone oben & Fächer unten; kleine Kacheln und Buttons reduzieren sich sauber auf die geschwungenen Hybrid-Ecken.",
  },
  {
    id: "iris",
    number: "4",
    name: "Iris-Säulen",
    badge: 'variant="iris" · Nach oben offen',
    tagline: "Zwei Blumen-Stängel ohne Oberkante & geflochtener Wurzelbogen",
    inspiration:
      "Oben völlig offen mit sanft nach oben ausfadendem Hintergrund, seitlich blühende Iris-Säulen und unten ein verflochtener Wurzelbogen.",
    responsiveNotes:
      "Große Cards zeigen hohe Stängel mit Seitenblättern & doppeltem Wurzelbogen; kleine Kacheln und Buttons werden zu luftigen nach oben offenen botanischen Klammern.",
  },
  {
    id: "libelle",
    number: "5",
    name: "Libelle",
    badge: 'variant="dragonfly" · Juwelierkunst',
    tagline: "Plique-à-jour Libellen-Krone, geäderte Flügel & Wellen-Buttons",
    inspiration:
      "Inspiriert von René Laliques berühmten Jugendstil-Broschen: plastische Libelle mit Korallen-Cabochon, Fühlern & fein geäderten Emaille-Flügeln auf dem Scheitelbogen sowie geschwungenen Flügel-Ecken.",
    responsiveNotes:
      "Große Cards tragen die komplette Libellen-Krone, Doppel-Flügelpaare und Schwanz-Juwel; kleine Kacheln schrumpfen auf zarte Einzelflügel und Buttons nutzen das flüssige Wellenband mit eingerollten Enden.",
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
  }
}
