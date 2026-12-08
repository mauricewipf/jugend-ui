import React from "react"
import { AbsoluteFill } from "remotion"
import { ArrowRight, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { JugendFrameOverlay } from "@/components/ui/jugend-frame"
import { JugendTheme } from "@/components/ui/jugend-theme"
import { JUGEND_THEMES } from "@/lib/jugend-frame"

export const JugendUIThumbnail: React.FC = () => {
  return (
    <AbsoluteFill className="isolate">
      <JugendTheme
        theme="spring"
        mode="light"
        className="w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex items-center justify-center p-9"
      >
        {/* Outer Whiplash Frame */}
        <div className="relative isolate w-full h-full flex items-center justify-between px-14 py-10">
          <JugendFrameOverlay frameStyle="whiplash" scale="card" splitLayers />

          {/* Left: Hero Brand & Value Prop */}
          <div className="relative z-10 flex flex-col items-start max-w-[650px]">
            <div className="flex items-center gap-3 mb-5">
              <Badge variant="whiplash" emphasized className="text-xs px-4 py-1">
                <Sparkles className="size-3.5 mr-1.5" />
                Release v0.3.0
              </Badge>
              <Badge variant="iris" className="text-xs px-4 py-1">
                22 Components · MIT
              </Badge>
            </div>

            <h1 className="font-display text-[112px] leading-[0.95] tracking-wide text-[var(--jugend-ink)]">
              jugend-ui
            </h1>

            <p className="mt-4 text-[21px] leading-relaxed text-[var(--jugend-muted)] max-w-[560px]">
              Art Nouveau / Jugendstil UI components built on{" "}
              <span className="text-[var(--jugend-ink)] font-bold">
                shadcn/ui
              </span>
              . Procedural inline-SVG frames &amp; 4 Light/Dark themes.
            </p>

            {/* Bottom Row: CTA + 4 Season Theme Swatches */}
            <div className="mt-7 flex items-center gap-6">
              <Button variant="dragonfly" size="xl" emphasized className="text-sm px-7">
                jugend-ui.vercel.app
                <ArrowRight className="size-4 ml-1" />
              </Button>

              <div className="flex items-center gap-2.5">
                {JUGEND_THEMES.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center -space-x-1.5 rounded-full border border-[var(--jugend-ink)]/20 bg-[var(--jugend-surface)] px-2 py-1"
                  >
                    <span
                      className="size-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: t.swatches.light[2] }}
                    />
                    <span
                      className="size-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: t.swatches.dark[0] }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Scoped Dark Mode Butterfly Teaser Poster for Instant Light/Dark Contrast */}
          <div className="relative z-10 flex items-center justify-center pr-2">
            <JugendTheme
              theme="autumn"
              mode="dark"
              className="rounded-2xl bg-[var(--jugend-bg)] p-4 shadow-xl border border-[var(--jugend-ink)]/25"
            >
              <Card variant="teaser" className="w-[275px]">
                <CardHeader>
                  <p className="text-[9px] uppercase tracking-[0.12em] text-[var(--jugend-muted)] font-bold">
                    AUTUMN THEME
                  </p>
                  <CardTitle
                    style={{ fontSize: 22, lineHeight: 1.15 }}
                    className="mt-1.5"
                  >
                    Mucha Bordeaux
                  </CardTitle>
                  <CardDescription className="text-[10px] mt-2 leading-relaxed pr-2">
                    5 organic SVG frame styles &amp; live CSS tokens.
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-4">
                  <Button variant="whiplash" size="xs" emphasized>
                    Explore
                  </Button>
                </CardContent>
              </Card>
            </JugendTheme>
          </div>
        </div>
      </JugendTheme>
    </AbsoluteFill>
  )
}
