import React from "react"
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Check, Terminal } from "lucide-react"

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

const COMMAND = "bunx shadcn@latest add mauricewipf/jugend-ui/card"

const CLI_LOGS = [
  { frame: 58, text: "✔ Checking registry: mauricewipf/jugend-ui" },
  { frame: 70, text: "✔ Installing components/ui/card.tsx" },
  { frame: 82, text: "✔ Auto-pulling components/ui/jugend-frame.tsx" },
  { frame: 94, text: "✔ Injecting 4 Light/Dark CSS theme tokens" },
  { frame: 106, text: '✨ Ready! variant="jugend" is active by default.' },
]

export const SceneInstall: React.FC = () => {
  const frame = useCurrentFrame()
  const { width, height } = useVideoConfig()
  const isPortrait = height > width

  // Typewriter effect for the install command (frames 12–52)
  const charsVisible = Math.floor(
    interpolate(frame, [12, 52], [0, COMMAND.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  )
  const typedCommand = COMMAND.slice(0, charsVisible)
  const showCursor = frame < 58 && Math.floor(frame / 8) % 2 === 0

  // Preview card materializes once install finishes (frames 92–118)
  const cardOpacity = interpolate(frame, [92, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const cardY = interpolate(frame, [92, 116], [32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  })

  return (
    <AbsoluteFill className="isolate">
      <JugendTheme
        theme="winter"
        mode="dark"
        className={
          isPortrait
            ? "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex flex-col justify-between px-12 pt-28 pb-24"
            : "w-full h-full bg-[var(--jugend-bg)] text-[var(--jugend-text)] flex flex-col justify-between px-24 py-16"
        }
      >
        {/* Header */}
        <div
          className={
            isPortrait
              ? "flex flex-col items-center text-center gap-4"
              : "flex items-end justify-between"
          }
        >
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--jugend-muted)] font-semibold mb-2">
              Zero Lock-In · Native shadcn/ui Registry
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
              Install in Seconds. Own Every Line.
            </Heading>
          </div>
          <Badge variant="dragonfly" emphasized className="text-base px-5 py-1.5">
            Copy-Paste Ready
          </Badge>
        </div>

        {/* Layout: Terminal + Live Component */}
        <div
          className={
            isPortrait
              ? "flex flex-col gap-12 my-auto"
              : "grid grid-cols-12 gap-12 items-center my-auto"
          }
        >
          {/* Terminal Window */}
          <div
            className={
              isPortrait
                ? "w-full rounded-2xl border border-[var(--jugend-ink)]/30 bg-[#0f1d22] shadow-2xl overflow-hidden"
                : "col-span-7 rounded-2xl border border-[var(--jugend-ink)]/30 bg-[#0f1d22] shadow-2xl overflow-hidden"
            }
          >
            {/* Terminal Chrome */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-2.5">
                <div className="size-3.5 rounded-full bg-[#e58756]/80" />
                <div className="size-3.5 rounded-full bg-[#f0c352]/80" />
                <div className="size-3.5 rounded-full bg-[#5da59e]/80" />
              </div>
              <div className="flex items-center gap-2 text-xs font-code text-[var(--jugend-muted)]">
                <Terminal className="size-3.5" />
                zsh — my-app
              </div>
              <div className="w-12" />
            </div>

            {/* Terminal Body */}
            <div className="p-8 font-code text-xl leading-relaxed min-h-[380px] flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <span className="text-[#5da59e] select-none">$</span>
                <span className="text-[#f4eedb] break-all">
                  {typedCommand}
                  {showCursor && (
                    <span className="inline-block w-2.5 h-6 ml-1 align-middle bg-[#e7d7a5]" />
                  )}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {CLI_LOGS.map((log) => {
                  const visible = frame >= log.frame
                  const logOpacity = interpolate(
                    frame,
                    [log.frame, log.frame + 8],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  )
                  if (!visible) return null
                  return (
                    <div
                      key={log.text}
                      style={{ opacity: logOpacity }}
                      className={
                        log.text.startsWith("✨")
                          ? "text-[#f0c352] font-semibold pt-2"
                          : "text-[#c7dbd9]/90 text-lg"
                      }
                    >
                      {log.text}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Live Installed Card */}
          <div
            style={{
              opacity: cardOpacity,
              transform: `translateY(${cardY}px)`,
            }}
            className={isPortrait ? "w-full" : "col-span-5"}
          >
            <Card variant="canopy" className="px-10 pt-14 pb-10">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle style={{ fontSize: 34, lineHeight: 1.15 }}>
                    Atelier Card
                  </CardTitle>
                  <Badge variant="canopy" emphasized>
                    <Check className="size-3.5 mr-1" />
                    Installed
                  </Badge>
                </div>
                <CardDescription className="text-base pt-2 leading-relaxed">
                  Drop-in replacement for shadcn/ui. Pass{" "}
                  <code className="font-code text-[var(--jugend-ink)]">
                    variant=&quot;default&quot;
                  </code>{" "}
                  anytime for plain styling.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="rounded-lg bg-[var(--jugend-bg)]/60 border border-[var(--jugend-ink)]/20 p-4 font-code text-sm text-[var(--jugend-ink)] leading-relaxed">
                  {`<Card variant="canopy">`}
                  <br />
                  {`  <CardTitle>Atelier Card</CardTitle>`}
                  <br />
                  {`</Card>`}
                </div>
              </CardContent>
              <CardFooter className="pt-4 gap-3">
                <Button variant="canopy" size="lg" emphasized>
                  Get Started
                </Button>
                <Button variant="whiplash" size="lg">
                  Docs
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* Footer note */}
        <div className="flex items-center justify-between text-sm text-[var(--jugend-muted)]">
          <span>Works with React 19 · Next.js · Tailwind CSS v4</span>
          <span>22 components ready</span>
        </div>
      </JugendTheme>
    </AbsoluteFill>
  )
}
