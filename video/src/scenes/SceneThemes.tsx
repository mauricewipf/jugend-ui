import React from "react"
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Moon, Palette, Sparkles, Sun } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { JugendTheme } from "@/components/ui/jugend-theme"
import { Progress } from "@/components/ui/progress"
import type { JugendMode, JugendThemeId } from "@/lib/jugend-frame"

interface ThemeSlide {
  theme: JugendThemeId
  mode: JugendMode
  label: string
  subtitle: string
}

const THEME_SLIDES: ThemeSlide[] = [
  {
    theme: "spring",
    mode: "light",
    label: "Spring · Light",
    subtitle: "Mucha Koralle",
  },
  {
    theme: "spring",
    mode: "dark",
    label: "Spring · Dark",
    subtitle: "Salbei · Bunt",
  },
  {
    theme: "autumn",
    mode: "dark",
    label: "Autumn · Dark",
    subtitle: "Mucha Bordeaux",
  },
  {
    theme: "winter",
    mode: "dark",
    label: "Winter · Dark",
    subtitle: "Mitternacht Pfau",
  },
  {
    theme: "summer",
    mode: "dark",
    label: "Summer · Dark",
    subtitle: "Nacht Bernstein",
  },
]

const FRAMES_PER_SLIDE = 48
const WIPE_DURATION = 16

const ThemeStage: React.FC<{
  slide: ThemeSlide
  slideIndex: number
  progressValue: number
  isPortrait: boolean
}> = ({ slide, slideIndex, progressValue, isPortrait }) => {
  const isDark = slide.mode === "dark"

  return (
    <JugendTheme
      theme={slide.theme}
      mode={slide.mode}
      className={
        isPortrait
          ? "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex flex-col justify-between px-12 pt-28 pb-24"
          : "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex flex-col justify-between px-24 py-14"
      }
    >
      {/* Top Bar: Theme indicator + Live Swatches */}
      <div
        className={
          isPortrait
            ? "flex flex-col items-center gap-5 text-center"
            : "flex items-center justify-between"
        }
      >
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--jugend-muted)] font-bold mb-2">
            CSS light-dark() &amp; Scoped Themes
          </p>
          <div
            className={
              isPortrait
                ? "flex flex-wrap items-center justify-center gap-4"
                : "flex items-center gap-5"
            }
          >
            <h2 className="font-display text-6xl text-[var(--jugend-ink)] leading-none">
              {slide.subtitle}
            </h2>
            <Badge variant="whiplash" emphasized className="text-sm px-4 py-1">
              {isDark ? (
                <Moon className="size-4 mr-1.5" />
              ) : (
                <Sun className="size-4 mr-1.5" />
              )}
              {slide.label}
            </Badge>
          </div>
        </div>

        {/* Live Color Token Swatches */}
        <div className="flex items-center gap-3">
          {[
            "--jugend-ink",
            "--jugend-petal-primary",
            "--jugend-center",
            "--jugend-stem",
            "--jugend-surface",
          ].map((token) => (
            <div
              key={token}
              className="size-10 rounded-full border-2 border-[var(--jugend-ink)]/40 shadow-sm"
              style={{ backgroundColor: `var(${token})` }}
            />
          ))}
        </div>
      </div>

      {/* Main Showcase Composition */}
      <div
        className={
          isPortrait
            ? "flex flex-col items-center gap-10 my-auto"
            : "grid grid-cols-12 gap-10 items-center my-auto"
        }
      >
        {/* Flagship Interactive Card */}
        <div className={isPortrait ? "w-full" : "col-span-8"}>
          <Card
            variant="jugend"
            className={
              isPortrait ? "px-10 pt-14 pb-11" : "px-12 pt-14 pb-11"
            }
          >
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <CardTitle style={{ fontSize: 36, lineHeight: 1.15 }}>
                  Secession Pavilion
                </CardTitle>
                <Badge
                  variant="dragonfly"
                  emphasized
                  className="text-xs px-4 py-1"
                >
                  <Palette className="size-3.5 mr-1.5" />
                  theme=&quot;{slide.theme}&quot;
                </Badge>
              </div>
              <CardDescription className="text-base pt-1.5 leading-relaxed">
                Every SVG stroke, petal fill, and shadcn token adapts
                automatically via CSS custom properties.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6 pt-4">
              {/* Botanical Iris Progress Bar — strictly linear, zero CSS transition wobble */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[var(--jugend-muted)]">
                  <span>Botanical Progress (variant=&quot;iris&quot;)</span>
                  <span className="tabular-nums inline-block w-14 text-right text-[var(--jugend-ink)]">
                    {Math.round(progressValue)}%
                  </span>
                </div>
                <Progress
                  variant="iris"
                  value={progressValue}
                  className="h-12"
                />
              </div>

              {/* Input + Action Row */}
              <div className="grid grid-cols-12 gap-4 items-center pt-1">
                <div className="col-span-8">
                  <Input
                    readOnly
                    value={`<JugendTheme theme="${slide.theme}" mode="${slide.mode}">`}
                    className="h-12 text-sm px-4 bg-[var(--jugend-bg)]/60"
                  />
                </div>
                <div className="col-span-4 flex justify-end">
                  <Button
                    variant="dragonfly"
                    size="xl"
                    emphasized
                    className="w-full"
                  >
                    <Sparkles className="size-4 mr-1.5" />
                    Apply Theme
                  </Button>
                </div>
              </div>
            </CardContent>

            <CardFooter className="pt-4 justify-between">
              <div className="flex gap-4">
                <Button variant="whiplash" size="lg">
                  Explore Tokens
                </Button>
                <Button variant="iris" size="lg">
                  View Source
                </Button>
              </div>
              <span className="text-xs tabular-nums text-[var(--jugend-muted)]">
                0{slideIndex + 1} / 0{THEME_SLIDES.length}
              </span>
            </CardFooter>
          </Card>
        </div>

        {/* Theme-reactive Butterfly Teaser Poster */}
        <div
          className={
            isPortrait
              ? "flex justify-center"
              : "col-span-4 flex justify-center"
          }
        >
          <Card
            variant="teaser"
            className={isPortrait ? "w-[370px]" : "w-[380px]"}
          >
            <CardHeader>
              <p className="text-[10px] uppercase tracking-[0.1em] text-[var(--jugend-muted)] font-bold">
                {slide.theme.toUpperCase()} PALETTE
              </p>
              <CardTitle
                style={{ fontSize: 30, lineHeight: 1.15 }}
                className="mt-2"
              >
                {slide.subtitle}
              </CardTitle>
              <CardDescription className="text-xs mt-3 leading-relaxed">
                Inline SVG paths recolor live with zero runtime JS overhead.
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-5">
              <Button variant="canopy" size="sm" emphasized>
                Preview
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Theme Dots */}
      <div className="flex items-center justify-center gap-3">
        {THEME_SLIDES.map((s, idx) => (
          <div
            key={`${s.theme}-${s.mode}`}
            className="h-2 rounded-full"
            style={{
              width: idx === slideIndex ? 44 : 12,
              backgroundColor:
                idx === slideIndex
                  ? "var(--jugend-ink)"
                  : "color-mix(in oklab, var(--jugend-ink) 28%, transparent)",
            }}
          />
        ))}
      </div>
    </JugendTheme>
  )
}

