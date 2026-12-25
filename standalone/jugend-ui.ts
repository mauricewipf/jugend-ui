import { buildJugendFramePaths } from "../lib/jugend-frame/geometry"
import {
  TEASER_SVG_PATHS,
  type TeaserPathRole,
} from "../lib/jugend-frame/teaser-paths"
import {
  isJugendFrameStyle,
  type ColorToken,
  type FrameScale,
  type JugendFrameStyle,
  type JugendMode,
  type JugendThemeId,
} from "../lib/jugend-frame/types"

const SVG_NS = "http://www.w3.org/2000/svg"

type EffectiveFrameStyle = JugendFrameStyle | "panel"

interface FrameConfig {
  frameStyle: EffectiveFrameStyle
  scale: FrameScale
  emphasized: boolean
  forceTopCrest?: boolean
  splitLayers: boolean
  hideAccentStrokes: boolean
  trackHover: boolean
}

const COLOR_TOKEN_VARS: Record<ColorToken, string> = {
  ink: "var(--jugend-ink)",
  stem: "var(--jugend-stem)",
  leaf: "var(--jugend-leaf)",
  petalPrimary: "var(--jugend-petal-primary)",
  petalSecondary: "var(--jugend-petal-secondary)",
  center: "var(--jugend-center)",
  none: "none",
}

const VALID_SCALES = new Set<FrameScale>(["card", "tile", "button", "badge"])

let uidCounter = 0
function nextUid(prefix: string): string {
  uidCounter += 1
  return `jugend-${prefix}-${uidCounter}`
}

function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string | number | undefined>
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag)
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined) node.setAttribute(k, String(v))
    }
  }
  return node
}

function resolveColorToken(token?: ColorToken): string {
  if (!token) return "none"
  return COLOR_TOKEN_VARS[token]
}

function parseFrameStyle(
  value: string | null | undefined
): EffectiveFrameStyle | null {
  if (!value) return null
  if (value === "panel") return "panel"
  return isJugendFrameStyle(value) ? value : null
}

function parseScale(value: string | null | undefined): FrameScale | null {
  if (!value) return null
  return VALID_SCALES.has(value as FrameScale) ? (value as FrameScale) : null
}

function isInButtonGroup(el: HTMLElement): boolean {
  return Boolean(el.parentElement?.classList.contains("btn-group"))
}

