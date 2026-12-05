"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Popover as PopoverPrimitive } from "radix-ui"
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type PopoverVariant = NonNullable<
  VariantProps<typeof popoverContentVariants>["variant"]
>

const PopoverVariantContext = React.createContext<PopoverVariant>("jugend")

const popoverContentVariants = cva(
  "data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 origin-(--radix-popover-content-transform-origin) duration-100 outline-hidden text-sm",
  {
    variants: {
      variant: {
        jugend:
          "relative isolate w-72 max-w-[calc(100vw-2rem)] overflow-visible border-0 bg-transparent text-[var(--jugend-text)] ring-0 rounded-none p-6 drop-shadow-xl [&>*:not(svg)]:relative [&>*:not(svg)]:z-10",
        default:
          "bg-popover text-popover-foreground ring-foreground/10 w-72 max-w-[calc(100vw-2rem)] rounded-lg p-4 shadow-md ring-1",
      },
    },
    defaultVariants: {
      variant: "jugend",
    },
  }
)

function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = 8,
  variant = "jugend",
  children,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content> &
  VariantProps<typeof popoverContentVariants>) {
  const resolved = variant ?? "jugend"
  const isJugend = resolved === "jugend"

  return (
    <PopoverVariantContext.Provider value={resolved}>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          data-slot="popover-content"
          data-variant={resolved}
          align={align}
          sideOffset={sideOffset}
          className={cn(popoverContentVariants({ variant: resolved }), className)}
          {...props}
        >
          {isJugend && <JugendFrameOverlay frameStyle="jugend" scale="tile" />}
          {children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverVariantContext.Provider>
  )
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  const variant = React.useContext(PopoverVariantContext)
  const isJugend = variant === "jugend"

  return (
    <div
      data-slot="popover-header"
      className={cn(
        "flex flex-col gap-1",
        isJugend && "mb-2.5 border-b border-current/20 pb-2",
        className
      )}
      {...props}
    />
  )
}

function PopoverTitle({ className, ...props }: React.ComponentProps<"h4">) {
  const variant = React.useContext(PopoverVariantContext)
  const isJugend = variant === "jugend"

  return (
    <h4
      data-slot="popover-title"
      className={cn(
        "font-medium leading-snug",
        isJugend && cn(ambrosia.className, "text-xl font-normal tracking-wide"),
        className
      )}
      {...props}
    />
  )
}

function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  const variant = React.useContext(PopoverVariantContext)
  const isJugend = variant === "jugend"

  return (
    <p
      data-slot="popover-description"
      className={cn(
        "text-xs leading-relaxed",
        isJugend ? "text-[var(--jugend-muted)]" : "text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverAnchor,
  PopoverContent,
  popoverContentVariants,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
}
