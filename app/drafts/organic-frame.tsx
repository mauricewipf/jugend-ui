"use client"

import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

import {
  buildDraftFramePaths,
  type ColorToken,
  DRAFT_PALETTES,
  type DraftPalette,
  type DraftStyleId,
  type FrameScale,
  type PaletteId,
} from "./frame-geometry"
import { TEASER_SVG_PATHS, type TeaserPathRole } from "./teaser-paths"

function resolveColorToken(
  token: ColorToken | undefined,
  palette: DraftPalette
): string {
  switch (token) {
    case "ink":
      return palette.stroke
    case "stem":
      return palette.stem
    case "leaf":
      return palette.leaf
    case "petalPrimary":
      return palette.petalPrimary
    case "petalSecondary":
      return palette.petalSecondary
    case "center":
      return palette.center
    case "none":
    default:
      return "none"
  }
}

function useElementSize<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  fallback: { width: number; height: number }
) {
  const [size, setSize] = React.useState(fallback)

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const update = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setSize((prev) =>
          Math.abs(prev.width - rect.width) < 0.5 &&
          Math.abs(prev.height - rect.height) < 0.5
            ? prev
            : { width: rect.width, height: rect.height }
        )
      }
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return size
}

interface FrameOverlayProps {
  styleId: DraftStyleId
  paletteId: PaletteId
  width: number
  height: number
  scale: FrameScale
  hovered?: boolean
  emphasized?: boolean
  forceTopCrest?: boolean
  forceSideFlourish?: boolean
  onMetaChange?: (meta: {
    hasTopCrest: boolean
    hasSideFlourish: boolean
    hasBottomCrest: boolean
  }) => void
}

