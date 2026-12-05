"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

import { JugendHeading, type HeadingLevel } from "./heading-jugend"
import { JugendFrameOverlay } from "./jugend-frame"

const headingVariants = cva("", {
  variants: {
    variant: {
      jugend: "",
      "jugend-flourish": "",
      "jugend-plaque":
        "relative isolate inline-flex max-w-full items-center justify-center overflow-visible border-0 bg-transparent px-8 py-3 text-center text-[var(--jugend-text)] sm:px-11 sm:py-3.5",
      default: "",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

const headingTags = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
} as const satisfies Record<HeadingLevel, `h${HeadingLevel}`>

type HeadingProps = {
  level: HeadingLevel
} & VariantProps<typeof headingVariants> &
  React.ComponentPropsWithoutRef<"h1">

function Heading({
  level,
  variant = "jugend",
  className,
  children,
  ...props
}: HeadingProps) {
  const resolved = variant ?? "jugend"

  if (resolved === "jugend") {
    return (
      <JugendHeading
        level={level}
        dataVariant="jugend"
        className={className}
        {...props}
      >
        {children}
      </JugendHeading>
    )
  }

  if (resolved === "jugend-flourish") {
    return (
      <JugendHeading
        level={level}
        ornament="flourish"
        dataVariant="jugend-flourish"
        className={className}
        {...props}
      >
        {children}
      </JugendHeading>
    )
  }

  if (resolved === "jugend-plaque") {
    return (
      <JugendHeading
        level={level}
        dataVariant="jugend-plaque"
        className={cn(headingVariants({ variant: "jugend-plaque" }), className)}
        {...props}
      >
        <JugendFrameOverlay frameStyle="jugend" scale="button" />
        <span className="relative z-10">{children}</span>
      </JugendHeading>
    )
  }

  const Tag = headingTags[level]

  return (
    <Tag
      data-slot="heading"
      data-level={level}
      data-variant={resolved}
      className={cn(headingVariants({ variant: resolved }), className)}
      {...props}
    >
      {children}
    </Tag>
  )
}

export { Heading, headingVariants, type HeadingLevel, type HeadingProps }
