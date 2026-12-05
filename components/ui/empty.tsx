"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type EmptyVariant = NonNullable<VariantProps<typeof emptyVariants>["variant"]>

const EmptyVariantContext = React.createContext<EmptyVariant>("jugend")

const emptyVariants = cva(
  "flex min-w-0 flex-col items-center justify-center gap-3 text-center",
  {
    variants: {
      variant: {
        jugend:
          "relative isolate overflow-visible border-0 bg-transparent text-[var(--jugend-text)] rounded-none px-8 py-10 sm:px-12 sm:py-12 [&>*:not(svg)]:relative [&>*:not(svg)]:z-10",
        default: "rounded-xl border border-dashed p-8 sm:p-12",
      },
    },
    defaultVariants: {
      variant: "jugend",
    },
  }
)

function Empty({
  className,
  variant = "jugend",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyVariants>) {
  const resolved = variant ?? "jugend"
  const isJugend = resolved === "jugend"

  return (
    <EmptyVariantContext.Provider value={resolved}>
      <div
        data-slot="empty"
        data-variant={resolved}
        className={cn(emptyVariants({ variant: resolved }), className)}
        {...props}
      >
        {isJugend && <JugendFrameOverlay frameStyle="jugend" scale="card" />}
        {children}
      </div>
    </EmptyVariantContext.Provider>
  )
}

function EmptyMedia({ className, ...props }: React.ComponentProps<"div">) {
  const variant = React.useContext(EmptyVariantContext)
  const isJugend = variant === "jugend"

  return (
    <div
      data-slot="empty-media"
      className={cn(
        "mb-1 inline-flex size-12 items-center justify-center rounded-full [&_svg:not([class*='size-'])]:size-6",
        isJugend
          ? "border border-[var(--jugend-ink)]/30 bg-[var(--jugend-pill-bg)] text-[var(--jugend-ink)]"
          : "bg-muted",
        className
      )}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"h3">) {
  const variant = React.useContext(EmptyVariantContext)
  const isJugend = variant === "jugend"

  return (
    <h3
      data-slot="empty-title"
      className={cn(
        "font-semibold",
        isJugend
          ? cn(
              ambrosia.className,
              "text-2xl sm:text-3xl font-normal tracking-wide"
            )
          : "text-lg",
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  const variant = React.useContext(EmptyVariantContext)
  const isJugend = variant === "jugend"

  return (
    <p
      data-slot="empty-description"
      className={cn(
        "max-w-sm text-sm leading-relaxed",
        isJugend ? "text-[var(--jugend-muted)]" : "text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function EmptyActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-actions"
      className={cn(
        "mt-2 flex flex-wrap items-center justify-center gap-2.5",
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyActions,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
  emptyVariants,
}
