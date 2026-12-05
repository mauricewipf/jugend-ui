"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { ChevronDownIcon } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import type { JugendFrameStyle } from "@/lib/jugend-frame/types"
import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type AccordionVariant = JugendFrameStyle | "default"

const AccordionVariantContext = React.createContext<AccordionVariant>("iris")

const organicAccordionBase =
  "relative isolate overflow-visible px-8 py-6 sm:px-11 sm:py-8 text-[var(--jugend-text)] [&>*:not(svg)]:relative [&>*:not(svg)]:z-10"

const organicItemBase =
  "border-b border-[var(--jugend-ink)]/18 last:border-b-0 px-1.5 transition-colors data-[state=open]:bg-[var(--jugend-pill-bg)]/35"

const accordionVariants = cva("w-full min-w-0", {
  variants: {
    variant: {
      jugend: organicAccordionBase,
      whiplash: organicAccordionBase,
      canopy: organicAccordionBase,
      iris: organicAccordionBase,
      dragonfly: organicAccordionBase,
      default: "divide-y divide-border",
    },
  },
  defaultVariants: {
    variant: "iris",
  },
})

const accordionItemVariants = cva("", {
  variants: {
    variant: {
      jugend: organicItemBase,
      whiplash: organicItemBase,
      canopy: organicItemBase,
      iris: organicItemBase,
      dragonfly: organicItemBase,
      default: "border-b last:border-b-0",
    },
  },
  defaultVariants: {
    variant: "iris",
  },
})

function DisclosureOrnament({ variant }: { variant: AccordionVariant }) {
  if (variant === "default") {
    return (
      <ChevronDownIcon
        aria-hidden
        className="text-muted-foreground pointer-events-none size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-data-[state=open]/accordion-trigger:rotate-180"
      />
    )
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 22 22"
      className="pointer-events-none size-5 shrink-0 text-[var(--jugend-ink)] transition-transform duration-200 motion-reduce:transition-none group-data-[state=open]/accordion-trigger:rotate-180"
      fill="none"
    >
      <circle
        cx="11"
        cy="11"
        r="9"
        fill="var(--jugend-pill-bg)"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M6.5 8.8 C8.5 9.1 9.8 10.8 11 13.6 C12.2 10.8 13.5 9.1 15.5 8.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Accordion({
  className,
  variant = "iris",
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root> &
  VariantProps<typeof accordionVariants>) {
  const resolved = (variant ?? "iris") as AccordionVariant
  const isOrganic = resolved !== "default"

  return (
    <AccordionVariantContext.Provider value={resolved}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        data-variant={resolved}
        className={cn(accordionVariants({ variant: resolved }), className)}
        {...props}
      >
        {isOrganic && (
          <JugendFrameOverlay frameStyle={resolved} scale="card" />
        )}
        {children}
      </AccordionPrimitive.Root>
    </AccordionVariantContext.Provider>
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  const variant = React.useContext(AccordionVariantContext)

  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      data-variant={variant}
      className={cn(accordionItemVariants({ variant }), className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  const variant = React.useContext(AccordionVariantContext)
  const isOrganic = variant !== "default"

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex min-h-12 flex-1 cursor-pointer items-center justify-between gap-4 py-3 text-left transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jugend-stroke-accent)] disabled:pointer-events-none disabled:opacity-50",
          isOrganic
            ? cn(
                ambrosia.className,
                "text-xl sm:text-2xl tracking-wide hover:opacity-85"
              )
            : "text-sm font-medium hover:underline",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <DisclosureOrnament variant={variant} />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  const variant = React.useContext(AccordionVariantContext)
  const isOrganic = variant !== "default"

  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
      {...props}
    >
      <div
        className={cn(
          "pt-1 pb-4 leading-relaxed",
          isOrganic &&
            "border-t border-[var(--jugend-ink)]/15 pt-3 text-[var(--jugend-muted)]",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export {
  Accordion,
  AccordionContent,
  AccordionItem,
  accordionItemVariants,
  AccordionTrigger,
  accordionVariants,
  type AccordionVariant,
}