function getFrameConfig(el: HTMLElement): FrameConfig | null {
  const attrFrame = el.getAttribute("data-jugend-frame")
  if (attrFrame === "none") return null

  const explicitStyle = parseFrameStyle(attrFrame)
  const explicitScale = parseScale(el.getAttribute("data-jugend-scale"))
  const attrEmphasized =
    el.hasAttribute("data-jugend-emphasized") ||
    el.getAttribute("data-emphasized") === "true" ||
    el.classList.contains("btn-emphasized") ||
    el.classList.contains("badge-emphasized")
  const attrSplit = el.hasAttribute("data-jugend-split-layers")
  const attrHideAccent = el.hasAttribute("data-jugend-hide-accent-strokes")
  const attrForceTop = el.getAttribute("data-jugend-force-top-crest")
  const forceTopCrest =
    attrForceTop === "true"
      ? true
      : attrForceTop === "false"
        ? false
        : undefined

  // Explicit data-jugend-frame on any element (with smart class-based defaults)
  if (el.classList.contains("btn") && !isInButtonGroup(el)) {
    return {
      frameStyle: explicitStyle ?? "jugend",
      scale: explicitScale ?? "button",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: true,
    }
  }

  if (el.classList.contains("btn-group")) {
    return {
      frameStyle: explicitStyle ?? "jugend",
      scale: explicitScale ?? "button",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: true,
      hideAccentStrokes: true,
      trackHover: false,
    }
  }

  if (el.classList.contains("card") && !el.classList.contains("card-teaser")) {
    const isSm =
      el.classList.contains("card-sm") || el.getAttribute("data-size") === "sm"
    return {
      frameStyle: explicitStyle ?? "jugend",
      scale: explicitScale ?? (isSm ? "tile" : "card"),
      emphasized: attrEmphasized,
      forceTopCrest: forceTopCrest ?? (isSm ? false : undefined),
      splitLayers: true,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("badge")) {
    return {
      frameStyle: explicitStyle ?? "whiplash",
      scale: explicitScale ?? "badge",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("alert")) {
    return {
      frameStyle: explicitStyle ?? "panel",
      scale: explicitScale ?? "tile",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("blockquote")) {
    return {
      frameStyle: explicitStyle ?? "whiplash",
      scale: explicitScale ?? "tile",
      emphasized: attrEmphasized,
      forceTopCrest: forceTopCrest ?? false,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("empty")) {
    return {
      frameStyle: explicitStyle ?? "jugend",
      scale: explicitScale ?? "card",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("table-wrap")) {
    return {
      frameStyle: explicitStyle ?? "jugend",
      scale: explicitScale ?? "card",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("accordion")) {
    return {
      frameStyle: explicitStyle ?? "iris",
      scale: explicitScale ?? "card",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("tab-trigger")) {
    return {
      frameStyle: explicitStyle ?? "jugend",
      scale: explicitScale ?? "button",
      emphasized: true,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("tab-content")) {
    return {
      frameStyle: explicitStyle ?? "jugend",
      scale: explicitScale ?? "card",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (
    el.classList.contains("pagination-link") &&
    (el.getAttribute("aria-current") === "page" ||
      el.classList.contains("active") ||
      el.getAttribute("data-active") === "true")
  ) {
    return {
      frameStyle: explicitStyle ?? "whiplash",
      scale: explicitScale ?? "button",
      emphasized: true,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (el.classList.contains("heading-dragonfly")) {
    return {
      frameStyle: explicitStyle ?? "dragonfly",
      scale: explicitScale ?? "button",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (
    el.classList.contains("progress") &&
    !el.classList.contains("progress-iris") &&
    el.getAttribute("data-variant") !== "iris"
  ) {
    return {
      frameStyle: explicitStyle ?? "jugend",
      scale: explicitScale ?? "badge",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: true,
      hideAccentStrokes: attrHideAccent,
      trackHover: false,
    }
  }

  if (explicitStyle) {
    return {
      frameStyle: explicitStyle,
      scale: explicitScale ?? "card",
      emphasized: attrEmphasized,
      forceTopCrest,
      splitLayers: attrSplit,
      hideAccentStrokes: attrHideAccent,
      trackHover: el.tagName === "BUTTON" || el.tagName === "A",
    }
  }

  return null
}

// ============================================================================
// Shared ResizeObserver & Frame Rendering
// ============================================================================

interface FrameState {
  width: number
  height: number
  hovered: boolean
  gradientId: string
  bgSvg: SVGSVGElement | null
  fgSvg: SVGSVGElement | null
  fillPathEl: SVGPathElement | null
  gradientStops: SVGStopElement[]
  hoverBound: boolean
}

const frameStates = new WeakMap<HTMLElement, FrameState>()
const internallyRemovedNodes = new WeakSet<Element>()
const resizeCallbacks = new WeakMap<Element, () => void>()
let sharedResizeObserver: ResizeObserver | null = null

function removeInternalNode(node: Element | null | undefined): void {
  if (!node) return
  internallyRemovedNodes.add(node)
  node.remove()
}

function isJugendInjectedNode(node: Node): node is Element {
  return (
    node instanceof Element &&
    (node.hasAttribute("data-jugend-svg") ||
      node.hasAttribute("data-jugend-ornament"))
  )
}

function getResizeObserver(): ResizeObserver | null {
  if (typeof window === "undefined" || typeof ResizeObserver === "undefined") {
    return null
  }
  if (!sharedResizeObserver) {
    sharedResizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const cb = resizeCallbacks.get(entry.target)
        if (cb) cb()
      }
    })
  }
  return sharedResizeObserver
}

function observeResize(el: Element, cb: () => void): void {
  const ro = getResizeObserver()
  if (!ro) return
  resizeCallbacks.set(el, cb)
  ro.observe(el)
}

function resolveFillColor(emphasized: boolean, hovered: boolean): string {
  return emphasized
    ? hovered
      ? "var(--jugend-emphasized-hover)"
      : "var(--jugend-emphasized-bg)"
    : hovered
      ? "var(--jugend-surface-hover)"
      : "var(--jugend-surface)"
}

function appendForegroundPaths(
  target: SVGSVGElement,
  paths: ReturnType<typeof buildJugendFramePaths>
): void {
  for (const d of paths.accentFills) {
    target.appendChild(
      svgEl("path", {
        d,
        fill: "var(--jugend-accent-fill)",
        stroke: "var(--jugend-ink)",
        "stroke-width": Math.max(0.8, paths.accentStrokeWidth * 0.72),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      })
    )
  }

  for (const d of paths.primaryStrokes) {
    target.appendChild(
      svgEl("path", {
        d,
        fill: "none",
        stroke: "var(--jugend-ink)",
        "stroke-width": paths.strokeWidth,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      })
    )
  }

  if (paths.solidFills) {
    for (const d of paths.solidFills) {
      target.appendChild(svgEl("path", { d, fill: "var(--jugend-ink)" }))
    }
  }

  if (paths.colorLayers) {
    for (const layer of paths.colorLayers) {
      target.appendChild(
        svgEl("path", {
          d: layer.d,
          fill: resolveColorToken(layer.fill),
          "fill-opacity": layer.fillOpacity,
          stroke: resolveColorToken(layer.stroke),
          "stroke-width": layer.strokeWidth,
          "stroke-opacity": layer.strokeOpacity,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        })
      )
    }
  }
}

function updateFrameFillOnly(el: HTMLElement): void {
  const state = frameStates.get(el)
  const config = getFrameConfig(el)
  if (!state || !config) return
  const color = resolveFillColor(config.emphasized, state.hovered)
  if (state.gradientStops.length > 0) {
    for (const stop of state.gradientStops) {
      stop.setAttribute("stop-color", color)
    }
  } else if (state.fillPathEl) {
    state.fillPathEl.setAttribute("fill", color)
  }
}

function renderFrame(el: HTMLElement, force = false): void {
  const config = getFrameConfig(el)
  let state = frameStates.get(el)

  if (!config) {
    if (state) {
      removeInternalNode(state.bgSvg)
      removeInternalNode(state.fgSvg)
      state.bgSvg = null
      state.fgSvg = null
    }
    return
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
      hoverBound: false,
    }
    frameStates.set(el, state)
  }

  if (config.trackHover && !state.hoverBound) {
    state.hoverBound = true
    el.addEventListener("mouseenter", () => {
      const s = frameStates.get(el)
      if (!s) return
      s.hovered = true
      updateFrameFillOnly(el)
    })
    el.addEventListener("mouseleave", () => {
      const s = frameStates.get(el)
      if (!s) return
      s.hovered = false
      updateFrameFillOnly(el)
    })
  }

  const rect = el.getBoundingClientRect()
  if (rect.width < 1 || rect.height < 1) return

  if (
    !force &&
    state.bgSvg &&
    state.bgSvg.isConnected &&
    (!config.splitLayers || Boolean(state.fgSvg?.isConnected)) &&
    Math.abs(state.width - rect.width) < 0.5 &&
    Math.abs(state.height - rect.height) < 0.5
  ) {
    return
  }

  state.width = rect.width
  state.height = rect.height

  const safeW = Math.max(24, rect.width)
  const safeH = Math.max(20, rect.height)
  const paths = buildJugendFramePaths(config.frameStyle, {
    width: safeW,
    height: safeH,
    scale: config.scale,
    forceTopCrest: config.forceTopCrest,
  })

  const fillColor = resolveFillColor(config.emphasized, state.hovered)

  // Ensure background SVG exists
  if (!state.bgSvg || !state.bgSvg.isConnected) {
    state.bgSvg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-svg": "bg",
      class: "jugend-frame-svg jugend-frame-bg",
      preserveAspectRatio: "none",
    })
    el.prepend(state.bgSvg)
  }
  state.bgSvg.setAttribute("viewBox", `0 0 ${safeW} ${safeH}`)
  state.bgSvg.replaceChildren()
  state.gradientStops = []

  if (paths.fadeDirection) {
    const defs = svgEl("defs")
    const grad = svgEl("linearGradient", {
      id: state.gradientId,
      x1: "0",
      y1: paths.fadeDirection === "bottom" ? "0" : "1",
      x2: "0",
      y2: paths.fadeDirection === "bottom" ? "1" : "0",
    })
    const stopsSpec: Array<[string, number]> = [
      ["0%", 1],
      ["35%", 0.92],
      ["65%", 0.55],
      ["85%", 0.18],
      ["100%", 0],
    ]
    for (const [offset, opacity] of stopsSpec) {
      const stop = svgEl("stop", {
        offset,
        "stop-color": fillColor,
        "stop-opacity": opacity,
      })
      grad.appendChild(stop)
      state.gradientStops.push(stop)
    }
    defs.appendChild(grad)
    state.bgSvg.appendChild(defs)
  }

  const fillEl = svgEl("path", {
    d: paths.fillPath,
    fill: paths.fadeDirection ? `url(#${state.gradientId})` : fillColor,
    class: "jugend-frame-fill",
  })
  state.fillPathEl = fillEl
  state.bgSvg.appendChild(fillEl)

  if (!config.hideAccentStrokes) {
    for (const d of paths.accentStrokes) {
      state.bgSvg.appendChild(
        svgEl("path", {
          d,
          fill: "none",
          stroke: "var(--jugend-stroke-accent)",
          "stroke-width": paths.accentStrokeWidth,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        })
      )
    }
  }

  if (config.splitLayers) {
    if (!state.fgSvg || !state.fgSvg.isConnected) {
      state.fgSvg = svgEl("svg", {
        "aria-hidden": "true",
        "data-jugend-svg": "fg",
        class: "jugend-frame-svg jugend-frame-fg",
        preserveAspectRatio: "none",
      })
      el.appendChild(state.fgSvg)
    }
    state.fgSvg.setAttribute("viewBox", `0 0 ${safeW} ${safeH}`)
    state.fgSvg.replaceChildren()
    appendForegroundPaths(state.fgSvg, paths)
    state.fgSvg.classList.add("is-measured")
  } else {
    if (state.fgSvg) {
      removeInternalNode(state.fgSvg)
      state.fgSvg = null
    }
    appendForegroundPaths(state.bgSvg, paths)
  }

  state.bgSvg.classList.add("is-measured")
}

// ============================================================================
// Specialized Component Ornaments
// ============================================================================

function getTeaserPathStyle(role: TeaserPathRole): Record<string, string | number | undefined> {
  switch (role) {
    case "surface":
      return { fill: "var(--jugend-surface)", stroke: "none", class: "jugend-teaser-surface" }
    case "frame":
      return { fill: "var(--jugend-stem)", stroke: "var(--jugend-ink)", "stroke-width": 0.4 }
    case "leaf":
      return { fill: "var(--jugend-leaf)", stroke: "var(--jugend-ink)", "stroke-width": 0.28 }
    case "petal":
      return { fill: "var(--jugend-petal-primary)", stroke: "var(--jugend-ink)", "stroke-width": 0.28 }
    case "accent":
      return { fill: "var(--jugend-petal-secondary)", stroke: "var(--jugend-ink)", "stroke-width": 0.28 }
    case "secondary":
      return { fill: "var(--jugend-stem)", stroke: "var(--jugend-ink)", "stroke-width": 0.28 }
    case "butterfly":
      return { fill: "var(--jugend-center)", stroke: "var(--jugend-ink)", "stroke-width": 0.32 }
    case "butterflyVein":
      return { fill: "none", stroke: "var(--jugend-ink)", "stroke-width": 0.2, "stroke-opacity": 0.68 }
    case "vein":
      return { fill: "none", stroke: "var(--jugend-ink)", "stroke-width": 0.18, "stroke-opacity": 0.62 }
  }
}

function enhanceTeaser(el: HTMLElement): void {
  if (el.querySelector(':scope > [data-jugend-ornament="teaser"]')) return
  const svg = svgEl("svg", {
    "aria-hidden": "true",
    "data-jugend-svg": "",
    "data-jugend-ornament": "teaser",
    viewBox: "0 0 150 218",
    class: "jugend-teaser-svg",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  })
  for (const [role, d] of TEASER_SVG_PATHS) {
    svg.appendChild(svgEl("path", { d, ...getTeaserPathStyle(role) }))
  }
  el.prepend(svg)
}

function enhanceAvatar(el: HTMLElement): void {
  if (!el.querySelector(':scope > [data-jugend-ornament="avatar"]')) {
    const svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-svg": "",
      "data-jugend-ornament": "avatar",
      viewBox: "0 0 100 100",
      class: "jugend-avatar-ring",
      fill: "none",
    })
    svg.innerHTML = `
      <circle cx="50" cy="50" r="45.5" stroke="var(--jugend-ink)" stroke-width="1.8" />
      <circle cx="50" cy="50" r="41" stroke="var(--jugend-stem)" stroke-width="1.2" stroke-dasharray="16 6" />
      <circle cx="50" cy="50" r="37.5" stroke="var(--jugend-ink)" stroke-width="1.1" />
      <path d="M50 0.5 C53 4.5, 53 8.5, 50 11.5 C47 8.5, 47 4.5, 50 0.5 Z" fill="var(--jugend-petal-primary)" stroke="var(--jugend-ink)" stroke-width="1.1" />
      <path d="M44 7.5 C38 6, 33 8, 29 12.5 M56 7.5 C62 6, 67 8, 71 12.5" stroke="var(--jugend-stem)" stroke-width="1.25" stroke-linecap="round" />
      <path d="M50 99.5 C52.5 96, 52.5 92.5, 50 90 C47.5 92.5, 47.5 96, 50 99.5 Z" fill="var(--jugend-petal-secondary)" stroke="var(--jugend-ink)" stroke-width="1.05" />
      <circle cx="4.5" cy="50" r="2.6" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="1.0" />
      <circle cx="95.5" cy="50" r="2.6" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="1.0" />
    `
    el.appendChild(svg)
  }

  // Image error fallback
  const img = el.querySelector<HTMLImageElement>(".avatar-img, img")
  if (img && !img.dataset.jugendBound) {
    img.dataset.jugendBound = "1"
    const hideOnError = () => {
      img.style.display = "none"
    }
    img.addEventListener("error", hideOnError)
    if (img.complete && img.naturalWidth === 0) hideOnError()
  }
}

function enhanceBlockquote(el: HTMLElement): void {
  if (el.querySelector(':scope > [data-jugend-ornament="quote"]')) return
  const svg = svgEl("svg", {
    "aria-hidden": "true",
    "data-jugend-ornament": "quote",
    viewBox: "0 0 28 20",
    class: "jugend-quote-ornament",
    fill: "currentColor",
  })
  svg.innerHTML = `
    <path d="M11 3 C6 3 2.5 6.8 2.5 11.5 C2.5 15.2 5 17.8 8.2 17.8 C10.8 17.8 12.6 16 12.6 13.6 C12.6 11.4 10.9 9.8 8.7 9.8 C7.9 9.8 7.2 10 6.6 10.4 C7.1 7.4 9.2 5.4 12.2 4.6 Z" />
    <path d="M24.5 3 C19.5 3 16 6.8 16 11.5 C16 15.2 18.5 17.8 21.7 17.8 C24.3 17.8 26.1 16 26.1 13.6 C26.1 11.4 24.4 9.8 22.2 9.8 C21.4 9.8 20.7 10 20.1 10.4 C20.6 7.4 22.7 5.4 25.7 4.6 Z" />
  `
  const bgSvg = el.querySelector(':scope > [data-jugend-svg="bg"]')
  if (bgSvg) {
    bgSvg.after(svg)
  } else {
    el.prepend(svg)
  }
}

function enhanceHeadingWhiplash(el: HTMLElement): void {
  if (el.querySelector(':scope > [data-jugend-ornament="flourish"]')) return
  const svg = svgEl("svg", {
    "aria-hidden": "true",
    "data-jugend-ornament": "flourish",
    viewBox: "0 0 220 16",
    preserveAspectRatio: "none",
    class: "jugend-heading-flourish",
    fill: "none",
  })
  svg.innerHTML = `
    <path d="M4 8 H88 C96 8 101 2.2 110 2.2 C119 2.2 124 8 132 8 H216" stroke="var(--jugend-ink)" stroke-width="1.15" stroke-linecap="round" vector-effect="non-scaling-stroke" />
    <path d="M22 8 C46 8 68 13.5 92 10.8 C101 9.8 105 13.5 110 13.5 C115 13.5 119 9.8 128 10.8 C152 13.5 174 8 198 8" stroke="var(--jugend-stem)" stroke-width="1.5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
    <polygon points="110,2 116,8 110,14 104,8" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="0.9" vector-effect="non-scaling-stroke" />
    <polygon points="12,5.5 15,8 12,10.5 9,8" fill="var(--jugend-petal-primary)" stroke="var(--jugend-ink)" stroke-width="0.7" vector-effect="non-scaling-stroke" />
    <polygon points="208,5.5 211,8 208,10.5 205,8" fill="var(--jugend-petal-primary)" stroke="var(--jugend-ink)" stroke-width="0.7" vector-effect="non-scaling-stroke" />
  `
  el.appendChild(svg)
}

function enhanceAccordionTrigger(el: HTMLElement): void {
  if (el.querySelector(':scope > [data-jugend-ornament="disclosure"]')) return
  const svg = svgEl("svg", {
    "aria-hidden": "true",
    "data-jugend-ornament": "disclosure",
    viewBox: "0 0 22 22",
    class: "jugend-disclosure-icon",
    fill: "none",
  })
  svg.innerHTML = `
    <circle cx="11" cy="11" r="9" fill="var(--jugend-pill-bg)" stroke="currentColor" stroke-width="1.15" />
    <path d="M6.5 8.8 C8.5 9.1 9.8 10.8 11 13.6 C12.2 10.8 13.5 9.1 15.5 8.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
  `
  el.appendChild(svg)
}

function createOrganicArrowSvg(direction: "left" | "right"): SVGSVGElement {
  const svg = svgEl("svg", {
    "aria-hidden": "true",
    "data-jugend-ornament": "arrow",
    viewBox: "0 0 18 12",
    class:
      direction === "left"
        ? "jugend-organic-arrow jugend-organic-arrow-left"
        : "jugend-organic-arrow",
    fill: "none",
  })
  svg.innerHTML = `
    <path d="M1 6 C4.5 3.5, 8 8.5, 13.5 6" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
    <path d="M11.5 3.4 L16 6 L11.5 8.6" stroke="var(--jugend-ink)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" />
  `
  return svg
}

function enhanceBreadcrumbOrPagination(el: HTMLElement): void {
  if (el.classList.contains("breadcrumb-separator") && el.childElementCount === 0 && !el.textContent?.trim()) {
    el.appendChild(createOrganicArrowSvg("right"))
  } else if (
    (el.classList.contains("breadcrumb-ellipsis") ||
      el.classList.contains("pagination-ellipsis")) &&
    !el.querySelector('[data-jugend-ornament="ellipsis"]')
  ) {
    const dots = document.createElement("span")
    dots.setAttribute("aria-hidden", "true")
    dots.setAttribute("data-jugend-ornament", "ellipsis")
    dots.className = "jugend-ellipsis-dots"
    dots.innerHTML = `<span></span><span class="jugend-ellipsis-center"></span><span></span>`
    el.prepend(dots)
  } else if (
    el.classList.contains("pagination-prev") &&
    !el.querySelector("svg")
  ) {
    el.prepend(createOrganicArrowSvg("left"))
  } else if (
    el.classList.contains("pagination-next") &&
    !el.querySelector("svg")
  ) {
    el.appendChild(createOrganicArrowSvg("right"))
  }
}

// --- Separator ---

function irisLeafPath(
  lx: number,
  ly: number,
  dx: number,
  dy: number,
  sz: number
): string {
  const f = (n: number) => n.toFixed(2)
  return `M ${f(lx)} ${f(ly)} C ${f(lx + dx * sz * 0.4 - dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 + dx * sz * 0.35)}, ${f(lx + dx * sz * 0.9 - dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 + dx * sz * 0.25)}, ${f(lx + dx * sz * 1.25)} ${f(ly + dy * sz * 1.25)} C ${f(lx + dx * sz * 0.9 + dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 - dx * sz * 0.25)}, ${f(lx + dx * sz * 0.4 + dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 - dx * sz * 0.35)}, ${f(lx)} ${f(ly)} Z`
}

function renderIrisSeparator(el: HTMLElement): void {
  const vertical =
    el.classList.contains("separator-vertical") ||
    el.getAttribute("aria-orientation") === "vertical"
  const rect = el.getBoundingClientRect()
  const w = Math.max(80, vertical ? 40 : rect.width || 640)
  const h = Math.max(40, vertical ? rect.height || 260 : 40)
  const f = (n: number) => n.toFixed(2)

  const strokes: string[] = []
  const fills: string[] = []
  const centerPetals: Array<{ d: string; fill: string; fillOpacity: number }> = []

  if (!vertical) {
    const cy = h * 0.58
    const cx = w / 2
    const endPad = 18
    const x0 = endPad
    const x1 = w - endPad
    const halfLen = Math.max(20, cx - endPad)

    strokes.push(`M ${f(x0)} ${f(cy)} L ${f(x1)} ${f(cy)}`)
    const fanSpecs: Array<[number, number, number, number, string, number]> = [
      [-4.5, -0.88, -0.47, 10.5, "var(--jugend-petal-primary)", 0.52],
      [4.5, 0.88, -0.47, 10.5, "var(--jugend-petal-primary)", 0.52],
      [-2, -0.52, -0.85, 12, "var(--jugend-petal-secondary)", 0.72],
      [2, 0.52, -0.85, 12, "var(--jugend-petal-secondary)", 0.72],
      [0, 0, -1, 13.5, "var(--jugend-petal-secondary)", 0.72],
    ]
    for (const [ox, dx, dy, sz, fill, fillOpacity] of fanSpecs) {
      centerPetals.push({ d: irisLeafPath(cx + ox, cy - 0.5, dx, dy, sz), fill, fillOpacity })
    }
    const bSz = 11.5
    for (const dir of [-1, 1] as const) {
      const bx = dir === -1 ? x0 : x1
      fills.push(
        irisLeafPath(bx - dir * 1.5, cy, dir, 0, bSz * 1.15),
        irisLeafPath(bx - dir * 2, cy - 1, dir * 0.82, -0.58, bSz),
        irisLeafPath(bx - dir * 2, cy + 1, dir * 0.82, 0.58, bSz)
      )
    }
    const budCount = Math.min(4, Math.max(1, Math.floor((halfLen - 34) / 85)))
    const budPattern = [
      { twigL: 13, twigOff: 7.5, sz: 7.5 },
      { twigL: 16, twigOff: 9.5, sz: 9.5 },
      { twigL: 14, twigOff: 8.5, sz: 8.2 },
      { twigL: 11, twigOff: 6.5, sz: 6.4 },
    ]
    for (let i = 0; i < budCount; i++) {
      const t = (i + 0.85) / (budCount + 0.7)
      const dist = 24 + t * Math.max(10, halfLen - 46)
      const spec = budPattern[i % budPattern.length]
      const sideY = i % 2 === 0 ? -1 : 1
      for (const dirX of [-1, 1] as const) {
        const sx = cx + dirX * dist
        const bx = sx + dirX * spec.twigL
        const by = cy + sideY * spec.twigOff
        strokes.push(
          `M ${f(sx)} ${f(cy)} C ${f(sx + dirX * spec.twigL * 0.65)} ${f(cy)}, ${f(bx - dirX * spec.twigL * 0.15)} ${f(cy + sideY * spec.twigOff * 0.55)}, ${f(bx)} ${f(by)}`
        )
        fills.push(irisLeafPath(bx, by, dirX * 0.74, sideY * 0.66, spec.sz))
      }
    }
  } else {
    const cx = w * 0.58
    const cy = h / 2
    const endPad = 18
    const y0 = endPad
    const y1 = h - endPad
    const halfLen = Math.max(20, cy - endPad)

    strokes.push(`M ${f(cx)} ${f(y0)} L ${f(cx)} ${f(y1)}`)
    const fanSpecs: Array<[number, number, number, number, string, number]> = [
      [-5, -0.35, -0.92, 11, "var(--jugend-petal-primary)", 0.52],
      [5, -0.35, 0.92, 11, "var(--jugend-petal-primary)", 0.52],
      [-2, -0.85, -0.55, 12, "var(--jugend-petal-secondary)", 0.72],
      [2, -0.85, 0.55, 12, "var(--jugend-petal-secondary)", 0.72],
      [0, -1, 0, 13.5, "var(--jugend-petal-secondary)", 0.72],
    ]
    for (const [oy, dx, dy, sz, fill, fillOpacity] of fanSpecs) {
      centerPetals.push({ d: irisLeafPath(cx, cy + oy, dx, dy, sz), fill, fillOpacity })
    }
    const bSz = 11.5
    for (const dir of [-1, 1] as const) {
      const by = dir === -1 ? y0 : y1
      fills.push(
        irisLeafPath(cx, by - dir * 1.5, 0, dir, bSz * 1.15),
        irisLeafPath(cx - 1, by - dir * 2, -0.58, dir * 0.82, bSz),
        irisLeafPath(cx + 1, by - dir * 2, 0.58, dir * 0.82, bSz)
      )
    }
    const budCount = Math.min(4, Math.max(1, Math.floor((halfLen - 34) / 85)))
    const budPattern = [
      { twigL: 13, twigOff: 7.5, sz: 7.5 },
      { twigL: 16, twigOff: 9.5, sz: 9.5 },
      { twigL: 14, twigOff: 8.5, sz: 8.2 },
      { twigL: 11, twigOff: 6.5, sz: 6.4 },
    ]
    for (let i = 0; i < budCount; i++) {
      const t = (i + 0.85) / (budCount + 0.7)
      const dist = 24 + t * Math.max(10, halfLen - 46)
      const spec = budPattern[i % budPattern.length]
      const sideX = i % 2 === 0 ? -1 : 1
      for (const dirY of [-1, 1] as const) {
        const sy = cy + dirY * dist
        const bx = cx + sideX * spec.twigOff
        const by = sy + dirY * spec.twigL
        strokes.push(
          `M ${f(cx)} ${f(sy)} C ${f(cx)} ${f(sy + dirY * spec.twigL * 0.65)}, ${f(cx + sideX * spec.twigOff * 0.55)} ${f(by - dirY * spec.twigL * 0.15)}, ${f(bx)} ${f(by)}`
        )
        fills.push(irisLeafPath(bx, by, sideX * 0.66, dirY * 0.74, spec.sz))
      }
    }
  }

  let svg = el.querySelector<SVGSVGElement>(':scope > [data-jugend-ornament="separator-iris"]')
  if (!svg) {
    svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-ornament": "separator-iris",
      class: "jugend-separator-iris-svg",
      fill: "none",
    })
    el.replaceChildren(svg)
  }
  svg.setAttribute("viewBox", `0 0 ${f(w)} ${f(h)}`)
  svg.replaceChildren()
  strokes.forEach((d, i) => {
    svg!.appendChild(
      svgEl("path", {
        d,
        stroke: "var(--jugend-ink)",
        "stroke-width": i === 0 ? 1.7 : 1.35,
        "stroke-linecap": "round",
      })
    )
  })
  for (const d of fills) {
    svg.appendChild(
      svgEl("path", {
        d,
        fill: "var(--jugend-accent-fill)",
        stroke: "var(--jugend-ink)",
        "stroke-width": 1.0,
        "stroke-linejoin": "round",
      })
    )
  }
  for (const p of centerPetals) {
    svg.appendChild(
      svgEl("path", {
        d: p.d,
        fill: p.fill,
        "fill-opacity": p.fillOpacity,
        stroke: "var(--jugend-ink)",
        "stroke-width": 1.1,
        "stroke-linejoin": "round",
      })
    )
  }
}

function enhanceSeparator(el: HTMLElement): void {
  const variant =
    el.getAttribute("data-variant") ??
    (el.classList.contains("separator-iris")
      ? "iris"
      : el.classList.contains("separator-dragonfly")
        ? "dragonfly"
        : el.classList.contains("separator-canopy")
          ? "canopy"
          : "jugend")

  if (variant === "iris") {
    renderIrisSeparator(el)
    observeResize(el, () => renderIrisSeparator(el))
    return
  }

  if (el.querySelector("[data-jugend-ornament='separator']")) return

  if (variant === "dragonfly") {
    const cx = 46
    const dy = 19
    let wings = ""
    for (const side of [-1, 1]) {
      wings += `
        <path d="M ${cx + side * 3} ${dy - 1} C ${cx + side * 14} ${dy - 11}, ${cx + side * 34} ${dy - 12}, ${cx + side * 38} ${dy - 4.5} C ${cx + side * 40} ${dy + 1.5}, ${cx + side * 22} ${dy + 4}, ${cx + side * 3.5} ${dy + 2.5} Z" fill="var(--jugend-stem)" fill-opacity="0.4" stroke="var(--jugend-ink)" stroke-width="1.15" />
        <path d="M ${cx + side * 4} ${dy + 0.5} C ${cx + side * 16} ${dy - 5}, ${cx + side * 28} ${dy - 6.5}, ${cx + side * 35} ${dy - 4}" stroke="var(--jugend-ink)" stroke-width="0.65" stroke-opacity="0.6" />
        <path d="M ${cx + side * 3} ${dy + 2.5} C ${cx + side * 14} ${dy + 3}, ${cx + side * 28} ${dy + 4.5}, ${cx + side * 27} ${dy + 9.5} C ${cx + side * 26} ${dy + 13.5}, ${cx + side * 12} ${dy + 10}, ${cx + side * 2.5} ${dy + 6} Z" fill="var(--jugend-petal-secondary)" fill-opacity="0.42" stroke="var(--jugend-ink)" stroke-width="1.0" />
        <path d="M ${cx + side * 4} ${dy + 4} Q ${cx + side * 16} ${dy + 7} ${cx + side * 24} ${dy + 8.5}" stroke="var(--jugend-ink)" stroke-width="0.55" stroke-opacity="0.55" />
        <path d="M ${cx + side * 2} ${dy - 7} C ${cx + side * 5} ${dy - 14}, ${cx + side * 13} ${dy - 16}, ${cx + side * 16} ${dy - 12} C ${cx + side * 17.5} ${dy - 10}, ${cx + side * 14.5} ${dy - 8.5}, ${cx + side * 13.5} ${dy - 10.5}" stroke="var(--jugend-ink)" stroke-width="0.95" />
      `
    }
    el.innerHTML = `
      <span class="jugend-sep-dragonfly-wrap" data-jugend-ornament="separator">
        <span class="jugend-sep-dragonfly-line" aria-hidden="true"></span>
        <svg aria-hidden="true" viewBox="0 0 92 44" class="jugend-sep-dragonfly-svg" fill="none">
          ${wings}
          <path d="M ${cx - 2.4} ${dy + 6} C ${cx - 2.1} ${dy + 13}, ${cx - 1.1} ${dy + 19}, ${cx} ${dy + 23.5} C ${cx + 1.1} ${dy + 19}, ${cx + 2.1} ${dy + 13}, ${cx + 2.4} ${dy + 6} Z" fill="var(--jugend-stem)" fill-opacity="0.85" stroke="var(--jugend-ink)" stroke-width="1.0" />
          <path d="M ${cx - 1.9} ${dy + 11} L ${cx + 1.9} ${dy + 11} M ${cx - 1.5} ${dy + 15.5} L ${cx + 1.5} ${dy + 15.5} M ${cx - 1.0} ${dy + 19.5} L ${cx + 1.0} ${dy + 19.5}" stroke="var(--jugend-ink)" stroke-width="0.7" stroke-opacity="0.7" />
          <path d="M ${cx} ${dy - 4.5} C ${cx + 4.4} ${dy - 4.5}, ${cx + 4.2} ${dy + 6.5}, ${cx} ${dy + 7} C ${cx - 4.2} ${dy + 6.5}, ${cx - 4.4} ${dy - 4.5}, ${cx} ${dy - 4.5} Z" fill="var(--jugend-petal-primary)" fill-opacity="0.88" stroke="var(--jugend-ink)" stroke-width="1.15" />
          <path d="M ${cx} ${dy - 2.2} C ${cx + 1.8} ${dy - 2.2}, ${cx + 1.8} ${dy + 3.2}, ${cx} ${dy + 3.4} C ${cx - 1.8} ${dy + 3.2}, ${cx - 1.8} ${dy - 2.2}, ${cx} ${dy - 2.2} Z" fill="var(--jugend-center)" fill-opacity="0.75" />
          <path d="M ${cx - 2.8} ${dy - 6.2} a 2.8 2.4 0 1 0 5.6 0 a 2.8 2.4 0 1 0 -5.6 0" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="1.0" />
        </svg>
      </span>
    `
    return
  }

  const centerSvg =
    variant === "canopy"
      ? `<svg aria-hidden="true" viewBox="0 0 64 20" class="jugend-sep-medallion jugend-sep-fleuron" fill="none">
          <path d="M2 10 C10 10 14 4 21 5 C25 5.6 27 8 32 10 C27 12 25 14.4 21 15 C14 16 10 10 2 10 Z" fill="var(--jugend-stem)" stroke="var(--jugend-ink)" stroke-width="0.9" />
          <path d="M62 10 C54 10 50 4 43 5 C39 5.6 37 8 32 10 C37 12 39 14.4 43 15 C50 16 54 10 62 10 Z" fill="var(--jugend-stem)" stroke="var(--jugend-ink)" stroke-width="0.9" />
          <polygon points="32,3 38,10 32,17 26,10" fill="var(--jugend-petal-primary)" stroke="var(--jugend-ink)" stroke-width="0.95" />
          <circle cx="32" cy="10" r="2.2" fill="var(--jugend-center)" stroke="var(--jugend-ink)" stroke-width="0.75" />
        </svg>`
      : `<svg aria-hidden="true" viewBox="0 0 36 14" class="jugend-sep-medallion jugend-sep-finial" fill="none">
          <path d="M1 7 C6 7, 10 3, 18 7 C26 11, 30 7, 35 7" stroke="var(--jugend-ink)" stroke-width="1.2" stroke-linecap="round" />
          <path d="M12 7 C14.5 3.5, 21.5 3.5, 24 7 C21.5 10.5, 14.5 10.5, 12 7 Z" fill="var(--jugend-accent-fill)" stroke="var(--jugend-ink)" stroke-width="1.0" />
          <circle cx="18" cy="7" r="1.8" fill="var(--jugend-center)" />
        </svg>`

  el.innerHTML = `
    <span class="jugend-sep-line jugend-sep-line-start" aria-hidden="true" data-jugend-ornament="separator"></span>
    ${centerSvg}
    <span class="jugend-sep-line jugend-sep-line-end" aria-hidden="true"></span>
  `
}

// --- Skeleton ---

function damaskMedallionMarkup(x: number, y: number): string {
  let sides = ""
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
    `
  }
  return `
    <g transform="translate(${x} ${y})">
      <path d="M 0 -13 L 0 26" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.36" stroke-width="1.45" stroke-linecap="round" />
      ${sides}
      <path d="M 0 -14.2 C -3 -19.5, -2.8 -26.2, 0 -30.5 C 2.8 -26.2, 3 -19.5, 0 -14.2 Z" fill="var(--jugend-stem)" fill-opacity="0.32" stroke="var(--jugend-ink)" stroke-opacity="0.24" stroke-width="0.65" />
      <path d="M 0 5.5 C -2.6 3.5, -2.5 -0.8, 0 -3.2 C 2.5 -0.8, 2.6 3.5, 0 5.5 Z" fill="var(--jugend-petal-primary)" fill-opacity="0.24" stroke="var(--jugend-ink)" stroke-opacity="0.2" stroke-width="0.6" />
      <circle cx="0" cy="-13.8" r="1.5" fill="var(--jugend-petal-primary)" fill-opacity="0.34" />
    </g>
  `
}

function enhanceSkeleton(el: HTMLElement): void {
  if (el.querySelector(':scope > [data-jugend-ornament="skeleton"]')) return
  const pattern =
    el.getAttribute("data-pattern") ??
    (el.classList.contains("skeleton-waves")
      ? "waves"
      : el.classList.contains("skeleton-scallops")
        ? "scallops"
        : el.classList.contains("skeleton-diamonds")
          ? "diamonds"
          : "damask")

  const animation =
    el.getAttribute("data-animation") ??
    (pattern === "damask" ? "shimmer" : "breathe")

  el.setAttribute("data-animation", animation)

  if (pattern !== "none") {
    const pid = nextUid("skel")
    let patternMarkup = ""
    if (pattern === "damask") {
      patternMarkup = `<pattern id="${pid}" width="64" height="80" patternUnits="userSpaceOnUse">
        ${damaskMedallionMarkup(32, 40)}
        ${damaskMedallionMarkup(0, 0)}
        ${damaskMedallionMarkup(64, 0)}
        ${damaskMedallionMarkup(0, 80)}
        ${damaskMedallionMarkup(64, 80)}
      </pattern>`
    } else if (pattern === "waves") {
      patternMarkup = `<pattern id="${pid}" width="48" height="16" patternUnits="userSpaceOnUse">
        <path d="M 0 8 C 12 2.5, 12 2.5, 24 8 C 36 13.5, 36 13.5, 48 8" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.34" stroke-width="1.2" stroke-linecap="round" />
        <path d="M 0 10.5 C 12 5.5, 12 5.5, 24 10.5 C 36 15, 36 15, 48 10.5" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.18" stroke-width="0.8" stroke-linecap="round" />
      </pattern>`
    } else if (pattern === "scallops") {
      patternMarkup = `<pattern id="${pid}" width="28" height="20" patternUnits="userSpaceOnUse">
        <path d="M 0 10 A 14 10 0 0 1 28 10" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.32" stroke-width="1.05" />
        <path d="M 4.5 10 A 9.5 6.5 0 0 1 23.5 10" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.18" stroke-width="0.8" />
        <line x1="14" y1="10" x2="14" y2="4" stroke="var(--jugend-stem)" stroke-opacity="0.2" stroke-width="0.8" />
        <path d="M 0 10 A 14 10 0 0 1 14 20 M 14 20 A 14 10 0 0 1 28 10" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.32" stroke-width="1.05" />
        <path d="M 0 13.5 A 9.5 6.5 0 0 1 9.5 20 M 18.5 20 A 9.5 6.5 0 0 1 28 13.5" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.18" stroke-width="0.8" />
        <line x1="0" y1="20" x2="0" y2="14" stroke="var(--jugend-stem)" stroke-opacity="0.2" stroke-width="0.8" />
        <line x1="28" y1="20" x2="28" y2="14" stroke="var(--jugend-stem)" stroke-opacity="0.2" stroke-width="0.8" />
      </pattern>`
    } else if (pattern === "diamonds") {
      patternMarkup = `<pattern id="${pid}" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 12 0 L 24 12 L 12 24 L 0 12 Z" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.3" stroke-width="1" />
        <path d="M 12 4.5 L 19.5 12 L 12 19.5 L 4.5 12 Z" fill="none" stroke="var(--jugend-stem)" stroke-opacity="0.16" stroke-width="0.75" />
        <circle cx="12" cy="12" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
        <circle cx="0" cy="0" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
        <circle cx="24" cy="0" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
        <circle cx="0" cy="24" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
        <circle cx="24" cy="24" r="1.35" fill="var(--jugend-petal-primary)" fill-opacity="0.4" />
      </pattern>`
    }
    const svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-svg": "",
      "data-jugend-ornament": "skeleton",
      class: "jugend-skeleton-svg",
    })
    svg.innerHTML = `<defs>${patternMarkup}</defs><rect width="100%" height="100%" fill="url(#${pid})" />`
    el.appendChild(svg)
  }

  if (animation === "shimmer") {
    const shimmer = document.createElement("span")
    shimmer.setAttribute("aria-hidden", "true")
    shimmer.className = "jugend-skeleton-shimmer"
    el.appendChild(shimmer)
  }
}

// --- Progress (jugend & iris) ---

const IRIS_PROGRESS_BUDS = [
  { t: 0.09, side: -1, twigX: 8, twigY: 4.8, budSz: 4.6, dx: 0.78, dy: -0.62 },
  { t: 0.22, side: 1, twigX: 16, twigY: 9.2, budSz: 9.4, dx: 0.68, dy: 0.73 },
  { t: 0.31, side: -1, twigX: 11, twigY: 6.8, budSz: 6.8, dx: 0.62, dy: -0.78 },
  { t: 0.47, side: -1, twigX: 15, twigY: 8.8, budSz: 8.8, dx: 0.74, dy: -0.67 },
  { t: 0.56, side: 1, twigX: 8.5, twigY: 5.0, budSz: 4.8, dx: 0.8, dy: 0.6 },
  { t: 0.66, side: 1, twigX: 14, twigY: 8.2, budSz: 8.2, dx: 0.66, dy: 0.75 },
  { t: 0.81, side: -1, twigX: 13, twigY: 7.6, budSz: 7.6, dx: 0.7, dy: -0.71 },
  { t: 0.91, side: 1, twigX: 9, twigY: 5.2, budSz: 5.2, dx: 0.78, dy: 0.62 },
] as const

function renderProgress(el: HTMLElement): void {
  const raw = Number(
    el.getAttribute("data-value") ?? el.getAttribute("aria-valuenow") ?? "0"
  )
  const value = Math.max(0, Math.min(100, Number.isFinite(raw) ? raw : 0))
  const isIris =
    el.classList.contains("progress-iris") ||
    el.getAttribute("data-variant") === "iris"

  let track = el.querySelector<HTMLElement>(':scope > .progress-track')
  if (!track) {
    track = document.createElement("div")
    track.className = "progress-track"
    const indicator = document.createElement("div")
    indicator.className = "progress-indicator"
    track.appendChild(indicator)
    el.appendChild(track)
  }
  const indicator = track.querySelector<HTMLElement>(".progress-indicator")
  if (indicator) {
    indicator.style.width = `${value}%`
  }

  if (!isIris) return

  const rect = el.getBoundingClientRect()
  if (rect.width < 1 || rect.height < 1) return

  const safeW = Math.max(80, rect.width)
  const safeH = Math.max(32, rect.height)
  const x0 = 12
  const x1 = Math.max(x0 + 24, safeW - 4)
  const y0 = 12
  const y1 = safeH - 12
  const barW = x1 - x0
  const barH = y1 - y0
  const rightRadius = Math.min(6, barH * 0.4)
  const f = (n: number) => Number(n.toFixed(2))

  const frameD = [
    `M ${f(x0)} ${f(y0)}`,
    `L ${f(x1 - rightRadius)} ${f(y0)}`,
    `Q ${f(x1)} ${f(y0)} ${f(x1)} ${f(y0 + rightRadius)}`,
    `L ${f(x1)} ${f(y1 - rightRadius)}`,
    `Q ${f(x1)} ${f(y1)} ${f(x1 - rightRadius)} ${f(y1)}`,
    `L ${f(x0)} ${f(y1)} Z`,
  ].join(" ")

  const leftBloomH = barH * 1.47
  const leftBloomCenterSz = leftBloomH / 1.25
  const leftBloomSideSz = (leftBloomH * 0.92) / (0.88 * 1.25)
  const leftBloomPetals = [
    irisLeafPath(x0, y1, 0, -1, leftBloomCenterSz),
    irisLeafPath(x0 - 0.5, y1, -0.48, -0.88, leftBloomSideSz),
    irisLeafPath(x0 + 0.5, y1, 0.48, -0.88, leftBloomSideSz),
  ]

  let svg = el.querySelector<SVGSVGElement>(':scope > [data-jugend-ornament="progress-iris"]')
  if (!svg) {
    svg = svgEl("svg", {
      "aria-hidden": "true",
      "data-jugend-svg": "",
      "data-jugend-ornament": "progress-iris",
      class: "jugend-frame-svg jugend-frame-fg is-measured",
      preserveAspectRatio: "none",
    })
    el.appendChild(svg)
  }

  svg.setAttribute("viewBox", `0 0 ${safeW} ${safeH}`)
  let inner = `<path d="${frameD}" fill="none" stroke="var(--jugend-ink)" stroke-width="1.35" stroke-linejoin="round" />`
  for (const d of leftBloomPetals) {
    inner += `<path d="${d}" fill="var(--jugend-surface)" /><path d="${d}" fill="var(--jugend-accent-fill)" stroke="var(--jugend-ink)" stroke-width="0.95" stroke-linecap="round" stroke-linejoin="round" />`
  }

  const filledX = x0 + barW * (value / 100)
  for (const spec of IRIS_PROGRESS_BUDS) {
    const ax = x0 + barW * spec.t
    const ay = spec.side < 0 ? y0 : y1
    const bx = ax + spec.twigX
    const by = ay + spec.side * spec.twigY
    const tipX = bx + spec.dx * spec.budSz * 1.25
    const visible = filledX >= Math.min(x1, tipX + 4)
    const twigD = `M ${f(ax)} ${f(ay)} C ${f(ax + spec.twigX * 0.55)} ${f(ay)}, ${f(ax + spec.twigX * 0.85)} ${f(ay + spec.side * spec.twigY * 0.45)}, ${f(bx)} ${f(by)}`
    const budD = irisLeafPath(bx, by, spec.dx, spec.dy, spec.budSz)
    inner += `<g style="transition: opacity 300ms; opacity: ${visible ? 1 : 0}">
      <path d="${twigD}" fill="none" stroke="var(--jugend-ink)" stroke-width="1.15" stroke-linecap="round" />
      <path d="${budD}" fill="var(--jugend-accent-fill)" stroke="var(--jugend-ink)" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
    </g>`
  }
  svg.innerHTML = inner
}

// --- ButtonGroup active corner accents ---

const ACTIVE_BTN_SELECTOR =
  '.btn[aria-pressed="true"], .btn[data-active="true"], .btn.active, .btn[data-emphasized="true"], .btn.btn-emphasized'

function updateButtonGroupAccents(container: HTMLElement): void {
  const activeEl = container.querySelector<HTMLElement>(ACTIVE_BTN_SELECTOR)
  let overlay = container.querySelector<HTMLElement>(
    ':scope > [data-jugend-ornament="btn-group-accents"]'
  )

  if (!activeEl) {
    removeInternalNode(overlay)
    return
  }

  const cBox = container.getBoundingClientRect()
  const aBox = activeEl.getBoundingClientRect()
  if (aBox.width < 1 || aBox.height < 1) return

  if (!overlay) {
    overlay = document.createElement("div")
    overlay.setAttribute("aria-hidden", "true")
    overlay.setAttribute("data-jugend-ornament", "btn-group-accents")
    overlay.className = "jugend-btn-group-accents"
    const corners = [
      { pos: "top:0;left:0", d: "M 11.3 3.5 C 4.1 3.5, 3.5 4.1, 3.5 10.8" },
      { pos: "top:0;right:0", d: "M 2.7 3.5 C 9.9 3.5, 10.5 4.1, 10.5 10.8" },
      { pos: "bottom:0;right:0", d: "M 2.7 10.5 C 9.9 10.5, 10.5 9.9, 10.5 3.2" },
      { pos: "bottom:0;left:0", d: "M 11.3 10.5 C 4.1 10.5, 3.5 9.9, 3.5 3.2" },
    ]
    overlay.innerHTML = corners
      .map(
        ({ pos, d }) =>
          `<svg aria-hidden="true" data-jugend-svg="" viewBox="0 0 14 14" style="position:absolute;width:14px;height:14px;overflow:visible;${pos}" fill="none"><path d="${d}" stroke="var(--jugend-stroke-accent)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" /></svg>`
      )
      .join("")
    container.appendChild(overlay)
  }

  overlay.style.left = `${Math.round((aBox.left - cBox.left) * 10) / 10}px`
  overlay.style.top = `${Math.round((aBox.top - cBox.top) * 10) / 10}px`
  overlay.style.width = `${Math.round(aBox.width * 10) / 10}px`
  overlay.style.height = `${Math.round(aBox.height * 10) / 10}px`
}

// ============================================================================
// Element Scanning & Auto-Enhancement
// ============================================================================

const ENHANCE_SELECTOR = [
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
  ".progress",
].join(",")

function enhanceElement(el: HTMLElement, forceFrame = false): void {
  if (el.classList.contains("card-teaser")) {
    enhanceTeaser(el)
  }
  if (el.classList.contains("avatar")) {
    enhanceAvatar(el)
  }
  if (el.classList.contains("heading-whiplash")) {
    enhanceHeadingWhiplash(el)
  }
  if (el.classList.contains("accordion-trigger")) {
    enhanceAccordionTrigger(el)
  }
  if (
    el.classList.contains("breadcrumb-separator") ||
    el.classList.contains("breadcrumb-ellipsis") ||
    el.classList.contains("pagination-ellipsis") ||
    el.classList.contains("pagination-prev") ||
    el.classList.contains("pagination-next")
  ) {
    enhanceBreadcrumbOrPagination(el)
  }
  if (el.classList.contains("separator")) {
    enhanceSeparator(el)
  }
  if (el.classList.contains("skeleton")) {
    enhanceSkeleton(el)
  }
  if (el.classList.contains("progress")) {
    renderProgress(el)
    if (
      el.classList.contains("progress-iris") ||
      el.getAttribute("data-variant") === "iris"
    ) {
      observeResize(el, () => renderProgress(el))
    }
  }

  const frameConfig = getFrameConfig(el)
  if (frameConfig) {
    renderFrame(el, forceFrame)
    observeResize(el, () => {
      renderFrame(el)
      if (el.classList.contains("btn-group")) {
        updateButtonGroupAccents(el)
      }
    })
  }

  if (el.classList.contains("blockquote")) {
    enhanceBlockquote(el)
  }

  if (el.classList.contains("btn-group")) {
    updateButtonGroupAccents(el)
  }
}

function scan(root: ParentNode = document): void {
  if (root instanceof HTMLElement && root.matches(ENHANCE_SELECTOR)) {
    enhanceElement(root)
  }
  const nodes = root.querySelectorAll<HTMLElement>(ENHANCE_SELECTOR)
  for (const node of nodes) {
    enhanceElement(node)
  }
}

let mutationObserver: MutationObserver | null = null

function startMutationObserver(): void {
  if (
    mutationObserver ||
    typeof MutationObserver === "undefined" ||
    !document.body
  ) {
    return
  }

  mutationObserver = new MutationObserver((records) => {
    const targetsToReenhance = new Set<HTMLElement>()

    for (const rec of records) {
      if (rec.type === "childList") {
        for (const node of rec.addedNodes) {
          if (node instanceof HTMLElement) {
            if (isJugendInjectedNode(node)) {
              continue
            }
            scan(node)
          }
        }

        if (
          rec.removedNodes.length > 0 &&
          rec.target instanceof HTMLElement &&
          rec.target.isConnected &&
          rec.target.matches(ENHANCE_SELECTOR)
        ) {
          for (const removed of rec.removedNodes) {
            if (
              isJugendInjectedNode(removed) &&
              !internallyRemovedNodes.has(removed)
            ) {
              targetsToReenhance.add(rec.target)
              break
            }
          }
        }
      } else if (rec.type === "attributes" && rec.target instanceof HTMLElement) {
        const target = rec.target
        if (target.classList.contains("progress")) {
          renderProgress(target)
        }
        if (
          target.classList.contains("btn") &&
          target.parentElement?.classList.contains("btn-group")
        ) {
          updateButtonGroupAccents(target.parentElement)
        } else if (target.matches(ENHANCE_SELECTOR)) {
          targetsToReenhance.add(target)
        }
      }
    }

    for (const target of targetsToReenhance) {
      if (target.isConnected) {
        enhanceElement(target, true)
      }
    }
  })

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
      "class",
    ],
  })
}

function setTheme(
  theme: JugendThemeId,
  target: HTMLElement = document.documentElement
): void {
  target.setAttribute("data-jugend-theme", theme)
}

function setMode(
  mode: JugendMode,
  target: HTMLElement = document.documentElement
): void {
  target.setAttribute("data-jugend-mode", mode)
  target.classList.toggle("dark", mode === "dark")
}

function init(root: ParentNode = document): void {
  scan(root)
  startMutationObserver()
}

function refresh(el?: HTMLElement): void {
  if (el) {
    enhanceElement(el, true)
  } else {
    const nodes = document.querySelectorAll<HTMLElement>(ENHANCE_SELECTOR)
    for (const node of nodes) {
      enhanceElement(node, true)
    }
  }
}

export const JugendUI = {
  init,
  refresh,
  setTheme,
  setMode,
}

declare global {
  interface Window {
    JugendUI?: typeof JugendUI
  }
}

if (typeof window !== "undefined") {
  window.JugendUI = JugendUI
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => init(), { once: true })
  } else {
    init()
  }
}
