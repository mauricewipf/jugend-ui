"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import * as React from "react"

import {
  JUGEND_THEMES,
  type JugendMode,
  type JugendThemeId,
} from "@/lib/jugend-frame"
import { cn } from "@/lib/utils"

function isThemeId(value: string | null | undefined): value is JugendThemeId {
  return (
    value === "spring" ||
    value === "summer" ||
    value === "autumn" ||
    value === "winter"
  )
}

export function useJugendThemeState(initialTheme?: string | null) {
  const [theme, setThemeState] = React.useState<JugendThemeId>(() =>
    isThemeId(initialTheme) ? initialTheme : "spring"
  )
  const [mode, setModeState] = React.useState<JugendMode>("light")

  React.useEffect(() => {
    const root = document.documentElement
    const currentMode: JugendMode = root.classList.contains("dark")
      ? "dark"
      : "light"
    setModeState(currentMode)

    if (isThemeId(initialTheme)) {
      root.setAttribute("data-jugend-theme", initialTheme)
      setThemeState(initialTheme)
      try {
        localStorage.setItem("jugend-theme", initialTheme)
      } catch {
        // ignore storage restrictions
      }
      return
    }

    const attr = root.getAttribute("data-jugend-theme")
    if (isThemeId(attr)) {
      setThemeState(attr)
    }
  }, [initialTheme])

  const setTheme = React.useCallback((next: JugendThemeId) => {
    setThemeState(next)
    document.documentElement.setAttribute("data-jugend-theme", next)
    try {
      localStorage.setItem("jugend-theme", next)
    } catch {
      // ignore storage restrictions
    }
  }, [])

  const toggleMode = React.useCallback(() => {
    setModeState((prev) => {
      const next: JugendMode = prev === "dark" ? "light" : "dark"
      document.documentElement.classList.toggle("dark", next === "dark")
      try {
        localStorage.setItem("jugend-mode", next)
      } catch {
        // ignore storage restrictions
      }
      return next
    })
  }, [])

  return { theme, mode, setTheme, toggleMode }
}

export function ModeToggleButton({
  mode,
  onToggle,
  className,
}: {
  mode: JugendMode
  onToggle: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--jugend-ink)]/30 bg-[var(--jugend-surface)] px-3 text-xs font-medium text-[var(--jugend-text)] transition-colors hover:bg-[var(--jugend-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jugend-stroke-accent)]",
        className
      )}
    >
      {mode === "dark" ? (
        <>
          <SunIcon className="size-3.5" />
          <span>Light</span>
        </>
      ) : (
        <>
          <MoonIcon className="size-3.5" />
          <span>Dark</span>
        </>
      )}
    </button>
  )
}

export function ThemeSwitcherBar({
  theme,
  mode,
  onThemeChange,
  onModeToggle,
  className,
}: {
  theme: JugendThemeId
  mode: JugendMode
  onThemeChange: (theme: JugendThemeId) => void
  onModeToggle: () => void
  className?: string
}) {
  const activeMeta =
    JUGEND_THEMES.find((t) => t.id === theme) ?? JUGEND_THEMES[0]

  return (
    <div
      className={cn("flex flex-wrap items-center gap-2", className)}
      role="group"
      aria-label="Theme and color mode controls"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {JUGEND_THEMES.map((item) => {
          const active = item.id === theme
          const swatches =
            mode === "dark" ? item.swatches.dark : item.swatches.light
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onThemeChange(item.id)}
              aria-pressed={active}
              className={cn(
                "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jugend-stroke-accent)]",
                active
                  ? "border-[var(--jugend-ink)] bg-[var(--jugend-ink)] text-[var(--jugend-surface)]"
                  : "border-[var(--jugend-ink)]/30 bg-[var(--jugend-surface)] text-[var(--jugend-text)] hover:bg-[var(--jugend-surface-hover)]"
              )}
            >
              <span className="inline-flex -space-x-1" aria-hidden="true">
                {swatches.map((hex, i) => (
                  <span
                    key={i}
                    style={{ backgroundColor: hex }}
                    className="size-2.5 rounded-full border border-black/25"
                  />
                ))}
              </span>
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      <ModeToggleButton mode={mode} onToggle={onModeToggle} />

      <span className="hidden text-xs text-[var(--jugend-muted)] lg:inline">
        {mode === "dark" ? activeMeta.darkName : activeMeta.lightName}
      </span>
    </div>
  )
}
