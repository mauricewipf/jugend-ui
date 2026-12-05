"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { isJugendFrameStyle, type JugendFrameStyle } from "@/lib/jugend-frame"
import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"
import { JugendTeaserGraphic } from "./jugend-teaser"

const framedBase =
  "relative isolate min-w-0 overflow-visible border-0 bg-transparent text-[var(--jugend-text)] ring-0 rounded-none [&>*:not(svg)]:relative [&>*:not(svg)]:z-10 px-8 py-8 sm:px-11 sm:py-10 data-[size=sm]:px-6 data-[size=sm]:py-5 has-data-[slot=card-footer]:pb-8 sm:has-data-[slot=card-footer]:pb-10 data-[size=sm]:has-data-[slot=card-footer]:pb-5"

const cardVariants = cva(
  "ring-foreground/10 bg-card text-card-foreground min-w-0 gap-4 overflow-hidden rounded-xl py-4 text-sm ring-1 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl group/card flex flex-col",
  {
    variants: {
      variant: {
        jugend: framedBase,
        whiplash: framedBase,
        canopy: `${framedBase} pt-11 sm:pt-14 data-[size=sm]:pt-6`,
        iris: `${framedBase} pb-10 sm:pb-12 data-[size=sm]:pb-6`,
        dragonfly: `${framedBase} pt-10 sm:pt-12 data-[size=sm]:pt-6`,
        teaser:
          "relative isolate overflow-visible border-0 bg-transparent text-[var(--jugend-text)] ring-0 rounded-none aspect-[150/218] gap-0 py-0 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none",
        default: "",
      },
      size: {
        default: "",
        sm: "data-[size=sm]:gap-3",
      },
    },
    defaultVariants: {
      variant: "jugend",
      size: "default",
    },
  }
)

function Card({
  className,
  size = "default",
  variant = "jugend",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  const resolved = variant ?? "jugend"
  const isTeaser = resolved === "teaser"
  const frameStyle: JugendFrameStyle | null = isJugendFrameStyle(resolved)
    ? resolved
    : null
  const jugendLayout = isTeaser ? "teaser" : frameStyle ? "framed" : undefined

  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={resolved}
      data-jugend={jugendLayout}
      className={cn(cardVariants({ variant: resolved, size }), className)}
      {...props}
    >
      {frameStyle && (
        <JugendFrameOverlay
          frameStyle={frameStyle}
          scale={size === "sm" ? "tile" : "card"}
          forceTopCrest={size === "sm" ? false : undefined}
          splitLayers
        />
      )}
      {isTeaser ? (
        <>
          <JugendTeaserGraphic />
          <div className="relative z-10 flex h-full w-full flex-col justify-center pl-[14%] pr-[34%]">
            {children}
          </div>
        </>
      ) : (
        children
      )}
    </div>
  )
}

function CardMedia({
  className,
  inset = false,
  ...props
}: React.ComponentProps<"div"> & { inset?: boolean }) {
  return (
    <div
      data-slot="card-media"
      data-inset={inset ? "true" : undefined}
      className={cn(
        "overflow-hidden [&_img]:block [&_img]:w-full [&_img]:object-cover",
        inset
          ? "rounded-md border border-[var(--jugend-ink)]/20"
          : "rounded-none -mt-4 group-data-[size=sm]/card:-mt-3 group-data-[jugend=framed]/card:-mx-5 group-data-[jugend=framed]/card:sm:-mx-8 group-data-[jugend=framed]/card:group-data-[size=sm]/card:-mx-3 group-data-[jugend=framed]/card:-mt-5 group-data-[jugend=framed]/card:sm:-mt-7 group-data-[jugend=framed]/card:group-data-[size=sm]/card:-mt-2 group-data-[variant=canopy]/card:-mt-8 group-data-[variant=canopy]/card:sm:-mt-11 group-data-[variant=canopy]/card:group-data-[size=sm]/card:-mt-3 group-data-[variant=dragonfly]/card:-mt-7 group-data-[variant=dragonfly]/card:sm:-mt-9 group-data-[variant=dragonfly]/card:group-data-[size=sm]/card:-mt-3 group-data-[jugend=framed]/card:border-b group-data-[jugend=framed]/card:border-[var(--jugend-ink)]/20",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3 group/card-header @container/card-header grid auto-rows-min items-start has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] group-data-[jugend=framed]/card:rounded-none group-data-[jugend=framed]/card:px-0 group-data-[jugend=framed]/card:pt-0 group-data-[jugend=teaser]/card:rounded-none group-data-[jugend=teaser]/card:p-0",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({
  className,
  align = "left",
  ...props
}: React.ComponentProps<"div"> & { align?: "left" | "center" | "right" }) {
  return (
    <div
      data-slot="card-title"
      data-align={align}
      className={cn(
        "text-base leading-snug font-medium group-data-[size=sm]/card:text-sm data-[align=left]:text-left data-[align=center]:text-center data-[align=right]:text-right group-data-[jugend=framed]/card:text-2xl group-data-[jugend=framed]/card:group-data-[size=sm]/card:text-xl group-data-[jugend=framed]/card:font-normal group-data-[jugend=framed]/card:tracking-wide group-data-[jugend=teaser]/card:text-2xl group-data-[jugend=teaser]/card:font-normal",
        ambrosia.variable,
        "group-data-[jugend=framed]/card:[font-family:var(--font-ambrosia),serif] group-data-[jugend=teaser]/card:[font-family:var(--font-ambrosia),serif]",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "text-muted-foreground text-sm group-data-[jugend=framed]/card:text-[var(--jugend-muted)] group-data-[jugend=teaser]/card:text-[var(--jugend-muted)]",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        "px-4 group-data-[size=sm]/card:px-3 group-data-[jugend=framed]/card:px-0 group-data-[jugend=teaser]/card:px-0",
        className
      )}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "rounded-b-xl border-t p-4 group-data-[size=sm]/card:p-3 flex flex-wrap items-center gap-2 group-data-[variant=default]/card:bg-muted/50 group-data-[jugend=framed]/card:rounded-none group-data-[jugend=framed]/card:border-0 group-data-[jugend=framed]/card:px-0 group-data-[jugend=framed]/card:pt-2 group-data-[jugend=framed]/card:pb-0 group-data-[jugend=teaser]/card:rounded-none group-data-[jugend=teaser]/card:border-0 group-data-[jugend=teaser]/card:p-0",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
  cardVariants,
}
