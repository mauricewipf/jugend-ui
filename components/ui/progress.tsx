"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Progress as ProgressPrimitive } from "radix-ui"
import * as React from "react"

import { cn } from "@/lib/utils"

import { JugendFrameOverlay, useElementSize } from "./jugend-frame"

const progressVariants = cva("relative w-full", {
  variants: {
    variant: {
      jugend: "isolate h-6 w-full overflow-visible rounded-none bg-transparent",
      iris: "isolate h-10 w-full overflow-visible rounded-none bg-transparent",
      default: "bg-primary/20 h-2 overflow-hidden rounded-full",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

const f = (n: number) => Number(n.toFixed(2))

function leafShape(
  lx: number,
  ly: number,
  dx: number,
  dy: number,
  sz: number
): string {
  return `M ${f(lx)} ${f(ly)} C ${f(lx + dx * sz * 0.4 - dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 + dx * sz * 0.35)}, ${f(lx + dx * sz * 0.9 - dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 + dx * sz * 0.25)}, ${f(lx + dx * sz * 1.25)} ${f(ly + dy * sz * 1.25)} C ${f(lx + dx * sz * 0.9 + dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 - dx * sz * 0.25)}, ${f(lx + dx * sz * 0.4 + dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 - dx * sz * 0.35)}, ${f(lx)} ${f(ly)} Z`
}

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

function IrisProgressOverlay({
  value,
  containerRef,
}: {
  value: number
  containerRef: React.RefObject<HTMLDivElement | null>
}) {
  const { width, height, measured } = useElementSize(containerRef, {
    width: 360,
    height: 40,
  })

  const safeW = Math.max(80, width)
  const safeH = Math.max(32, height)
  const x0 = 12
  const x1 = Math.max(x0 + 24, safeW - 4)
  const y0 = 12
  const y1 = safeH - 12
  const barW = x1 - x0

  const barH = y1 - y0
  const rightRadius = Math.min(6, barH * 0.4)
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
    leafShape(x0, y1, 0, -1, leftBloomCenterSz),
    leafShape(x0 - 0.5, y1, -0.48, -0.88, leftBloomSideSz),
    leafShape(x0 + 0.5, y1, 0.48, -0.88, leftBloomSideSz),
  ]

  return (
    <svg
      aria-hidden="true"
      data-jugend-svg=""
      viewBox={`0 0 ${safeW} ${safeH}`}
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-0 z-20 size-full overflow-visible transition-opacity duration-150 motion-reduce:transition-none",
        measured ? "opacity-100" : "opacity-0"
      )}
    >
      {/* Clean botanical frame with softly rounded right end */}
      <path
        d={frameD}
        fill="none"
        stroke="var(--jugend-ink)"
        strokeWidth={1.35}
        strokeLinejoin="round"
      />

      {/* Left upright 3-petal iris bloom (100% opaque via surface underlay) */}
      {leftBloomPetals.map((d, i) => (
        <React.Fragment key={`left-bloom-${i}`}>
          <path d={d} fill="var(--jugend-surface)" />
          <path
            d={d}
            fill="var(--jugend-accent-fill)"
            stroke="var(--jugend-ink)"
            strokeWidth={0.95}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </React.Fragment>
      ))}

      {/* Progressive staggered side buds along the filled portion */}
      {IRIS_PROGRESS_BUDS.map((spec, i) => {
        const ax = x0 + barW * spec.t
        const ay = spec.side < 0 ? y0 : y1
        const bx = ax + spec.twigX
        const by = ay + spec.side * spec.twigY
        const filledX = x0 + barW * (value / 100)
        const tipX = bx + spec.dx * spec.budSz * 1.25
        const visible = filledX >= Math.min(x1, tipX + 4)
        const twigD = `M ${f(ax)} ${f(ay)} C ${f(ax + spec.twigX * 0.55)} ${f(ay)}, ${f(ax + spec.twigX * 0.85)} ${f(ay + spec.side * spec.twigY * 0.45)}, ${f(bx)} ${f(by)}`
        const budD = leafShape(bx, by, spec.dx, spec.dy, spec.budSz)

        return (
          <g
            key={`bud-${i}`}
            className={cn(
              "transition-opacity duration-300 motion-reduce:transition-none",
              visible ? "opacity-100" : "opacity-0"
            )}
          >
            <path
              d={twigD}
              fill="none"
              stroke="var(--jugend-ink)"
              strokeWidth={1.15}
              strokeLinecap="round"
            />
            <path
              d={budD}
              fill="var(--jugend-accent-fill)"
              stroke="var(--jugend-ink)"
              strokeWidth={0.9}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )
      })}
    </svg>
  )
}

function Progress({
  className,
  value = 0,
  variant = "jugend",
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressVariants>) {
  const resolved = variant ?? "jugend"
  const clamped = Math.max(0, Math.min(100, value ?? 0))
  const irisRef = React.useRef<HTMLDivElement | null>(null)

  if (resolved === "default") {
    return (
      <ProgressPrimitive.Root
        data-slot="progress"
        data-variant="default"
        value={clamped}
        className={cn(progressVariants({ variant: "default" }), className)}
        {...props}
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="bg-primary h-full w-full flex-1 transition-all"
          style={{ transform: `translateX(-${100 - clamped}%)` }}
        />
      </ProgressPrimitive.Root>
    )
  }

  if (resolved === "iris") {
    return (
      <ProgressPrimitive.Root
        ref={irisRef}
        data-slot="progress"
        data-variant="iris"
        value={clamped}
        className={cn(progressVariants({ variant: "iris" }), className)}
        {...props}
      >
        <div className="absolute inset-y-[12px] left-[12px] right-[4px] z-10 overflow-hidden rounded-r-[6px] bg-[var(--jugend-pill-bg)]/60">
          <ProgressPrimitive.Indicator
            data-slot="progress-indicator"
            className="relative h-full transition-[width] duration-300 motion-reduce:transition-none"
            style={{
              width: `${clamped}%`,
              background:
                "linear-gradient(90deg, var(--jugend-stem), var(--jugend-petal-primary))",
            }}
          />
        </div>
        <IrisProgressOverlay value={clamped} containerRef={irisRef} />
      </ProgressPrimitive.Root>
    )
  }

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-variant="jugend"
      value={clamped}
      className={cn(progressVariants({ variant: "jugend" }), className)}
      {...props}
    >
      <JugendFrameOverlay frameStyle="jugend" scale="badge" splitLayers />
      <div className="absolute inset-[4px] z-10 overflow-hidden bg-[var(--jugend-pill-bg)]/60">
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="relative h-full transition-[width] duration-300 motion-reduce:transition-none"
          style={{
            width: `${clamped}%`,
            background:
              "linear-gradient(90deg, var(--jugend-stem), var(--jugend-petal-primary))",
          }}
        />
      </div>
    </ProgressPrimitive.Root>
  )
}

export { Progress, progressVariants }
