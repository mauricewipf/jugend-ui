import React from "react"
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Bookmark, ChevronRight, Compass, Sparkles } from "lucide-react"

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
import { Heading } from "@/components/ui/heading"
import { JugendTheme } from "@/components/ui/jugend-theme"
import { JUGEND_STYLES } from "@/lib/jugend-frame"

const STEP_FRAMES = 50
const HOLD_FRAMES = 32
const SCROLL_FRAMES = 18

function getScrollIndex(frame: number): number {
  const maxIndex = JUGEND_STYLES.length - 1
  const seg = Math.min(maxIndex, Math.floor(frame / STEP_FRAMES))
  if (seg >= maxIndex) return maxIndex
  const local = frame - seg * STEP_FRAMES
  if (local <= HOLD_FRAMES) return seg
  const t = interpolate(
    local,
    [HOLD_FRAMES, HOLD_FRAMES + SCROLL_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  )
  return seg + t
}

export const SceneFrames: React.FC = () => {
  const frame = useCurrentFrame()
  const { width, height } = useVideoConfig()
  const isPortrait = height > width

  const scrollIndex = getScrollIndex(frame)
  const activeIndex = Math.round(scrollIndex)

  const headerOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  })
  const headerY = interpolate(frame, [0, 16], [18, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  })

  // Reel dimensions adapt cleanly between landscape (left) and portrait (above card)
  const itemHeight = isPortrait ? 82 : 92
  const highlightTop = isPortrait ? 88 : 104
  const reelHeight = isPortrait ? 310 : 580
  const listOffsetY = highlightTop - scrollIndex * itemHeight

  return (
    <AbsoluteFill className="isolate">
      <JugendTheme
        theme="summer"
        mode="light"
        className={
          isPortrait
            ? "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex flex-col justify-between px-12 pt-28 pb-24"
            : "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex flex-col justify-between px-24 py-14"
        }
      >
        {/* Top Header */}
        <div
          style={{
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
          }}
          className={
            isPortrait
              ? "flex flex-col items-center text-center gap-3"
              : "flex items-end justify-between"
          }
        >
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--jugend-muted)] font-bold mb-2">
              Procedural Inline-SVG Engine
            </p>
            <Heading
              level={2}
              variant="whiplash"
              className={
                isPortrait
                  ? "text-5xl font-display font-normal"
                  : "text-6xl font-display font-normal"
              }
            >
              5 Organic Frame Styles
            </Heading>
          </div>
          <p
            className={
              isPortrait
                ? "text-base text-[var(--jugend-muted)] max-w-xl leading-relaxed"
                : "text-base text-[var(--jugend-muted)] max-w-md text-right leading-relaxed"
            }
          >
            Crisp vector frames that adapt to any container size via{" "}
            <span className="text-[var(--jugend-ink)] font-bold">
              ResizeObserver
            </span>
            .
          </p>
        </div>

        {/* Main Content: Fixed-Slot Scrolling List + Single Large Showcase Card */}
        <div
          className={
            isPortrait
              ? "flex flex-col items-center justify-center gap-12 my-auto"
              : "flex items-center justify-center gap-16 my-auto"
          }
        >
          {/* Vertical Scrolling Variant List with Stationary Highlight Slot */}
          <div
            className={
              isPortrait
                ? "relative w-[620px] shrink-0 overflow-hidden"
                : "relative w-[360px] shrink-0 overflow-hidden"
            }
            style={{
              height: reelHeight,
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 14%, black 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 14%, black 90%, transparent 100%)",
            }}
          >
            {/* Stationary Highlight Marker — NEVER moves! */}
            <div
              className="absolute left-0 right-0 rounded-2xl border-2 border-[var(--jugend-ink)] bg-[var(--jugend-surface)] shadow-md flex items-center justify-end pr-6 pointer-events-none"
              style={{
                top: highlightTop,
                height: itemHeight,
              }}
            >
              <div
                className="absolute left-0 top-3 bottom-3 w-1.5 rounded-r-full"
                style={{ backgroundColor: "var(--jugend-petal-primary)" }}
              />
              <ChevronRight className="size-6 text-[var(--jugend-ink)]" />
            </div>

            {/* Moving Variant List Track */}
            <div
              className="absolute left-0 right-0 top-0"
              style={{
                transform: `translateY(${listOffsetY}px)`,
              }}
            >
              {JUGEND_STYLES.map((style, idx) => {
                const distance = Math.abs(idx - scrollIndex)
                const itemOpacity = interpolate(
                  distance,
                  [0, 0.7, 1.5],
                  [1, 0.52, 0.34],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }
                )
                const isSelected = distance < 0.45

                return (
                  <div
                    key={style.id}
                    className="flex flex-col justify-center pl-8 pr-14"
                    style={{
                      height: itemHeight,
                      opacity: itemOpacity,
                    }}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className="text-xs font-bold tracking-wider"
                        style={{
                          color: isSelected
                            ? "var(--jugend-petal-primary)"
                            : "var(--jugend-muted)",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className="font-display text-[36px] leading-none"
                        style={{
                          color: isSelected
                            ? "var(--jugend-ink)"
                            : "var(--jugend-muted)",
                        }}
                      >
                        {style.label}
                      </span>
                      {isPortrait && (
                        <span className="ml-auto text-xs text-[var(--jugend-muted)]">
                          {style.badge}
                        </span>
                      )}
                    </div>
                    {!isPortrait && (
                      <span className="mt-1.5 pl-7 text-xs text-[var(--jugend-muted)] truncate">
                        {style.badge}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Single Large Showcase Card (all 5 pre-mounted for zero ResizeObserver flicker) */}
          <div
            className={
              isPortrait
                ? "relative w-[920px] h-[590px] shrink-0"
                : "relative w-[960px] h-[540px] shrink-0"
            }
          >
            {JUGEND_STYLES.map((style, idx) => {
              const delta = idx - scrollIndex
              const absDelta = Math.abs(delta)

              const opacity = interpolate(
                absDelta,
                [0, 0.35, 0.65],
                [1, 0.85, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              )
              const translateY = interpolate(delta, [-1, 0, 1], [-28, 0, 28], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })

              return (
                <div
                  key={style.id}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    opacity,
                    transform: `translateY(${translateY}px)`,
                    zIndex: idx === activeIndex ? 10 : 1,
                    pointerEvents: idx === activeIndex ? "auto" : "none",
                  }}
                >
                  <Card
                    variant={style.id}
                    className={
                      isPortrait
                        ? "w-full min-h-[520px] justify-between px-12 pt-16 pb-14"
                        : "w-full min-h-[460px] justify-between px-14 pt-16 pb-14"
                    }
                  >
                    <CardHeader className="gap-3">
                      <div className="flex items-center justify-between gap-4">
                        <CardTitle
                          style={{ fontSize: 42, lineHeight: 1.15 }}
                          className="tracking-wide"
                        >
                          {style.label}
                        </CardTitle>
                        <Badge
                          variant={style.id}
                          emphasized
                          className="text-sm px-5 py-1.5"
                        >
                          variant=&quot;{style.id}&quot;
                        </Badge>
                      </div>
                      <CardDescription className="text-[18px] leading-relaxed pt-2">
                        {style.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="py-2">
                      <p className="text-[16px] leading-relaxed text-[var(--jugend-text)]/85">
                        Between 1890 and 1910, Art Nouveau lithographs embraced
                        whiplash curves, botanical rhythms, and airy
                        compositions that frame content organically.
                      </p>
                    </CardContent>

                    <CardFooter className="pt-4 justify-between">
                      <div className="flex items-center gap-4">
                        <Button variant={style.id} size="xl" emphasized>
                          <Sparkles className="size-4 mr-1" />
                          Primary
                        </Button>
                        <Button variant={style.id} size="xl">
                          <Compass className="size-4 mr-1" />
                          Explore
                        </Button>
                        <Button
                          variant={style.id}
                          size="icon-lg"
                          aria-label="Bookmark"
                        >
                          <Bookmark className="size-4" />
                        </Button>
                      </div>
                      <span className="text-xs text-[var(--jugend-muted)]">
                        {style.badge} · 0{idx + 1} / 05
                      </span>
                    </CardFooter>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom Subtle Progress Caption */}
        <div className="flex items-center justify-between text-xs text-[var(--jugend-muted)]">
          <span>Card · Button · Badge · Dialog · Sheet · Accordion</span>
          <span>
            Active style:{" "}
            <span className="text-[var(--jugend-ink)] font-bold">
              variant=&quot;{JUGEND_STYLES[activeIndex].id}&quot;
            </span>
          </span>
        </div>
      </JugendTheme>
    </AbsoluteFill>
  )
}
