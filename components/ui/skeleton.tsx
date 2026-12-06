"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import type { JugendFrameStyle } from "@/lib/jugend-frame/types"
import { cn } from "@/lib/utils"

export type SkeletonPattern = "damask" | "waves" | "scallops" | "diamonds" | "none"
export type SkeletonAnimation = "shimmer" | "breathe" | "pulse" | "none"

const patternedSkeletonBase =
  "relative overflow-hidden rounded-md bg-[var(--jugend-pill-bg)]"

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
  jugend: "damask",
  whiplash: "waves",
  canopy: "scallops",
  iris: "scallops",
  dragonfly: "diamonds",
}

function DamaskMedallion({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Central vertical stem */}
      <path
        d="M 0 -13 L 0 26"
        fill="none"
        stroke="var(--jugend-stem)"
        strokeOpacity="0.36"
        strokeWidth="1.45"
        strokeLinecap="round"
      />

      {/* Symmetrical left & right lyre stems, lower scrolls, framing tendrils & buds */}
      {[-1, 1].map((s) => (
        <g key={s}>
          {/* Paired inner trunk curving into lower J-scroll */}
          <path
            d={`M ${s * 2.2} -11 C ${s * 2.4} 2, ${s * 2.4} 16, ${s * 5.2} 22 C ${s * 7.6} 26.5, ${s * 12} 25, ${s * 11.2} 21`}
            fill="none"
            stroke="var(--jugend-stem)"
            strokeOpacity="0.34"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {/* Outer sweeping lyre vine framing the medallion */}
          <path
            d={`M ${s * 3.5} 18 C ${s * 12} 13, ${s * 18.5} 4, ${s * 17} -6 C ${s * 16} -12.5, ${s * 12.5} -15, ${s * 10} -13`}
            fill="none"
            stroke="var(--jugend-stem)"
            strokeOpacity="0.3"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Secondary slender inner tendril */}
          <path
            d={`M ${s * 3.2} 12 C ${s * 9.5} 8, ${s * 13} 1, ${s * 11.2} -6.5`}
            fill="none"
            stroke="var(--jugend-stem)"
            strokeOpacity="0.26"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          {/* Flanking teardrop leaf-bud */}
          <path
            d={`M ${s * 11.2} -6.5 C ${s * 8.2} -8.5, ${s * 8} -13.2, ${s * 10.8} -15.6 C ${s * 13.8} -13.2, ${s * 14.2} -8.5, ${s * 11.2} -6.5 Z`}
            fill="var(--jugend-stem)"
            fillOpacity="0.26"
            stroke="var(--jugend-ink)"
            strokeOpacity="0.2"
            strokeWidth="0.6"
          />
          {/* Lower cluster side bud */}
          <path
            d={`M ${s * 2} 10 C ${s * 5.2} 7.5, ${s * 6.5} 4.5, ${s * 6.2} 2`}
            fill="none"
            stroke="var(--jugend-stem)"
            strokeOpacity="0.3"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d={`M ${s * 6.2} 2 C ${s * 4.2} 0.8, ${s * 4.2} -2.2, ${s * 6.2} -3.6 C ${s * 8.2} -2.2, ${s * 8.2} 0.8, ${s * 6.2} 2 Z`}
            fill="var(--jugend-stem)"
            fillOpacity="0.24"
            stroke="var(--jugend-ink)"
            strokeOpacity="0.18"
            strokeWidth="0.55"
          />
          {/* Outer crown fan petals (far & mid) */}
          <path
            d={`M ${s * 1.4} -14 C ${s * 6.5} -14.2, ${s * 11} -16.8, ${s * 12.2} -21.2 C ${s * 8.5} -22.2, ${s * 4.2} -19.2, ${s * 1.4} -14 Z`}
            fill="var(--jugend-stem)"
            fillOpacity="0.24"
            stroke="var(--jugend-ink)"
            strokeOpacity="0.22"
            strokeWidth="0.65"
          />
          <path
            d={`M ${s * 0.8} -14.2 C ${s * 4.6} -17.5, ${s * 7.8} -22.5, ${s * 7.2} -27.2 C ${s * 3.8} -26.2, ${s * 1.6} -20.8, ${s * 0.8} -14.2 Z`}
            fill="var(--jugend-stem)"
            fillOpacity="0.28"
            stroke="var(--jugend-ink)"
            strokeOpacity="0.22"
            strokeWidth="0.65"
          />
        </g>
      ))}

      {/* Central tall crown petal */}
      <path
        d="M 0 -14.2 C -3 -19.5, -2.8 -26.2, 0 -30.5 C 2.8 -26.2, 3 -19.5, 0 -14.2 Z"
        fill="var(--jugend-stem)"
        fillOpacity="0.32"
        stroke="var(--jugend-ink)"
        strokeOpacity="0.24"
        strokeWidth="0.65"
      />
      {/* Central core bud */}
      <path
        d="M 0 5.5 C -2.6 3.5, -2.5 -0.8, 0 -3.2 C 2.5 -0.8, 2.6 3.5, 0 5.5 Z"
        fill="var(--jugend-petal-primary)"
        fillOpacity="0.24"
        stroke="var(--jugend-ink)"
        strokeOpacity="0.2"
        strokeWidth="0.6"
      />
      {/* Calyx accent dot */}
      <circle
        cx="0"
        cy="-13.8"
        r="1.5"
        fill="var(--jugend-petal-primary)"
        fillOpacity="0.34"
      />
    </g>
  )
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
        {pattern === "damask" && (
          <pattern
            id={patternId}
            width="64"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <DamaskMedallion x={32} y={40} />
            <DamaskMedallion x={0} y={0} />
            <DamaskMedallion x={64} y={0} />
            <DamaskMedallion x={0} y={80} />
            <DamaskMedallion x={64} y={80} />
          </pattern>
        )}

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
  animation,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof skeletonVariants> & {
    pattern?: SkeletonPattern
    animation?: SkeletonAnimation
  }) {
  const resolved = (variant ?? "jugend") as JugendFrameStyle | "default"
  const isOrganic = resolved !== "default"
  const resolvedPattern: SkeletonPattern = isOrganic
    ? (pattern ?? DEFAULT_PATTERN_BY_STYLE[resolved])
    : "none"
  const resolvedAnimation: SkeletonAnimation = isOrganic
    ? (animation ?? (resolved === "jugend" ? "shimmer" : "breathe"))
    : (animation ?? "pulse")

  const animationClass =
    resolvedAnimation === "breathe"
      ? "animate-[jugend-breathe_2.4s_ease-in-out_infinite] motion-reduce:animate-none"
      : resolvedAnimation === "pulse" && isOrganic
        ? "animate-pulse motion-reduce:animate-none"
        : resolvedAnimation === "none"
          ? "animate-none"
          : undefined

  return (
    <div
      data-slot="skeleton"
      data-variant={resolved}
      data-pattern={isOrganic ? resolvedPattern : undefined}
      data-animation={resolvedAnimation}
      className={cn(
        skeletonVariants({ variant: resolved }),
        animationClass,
        className
      )}
      {...props}
    >
      {isOrganic && resolvedPattern !== "none" && (
        <SkeletonPatternFill pattern={resolvedPattern} />
      )}
      {isOrganic && resolvedAnimation === "shimmer" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1/2 bg-[linear-gradient(45deg,transparent_28%,color-mix(in_oklab,var(--jugend-surface)_62%,transparent)_50%,transparent_72%)] animate-[jugend-shimmer_2.8s_ease-in-out_infinite] motion-reduce:hidden"
        />
      )}
    </div>
  )
}

export { Skeleton, skeletonVariants }
