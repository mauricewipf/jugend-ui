"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

const skeletonVariants = cva("shrink-0", {
  variants: {
    variant: {
      jugend:
        "relative isolate overflow-visible border-0 rounded-none bg-transparent min-h-8 p-2",
      default: "animate-pulse motion-reduce:animate-none rounded-md bg-muted",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

function Skeleton({
  className,
  variant = "jugend",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof skeletonVariants>) {
  const resolved = variant ?? "jugend"
  const isJugend = resolved === "jugend"

  return (
    <div
      data-slot="skeleton"
      data-variant={resolved}
      className={cn(skeletonVariants({ variant: resolved }), className)}
      {...props}
    >
      {isJugend && (
        <>
          <JugendFrameOverlay frameStyle="jugend" scale="badge" />
          <span
            aria-hidden="true"
            className="block size-full rounded-sm bg-[var(--jugend-pill-bg)] animate-pulse motion-reduce:animate-none"
          />
        </>
      )}
    </div>
  )
}

export { Skeleton, skeletonVariants }
