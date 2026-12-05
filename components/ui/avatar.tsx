"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Avatar as AvatarPrimitive } from "radix-ui"
import * as React from "react"

import { ambrosia } from "@/lib/fonts/ambrosia"
import { cn } from "@/lib/utils"

type AvatarVariant = NonNullable<VariantProps<typeof avatarVariants>["variant"]>

const AvatarVariantContext = React.createContext<AvatarVariant>("jugend")

const avatarVariants = cva("relative flex shrink-0", {
  variants: {
    variant: {
      jugend:
        "isolate inline-flex shrink-0 select-none items-center justify-center overflow-visible rounded-none text-[var(--jugend-text)]",
      default: "overflow-hidden rounded-full",
    },
    size: {
      sm: "size-11 text-sm",
      default: "size-15 text-lg",
      lg: "size-20 text-2xl",
      xl: "size-24 text-3xl",
    },
  },
  defaultVariants: {
    variant: "jugend",
    size: "default",
  },
})

function AvatarMedallionOverlay() {
  return (
    <svg
      aria-hidden="true"
      data-jugend-svg=""
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible"
      fill="none"
    >
      {/* Outer organic botanical halo ring */}
      <circle
        cx="50"
        cy="50"
        r="45.5"
        stroke="var(--jugend-ink)"
        strokeWidth="1.8"
      />
      <circle
        cx="50"
        cy="50"
        r="41"
        stroke="var(--jugend-stem)"
        strokeWidth="1.2"
        strokeDasharray="16 6"
      />
      <circle
        cx="50"
        cy="50"
        r="37.5"
        stroke="var(--jugend-ink)"
        strokeWidth="1.1"
      />
      {/* Top lotus crest */}
      <path
        d="M50 0.5 C53 4.5, 53 8.5, 50 11.5 C47 8.5, 47 4.5, 50 0.5 Z"
        fill="var(--jugend-petal-primary)"
        stroke="var(--jugend-ink)"
        strokeWidth="1.1"
      />
      <path
        d="M44 7.5 C38 6, 33 8, 29 12.5 M56 7.5 C62 6, 67 8, 71 12.5"
        stroke="var(--jugend-stem)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Bottom bud finial */}
      <path
        d="M50 99.5 C52.5 96, 52.5 92.5, 50 90 C47.5 92.5, 47.5 96, 50 99.5 Z"
        fill="var(--jugend-petal-secondary)"
        stroke="var(--jugend-ink)"
        strokeWidth="1.05"
      />
      {/* Left & right golden jewel beads */}
      <circle
        cx="4.5"
        cy="50"
        r="2.6"
        fill="var(--jugend-center)"
        stroke="var(--jugend-ink)"
        strokeWidth="1.0"
      />
      <circle
        cx="95.5"
        cy="50"
        r="2.6"
        fill="var(--jugend-center)"
        stroke="var(--jugend-ink)"
        strokeWidth="1.0"
      />
    </svg>
  )
}

function Avatar({
  className,
  variant = "jugend",
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants>) {
  const resolved = variant ?? "jugend"
  const isJugend = resolved === "jugend"

  return (
    <AvatarVariantContext.Provider value={resolved}>
      <AvatarPrimitive.Root
        data-slot="avatar"
        data-variant={resolved}
        data-size={size}
        className={cn(avatarVariants({ variant: resolved, size }), className)}
        {...props}
      >
        {children}
        {isJugend && <AvatarMedallionOverlay />}
      </AvatarPrimitive.Root>
    </AvatarVariantContext.Provider>
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  const variant = React.useContext(AvatarVariantContext)
  const isJugend = variant === "jugend"

  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "object-cover",
        isJugend
          ? "absolute inset-[12.5%] z-0 size-[75%] rounded-full"
          : "aspect-square size-full",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  const variant = React.useContext(AvatarVariantContext)
  const isJugend = variant === "jugend"

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex items-center justify-center",
        isJugend
          ? cn(
              ambrosia.className,
              "absolute inset-[12.5%] z-0 size-[75%] rounded-full bg-[var(--jugend-pill-bg)] text-[var(--jugend-pill-text)] tracking-wide"
            )
          : "bg-muted size-full rounded-full text-sm font-medium",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn("flex items-center -space-x-2.5", className)}
      {...props}
    />
  )
}

export { Avatar, AvatarFallback, AvatarGroup, AvatarImage, avatarVariants }
