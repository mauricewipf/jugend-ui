"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type TableVariant = NonNullable<
  VariantProps<typeof tableFrameVariants>["variant"]
>

const TableVariantContext = React.createContext<TableVariant>("jugend")

const tableFrameVariants = cva("relative w-full", {
  variants: {
    variant: {
      jugend:
        "isolate min-w-0 max-w-full overflow-visible px-6 py-7 sm:px-9 sm:py-9 text-[var(--jugend-text)] [&>*:not(svg)]:relative [&>*:not(svg)]:z-10",
      default: "overflow-x-auto",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

function Table({
  className,
  containerClassName,
  variant = "jugend",
  ...props
}: React.ComponentProps<"table"> &
  VariantProps<typeof tableFrameVariants> & {
    containerClassName?: string
  }) {
  const resolved = variant ?? "jugend"
  const isJugend = resolved === "jugend"

  return (
    <TableVariantContext.Provider value={resolved}>
      <div
        data-slot="table-container"
        data-variant={resolved}
        className={cn(
          tableFrameVariants({ variant: resolved }),
          containerClassName
        )}
      >
        {isJugend && <JugendFrameOverlay frameStyle="jugend" scale="card" />}
        <div
          tabIndex={isJugend ? 0 : undefined}
          className={cn(
            isJugend &&
              "w-full overflow-x-auto overflow-y-hidden overscroll-x-contain pb-1 outline-none focus-visible:outline-2 focus-visible:outline-[var(--jugend-stroke-accent)]"
          )}
        >
          <table
            data-slot="table"
            className={cn("w-full caption-bottom text-sm", className)}
            {...props}
          />
        </div>
      </div>
    </TableVariantContext.Provider>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  const variant = React.useContext(TableVariantContext)
  const isJugend = variant === "jugend"

  return (
    <thead
      data-slot="table-header"
      className={cn(
        isJugend
          ? "bg-[var(--jugend-pill-bg)]/55 [&_tr]:border-b-2 [&_tr]:border-[var(--jugend-ink)]/30"
          : "[&_tr]:border-b",
        className
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-tbody"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  const variant = React.useContext(TableVariantContext)
  const isJugend = variant === "jugend"

  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t font-medium [&>tr]:last:border-b-0",
        isJugend
          ? "border-[var(--jugend-ink)]/25 bg-[var(--jugend-pill-bg)]/45"
          : "bg-muted/50",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  const variant = React.useContext(TableVariantContext)
  const isJugend = variant === "jugend"

  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors",
        isJugend
          ? "border-[var(--jugend-ink)]/15 hover:bg-[var(--jugend-pill-bg)]/40"
          : "hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function TableHead({
  className,
  children,
  ...props
}: React.ComponentProps<"th">) {
  const variant = React.useContext(TableVariantContext)
  const isJugend = variant === "jugend"

  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-11 px-3.5 text-left align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        isJugend
          ? cn(
              ambrosia.className,
              "text-lg font-normal tracking-wide text-[var(--jugend-text)]"
            )
          : "text-foreground font-medium",
        className
      )}
      {...props}
    >
      {children}
    </th>
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-3.5 py-2.5 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  const variant = React.useContext(TableVariantContext)
  const isJugend = variant === "jugend"

  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "mt-4 text-xs",
        isJugend ? "text-[var(--jugend-muted)]" : "text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  tableFrameVariants,
  TableHead,
  TableHeader,
  TableRow,
  type TableVariant,
}
