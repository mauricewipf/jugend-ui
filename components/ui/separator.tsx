"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Separator as SeparatorPrimitive } from "radix-ui"
import * as React from "react"

import { cn } from "@/lib/utils"

import { useElementSize } from "./jugend-frame"

const organicRuleBase =
  "flex items-center gap-2 bg-transparent text-[var(--jugend-stem)] data-horizontal:h-5 data-vertical:flex-col data-vertical:w-5 data-vertical:h-full"

const fleuronRuleBase =
  "flex items-center gap-3 bg-transparent text-[var(--jugend-stem)] data-horizontal:h-6 data-vertical:flex-col data-vertical:w-6 data-vertical:h-full"

const irisRuleBase =
  "relative bg-transparent text-[var(--jugend-stem)] data-horizontal:h-10 data-vertical:w-10 data-vertical:h-full"

const dragonflyRuleBase =
  "flex items-center gap-0 bg-transparent text-[var(--jugend-stem)] data-horizontal:h-11 data-vertical:flex-col data-vertical:w-11 data-vertical:h-full"

const separatorVariants = cva(
  "shrink-0 data-horizontal:w-full data-vertical:self-stretch",
  {
    variants: {
      variant: {
        jugend: organicRuleBase,
        canopy: fleuronRuleBase,
        iris: irisRuleBase,
        dragonfly: dragonflyRuleBase,
        default: "bg-border data-horizontal:h-px data-vertical:w-px",
      },
    },
    defaultVariants: {
      variant: "jugend",
    },
  }
)

function FinialBud({ vertical }: { vertical: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 14"
      className={cn("h-3.5 w-9 shrink-0", vertical && "rotate-90")}
      fill="none"
    >
      <path
        d="M1 7 C6 7, 10 3, 18 7 C26 11, 30 7, 35 7"
        stroke="var(--jugend-ink)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M12 7 C14.5 3.5, 21.5 3.5, 24 7 C21.5 10.5, 14.5 10.5, 12 7 Z"
        fill="var(--jugend-accent-fill)"
        stroke="var(--jugend-ink)"
        strokeWidth="1.0"
      />
      <circle cx="18" cy="7" r="1.8" fill="var(--jugend-center)" />
    </svg>
  )
}

function FleuronMedallion({ vertical }: { vertical: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 20"
      className={cn("h-5 w-16 shrink-0", vertical && "rotate-90")}
      fill="none"
    >
      <path
        d="M2 10 C10 10 14 4 21 5 C25 5.6 27 8 32 10 C27 12 25 14.4 21 15 C14 16 10 10 2 10 Z"
        fill="var(--jugend-stem)"
        stroke="var(--jugend-ink)"
        strokeWidth="0.9"
      />
      <path
        d="M62 10 C54 10 50 4 43 5 C39 5.6 37 8 32 10 C37 12 39 14.4 43 15 C50 16 54 10 62 10 Z"
        fill="var(--jugend-stem)"
        stroke="var(--jugend-ink)"
        strokeWidth="0.9"
      />
      <polygon
        points="32,3 38,10 32,17 26,10"
        fill="var(--jugend-petal-primary)"
        stroke="var(--jugend-ink)"
        strokeWidth="0.95"
      />
      <circle
        cx="32"
        cy="10"
        r="2.2"
        fill="var(--jugend-center)"
        stroke="var(--jugend-ink)"
        strokeWidth="0.75"
      />
    </svg>
  )
}

