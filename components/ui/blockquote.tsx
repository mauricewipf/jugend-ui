"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

const blockquoteVariants = cva("text-sm sm:text-base leading-relaxed", {
  variants: {
    variant: {
      jugend:
        "relative isolate min-w-0 overflow-visible border-0 bg-transparent text-[var(--jugend-text)] px-8 py-7 sm:px-10 sm:py-8 [&>*:not(svg)]:relative [&>*:not(svg)]:z-10",
      default: "border-l-2 pl-6 italic",
    },
  },
  defaultVariants: {
    variant: "jugend",
  },
})

function QuoteOrnament() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 20"
      className="mb-2 h-5 w-7 text-[var(--jugend-petal-primary)] opacity-85"
      fill="currentColor"
    >
      <path d="M11 3 C6 3 2.5 6.8 2.5 11.5 C2.5 15.2 5 17.8 8.2 17.8 C10.8 17.8 12.6 16 12.6 13.6 C12.6 11.4 10.9 9.8 8.7 9.8 C7.9 9.8 7.2 10 6.6 10.4 C7.1 7.4 9.2 5.4 12.2 4.6 Z" />
      <path d="M24.5 3 C19.5 3 16 6.8 16 11.5 C16 15.2 18.5 17.8 21.7 17.8 C24.3 17.8 26.1 16 26.1 13.6 C26.1 11.4 24.4 9.8 22.2 9.8 C21.4 9.8 20.7 10 20.1 10.4 C20.6 7.4 22.7 5.4 25.7 4.6 Z" />
    </svg>
  )
}

function Blockquote({
  className,
  variant = "jugend",
  author,
  children,
  ...props
}: React.ComponentProps<"blockquote"> &
  VariantProps<typeof blockquoteVariants> & {
    author?: React.ReactNode
  }) {
  const resolved = variant ?? "jugend"
  const isJugend = resolved === "jugend"

  return (
    <blockquote
      data-slot="blockquote"
      data-variant={resolved}
      className={cn(blockquoteVariants({ variant: resolved }), className)}
      {...props}
    >
      {isJugend && <JugendFrameOverlay frameStyle="jugend" scale="tile" />}
      {isJugend && <QuoteOrnament />}
      <div className={cn(isJugend && "italic")}>{children}</div>
      {author && (
        <footer
          data-slot="blockquote-author"
          className={cn(
            "mt-3 not-italic",
            isJugend
              ? cn(
                  ambrosia.className,
                  "text-lg tracking-wide text-[var(--jugend-muted)]"
                )
              : "text-muted-foreground text-xs"
          )}
        >
          — {author}
        </footer>
      )}
    </blockquote>
  )
}

export { Blockquote, blockquoteVariants }
