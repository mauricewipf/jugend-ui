"use client"

import * as React from "react"

import {
  buildJugendFramePaths,
  type ColorToken,
  type FrameScale,
  type JugendFrameStyle,
} from "@/lib/jugend-frame"
import { cn } from "@/lib/utils"

export interface ElementSize {
  width: number
  height: number
  measured: boolean
}

type SizeListener = (size: { width: number; height: number }) => void

let sharedObserver: ResizeObserver | null = null
const sizeListeners = new WeakMap<Element, SizeListener>()

function getSharedResizeObserver(): ResizeObserver | null {
  if (typeof window === "undefined" || typeof ResizeObserver === "undefined") {
    return null
  }
  if (!sharedObserver) {
    sharedObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const listener = sizeListeners.get(entry.target)
        if (!listener) continue
        const rect = entry.target.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          listener({ width: rect.width, height: rect.height })
        }
      }
    })
  }
  return sharedObserver
}

export function useElementSize(
  ref: React.RefObject<HTMLElement | null>,
  fallback: { width: number; height: number }
): ElementSize {
  const [size, setSize] = React.useState<ElementSize>({
    width: fallback.width,
    height: fallback.height,
    measured: false,
  })

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    const update = (next: { width: number; height: number }) => {
      setSize((prev) =>
        prev.measured &&
        Math.abs(prev.width - next.width) < 0.5 &&
        Math.abs(prev.height - next.height) < 0.5
          ? prev
          : { width: next.width, height: next.height, measured: true }
      )
    }

    const rect = el.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      update({ width: rect.width, height: rect.height })
    }

    const ro = getSharedResizeObserver()
    if (!ro) return

    sizeListeners.set(el, update)
    ro.observe(el)

    return () => {
      ro.unobserve(el)
      sizeListeners.delete(el)
    }
  }, [ref])

  return size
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

function resolveColorToken(token?: ColorToken): string {
  if (!token) return "none"
  return COLOR_TOKEN_VARS[token]
}

export interface JugendFrameOverlayProps {
  /** Frame style ("jugend" is the default house style across all components) */
  frameStyle?: JugendFrameStyle | "panel"
  scale?: FrameScale
  emphasized?: boolean
  hovered?: boolean
  /** Override automatic top/bottom crest visibility (false keeps the compact tile frame at any width) */
  forceTopCrest?: boolean
  /** Render fill behind content (-z-10) and strokes/ornaments above content (z-20) so full-bleed CardMedia sits cleanly inside the frame */
  splitLayers?: boolean
  /** Omit inner accent strokes (e.g. when ButtonGroup renders corner accents on the active item instead) */
  hideAccentStrokes?: boolean
  /** Optional explicit width/height if caller already measures the container */
  width?: number
  height?: number
  measured?: boolean
  className?: string
}

const SCALE_FALLBACKS: Record<FrameScale, { width: number; height: number }> = {
  card: { width: 480, height: 220 },
  tile: { width: 280, height: 120 },
  button: { width: 150, height: 42 },
  badge: { width: 88, height: 28 },
}

/**
 * Procedural Art Nouveau inline-SVG frame overlay.
 * Automatically measures its nearest positioned parent (via a shared ResizeObserver)
 * and fades in smoothly once measured to avoid initial geometry jumps.
 */
