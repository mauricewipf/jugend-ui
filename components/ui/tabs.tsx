"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"
import * as React from "react"

import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type TabsVariant = "jugend" | "default"

const TabsVariantContext = React.createContext<TabsVariant>("jugend")

const tabsListVariants = cva("inline-flex max-w-full items-center", {
  variants: {
    variant: {
      jugend:
        "w-full flex-nowrap overflow-x-auto overflow-y-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden items-center gap-1.5 border-b border-[var(--jugend-ink)]/20 pb-2 text-[var(--jugend-text)]",
      default:
        "bg-muted text-muted-foreground h-10 flex-wrap justify-center rounded-lg p-1 gap-1",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

const tabsTriggerVariants = cva("", {
  variants: {
    variant: {
      jugend:
        "group/tabs-trigger relative isolate shrink-0 whitespace-nowrap cursor-pointer select-none inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-1.5 text-sm font-medium text-[var(--jugend-muted)] hover:text-[var(--jugend-text)] hover:bg-[var(--jugend-pill-bg)]/50 rounded-md data-[state=active]:rounded-none data-[state=active]:bg-transparent data-[state=active]:text-[var(--jugend-text)] data-[state=active]:font-semibold transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jugend-stroke-accent)] [&_svg:not([aria-hidden='true'])]:size-4 [&_svg]:shrink-0",
      default:
        "data-[state=active]:bg-background data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-all focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-xs",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

const tabsContentVariants = cva("text-sm outline-none", {
  variants: {
    variant: {
      jugend:
        "relative isolate min-w-0 mt-3 overflow-visible px-7 py-7 sm:px-9 sm:py-8 text-[var(--jugend-text)] [&>*:not(svg)]:relative [&>*:not(svg)]:z-10",
      default: "mt-2",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

function Tabs({
  className,
  variant = "jugend",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root> & {
  variant?: TabsVariant
}) {
  return (
    <TabsVariantContext.Provider value={variant}>
      <TabsPrimitive.Root
        data-slot="tabs"
        data-variant={variant}
        className={cn("flex min-w-0 flex-col", className)}
        {...props}
      />
    </TabsVariantContext.Provider>
  )
}

function TabsList({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  const ctxVariant = React.useContext(TabsVariantContext)
  const resolved = variant ?? ctxVariant

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={resolved}
      className={cn(tabsListVariants({ variant: resolved }), className)}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger> &
  VariantProps<typeof tabsTriggerVariants>) {
  const ctxVariant = React.useContext(TabsVariantContext)
  const resolved = variant ?? ctxVariant
  const isJugend = resolved === "jugend"

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      data-variant={resolved}
      className={cn(tabsTriggerVariants({ variant: resolved }), className)}
      {...props}
    >
      {isJugend && (
        <JugendFrameOverlay
          frameStyle="jugend"
          scale="button"
          emphasized
          className="invisible group-data-[state=active]/tabs-trigger:visible"
        />
      )}
      {children}
    </TabsPrimitive.Trigger>
  )
}

function TabsContent({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content> &
  VariantProps<typeof tabsContentVariants>) {
  const ctxVariant = React.useContext(TabsVariantContext)
  const resolved = variant ?? ctxVariant
  const isJugend = resolved === "jugend"

  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      data-variant={resolved}
      className={cn(tabsContentVariants({ variant: resolved }), className)}
      {...props}
    >
      {isJugend && <JugendFrameOverlay frameStyle="jugend" scale="card" />}
      {children}
    </TabsPrimitive.Content>
  )
}

export {
  Tabs,
  TabsContent,
  tabsContentVariants,
  TabsList,
  tabsListVariants,
  TabsTrigger,
  tabsTriggerVariants,
  type TabsVariant,
}
