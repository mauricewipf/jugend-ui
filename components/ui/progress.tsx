"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Progress as ProgressPrimitive } from "radix-ui"
import * as React from "react"

import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

const progressVariants = cva("relative w-full", {
  variants: {
    variant: {
      jugend: "isolate h-6 w-full overflow-visible rounded-none bg-transparent",
      default: "bg-primary/20 h-2 overflow-hidden rounded-full",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

function Progress({
  className,
  value = 0,
  variant = "jugend",
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressVariants>) {
  const resolved = variant ?? "jugend"
  const clamped = Math.max(0, Math.min(100, value ?? 0))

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

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-variant="jugend"
      value={clamped}
      className={cn(progressVariants({ variant: "jugend" }), className)}
      {...props}
    >
      <JugendFrameOverlay frameStyle="jugend" scale="badge" />
      <div className="absolute inset-y-[6px] inset-x-[9px] z-10 overflow-hidden rounded-full bg-[var(--jugend-pill-bg)]/60">
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="relative h-full rounded-l-full border-r border-[var(--jugend-ink)]/40 transition-[width] duration-300 motion-reduce:transition-none"
          style={{
            width: `${clamped}%`,
            background:
              "linear-gradient(90deg, var(--jugend-stem), var(--jugend-petal-primary))",
          }}
        >
          {clamped > 4 && (
            <span
              aria-hidden="true"
              className="absolute top-1/2 right-1 size-1.5 -translate-y-1/2 rounded-full bg-[var(--jugend-center)] ring-1 ring-[var(--jugend-ink)]/60"
            />
          )}
        </ProgressPrimitive.Indicator>
      </div>
    </ProgressPrimitive.Root>
  )
}

export { Progress, progressVariants }