function DragonflyMedallion({ vertical }: { vertical: boolean }) {
  const cx = 46
  const dy = 19

  return (
    <span className="relative flex size-full items-center justify-center">
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute",
          vertical
            ? "inset-y-0 left-1/2 w-[1.75px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--jugend-ink)] to-transparent"
            : "inset-x-0 top-1/2 h-[1.75px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--jugend-ink)] to-transparent"
        )}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 92 44"
        className={cn(
          "relative z-10 h-11 w-[92px] shrink-0",
          vertical && "h-[92px] w-11 rotate-90"
        )}
        fill="none"
      >
        {[-1, 1].map((side) => (
          <g key={side}>
            {/* Upper wing */}
            <path
              d={`M ${cx + side * 3} ${dy - 1} C ${cx + side * 14} ${dy - 11}, ${cx + side * 34} ${dy - 12}, ${cx + side * 38} ${dy - 4.5} C ${cx + side * 40} ${dy + 1.5}, ${cx + side * 22} ${dy + 4}, ${cx + side * 3.5} ${dy + 2.5} Z`}
              fill="var(--jugend-stem)"
              fillOpacity="0.4"
              stroke="var(--jugend-ink)"
              strokeWidth="1.15"
            />
            {/* Upper wing vein */}
            <path
              d={`M ${cx + side * 4} ${dy + 0.5} C ${cx + side * 16} ${dy - 5}, ${cx + side * 28} ${dy - 6.5}, ${cx + side * 35} ${dy - 4}`}
              stroke="var(--jugend-ink)"
              strokeWidth="0.65"
              strokeOpacity="0.6"
            />
            {/* Lower wing */}
            <path
              d={`M ${cx + side * 3} ${dy + 2.5} C ${cx + side * 14} ${dy + 3}, ${cx + side * 28} ${dy + 4.5}, ${cx + side * 27} ${dy + 9.5} C ${cx + side * 26} ${dy + 13.5}, ${cx + side * 12} ${dy + 10}, ${cx + side * 2.5} ${dy + 6} Z`}
              fill="var(--jugend-petal-secondary)"
              fillOpacity="0.42"
              stroke="var(--jugend-ink)"
              strokeWidth="1.0"
            />
            {/* Lower wing vein */}
            <path
              d={`M ${cx + side * 4} ${dy + 4} Q ${cx + side * 16} ${dy + 7} ${cx + side * 24} ${dy + 8.5}`}
              stroke="var(--jugend-ink)"
              strokeWidth="0.55"
              strokeOpacity="0.55"
            />
            {/* Antenna */}
            <path
              d={`M ${cx + side * 2} ${dy - 7} C ${cx + side * 5} ${dy - 14}, ${cx + side * 13} ${dy - 16}, ${cx + side * 16} ${dy - 12} C ${cx + side * 17.5} ${dy - 10}, ${cx + side * 14.5} ${dy - 8.5}, ${cx + side * 13.5} ${dy - 10.5}`}
              stroke="var(--jugend-ink)"
              strokeWidth="0.95"
            />
          </g>
        ))}
        {/* Tail */}
        <path
          d={`M ${cx - 2.4} ${dy + 6} C ${cx - 2.1} ${dy + 13}, ${cx - 1.1} ${dy + 19}, ${cx} ${dy + 23.5} C ${cx + 1.1} ${dy + 19}, ${cx + 2.1} ${dy + 13}, ${cx + 2.4} ${dy + 6} Z`}
          fill="var(--jugend-stem)"
          fillOpacity="0.85"
          stroke="var(--jugend-ink)"
          strokeWidth="1.0"
        />
        {/* Tail segments */}
        <path
          d={`M ${cx - 1.9} ${dy + 11} L ${cx + 1.9} ${dy + 11} M ${cx - 1.5} ${dy + 15.5} L ${cx + 1.5} ${dy + 15.5} M ${cx - 1.0} ${dy + 19.5} L ${cx + 1.0} ${dy + 19.5}`}
          stroke="var(--jugend-ink)"
          strokeWidth="0.7"
          strokeOpacity="0.7"
        />
        {/* Thorax */}
        <path
          d={`M ${cx} ${dy - 4.5} C ${cx + 4.4} ${dy - 4.5}, ${cx + 4.2} ${dy + 6.5}, ${cx} ${dy + 7} C ${cx - 4.2} ${dy + 6.5}, ${cx - 4.4} ${dy - 4.5}, ${cx} ${dy - 4.5} Z`}
          fill="var(--jugend-petal-primary)"
          fillOpacity="0.88"
          stroke="var(--jugend-ink)"
          strokeWidth="1.15"
        />
        {/* Thorax jewel highlight */}
        <path
          d={`M ${cx} ${dy - 2.2} C ${cx + 1.8} ${dy - 2.2}, ${cx + 1.8} ${dy + 3.2}, ${cx} ${dy + 3.4} C ${cx - 1.8} ${dy + 3.2}, ${cx - 1.8} ${dy - 2.2}, ${cx} ${dy - 2.2} Z`}
          fill="var(--jugend-center)"
          fillOpacity="0.75"
        />
        {/* Head */}
        <path
          d={`M ${cx - 2.8} ${dy - 6.2} a 2.8 2.4 0 1 0 5.6 0 a 2.8 2.4 0 1 0 -5.6 0`}
          fill="var(--jugend-center)"
          stroke="var(--jugend-ink)"
          strokeWidth="1.0"
        />
      </svg>
    </span>
  )
}

