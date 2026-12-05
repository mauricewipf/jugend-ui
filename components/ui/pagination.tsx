"use client"

import { cva } from "class-variance-authority"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react"
import * as React from "react"

import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type PaginationVariant = "jugend" | "default"

const PaginationVariantContext =
  React.createContext<PaginationVariant>("jugend")

const paginationContentVariants = cva(
  "flex flex-wrap items-center justify-center",
  {
    variants: {
      variant: {
        jugend: "gap-1.5 text-[var(--jugend-text)]",
        default: "gap-1",
      },
    },
    defaultVariants: {
      variant: "jugend",
    },
  }
)

function Pagination({
  className,
  variant = "jugend",
  ...props
}: React.ComponentProps<"nav"> & {
  variant?: PaginationVariant
}) {
  return (
    <PaginationVariantContext.Provider value={variant}>
      <nav
        role="navigation"
        aria-label="pagination"
        data-slot="pagination"
        data-variant={variant}
        className={cn("mx-auto flex w-full justify-center", className)}
        {...props}
      />
    </PaginationVariantContext.Provider>
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  const variant = React.useContext(PaginationVariantContext)

  return (
    <ul
      data-slot="pagination-content"
      className={cn(paginationContentVariants({ variant }), className)}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
  size?: "default" | "icon"
} & React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  size = "icon",
  children,
  ...props
}: PaginationLinkProps) {
  const variant = React.useContext(PaginationVariantContext)
  const isJugend = variant === "jugend"

  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive ? "true" : undefined}
      className={cn(
        "relative isolate inline-flex cursor-pointer select-none items-center justify-center gap-1 text-sm font-medium transition-all outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jugend-stroke-accent)]",
        size === "icon" ? "size-10" : "h-10 px-3.5",
        isJugend
          ? isActive
            ? "overflow-visible font-semibold text-[var(--jugend-text)]"
            : "rounded-md text-[var(--jugend-muted)] hover:bg-[var(--jugend-pill-bg)]/60 hover:text-[var(--jugend-text)]"
          : "hover:bg-accent hover:text-accent-foreground rounded-md data-[active=true]:border data-[active=true]:border-border data-[active=true]:bg-background",
        className
      )}
      {...props}
    >
      {isJugend && isActive && (
        <JugendFrameOverlay frameStyle="whiplash" scale="button" emphasized />
      )}
      {children}
    </a>
  )
}

function OrganicArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 12"
      className={cn(
        "h-3 w-4.5 shrink-0 text-[var(--jugend-stem)]",
        direction === "left" && "-scale-x-100"
      )}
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
    </svg>
  )
}

function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  const variant = React.useContext(PaginationVariantContext)
  const isJugend = variant === "jugend"

  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("gap-1.5 pl-2.5", className)}
      {...props}
    >
      {isJugend ? (
        <OrganicArrow direction="left" />
      ) : (
        <ChevronLeftIcon className="size-4" />
      )}
      <span className="hidden sm:inline">Previous</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  const variant = React.useContext(PaginationVariantContext)
  const isJugend = variant === "jugend"

  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("gap-1.5 pr-2.5", className)}
      {...props}
    >
      <span className="hidden sm:inline">Next</span>
      {isJugend ? (
        <OrganicArrow direction="right" />
      ) : (
        <ChevronRightIcon className="size-4" />
      )}
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  const variant = React.useContext(PaginationVariantContext)
  const isJugend = variant === "jugend"

  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-8 sm:size-9 items-center justify-center",
        className
      )}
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
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  type PaginationVariant,
}
