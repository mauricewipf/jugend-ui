"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg:not([data-jugend-svg])]:grid-cols-[auto_1fr] grid-cols-[0_1fr] has-[>svg:not([data-jugend-svg])]:gap-x-3.5 gap-y-1 items-start [&>svg:not([data-jugend-svg])]:relative [&>svg:not([data-jugend-svg])]:z-10 [&>svg:not([data-jugend-svg])]:size-5 [&>svg:not([data-jugend-svg])]:translate-y-0.5 [&>svg:not([data-jugend-svg])]:text-current group/alert",
  {
    variants: {
      variant: {
        jugend:
          "isolate min-w-0 overflow-visible border-0 bg-transparent rounded-none text-[var(--jugend-text)] px-7 py-6 sm:px-8 sm:py-6 [&>*:not([data-jugend-svg])]:relative [&>*:not([data-jugend-svg])]:z-10",
        default: "bg-card text-card-foreground",
        destructive:
          "text-destructive bg-card [&>svg:not([data-jugend-svg])]:text-current *:data-[slot=alert-description]:text-destructive/90",
      },
      tone: {
        default: "",
        destructive:
          "text-[var(--jugend-destructive)]! [&>svg:not([data-jugend-svg])]:text-[var(--jugend-destructive)]!",
      },
    },
    defaultVariants: {
      variant: "jugend",
      tone: "default",
    },
  }
)

function Alert({
  className,
  variant = "jugend",
  tone = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  const resolved = variant ?? "jugend"
  const isJugend = resolved === "jugend"

  return (
    <div
      data-slot="alert"
      data-variant={resolved}
      data-jugend={isJugend ? "true" : undefined}
      role="alert"
      className={cn(alertVariants({ variant: resolved, tone }), className)}
      {...props}
    >
      {isJugend && <JugendFrameOverlay frameStyle="panel" scale="tile" />}
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-2 min-h-4 font-semibold tracking-normal group-data-[jugend=true]/alert:text-xl group-data-[jugend=true]/alert:font-normal group-data-[jugend=true]/alert:leading-snug",
        ambrosia.variable,
        "group-data-[jugend=true]/alert:[font-family:var(--font-ambrosia),serif]",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-muted-foreground group-data-[jugend=true]/alert:text-[var(--jugend-muted)] col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("col-start-2 mt-2 flex flex-wrap gap-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertAction, AlertDescription, AlertTitle, alertVariants }