function irisLeaf(
  lx: number,
  ly: number,
  dx: number,
  dy: number,
  sz: number
): string {
  const f = (n: number) => n.toFixed(2)
  return `M ${f(lx)} ${f(ly)} C ${f(lx + dx * sz * 0.4 - dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 + dx * sz * 0.35)}, ${f(lx + dx * sz * 0.9 - dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 + dx * sz * 0.25)}, ${f(lx + dx * sz * 1.25)} ${f(ly + dy * sz * 1.25)} C ${f(lx + dx * sz * 0.9 + dy * sz * 0.25)} ${f(ly + dy * sz * 0.9 - dx * sz * 0.25)}, ${f(lx + dx * sz * 0.4 + dy * sz * 0.35)} ${f(ly + dy * sz * 0.4 - dx * sz * 0.35)}, ${f(lx)} ${f(ly)} Z`
}

function IrisStalkRule({ vertical }: { vertical: boolean }) {
  const hostRef = React.useRef<HTMLSpanElement>(null)
  const { width, height, measured } = useElementSize(
    hostRef,
    vertical ? { width: 40, height: 260 } : { width: 640, height: 40 }
  )

  const w = Math.max(80, vertical ? 40 : width)
  const h = Math.max(40, vertical ? height : 40)
  const f = (n: number) => n.toFixed(2)

  const strokes: string[] = []
  const fills: string[] = []
  const centerPetals: Array<{ d: string; fill: string; fillOpacity: number }> =
    []

  if (!vertical) {
    const cy = h * 0.58
    const cx = w / 2
    const endPad = 18
    const x0 = endPad
    const x1 = w - endPad
    const halfLen = Math.max(20, cx - endPad)

    // Main horizontal stalk
    strokes.push(`M ${f(x0)} ${f(cy)} L ${f(x1)} ${f(cy)}`)

    // Center 5-petal Jugend fan-palmette (no blue tendrils)
    const fanSpecs: Array<[number, number, number, number, string, number]> = [
      [-4.5, -0.88, -0.47, 10.5, "var(--jugend-petal-primary)", 0.52],
      [4.5, 0.88, -0.47, 10.5, "var(--jugend-petal-primary)", 0.52],
      [-2, -0.52, -0.85, 12, "var(--jugend-petal-secondary)", 0.72],
      [2, 0.52, -0.85, 12, "var(--jugend-petal-secondary)", 0.72],
      [0, 0, -1, 13.5, "var(--jugend-petal-secondary)", 0.72],
    ]
    for (const [ox, dx, dy, sz, fill, fillOpacity] of fanSpecs) {
      centerPetals.push({
        d: irisLeaf(cx + ox, cy - 0.5, dx, dy, sz),
        fill,
        fillOpacity,
      })
    }

    // Left & right 3-petal iris blooms pointing outward
    const bSz = 11.5
    for (const dir of [-1, 1] as const) {
      const bx = dir === -1 ? x0 : x1
      fills.push(
        irisLeaf(bx - dir * 1.5, cy, dir, 0, bSz * 1.15),
        irisLeaf(bx - dir * 2, cy - 1, dir * 0.82, -0.58, bSz),
        irisLeaf(bx - dir * 2, cy + 1, dir * 0.82, 0.58, bSz)
      )
    }

    // Staggered side buds growing outward from center toward both ends
    const budCount = Math.min(4, Math.max(1, Math.floor((halfLen - 34) / 85)))
    const budPattern: Array<{ twigL: number; twigOff: number; sz: number }> = [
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
        fills.push(irisLeaf(bx, by, dirX * 0.74, sideY * 0.66, spec.sz))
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

    // Center 5-petal Jugend fan-palmette rotated 90° left
    const fanSpecs: Array<[number, number, number, number, string, number]> = [
      [-5, -0.35, -0.92, 11, "var(--jugend-petal-primary)", 0.52],
      [5, -0.35, 0.92, 11, "var(--jugend-petal-primary)", 0.52],
      [-2, -0.85, -0.55, 12, "var(--jugend-petal-secondary)", 0.72],
      [2, -0.85, 0.55, 12, "var(--jugend-petal-secondary)", 0.72],
      [0, -1, 0, 13.5, "var(--jugend-petal-secondary)", 0.72],
    ]
    for (const [oy, dx, dy, sz, fill, fillOpacity] of fanSpecs) {
      centerPetals.push({
        d: irisLeaf(cx, cy + oy, dx, dy, sz),
        fill,
        fillOpacity,
      })
    }

    const bSz = 11.5
    for (const dir of [-1, 1] as const) {
      const by = dir === -1 ? y0 : y1
      fills.push(
        irisLeaf(cx, by - dir * 1.5, 0, dir, bSz * 1.15),
        irisLeaf(cx - 1, by - dir * 2, -0.58, dir * 0.82, bSz),
        irisLeaf(cx + 1, by - dir * 2, 0.58, dir * 0.82, bSz)
      )
    }

    const budCount = Math.min(4, Math.max(1, Math.floor((halfLen - 34) / 85)))
    const budPattern: Array<{ twigL: number; twigOff: number; sz: number }> = [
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
        fills.push(irisLeaf(bx, by, sideX * 0.66, dirY * 0.74, spec.sz))
      }
    }
  }

  return (
    <span ref={hostRef} aria-hidden="true" className="block size-full">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${f(w)} ${f(h)}`}
        className={cn(
          "size-full overflow-visible transition-opacity duration-150",
          measured ? "opacity-100" : "opacity-0"
        )}
        fill="none"
      >
        {strokes.map((d, i) => (
          <path
            key={`s-${i}`}
            d={d}
            stroke="var(--jugend-ink)"
            strokeWidth={i === 0 ? 1.7 : 1.35}
            strokeLinecap="round"
          />
        ))}
        {fills.map((d, i) => (
          <path
            key={`f-${i}`}
            d={d}
            fill="var(--jugend-accent-fill)"
            stroke="var(--jugend-ink)"
            strokeWidth="1.0"
            strokeLinejoin="round"
          />
        ))}
        {centerPetals.map((petal, i) => (
          <path
            key={`c-${i}`}
            d={petal.d}
            fill={petal.fill}
            fillOpacity={petal.fillOpacity}
            stroke="var(--jugend-ink)"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </span>
  )
}

function Separator({
  className,
  variant = "jugend",
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root> &
  VariantProps<typeof separatorVariants>) {
  const resolved = variant ?? "jugend"
  const isVertical = orientation === "vertical"
  const isFleuron = resolved === "canopy"

  if (resolved === "iris") {
    return (
      <SeparatorPrimitive.Root
        data-slot="separator"
        data-variant={resolved}
        decorative={decorative}
        orientation={orientation}
        className={cn(separatorVariants({ variant: resolved }), className)}
        {...props}
      >
        <IrisStalkRule vertical={isVertical} />
      </SeparatorPrimitive.Root>
    )
  }

  if (resolved === "dragonfly") {
    return (
      <SeparatorPrimitive.Root
        data-slot="separator"
        data-variant={resolved}
        decorative={decorative}
        orientation={orientation}
        className={cn(separatorVariants({ variant: resolved }), className)}
        {...props}
      >
        <DragonflyMedallion vertical={isVertical} />
      </SeparatorPrimitive.Root>
    )
  }

  if (resolved !== "default") {
    return (
      <SeparatorPrimitive.Root
        data-slot="separator"
        data-variant={resolved}
        decorative={decorative}
        orientation={orientation}
        className={cn(separatorVariants({ variant: resolved }), className)}
        {...props}
      >
        <span
          aria-hidden="true"
          className={cn(
            "flex-1 opacity-85",
            isVertical
              ? "w-[1.5px] bg-gradient-to-b from-transparent via-[var(--jugend-stem)] to-[var(--jugend-ink)]"
              : "h-[1.5px] bg-gradient-to-r from-transparent via-[var(--jugend-stem)] to-[var(--jugend-ink)]"
          )}
        />
        {isFleuron ? (
          <FleuronMedallion vertical={isVertical} />
        ) : (
          <FinialBud vertical={isVertical} />
        )}
        <span
          aria-hidden="true"
          className={cn(
            "flex-1 opacity-85",
            isVertical
              ? "w-[1.5px] bg-gradient-to-t from-transparent via-[var(--jugend-stem)] to-[var(--jugend-ink)]"
              : "h-[1.5px] bg-gradient-to-l from-transparent via-[var(--jugend-stem)] to-[var(--jugend-ink)]"
          )}
        />
      </SeparatorPrimitive.Root>
    )
  }

  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      data-variant={resolved}
      decorative={decorative}
      orientation={orientation}
      className={cn(separatorVariants({ variant: resolved }), className)}
      {...props}
    />
  )
}

export { Separator, separatorVariants }
