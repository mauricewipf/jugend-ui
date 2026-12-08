"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import * as React from "react"

import { cn } from "@/lib/utils"

import { JugendFrameOverlay } from "./jugend-frame"

type ButtonGroupVariant = "jugend" | "default"
type ButtonGroupOrientation = "horizontal" | "vertical"

const ButtonGroupContext = React.createContext<{
  variant: ButtonGroupVariant
  orientation: ButtonGroupOrientation
}>({
  variant: "jugend",
  orientation: "horizontal",
})

const jugendItemReset = [
  "[&>[data-slot=button]>[data-jugend-svg]]:hidden",
  "[&>[data-slot=button]]:min-h-0",
  "[&>[data-slot=button]]:rounded-none",
  "[&>[data-slot=button]]:border-0",
  "[&>[data-slot=button]]:bg-transparent",
  "[&>[data-slot=button]]:text-[var(--jugend-text)]",
  "[&>[data-slot=button]]:shadow-none",
  "[&>[data-slot=button]]:not-data-[size^=icon]:px-4",
  "[&>[data-slot=button][data-size=icon]]:size-9",
  "[&>[data-slot=button]]:hover:translate-y-0",
  "[&>[data-slot=button]]:hover:bg-[var(--jugend-surface-hover)]",
  "[&>[data-slot=button]]:active:scale-100",
  "[&>[data-slot=button]]:transition-colors",
  "[&>[data-slot=button]]:focus-visible:outline-2",
  "[&>[data-slot=button]]:focus-visible:-outline-offset-2",
  "[&>[data-slot=button]]:focus-visible:outline-[var(--jugend-stroke-accent)]",
  "[&>[data-slot=button][data-emphasized=true]]:bg-[var(--jugend-emphasized-bg)]",
  "[&>[data-slot=button][data-emphasized=true]]:font-semibold",
  "[&>[data-slot=button][data-emphasized=true]]:hover:bg-[var(--jugend-emphasized-hover)]",
  "[&>[data-slot=button][aria-pressed=true]]:bg-[var(--jugend-emphasized-bg)]",
  "[&>[data-slot=button][aria-pressed=true]]:font-semibold",
  "[&>[data-slot=button][aria-pressed=true]]:hover:bg-[var(--jugend-emphasized-hover)]",
  "[&>[data-slot=button][data-active=true]]:bg-[var(--jugend-emphasized-bg)]",
  "[&>[data-slot=button][data-active=true]]:font-semibold",
  "[&>[data-slot=button][data-active=true]]:hover:bg-[var(--jugend-emphasized-hover)]",
].join(" ")

const buttonGroupVariants = cva(
  "inline-flex w-fit max-w-full items-stretch has-[>[data-slot=button-group]]:gap-2 [&>[data-slot=button]]:focus-visible:z-10",
  {
    variants: {
      variant: {
        jugend: cn(
          "relative isolate overflow-visible p-[6px] text-[var(--jugend-text)]",
          jugendItemReset
        ),
        default: "",
      },
      orientation: {
        horizontal: "flex-row",
        vertical: "flex-col",
      },
    },
    compoundVariants: [
      {
        variant: "jugend",
        orientation: "horizontal",
        className: [
          "[&>[data-slot=button]+[data-slot=button]]:border-l",
          "[&>[data-slot=button]+[data-slot=button]]:border-[var(--jugend-ink)]/20",
        ].join(" "),
      },
      {
        variant: "jugend",
        orientation: "vertical",
        className: [
          "[&>[data-slot=button]+[data-slot=button]]:border-t",
          "[&>[data-slot=button]+[data-slot=button]]:border-[var(--jugend-ink)]/20",
        ].join(" "),
      },
      {
        variant: "default",
        orientation: "horizontal",
        className:
          "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none",
      },
      {
        variant: "default",
        orientation: "vertical",
        className:
          "[&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none",
      },
    ],
    defaultVariants: {
      variant: "jugend",
      orientation: "horizontal",
    },
  }
)

type ActiveRect = {
  left: number
  top: number
  width: number
  height: number
}

const ACTIVE_ITEM_SELECTOR =
  "[data-slot=button][aria-pressed='true'], [data-slot=button][data-active='true'], [data-slot=button][data-emphasized='true']"

