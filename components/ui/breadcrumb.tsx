"use client"

import { cva } from "class-variance-authority"
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"
import { Slot } from "radix-ui"
import * as React from "react"

import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type BreadcrumbVariant = "jugend" | "default"

const BreadcrumbVariantContext =
  React.createContext<BreadcrumbVariant>("jugend")

const breadcrumbListVariants = cva(
  "flex flex-wrap items-center text-sm break-words",
  {
    variants: {
      variant: {
        jugend:
          "relative isolate w-fit max-w-full overflow-visible gap-x-2 gap-y-1 px-5 py-2 text-[var(--jugend-text)] [&>*:not(svg)]:relative [&>*:not(svg)]:z-10",
        default: "text-muted-foreground gap-1.5 sm:gap-2.5",
      },
    },
    defaultVariants: {
      variant: "jugend",
    },
  }
)

function Breadcrumb({
  variant = "jugend",
  ...props
}: React.ComponentProps<"nav"> & {
  variant?: BreadcrumbVariant
}) {
  return (
    <BreadcrumbVariantContext.Provider value={variant}>
      <nav
        aria-label="breadcrumb"
        data-slot="breadcrumb"
        data-variant={variant}
        {...props}
      />
    </BreadcrumbVariantContext.Provider>
  )
}

function BreadcrumbList({
  className,
  children,
  ...props
}: React.ComponentProps<"ol">) {
  const variant = React.useContext(BreadcrumbVariantContext)
  const isJugend = variant === "jugend"

  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(breadcrumbListVariants({ variant }), className)}
      {...props}
    >
      {isJugend && <JugendFrameOverlay frameStyle="jugend" scale="badge" />}
      {children}
    </ol>
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const variant = React.useContext(BreadcrumbVariantContext)
  const isJugend = variant === "jugend"
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        "inline-flex min-h-7 items-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jugend-stroke-accent)]",
        isJugend
          ? "px-1 text-[var(--jugend-muted)] underline-offset-4 hover:text-[var(--jugend-text)] hover:underline"
          : "hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  const variant = React.useContext(BreadcrumbVariantContext)
  const isJugend = variant === "jugend"

  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(
        "inline-flex min-h-7 items-center font-medium",
        isJugend ? "px-1 text-[var(--jugend-text)]" : "text-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  const variant = React.useContext(BreadcrumbVariantContext)
  const isJugend = variant === "jugend"

  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("inline-flex items-center", className)}
      {...props}
    >
      {children ??
        (isJugend ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 18 12"
            className="h-3 w-4.5 text-[var(--jugend-stem)]"
            fill="none"
          >
            <path
              d="M1 6 C4.5 3.5, 8 8.5, 13.5 6"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M11.5 3.4 L16 6 L11.5 8.6"
              stroke="var(--jugend-ink)"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6.2" cy="5.2" r="1.2" fill="var(--jugend-petal-primary)" />
          </svg>
        ) : (
          <ChevronRightIcon className="size-3.5" />
        ))}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  const variant = React.useContext(BreadcrumbVariantContext)
  const isJugend = variant === "jugend"

  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-7 items-center justify-center", className)}
      {...props}
    >
      {isJugend ? (
        <span className="inline-flex items-center gap-1 text-[var(--jugend-stem)]">
          <span className="size-1.5 rounded-full bg-current" />
          <span className="size-2 rounded-full bg-[var(--jugend-petal-primary)]" />
          <span className="size-1.5 rounded-full bg-current" />
        </span>
      ) : (
        <MoreHorizontalIcon className="size-4" />
      )}
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  type BreadcrumbVariant,
}
