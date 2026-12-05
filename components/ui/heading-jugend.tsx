/**
 * Jugend variant uses Ambrosia font.
 * License: OFL (SIL Open Font License)
 * https://fontlibrary.org/en/font/ambrosia
 */
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

const headingTags = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
} as const satisfies Record<HeadingLevel, `h${HeadingLevel}`>

const levelSizeClasses: Record<HeadingLevel, string> = {
  1: "text-5xl",
  2: "text-4xl",
  3: "text-3xl",
  4: "text-2xl",
  5: "text-xl",
  6: "text-lg",
}

type JugendHeadingProps = {
  level: HeadingLevel
  ornament?: "none" | "flourish"
  dataVariant?: string
} & React.ComponentPropsWithoutRef<"h1">

function JugendHeading({
  level,
  ornament = "none",
  dataVariant,
  className,
  children,
  ...props
}: JugendHeadingProps) {
  const Tag = headingTags[level]

  if (ornament === "flourish") {
    return (
      <Tag
        data-slot="heading"
        data-level={level}
        data-variant={dataVariant ?? "whiplash"}
        className={cn(
          ambrosia.className,
          levelSizeClasses[level],
          "inline-flex max-w-full flex-col items-center gap-1.5 tracking-wide",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 220 16"
          preserveAspectRatio="none"
          className="h-4 w-full min-w-28"
          fill="none"
        >
          <path
            d="M4 8 H88 C96 8 101 2.2 110 2.2 C119 2.2 124 8 132 8 H216"
            stroke="var(--jugend-ink)"
            strokeWidth="1.15"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M22 8 C46 8 68 13.5 92 10.8 C101 9.8 105 13.5 110 13.5 C115 13.5 119 9.8 128 10.8 C152 13.5 174 8 198 8"
            stroke="var(--jugend-stem)"
            strokeWidth="1.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="110,2 116,8 110,14 104,8"
            fill="var(--jugend-center)"
            stroke="var(--jugend-ink)"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="12,5.5 15,8 12,10.5 9,8"
            fill="var(--jugend-petal-primary)"
            stroke="var(--jugend-ink)"
            strokeWidth="0.7"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="208,5.5 211,8 208,10.5 205,8"
            fill="var(--jugend-petal-primary)"
            stroke="var(--jugend-ink)"
            strokeWidth="0.7"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </Tag>
    )
  }

  return (
    <Tag
      data-slot="heading"
      data-level={level}
      data-variant={dataVariant ?? "jugend"}
      className={cn(
        ambrosia.className,
        levelSizeClasses[level],
        "tracking-wide",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

export { JugendHeading, type HeadingLevel, type JugendHeadingProps }