export const SceneThemes: React.FC = () => {
  const frame = useCurrentFrame()
  const { width, height } = useVideoConfig()
  const isPortrait = height > width

  // Strictly linear, constant-speed progress across all 240 frames — zero stutter or wobble
  const progressValue = interpolate(frame, [0, 240], [16, 96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  // Determine current base slide and incoming wipe slide
  const currentIdx = Math.min(
    THEME_SLIDES.length - 1,
    Math.floor(frame / FRAMES_PER_SLIDE)
  )
  const localFrame = frame - currentIdx * FRAMES_PER_SLIDE
  const nextIdx = Math.min(THEME_SLIDES.length - 1, currentIdx + 1)

  const wipeStart = FRAMES_PER_SLIDE - WIPE_DURATION
  const isWiping = nextIdx !== currentIdx && localFrame >= wipeStart
  const wipeProgress = isWiping
    ? interpolate(localFrame, [wipeStart, FRAMES_PER_SLIDE], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      })
    : 0

  // Diagonal curtain sweep from left to right
  const xTop = interpolate(wipeProgress, [0, 1], [-15, 115])
  const xBottom = interpolate(wipeProgress, [0, 1], [-30, 100])

  return (
    <AbsoluteFill className="isolate">
      {/* Pre-mount all 5 theme stages from frame 0 so every ResizeObserver
          (JugendFrameOverlay + IrisProgressOverlay) is already measured and
          pixel-locked before any diagonal wipe begins. */}
      {THEME_SLIDES.map((slide, idx) => {
        const isCurrent = idx === currentIdx
        const isIncoming = isWiping && idx === nextIdx

        return (
          <AbsoluteFill
            key={`${slide.theme}-${slide.mode}`}
            style={{
              zIndex: isIncoming ? 20 : isCurrent ? 10 : 0,
              clipPath: isIncoming
                ? `polygon(0% 0%, ${xTop}% 0%, ${xBottom}% 100%, 0% 100%)`
                : undefined,
            }}
          >
            <ThemeStage
              slide={slide}
              slideIndex={idx}
              progressValue={progressValue}
              isPortrait={isPortrait}
            />
          </AbsoluteFill>
        )
      })}
    </AbsoluteFill>
  )
}
