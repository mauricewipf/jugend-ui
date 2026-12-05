import * as React from "react"

import type { JugendMode, JugendThemeId } from "@/lib/jugend-frame"

export interface JugendThemeProps extends React.ComponentProps<"div"> {
  theme?: JugendThemeId
  mode?: JugendMode
}

/**
 * Pure server-compatible section wrapper for scoping a Jugend UI theme and/or
 * light/dark mode to any subtree via CSS custom properties.
 */
export function JugendTheme({ theme, mode, ...props }: JugendThemeProps) {
  return (
    <div
      data-jugend-theme={theme}
      data-jugend-mode={mode}
      {...props}
    />
  )
}