function FrameSvgOverlay({
  styleId,
  paletteId,
  width,
  height,
  scale,
  hovered = false,
  emphasized = false,
  forceTopCrest,
  forceSideFlourish,
  onMetaChange,
}: FrameOverlayProps) {
  const palette = DRAFT_PALETTES[paletteId]
  const paths = React.useMemo(
    () =>
      buildDraftFramePaths(styleId, {
        width,
        height,
        scale,
        forceTopCrest,
        forceSideFlourish,
      }),
    [styleId, width, height, scale, forceTopCrest, forceSideFlourish]
  )

  React.useEffect(() => {
    onMetaChange?.({
      hasTopCrest: paths.hasTopCrest,
      hasSideFlourish: paths.hasSideFlourish,
      hasBottomCrest: paths.hasBottomCrest,
    })
  }, [
    paths.hasTopCrest,
    paths.hasSideFlourish,
    paths.hasBottomCrest,
    onMetaChange,
  ])

  const rawId = React.useId()
  const fadeGradientId = `frame-fade-${rawId.replace(/:/g, "")}`

  const isDarkPoster = Boolean(palette.isDark)

  const fillColor = emphasized
    ? hovered
      ? isDarkPoster
        ? `${palette.stroke}38`
        : palette.pillBg
      : isDarkPoster
        ? `${palette.stroke}24`
        : palette.pillBg
    : hovered
      ? palette.surfaceHover
      : palette.surface

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      {paths.fadeDirection && (
        <defs>
          <linearGradient
            id={fadeGradientId}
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
        fill={paths.fadeDirection ? `url(#${fadeGradientId})` : fillColor}
        className="transition-[fill] duration-200"
      />
      {paths.accentFills.map((d, i) => (
        <path
          key={`af-${i}`}
          d={d}
          fill={palette.accentFill}
          fillOpacity={isDarkPoster ? 0.24 : 0.45}
          stroke={palette.stroke}
          strokeWidth={Math.max(0.8, paths.accentStrokeWidth * 0.72)}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {paths.accentStrokes.map((d, i) => (
        <path
          key={`as-${i}`}
          d={d}
          fill="none"
          stroke={palette.strokeAccent}
          strokeWidth={paths.accentStrokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {paths.primaryStrokes.map((d, i) => (
        <path
          key={`ps-${i}`}
          d={d}
          fill="none"
          stroke={palette.stroke}
          strokeWidth={paths.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {paths.solidFills?.map((d, i) => (
        <path
          key={`sf-${i}`}
          d={d}
          fill={palette.stroke}
          stroke="none"
        />
      ))}
      {paths.colorLayers?.map((layer, i) => (
        <path
          key={`cl-${i}`}
          d={layer.d}
          fill={resolveColorToken(layer.fill, palette)}
          fillOpacity={layer.fillOpacity ?? 1}
          stroke={resolveColorToken(layer.stroke, palette)}
          strokeWidth={layer.strokeWidth ?? 1}
          strokeOpacity={layer.strokeOpacity ?? 1}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  )
}

export interface OrganicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  styleId: DraftStyleId
  paletteId: PaletteId
  scale?: "card" | "tile"
  forceTopCrest?: boolean
  forceSideFlourish?: boolean
  onResponsiveMeta?: (meta: {
    hasTopCrest: boolean
    hasSideFlourish: boolean
    hasBottomCrest: boolean
  }) => void
}

export function OrganicCard({
  styleId,
  paletteId,
  scale = "card",
  forceTopCrest,
  forceSideFlourish,
  onResponsiveMeta,
  className,
  style,
  children,
  ...props
}: OrganicCardProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const size = useElementSize(
    ref,
    scale === "card"
      ? { width: 520, height: 260 }
      : { width: 220, height: 120 }
  )
  const palette = DRAFT_PALETTES[paletteId]

  return (
    <div
      ref={ref}
      style={{ color: palette.text, ...style }}
      className={cn(
        "relative isolate min-w-0",
        scale === "card"
          ? "px-8 py-8 sm:px-11 sm:py-10"
          : "px-6 py-5",
        className
      )}
      {...props}
    >
      <FrameSvgOverlay
        styleId={styleId}
        paletteId={paletteId}
        width={size.width}
        height={size.height}
        scale={scale}
        forceTopCrest={forceTopCrest}
        forceSideFlourish={forceSideFlourish}
        onMetaChange={onResponsiveMeta}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export interface OrganicButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  styleId: DraftStyleId
  paletteId: PaletteId
  emphasized?: boolean
  size?: "sm" | "md" | "lg"
}

export function OrganicButton({
  styleId,
  paletteId,
  emphasized = false,
  size = "md",
  className,
  style,
  children,
  ...props
}: OrganicButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const [hovered, setHovered] = React.useState(false)
  const dims = useElementSize(ref, { width: 160, height: 44 })
  const palette = DRAFT_PALETTES[paletteId]

  return (
    <button
      ref={ref}
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ color: palette.text, ...style }}
      className={cn(
        "relative isolate inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium transition-transform duration-150 select-none hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-current/70",
        size === "sm" && "min-h-9 px-5 py-1.5 text-xs",
        size === "md" && "min-h-11 px-7 py-2 text-sm",
        size === "lg" && "min-h-12 px-8 py-2.5 text-sm font-semibold",
        className
      )}
      {...props}
    >
      <FrameSvgOverlay
        styleId={styleId}
        paletteId={paletteId}
        width={dims.width}
        height={dims.height}
        scale="button"
        hovered={hovered}
        emphasized={emphasized}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  )
}

export function OrganicHeading({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h3
      className={cn(
        ambrosia.variable,
        "[font-family:var(--font-ambrosia),serif] tracking-wide",
        className
      )}
    >
      {children}
    </h3>
  )
}

function getTeaserPathStyle(
  role: TeaserPathRole,
  palette: DraftPalette,
  hovered: boolean
): {
  fill: string
  stroke: string
  strokeWidth?: number
  strokeOpacity?: number
} {
  switch (role) {
    case "surface":
      return {
        fill: hovered ? palette.surfaceHover : palette.surface,
        stroke: "none",
      }
    case "frame":
      return {
        fill: palette.stem,
        stroke: palette.stroke,
        strokeWidth: palette.isDark ? 0.45 : 0.36,
      }
    case "leaf":
      return {
        fill: palette.leaf,
        stroke: palette.stroke,
        strokeWidth: 0.28,
      }
    case "petal":
      return {
        fill: palette.petalPrimary,
        stroke: palette.stroke,
        strokeWidth: 0.28,
      }
    case "accent":
      return {
        fill: palette.petalSecondary,
        stroke: palette.stroke,
        strokeWidth: 0.28,
      }
    case "secondary":
      return {
        fill: palette.stem,
        stroke: palette.stroke,
        strokeWidth: 0.28,
      }
    case "butterfly":
      return {
        fill: palette.center,
        stroke: palette.stroke,
        strokeWidth: 0.32,
      }
    case "butterflyVein":
      return {
        fill: "none",
        stroke: palette.stroke,
        strokeWidth: 0.2,
        strokeOpacity: palette.isDark ? 0.72 : 0.65,
      }
    case "vein":
      return {
        fill: "none",
        stroke: palette.stroke,
        strokeWidth: 0.18,
        strokeOpacity: palette.isDark ? 0.68 : 0.6,
      }
  }
}

export interface OrganicTeaserCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  paletteId: PaletteId
}

export function OrganicTeaserCard({
  paletteId,
  className,
  style,
  children,
  ...props
}: OrganicTeaserCardProps) {
  const [hovered, setHovered] = React.useState(false)
  const palette = DRAFT_PALETTES[paletteId]

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ color: palette.text, ...style }}
      className={cn(
        "relative isolate aspect-[150/218] overflow-visible transition-transform duration-200 hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 150 218"
        className="pointer-events-none absolute inset-0 h-full w-full"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {TEASER_SVG_PATHS.map(([role, d], i) => {
          const s = getTeaserPathStyle(role, palette, hovered)
          return (
            <path
              key={i}
              d={d}
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth={s.strokeWidth}
              strokeOpacity={s.strokeOpacity}
              className={
                role === "surface" ? "transition-[fill] duration-200" : undefined
              }
            />
          )
        })}
      </svg>
      <div className="relative z-10 flex h-full w-full flex-col justify-center pl-[14%] pr-[34%]">
        {children}
      </div>
    </div>
  )
}
