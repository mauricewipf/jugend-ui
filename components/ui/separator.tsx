"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Separator as SeparatorPrimitive } from "radix-ui"
import * as React from "react"

import { cn } from "@/lib/utils"

const organicRuleBase =
  "flex items-center gap-2 bg-transparent text-[var(--jugend-stem)] data-horizontal:h-5 data-vertical:flex-col data-vertical:w-5 data-vertical:h-full"

const whiplashRuleBase =
  "flex items-center gap-0 bg-transparent text-[var(--jugend-stem)] data-horizontal:h-4 data-vertical:flex-col data-vertical:w-4 data-vertical:h-full"

const fleuronRuleBase =
  "flex items-center gap-3 bg-transparent text-[var(--jugend-stem)] data-horizontal:h-6 data-vertical:flex-col data-vertical:w-6 data-vertical:h-full"

const separatorVariants = cva(
  "shrink-0 data-horizontal:w-full data-vertical:self-stretch",
  {
    variants: {
      variant: {
        jugend: organicRuleBase,
        whiplash: whiplashRuleBase,
        canopy: fleuronRuleBase,
        iris: fleuronRuleBase,
        dragonfly: fleuronRuleBase,
        default: "bg-border data-horizontal:h-px data-vertical:w-px",
      },
    },
    defaultVariants: {
      variant: "jugend",
    },
  }
)

function FinialBud({ vertical }: { vertical: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 14"
      className={cn("h-3.5 w-9 shrink-0", vertical && "rotate-90")}
      fill="none"
    >
      <path
        d="M1 7 C6 7, 10 3, 18 7 C26 11, 30 7, 35 7"
        stroke="var(--jugend-ink)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M12 7 C14.5 3.5, 21.5 3.5, 24 7 C21.5 10.5, 14.5 10.5, 12 7 Z"
        fill="var(--jugend-accent-fill)"
        stroke="var(--jugend-ink)"
        strokeWidth="1.0"
      />
      <circle cx="18" cy="7" r="1.8" fill="var(--jugend-center)" />
    </svg>
  )
}

function FleuronMedallion({ vertical }: { vertical: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 20"
      className={cn("h-5 w-16 shrink-0", vertical && "rotate-90")}
      fill="none"
    >
      <path
        d="M2 10 C10 10 14 4 21 5 C25 5.6 27 8 32 10 C27 12 25 14.4 21 15 C14 16 10 10 2 10 Z"
        fill="var(--jugend-stem)"
        stroke="var(--jugend-ink)"
        strokeWidth="0.9"
      />
      <path
        d="M62 10 C54 10 50 4 43 5 C39 5.6 37 8 32 10 C37 12 39 14.4 43 15 C50 16 54 10 62 10 Z"
        fill="var(--jugend-stem)"
        stroke="var(--jugend-ink)"
        strokeWidth="0.9"
      />
      <polygon
        points="32,3 38,10 32,17 26,10"
        fill="var(--jugend-petal-primary)"
        stroke="var(--jugend-ink)"
        strokeWidth="0.95"
      />
      <circle
        cx="32"
        cy="10"
        r="2.2"
        fill="var(--jugend-center)"
        stroke="var(--jugend-ink)"
        strokeWidth="0.75"
      />
    </svg>
  )
}

