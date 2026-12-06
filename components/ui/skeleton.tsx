"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import type { JugendFrameStyle } from "@/lib/jugend-frame/types"
import { cn } from "@/lib/utils"

export type SkeletonPattern = "waves" | "scallops" | "diamonds" | "none"

const patternedSkeletonBase =
  "relative overflow-hidden rounded-md bg-[var(--jugend-pill-bg)] animate-pulse motion-reduce:animate-none"

const skeletonVariants = cva("shrink-0", {
  variants: {
    variant: {
      jugend: patternedSkeletonBase,
      whiplash: patternedSkeletonBase,
      canopy: patternedSkeletonBase,
      iris: patternedSkeletonBase,
      dragonfly: patternedSkeletonBase,
      default: "animate-pulse motion-reduce:animate-none rounded-md bg-muted",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

const DEFAULT_PATTERN_BY_STYLE: Record<
  JugendFrameStyle,
  Exclude<SkeletonPattern, "none">
> = {
  jugend: "waves",
  whiplash: "waves",
  canopy: "scallops",
  iris: "scallops",
  dragonfly: "diamonds",
}

function SkeletonPatternFill({
  pattern,
}: {
  pattern: Exclude<SkeletonPattern, "none">
}) {
  const patternId = React.useId()

  return (
    <svg
      aria-hidden="true"
      data-jugend-svg=""
      className="pointer-events-none block size-full"
    >
      <defs>
        {pattern === "waves" && (
          <pattern
            id={patternId}
            width="48"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 8 C 12 2.5, 12 2.5, 24 8 C 36 13.5, 36 13.5, 48 8"
              fill="none"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.34"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M 0 10.5 C 12 5.5, 12 5.5, 24 10.5 C 36 15, 36 15, 48 10.5"
              fill="none"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.18"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </pattern>
        )}

        {pattern === "scallops" && (
          <pattern
            id={patternId}
            width="28"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            {/* Row A: centered arch */}
            <path
              d="M 0 10 A 14 10 0 0 1 28 10"
              fill="none"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.32"
              strokeWidth="1.05"
            />
            <path
              d="M 4.5 10 A 9.5 6.5 0 0 1 23.5 10"
              fill="none"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.18"
              strokeWidth="0.8"
            />
            <line
              x1="14"
              y1="10"
              x2="14"
              y2="4"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
            {/* Row B: half-shifted arches */}
            <path
              d="M 0 10 A 14 10 0 0 1 14 20 M 14 20 A 14 10 0 0 1 28 10"
              fill="none"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.32"
              strokeWidth="1.05"
            />
            <path
              d="M 0 13.5 A 9.5 6.5 0 0 1 9.5 20 M 18.5 20 A 9.5 6.5 0 0 1 28 13.5"
              fill="none"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.18"
              strokeWidth="0.8"
            />
            <line
              x1="0"
              y1="20"
              x2="0"
              y2="14"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
            <line
              x1="28"
              y1="20"
              x2="28"
              y2="14"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
          </pattern>
        )}

        {pattern === "diamonds" && (
          <pattern
            id={patternId}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 12 0 L 24 12 L 12 24 L 0 12 Z"
              fill="none"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <path
              d="M 12 4.5 L 19.5 12 L 12 19.5 L 4.5 12 Z"
              fill="none"
              stroke="var(--jugend-stem)"
              strokeOpacity="0.16"
              strokeWidth="0.75"
            />
            <circle
              cx="12"
              cy="12"
              r="1.35"
              fill="var(--jugend-petal-primary)"
              fillOpacity="0.4"
            />
            <circle
              cx="0"
              cy="0"
              r="1.35"
              fill="var(--jugend-petal-primary)"
              fillOpacity="0.4"
            />
            <circle
              cx="24"
              cy="0"
              r="1.35"
              fill="var(--jugend-petal-primary)"
              fillOpacity="0.4"
            />
            <circle
              cx="0"
              cy="24"
              r="1.35"
              fill="var(--jugend-petal-primary)"
              fillOpacity="0.4"
            />
            <circle
              cx="24"
              cy="24"
              r="1.35"
              fill="var(--jugend-petal-primary)"
              fillOpacity="0.4"
            />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

function Skeleton({
  className,
  variant = "jugend",
  pattern,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof skeletonVariants> & {
    pattern?: SkeletonPattern
  }) {
  const resolved = (variant ?? "jugend") as JugendFrameStyle | "default"
  const isOrganic = resolved !== "default"
  const resolvedPattern: SkeletonPattern = isOrganic
    ? (pattern ?? DEFAULT_PATTERN_BY_STYLE[resolved])
    : "none"

  return (
    <div
      data-slot="skeleton"
      data-variant={resolved}
      data-pattern={isOrganic ? resolvedPattern : undefined}
      className={cn(skeletonVariants({ variant: resolved }), className)}
      {...props}
    >
      {isOrganic && resolvedPattern !== "none" && (
        <SkeletonPatternFill pattern={resolvedPattern} />
      )}
    </div>
  )
}

export { Skeleton, skeletonVariants }