export function JugendFrameOverlay({
  frameStyle = "jugend",
  scale = "card",
  emphasized = false,
  hovered = false,
  forceTopCrest,
  splitLayers = false,
  hideAccentStrokes = false,
  width: propWidth,
  height: propHeight,
  measured: propMeasured,
  className,
}: JugendFrameOverlayProps) {
  const probeRef = React.useRef<HTMLSpanElement>(null)
  const [autoSize, setAutoSize] = React.useState<ElementSize>(() => ({
    ...SCALE_FALLBACKS[scale],
    measured: false,
  }))
  const gradientId = React.useId()

  const usesAutoMeasure = propWidth === undefined || propHeight === undefined

  React.useEffect(() => {
    if (!usesAutoMeasure) return
    const target = probeRef.current?.parentElement
    if (!target) return

    const update = (next: { width: number; height: number }) => {
      setAutoSize((prev) =>
        prev.measured &&
        Math.abs(prev.width - next.width) < 0.5 &&
        Math.abs(prev.height - next.height) < 0.5
          ? prev
          : { width: next.width, height: next.height, measured: true }
      )
    }

    const rect = target.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      update({ width: rect.width, height: rect.height })
    }

    const ro = getSharedResizeObserver()
    if (!ro) return

    sizeListeners.set(target, update)
    ro.observe(target)

    return () => {
      ro.unobserve(target)
      sizeListeners.delete(target)
    }
  }, [usesAutoMeasure])

  const width = propWidth ?? autoSize.width
  const height = propHeight ?? autoSize.height
  const isMeasured = propMeasured ?? autoSize.measured

  const paths = React.useMemo(
    () =>
      buildJugendFramePaths(frameStyle, {
        width: Math.max(24, width),
        height: Math.max(20, height),
        scale,
        forceTopCrest,
      }),
    [frameStyle, width, height, scale, forceTopCrest]
  )

  const fillColor = emphasized
    ? hovered
      ? "var(--jugend-emphasized-hover)"
      : "var(--jugend-emphasized-bg)"
    : hovered
      ? "var(--jugend-surface-hover)"
      : "var(--jugend-surface)"

  const safeW = Math.max(24, width)
  const safeH = Math.max(20, height)

  const accentStrokeElements = paths.accentStrokes.map((d, i) => (
    <path
      key={`as-${i}`}
      d={d}
      fill="none"
      stroke="var(--jugend-stroke-accent)"
      strokeWidth={paths.accentStrokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ))

  const foregroundElements = (
    <>
      {paths.accentFills.map((d, i) => (
        <path
          key={`af-${i}`}
          d={d}
          fill="var(--jugend-accent-fill)"
          stroke="var(--jugend-ink)"
          strokeWidth={Math.max(0.8, paths.accentStrokeWidth * 0.72)}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {paths.primaryStrokes.map((d, i) => (
        <path
          key={`ps-${i}`}
          d={d}
          fill="none"
          stroke="var(--jugend-ink)"
          strokeWidth={paths.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {paths.solidFills?.map((d, i) => (
        <path key={`sf-${i}`} d={d} fill="var(--jugend-ink)" />
      ))}

      {paths.colorLayers?.map((layer, i) => (
        <path
          key={`cl-${i}`}
          d={layer.d}
          fill={resolveColorToken(layer.fill)}
          fillOpacity={layer.fillOpacity}
          stroke={resolveColorToken(layer.stroke)}
          strokeWidth={layer.strokeWidth}
          strokeOpacity={layer.strokeOpacity}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </>
  )

  return (
    <>
      {usesAutoMeasure && (
        <span
          ref={probeRef}
          aria-hidden="true"
          className="pointer-events-none hidden"
        />
      )}
      <svg
        aria-hidden="true"
        data-jugend-svg=""
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 size-full overflow-visible transition-opacity duration-150 motion-reduce:transition-none",
          isMeasured ? "opacity-100" : "opacity-0",
          className
        )}
        viewBox={`0 0 ${safeW} ${safeH}`}
        preserveAspectRatio="none"
      >
        {paths.fadeDirection && (
          <defs>
            <linearGradient
              id={gradientId}
              x1="0"
              y1={paths.fadeDirection === "bottom" ? "0" : "1"}
              x2="0"
              y2={paths.fadeDirection === "bottom" ? "1" : "0"}
            >
              <stop offset="0%" stopColor={fillColor} stopOpacity={1} />
              <stop offset="35%" stopColor={fillColor} stopOpacity={0.92} />
              <stop offset="65%" stopColor={fillColor} stopOpacity={0.55} />
              <stop offset="85%" stopColor={fillColor} stopOpacity={0.18} />
              <stop offset="100%" stopColor={fillColor} stopOpacity={0} />
            </linearGradient>
          </defs>
        )}

        <path
          d={paths.fillPath}
          fill={paths.fadeDirection ? `url(#${gradientId})` : fillColor}
          className="transition-[fill] duration-200 motion-reduce:transition-none"
        />

        {!hideAccentStrokes && accentStrokeElements}
        {!splitLayers && foregroundElements}
      </svg>
      {splitLayers && (
        <svg
          aria-hidden="true"
          data-jugend-svg=""
          className={cn(
            "pointer-events-none absolute inset-0 z-20 size-full overflow-visible transition-opacity duration-150 motion-reduce:transition-none",
            isMeasured ? "opacity-100" : "opacity-0",
            className
          )}
          viewBox={`0 0 ${safeW} ${safeH}`}
          preserveAspectRatio="none"
        >
          {foregroundElements}
        </svg>
      )}
    </>
  )
}