function WhiplashFlourishRule({ vertical }: { vertical: boolean }) {
  if (vertical) {
    return (
      <>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 24"
          className="h-6 w-4 shrink-0"
          fill="none"
        >
          <path
            d="M8 2 V24"
            stroke="var(--jugend-ink)"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M8 16 V24"
            stroke="var(--jugend-stem)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon
            points="5,12 8,9 11,12 8,15"
            fill="var(--jugend-petal-primary)"
            stroke="var(--jugend-ink)"
            strokeWidth="0.75"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 100"
          preserveAspectRatio="none"
          className="w-4 flex-1"
          fill="none"
        >
          <path
            d="M8 0 V100"
            stroke="var(--jugend-ink)"
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M8 0 C8 35 13.2 65 10.8 100"
            stroke="var(--jugend-stem)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 64"
          className="h-16 w-4 shrink-0"
          fill="none"
        >
          <path
            d="M8 0 V10 C8 18 2.2 23 2.2 32 C2.2 41 8 46 8 54 V64"
            stroke="var(--jugend-ink)"
            strokeWidth="1.15"
          />
          <path
            d="M10.8 0 C9.8 8 13.5 19 13.5 32 C13.5 45 9.8 56 10.8 64"
            stroke="var(--jugend-stem)"
            strokeWidth="1.5"
          />
          <polygon
            points="2.2,32 8,26 13.8,32 8,38"
            fill="var(--jugend-center)"
            stroke="var(--jugend-ink)"
            strokeWidth="0.9"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 100"
          preserveAspectRatio="none"
          className="w-4 flex-1"
          fill="none"
        >
          <path
            d="M8 0 V100"
            stroke="var(--jugend-ink)"
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M10.8 0 C13.2 35 8 65 8 100"
            stroke="var(--jugend-stem)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 24"
          className="h-6 w-4 shrink-0"
          fill="none"
        >
          <path
            d="M8 0 V22"
            stroke="var(--jugend-ink)"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M8 0 V8"
            stroke="var(--jugend-stem)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon
            points="5,12 8,9 11,12 8,15"
            fill="var(--jugend-petal-primary)"
            stroke="var(--jugend-ink)"
            strokeWidth="0.75"
          />
        </svg>
      </>
    )
  }

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 16"
        className="h-4 w-6 shrink-0"
        fill="none"
      >
        <path
          d="M2 8 H24"
          stroke="var(--jugend-ink)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M16 8 H24"
          stroke="var(--jugend-stem)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <polygon
          points="12,5 15,8 12,11 9,8"
          fill="var(--jugend-petal-primary)"
          stroke="var(--jugend-ink)"
          strokeWidth="0.75"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 16"
        preserveAspectRatio="none"
        className="h-4 flex-1"
        fill="none"
      >
        <path
          d="M0 8 H100"
          stroke="var(--jugend-ink)"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 8 C35 8 65 13.2 100 10.8"
          stroke="var(--jugend-stem)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 64 16"
        className="h-4 w-16 shrink-0"
        fill="none"
      >
        <path
          d="M0 8 H10 C18 8 23 2.2 32 2.2 C41 2.2 46 8 54 8 H64"
          stroke="var(--jugend-ink)"
          strokeWidth="1.15"
        />
        <path
          d="M0 10.8 C8 9.8 19 13.5 32 13.5 C45 13.5 56 9.8 64 10.8"
          stroke="var(--jugend-stem)"
          strokeWidth="1.5"
        />
        <polygon
          points="32,2.2 38,8 32,13.8 26,8"
          fill="var(--jugend-center)"
          stroke="var(--jugend-ink)"
          strokeWidth="0.9"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 16"
        preserveAspectRatio="none"
        className="h-4 flex-1"
        fill="none"
      >
        <path
          d="M0 8 H100"
          stroke="var(--jugend-ink)"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 10.8 C35 13.2 65 8 100 8"
          stroke="var(--jugend-stem)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 16"
        className="h-4 w-6 shrink-0"
        fill="none"
      >
        <path
          d="M0 8 H22"
          stroke="var(--jugend-ink)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M0 8 H8"
          stroke="var(--jugend-stem)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <polygon
          points="12,5 15,8 12,11 9,8"
          fill="var(--jugend-petal-primary)"
          stroke="var(--jugend-ink)"
          strokeWidth="0.75"
        />
      </svg>
    </>
  )
}

function Separator({
  className,
  variant = "jugend",
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root> &
  VariantProps<typeof separatorVariants>) {
  const resolved = variant ?? "jugend"
  const isVertical = orientation === "vertical"
  const isFleuron =
    resolved === "canopy" || resolved === "iris" || resolved === "dragonfly"

  if (resolved === "whiplash") {
    return (
      <SeparatorPrimitive.Root
        data-slot="separator"
        data-variant={resolved}
        decorative={decorative}
        orientation={orientation}
        className={cn(separatorVariants({ variant: resolved }), className)}
        {...props}
      >
        <WhiplashFlourishRule vertical={isVertical} />
      </SeparatorPrimitive.Root>
    )
  }

  if (resolved !== "default") {
    return (
      <SeparatorPrimitive.Root
        data-slot="separator"
        data-variant={resolved}
        decorative={decorative}
        orientation={orientation}
        className={cn(separatorVariants({ variant: resolved }), className)}
        {...props}
      >
        <span
          aria-hidden="true"
          className={cn(
            "flex-1 opacity-85",
            isVertical
              ? "w-[1.5px] bg-gradient-to-b from-transparent via-[var(--jugend-stem)] to-[var(--jugend-ink)]"
              : "h-[1.5px] bg-gradient-to-r from-transparent via-[var(--jugend-stem)] to-[var(--jugend-ink)]"
          )}
        />
        {isFleuron ? (
          <FleuronMedallion vertical={isVertical} />
        ) : (
          <FinialBud vertical={isVertical} />
        )}
        <span
          aria-hidden="true"
          className={cn(
            "flex-1 opacity-85",
            isVertical
              ? "w-[1.5px] bg-gradient-to-t from-transparent via-[var(--jugend-stem)] to-[var(--jugend-ink)]"
              : "h-[1.5px] bg-gradient-to-l from-transparent via-[var(--jugend-stem)] to-[var(--jugend-ink)]"
          )}
        />
      </SeparatorPrimitive.Root>
    )
  }

  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      data-variant={resolved}
      decorative={decorative}
      orientation={orientation}
      className={cn(separatorVariants({ variant: resolved }), className)}
      {...props}
    />
  )
}

export { Separator, separatorVariants }
