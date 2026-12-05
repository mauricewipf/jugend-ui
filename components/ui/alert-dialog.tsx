"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { AlertDialog as AlertDialogPrimitive } from "radix-ui"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type AlertDialogVariant = NonNullable<
  VariantProps<typeof alertDialogContentVariants>["variant"]
>

const AlertDialogVariantContext =
  React.createContext<AlertDialogVariant>("jugend")

// IMPORTANT: Do NOT include `relative` here — `fixed` on base CVA already creates
// the containing block for the absolute SVG overlay, and `relative` would strip `fixed`!
const alertDialogContentVariants = cva(
  "data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 gap-4 duration-150 group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 outline-none",
  {
    variants: {
      variant: {
        jugend:
          "isolate max-w-md overflow-visible border-0 bg-transparent text-[var(--jugend-text)] ring-0 rounded-none p-8 sm:p-11 drop-shadow-2xl [&>*:not(svg)]:relative [&>*:not(svg)]:z-10",
        default:
          "bg-background ring-foreground/10 rounded-xl p-4 ring-1 data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm",
      },
    },
    defaultVariants: {
      variant: "jugend",
    },
  }
)

function AlertDialog({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

function AlertDialogPortal({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

function AlertDialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(
        "data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 bg-black/40 duration-150 supports-backdrop-filter:backdrop-blur-xs fixed inset-0 z-50",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  size = "default",
  variant = "jugend",
  children,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content> &
  VariantProps<typeof alertDialogContentVariants> & {
    size?: "default" | "sm"
  }) {
  const resolvedVariant = variant ?? "jugend"
  const isJugend = resolvedVariant === "jugend"

  return (
    <AlertDialogVariantContext.Provider value={resolvedVariant}>
      <AlertDialogPortal>
        <AlertDialogOverlay />
        <AlertDialogPrimitive.Content
          data-slot="alert-dialog-content"
          data-size={size}
          data-variant={resolvedVariant}
          data-jugend={isJugend ? "true" : undefined}
          className={cn(
            alertDialogContentVariants({ variant: resolvedVariant }),
            className
          )}
          {...props}
        >
          {isJugend && <JugendFrameOverlay frameStyle="jugend" scale="card" />}
          {children}
        </AlertDialogPrimitive.Content>
      </AlertDialogPortal>
    </AlertDialogVariantContext.Provider>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:not-group-data-[jugend=true]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:not-group-data-[jugend=true]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:not-group-data-[jugend=true]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end group-not-data-[jugend=true]/alert-dialog-content:bg-muted/50 group-not-data-[jugend=true]/alert-dialog-content:-mx-4 group-not-data-[jugend=true]/alert-dialog-content:-mb-4 group-not-data-[jugend=true]/alert-dialog-content:rounded-b-xl group-not-data-[jugend=true]/alert-dialog-content:border-t group-not-data-[jugend=true]/alert-dialog-content:p-4 group-data-[jugend=true]/alert-dialog-content:pt-3 group-data-[jugend=true]/alert-dialog-content:sm:justify-center group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:not-group-data-[jugend=true]/alert-dialog-content:row-span-2 group-data-[jugend=true]/alert-dialog-content:rounded-full group-data-[jugend=true]/alert-dialog-content:border group-data-[jugend=true]/alert-dialog-content:border-current/25 group-data-[jugend=true]/alert-dialog-content:bg-[var(--jugend-pill-bg)] *:[svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  const ctxVariant = React.useContext(AlertDialogVariantContext)
  const isJugend = ctxVariant === "jugend"

  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "text-base font-medium sm:group-data-[size=default]/alert-dialog-content:not-group-data-[jugend=true]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        isJugend &&
          cn(ambrosia.className, "text-2xl sm:text-3xl font-normal tracking-wide"),
        className
      )}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "text-muted-foreground group-data-[jugend=true]/alert-dialog-content:text-[var(--jugend-muted)] *:[a]:hover:text-foreground text-sm text-balance md:text-pretty *:[a]:underline *:[a]:underline-offset-3",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  variant,
  size = "default",
  emphasized,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size" | "emphasized">) {
  const ctxVariant = React.useContext(AlertDialogVariantContext)
  const isJugend = ctxVariant === "jugend"
  const resolvedVariant = variant ?? (isJugend ? "jugend" : "default")

  return (
    <Button
      variant={resolvedVariant}
      size={size}
      emphasized={emphasized ?? isJugend}
      asChild
    >
      <AlertDialogPrimitive.Action
        data-slot="alert-dialog-action"
        className={cn(className)}
        {...props}
      />
    </Button>
  )
}

function AlertDialogCancel({
  className,
  variant,
  size = "default",
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
  const ctxVariant = React.useContext(AlertDialogVariantContext)
  const isJugend = ctxVariant === "jugend"
  const resolvedVariant = variant ?? (isJugend ? "jugend" : "outline")

  return (
    <Button variant={resolvedVariant} size={size} asChild>
      <AlertDialogPrimitive.Cancel
        data-slot="alert-dialog-cancel"
        className={cn(className)}
        {...props}
      />
    </Button>
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  alertDialogContentVariants,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
