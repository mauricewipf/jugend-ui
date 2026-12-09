import React from "react"
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Sparkles, ArrowRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { JugendFrameOverlay } from "@/components/ui/jugend-frame"
import { JugendTheme } from "@/components/ui/jugend-theme"
import { JUGEND_THEMES } from "@/lib/jugend-frame"

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()
  const isPortrait = height > width

  // Frame 0 serves as the video cover thumbnail:
  // - Landscape (16:9): uses jugend-ui-thumbnail.png (with the dark Teaser Card)
  // - Portrait (9:16): native large cover without Teaser Card so typography stays bold on mobile
  if (frame === 0) {
    if (isPortrait) {
      return (
        <AbsoluteFill className="isolate">
          <JugendTheme
            theme="spring"
            mode="light"
            className="w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex items-center justify-center px-12 py-24"
          >
            <div className="relative isolate w-full max-w-[940px] flex flex-col items-center justify-center px-14 py-28 text-center">
              <JugendFrameOverlay
                frameStyle="whiplash"
                scale="card"
                splitLayers
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                  <Badge
                    variant="whiplash"
                    emphasized
                    className="text-base px-6 py-1.5"
                  >
                    <Sparkles className="size-4 mr-1.5" />
                    Art Nouveau · Jugendstil UI
                  </Badge>
                  <Badge variant="iris" className="text-base px-6 py-1.5">
                    Free &amp; Open Source
                  </Badge>
                </div>

                <h1 className="font-display text-[154px] leading-[0.95] tracking-wide text-[var(--jugend-ink)]">
                  jugend-ui
                </h1>

                <p className="mt-8 text-[28px] leading-relaxed text-[var(--jugend-muted)] max-w-[740px]">
                  Whiplash curves, botanical SVG frames, and seasonal Light
                  &amp; Dark palettes built on{" "}
                  <span className="text-[var(--jugend-ink)] font-bold">
                    shadcn/ui
                  </span>
                  .
                </p>

                <div className="mt-12 flex flex-col items-center gap-7">
                  <Button
                    variant="dragonfly"
                    size="xxl"
                    emphasized
                    className="text-xl px-12 py-4"
                  >
                    jugend-ui.vercel.app
                  </Button>

                  <div className="flex items-center gap-3.5">
                    {JUGEND_THEMES.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center -space-x-1.5 rounded-full border border-[var(--jugend-ink)]/20 bg-[var(--jugend-surface)] px-3 py-1.5"
                      >
                        <span
                          className="size-5 rounded-full border border-black/15"
                          style={{ backgroundColor: t.swatches.light[2] }}
                        />
                        <span
                          className="size-5 rounded-full border border-black/15"
                          style={{ backgroundColor: t.swatches.dark[0] }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </JugendTheme>
        </AbsoluteFill>
      )
    }

    return (
      <AbsoluteFill className="isolate bg-[#f7f2e7] flex items-center justify-center">
        <Img
          src={staticFile("images/jugend-ui-thumbnail.png")}
          className="w-full h-full object-contain"
        />
      </AbsoluteFill>
    )
  }

  // Phase 1 (1–78): Sterile monochrome "every web app looks the same" (~2.6s)
  const hookOpacity = interpolate(frame, [1, 13], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const hookY = interpolate(frame, [1, 17], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  })

  // Phase 2 (78–112): Organic iris wipe reveals the Art Nouveau world
  const revealProgress = interpolate(frame, [78, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  })
  const revealRadius = interpolate(revealProgress, [0, 1], [0, 125])

  // Title & badge stagger after reveal starts
  const titleSpring = spring({
    frame: frame - 94,
    fps,
    config: { damping: 18, stiffness: 90 },
  })
  const titleY = interpolate(titleSpring, [0, 1], [34, 0])
  const titleOpacity = interpolate(frame, [92, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  const subOpacity = interpolate(frame, [110, 126], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const subY = interpolate(frame, [110, 128], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  })

  const badgesOpacity = interpolate(frame, [126, 144], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const badgesY = interpolate(frame, [126, 144], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  })

  return (
    <AbsoluteFill className="isolate">
      {/* Layer 1: Generic monochrome SaaS UI (plain system-ui for contrast) */}
      <AbsoluteFill
        style={{
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
        className="bg-neutral-100 flex flex-col items-center justify-center px-12"
      >
        <div
          style={{
            opacity: hookOpacity,
            transform: `translateY(${hookY}px)`,
          }}
          className="flex flex-col items-center gap-10 text-center"
        >
          <p
            className={
              isPortrait
                ? "text-neutral-500 text-4xl font-medium tracking-tight max-w-2xl leading-snug"
                : "text-neutral-500 text-3xl font-medium tracking-tight"
            }
          >
            Tired of every web app looking the same?
          </p>

          <div
            className={
              isPortrait
                ? "w-[820px] rounded-2xl border border-neutral-300 bg-white p-10 shadow-sm flex flex-col gap-6"
                : "w-[540px] rounded-xl border border-neutral-300 bg-white p-8 shadow-sm flex flex-col gap-5"
            }
          >
            <div className="flex items-center justify-between">
              <div className="h-6 w-48 rounded bg-neutral-200" />
              <div className="h-7 w-24 rounded-full bg-neutral-100 border border-neutral-200" />
            </div>
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-neutral-100" />
              <div className="h-4 w-4/5 rounded bg-neutral-100" />
            </div>
            <div className="pt-2 flex gap-4">
              <div className="h-11 w-36 rounded-lg bg-neutral-900" />
              <div className="h-11 w-32 rounded-lg border border-neutral-300 bg-white" />
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Layer 2: Art Nouveau Reveal (Spring Light — Mucha Koralle) */}
      <AbsoluteFill
        style={{
          clipPath: `circle(${revealRadius}% at 50% 50%)`,
        }}
      >
        <JugendTheme
          theme="spring"
          mode="light"
          className={
            isPortrait
              ? "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex items-center justify-center px-12 py-24"
              : "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex items-center justify-center p-16"
          }
        >
          {/* Centered procedural Jugendstil Dragonfly Hero Panel */}
          <div
            className={
              isPortrait
                ? "relative isolate w-full max-w-[940px] flex flex-col items-center justify-center px-14 py-28"
                : "relative isolate w-full max-w-[1440px] flex flex-col items-center justify-center px-24 py-20"
            }
          >
            <JugendFrameOverlay
              frameStyle="dragonfly"
              scale="card"
              splitLayers
            />

            <div className="relative z-10 flex flex-col items-center text-center max-w-5xl">
              {/* Top Eyebrow Badge */}
              <div
                style={{
                  opacity: titleOpacity,
                  transform: `translateY(${titleY * 0.5}px)`,
                }}
                className="mb-8"
              >
                <Badge
                  variant="whiplash"
                  emphasized
                  className={
                    isPortrait
                      ? "px-7 py-2 text-lg"
                      : "px-6 py-1.5 text-base"
                  }
                >
                  <Sparkles className="size-4 mr-1.5" />
                  Release v0.3.0
                </Badge>
              </div>

              {/* Hero Title in Ambrosia */}
              <h1
                style={{
                  opacity: titleOpacity,
                  transform: `translateY(${titleY}px)`,
                }}
                className={
                  isPortrait
                    ? "font-display text-[134px] leading-[1.02] tracking-wide text-[var(--jugend-ink)]"
                    : "font-display text-[138px] leading-[1.02] tracking-wide text-[var(--jugend-ink)]"
                }
              >
                jugend-ui
              </h1>

              {/* Subtitle */}
              <p
                style={{
                  opacity: subOpacity,
                  transform: `translateY(${subY}px)`,
                }}
                className={
                  isPortrait
                    ? "mt-8 text-[26px] leading-relaxed text-[var(--jugend-muted)] max-w-2xl"
                    : "mt-5 text-[24px] leading-relaxed text-[var(--jugend-muted)] max-w-3xl"
                }
              >
                Art Nouveau / Jugendstil UI components built on{" "}
                <span className="text-[var(--jugend-ink)] font-bold">
                  shadcn/ui
                </span>
                . Procedural inline-SVG frames &amp; 4 curated Light/Dark themes.
              </p>

              {/* Feature Pills & Preview CTA */}
              <div
                style={{
                  opacity: badgesOpacity,
                  transform: `translateY(${badgesY}px)`,
                }}
                className={
                  isPortrait
                    ? "mt-14 flex flex-col items-center gap-5 w-full"
                    : "mt-11 flex items-center gap-6"
                }
              >
                <Button
                  variant="dragonfly"
                  size="xxl"
                  emphasized
                  className={
                    isPortrait
                      ? "text-lg px-10 py-4 w-[360px]"
                      : "text-base px-8 py-3.5"
                  }
                >
                  22 Components
                  <ArrowRight className="size-5 ml-1" />
                </Button>
                <div className={isPortrait ? "flex items-center gap-5" : "contents"}>
                  <Button
                    variant="jugend"
                    size="xxl"
                    className={
                      isPortrait
                        ? "text-base px-7 py-3.5"
                        : "text-base px-8 py-3.5"
                    }
                  >
                    5 Organic Frame Styles
                  </Button>
                  <Button
                    variant="iris"
                    size="xxl"
                    className={
                      isPortrait
                        ? "text-base px-7 py-3.5"
                        : "text-base px-8 py-3.5"
                    }
                  >
                    MIT Open Source
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </JugendTheme>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
