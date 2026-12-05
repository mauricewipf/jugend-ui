import * as React from "react"

import {
  TEASER_SVG_PATHS,
  type TeaserPathRole,
} from "@/lib/jugend-frame/teaser-paths"
import { cn } from "@/lib/utils"

interface TeaserPathStyle {
  fill: string
  stroke: string
  strokeWidth?: number
  strokeOpacity?: number
}

function getTeaserPathStyle(role: TeaserPathRole): TeaserPathStyle {
  switch (role) {
    case "surface":
      return {
        fill: "var(--jugend-surface)",
        stroke: "none",
      }
    case "frame":
      return {
        fill: "var(--jugend-stem)",
        stroke: "var(--jugend-ink)",
        strokeWidth: 0.4,
      }
    case "leaf":
      return {
        fill: "var(--jugend-leaf)",
        stroke: "var(--jugend-ink)",
        strokeWidth: 0.28,
      }
    case "petal":
      return {
        fill: "var(--jugend-petal-primary)",
        stroke: "var(--jugend-ink)",
        strokeWidth: 0.28,
      }
    case "accent":
      return {
        fill: "var(--jugend-petal-secondary)",
        stroke: "var(--jugend-ink)",
        strokeWidth: 0.28,
      }
    case "secondary":
      return {
        fill: "var(--jugend-stem)",
        stroke: "var(--jugend-ink)",
        strokeWidth: 0.28,
      }
    case "butterfly":
      return {
        fill: "var(--jugend-center)",
        stroke: "var(--jugend-ink)",
        strokeWidth: 0.32,
      }
    case "butterflyVein":
      return {
        fill: "none",
        stroke: "var(--jugend-ink)",
        strokeWidth: 0.2,
        strokeOpacity: 0.68,
      }
    case "vein":
      return {
        fill: "none",
        stroke: "var(--jugend-ink)",
        strokeWidth: 0.18,
        strokeOpacity: 0.62,
      }
  }
}

export function JugendTeaserGraphic({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      data-jugend-svg=""
      viewBox="0 0 150 218"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 size-full",
        className
      )}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {TEASER_SVG_PATHS.map(([role, d], i) => {
        const s = getTeaserPathStyle(role)
        return (
          <path
            key={i}
            d={d}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.strokeWidth}
            strokeOpacity={s.strokeOpacity}
            className={
              role === "surface"
                ? "transition-[fill] duration-200 group-hover/card:fill-[var(--jugend-surface-hover)] motion-reduce:transition-none"
                : undefined
            }
          />
        )
      })}
    </svg>
  )
}