function ActiveCornerAccents({ rect }: { rect: ActiveRect }) {
  const corners = [
    { pos: "top-0 left-0", d: "M 11.3 3.5 C 4.1 3.5, 3.5 4.1, 3.5 10.8" },
    { pos: "top-0 right-0", d: "M 2.7 3.5 C 9.9 3.5, 10.5 4.1, 10.5 10.8" },
    { pos: "bottom-0 right-0", d: "M 2.7 10.5 C 9.9 10.5, 10.5 9.9, 10.5 3.2" },
    { pos: "bottom-0 left-0", d: "M 11.3 10.5 C 4.1 10.5, 3.5 9.9, 3.5 3.2" },
  ] as const

  return (
    <div
      aria-hidden="true"
      data-slot="button-group-active-accents"
      className="pointer-events-none absolute z-10 transition-[left,top,width,height] duration-200 ease-out motion-reduce:transition-none"
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      }}
    >
      {corners.map(({ pos, d }) => (
        <svg
          key={pos}
          aria-hidden="true"
          data-jugend-svg=""
          viewBox="0 0 14 14"
          className={cn("absolute size-3.5 overflow-visible", pos)}
          fill="none"
        >
          <path
            d={d}
            stroke="var(--jugend-stroke-accent)"
            strokeWidth={1.15}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  )
}

function ButtonGroup({
  className,
  variant = "jugend",
  orientation = "horizontal",
  asChild = false,
  ref,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof buttonGroupVariants> & {
    asChild?: boolean
  }) {
  const resolvedVariant: ButtonGroupVariant = variant ?? "jugend"
  const resolvedOrientation: ButtonGroupOrientation =
    orientation ?? "horizontal"
  const isJugend = resolvedVariant === "jugend"
  const Comp = asChild ? Slot.Root : "div"

  const innerRef = React.useRef<HTMLDivElement | null>(null)
  const [activeRect, setActiveRect] = React.useState<ActiveRect | null>(null)

  const mergedRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      innerRef.current = node
      if (typeof ref === "function") {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref]
  )

  React.useLayoutEffect(() => {
    if (!isJugend) {
      setActiveRect(null)
      return
    }
    const container = innerRef.current
    if (!container) return

    const measure = () => {
      const activeEl = container.querySelector<HTMLElement>(
        ACTIVE_ITEM_SELECTOR
      )
      if (!activeEl) {
        setActiveRect((prev) => (prev === null ? prev : null))
        return
      }
      const containerBox = container.getBoundingClientRect()
      const activeBox = activeEl.getBoundingClientRect()
      if (activeBox.width < 1 || activeBox.height < 1) {
        setActiveRect((prev) => (prev === null ? prev : null))
        return
      }
      const next: ActiveRect = {
        left: Math.round((activeBox.left - containerBox.left) * 10) / 10,
        top: Math.round((activeBox.top - containerBox.top) * 10) / 10,
        width: Math.round(activeBox.width * 10) / 10,
        height: Math.round(activeBox.height * 10) / 10,
      }
      setActiveRect((prev) =>
        prev &&
        Math.abs(prev.left - next.left) < 0.5 &&
        Math.abs(prev.top - next.top) < 0.5 &&
        Math.abs(prev.width - next.width) < 0.5 &&
        Math.abs(prev.height - next.height) < 0.5
          ? prev
          : next
      )
    }

    measure()
    const rafId = requestAnimationFrame(measure)

    const mo = new MutationObserver(measure)
    mo.observe(container, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-pressed", "data-active", "data-emphasized"],
    })

    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
    ro?.observe(container)

    return () => {
      cancelAnimationFrame(rafId)
      mo.disconnect()
      ro?.disconnect()
    }
  }, [isJugend])

  return (
    <ButtonGroupContext.Provider
      value={{ variant: resolvedVariant, orientation: resolvedOrientation }}
    >
      <Comp
        ref={mergedRef}
        role="group"
        data-slot="button-group"
        data-variant={resolvedVariant}
        data-orientation={resolvedOrientation}
        className={cn(
          buttonGroupVariants({
            variant: resolvedVariant,
            orientation: resolvedOrientation,
          }),
          className
        )}
        {...props}
      >
        {isJugend && (
          <JugendFrameOverlay
            frameStyle="jugend"
            scale="button"
            splitLayers
            hideAccentStrokes
          />
        )}
        {isJugend && activeRect && <ActiveCornerAccents rect={activeRect} />}
        <Slot.Slottable>{children}</Slot.Slottable>
      </Comp>
    </ButtonGroupContext.Provider>
  )
}

function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}) {
  const { variant } = React.useContext(ButtonGroupContext)
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="button-group-text"
      className={cn(
        "inline-flex items-center justify-center gap-1.5 px-3 text-sm font-medium select-none [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        variant === "jugend"
          ? "text-[var(--jugend-muted)]"
          : "bg-muted text-muted-foreground rounded-lg border",
        className
      )}
      {...props}
    />
  )
}

function ButtonGroupSeparator({
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: ButtonGroupOrientation
}) {
  const ctx = React.useContext(ButtonGroupContext)
  const resolvedOrientation: ButtonGroupOrientation =
    orientation ?? (ctx.orientation === "horizontal" ? "vertical" : "horizontal")
  const isVertical = resolvedOrientation === "vertical"

  if (ctx.variant === "jugend") {
    return (
      <div
        role="separator"
        aria-orientation={resolvedOrientation}
        data-slot="button-group-separator"
        className={cn(
          "relative flex shrink-0 items-center justify-center self-stretch",
          isVertical ? "w-px" : "h-px",
          className
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className={cn(
            "bg-[var(--jugend-ink)]/20",
            isVertical ? "h-full w-px" : "h-px w-full"
          )}
        />
        <span
          aria-hidden="true"
          className="absolute size-1 rounded-full bg-[var(--jugend-stem)]"
        />
      </div>
    )
  }

  return (
    <div
      role="separator"
      aria-orientation={resolvedOrientation}
      data-slot="button-group-separator"
      className={cn(
        "bg-input relative shrink-0 self-stretch",
        isVertical ? "w-px" : "h-px",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
  type ButtonGroupOrientation,
  type ButtonGroupVariant,
}
