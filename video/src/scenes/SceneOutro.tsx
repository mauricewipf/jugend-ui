import React from "react"
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Github, Globe } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { JugendFrameOverlay } from "@/components/ui/jugend-frame"
import { JugendTheme } from "@/components/ui/jugend-theme"

export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()
  const isPortrait = height > width

  const titleSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 85 },
  })
  const titleY = interpolate(titleSpring, [0, 1], [32, 0])
  const titleOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  const subOpacity = interpolate(frame, [24, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const subY = interpolate(frame, [24, 42], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  })

  const ctaOpacity = interpolate(frame, [42, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const ctaY = interpolate(frame, [42, 60], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  })

  return (
    <AbsoluteFill className="isolate">
      <JugendTheme
        theme="autumn"
        mode="dark"
        className={
          isPortrait
            ? "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex items-center justify-center px-12 py-24"
            : "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex items-center justify-center p-16"
        }
      >
        <div
          className={
            isPortrait
              ? "relative isolate w-full max-w-[940px] flex flex-col items-center justify-center px-14 py-28 text-center"
              : "relative isolate w-full max-w-[1440px] flex flex-col items-center justify-center px-24 py-20 text-center"
          }
        >
          <JugendFrameOverlay
            frameStyle="whiplash"
            scale="card"
            splitLayers
          />

          <div className="relative z-10 flex flex-col items-center max-w-4xl">
            <div
              style={{
                opacity: titleOpacity,
                transform: `translateY(${titleY * 0.5}px)`,
              }}
              className="flex flex-wrap items-center justify-center gap-3 mb-7"
            >
              <Badge variant="whiplash" emphasized className="text-base px-5 py-1">
                v0.3.0
              </Badge>
              <Badge variant="iris" className="text-base px-5 py-1">
                Free &amp; Open Source (MIT)
              </Badge>
            </div>

            <h1
              style={{
                opacity: titleOpacity,
                transform: `translateY(${titleY}px)`,
              }}
              className={
                isPortrait
                  ? "font-display text-[138px] leading-none tracking-wide text-[var(--jugend-ink)]"
                  : "font-display text-[152px] leading-none tracking-wide text-[var(--jugend-ink)]"
              }
            >
              jugend-ui
            </h1>

            <p
              style={{
                opacity: subOpacity,
                transform: `translateY(${subY}px)`,
              }}
              className={
                isPortrait
                  ? "mt-8 text-2xl text-[var(--jugend-muted)] leading-relaxed max-w-xl"
                  : "mt-6 text-2xl text-[var(--jugend-muted)] leading-relaxed"
              }
            >
              Bring Art Nouveau design to your React app.
            </p>

            <div
              style={{
                opacity: ctaOpacity,
                transform: `translateY(${ctaY}px)`,
              }}
              className={
                isPortrait
                  ? "mt-14 flex flex-col items-center gap-5"
                  : "mt-12 flex items-center gap-6"
              }
            >
              <Button
                variant="dragonfly"
                size="xxl"
                emphasized
                className={
                  isPortrait
                    ? "text-lg px-10 py-4 w-[380px]"
                    : "text-lg px-9 py-4"
                }
              >
                <Globe className="size-5 mr-2" />
                jugend-ui.vercel.app
              </Button>
              <Button
                variant="whiplash"
                size="xxl"
                className={
                  isPortrait
                    ? "text-lg px-10 py-4 w-[380px]"
                    : "text-lg px-9 py-4"
                }
              >
                <Github className="size-5 mr-2" />
                mauricewipf/jugend-ui
              </Button>
            </div>
          </div>
        </div>
      </JugendTheme>
    </AbsoluteFill>
  )
}
