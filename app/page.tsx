"use client"

import { ArrowRightIcon, SparklesIcon } from "lucide-react"
import Link from "next/link"

import { CodeBlock } from "@/components/code-block"
import { ModeToggleButton, useJugendThemeState } from "@/components/theme-controls"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@/components/ui/card"
import { Heading } from "@/components/ui/heading"
import { Separator } from "@/components/ui/separator"
import { JUGEND_STYLES, JUGEND_THEMES } from "@/lib/jugend-frame"

const REGISTRY_REPO = "mauricewipf/jugend-ui"

export default function LandingPage() {
  const { mode, toggleMode } = useJugendThemeState()

  const installSnippet = `bunx shadcn@latest add ${REGISTRY_REPO}/card ${REGISTRY_REPO}/button`
  const standaloneBuildSnippet = `bun run build:standalone`
  const standaloneHtmlSnippet = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/mauricewipf/jugend-ui@v0.4.0/dist/jugend-ui.min.css" />
<script src="https://cdn.jsdelivr.net/gh/mauricewipf/jugend-ui@v0.4.0/dist/jugend-ui.min.js" defer></script>

<body data-jugend-theme="spring" data-jugend-mode="light">
  <article class="card" data-jugend-frame="dragonfly">
    <div class="card-header">
      <h3 class="card-title">Secession Pavilion</h3>
    </div>
    <div class="card-content">
      <button class="btn btn-emphasized" data-jugend-frame="whiplash">
        Explore
      </button>
    </div>
  </article>
</body>`
  const usageSnippet = `import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Card variant="dragonfly">
      <CardHeader>
        <CardTitle>Secession Pavilion</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="whiplash" emphasized>Explore</Button>
      </CardContent>
    </Card>
  )
}`

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-14 px-4 py-12 sm:px-6 sm:py-16">
      {/* Top Bar */}
      <div className="flex items-center justify-end">
        <ModeToggleButton mode={mode} onToggle={toggleMode} />
      </div>

      {/* Hero */}
      <header className="space-y-6 text-center">
        <Heading
          level={1}
          variant="whiplash"
          className="text-5xl sm:text-7xl"
        >
          Jugend UI
        </Heading>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--jugend-muted)] sm:text-base">
          Art Nouveau / Jugendstil UI components built on shadcn/ui. Procedural
          inline-SVG frames that adapt to any size, 4 curated Light &amp; Dark
          themes via CSS tokens, and 22 copy-paste components.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button variant="jugend" size="lg" emphasized asChild>
            <Link href="/showcase">
              <SparklesIcon className="size-4" />
              Explore Component Gallery
              <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
          <Button variant="whiplash" size="lg" asChild>
            <a href="https://github.com/mauricewipf/jugend-ui">
              View on GitHub
            </a>
          </Button>
        </div>
        <p className="text-xs text-[var(--jugend-muted)]">
          Free. Open Source. Crafted by{" "}
          <a
            className="font-medium text-[var(--jugend-text)] underline-offset-4 hover:underline"
            href="https://x.com/mauwi"
          >
            Maurice Wipf →
          </a>
        </p>
      </header>

      {/* Release Video */}
      <section className="mx-auto w-full max-w-3xl">
        <Card variant="jugend" size="default">
          <CardMedia inset>
            <video
              controls
              playsInline
              preload="metadata"
              poster="/jugend-ui-thumbnail.png"
              className="block aspect-video w-full bg-[#f7f2e7] object-contain"
            >
              <source src="/2026-12-09_jugend-ui-release.mp4" type="video/mp4" />
            </video>
          </CardMedia>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>Release Showcase</CardTitle>
              <Badge variant="secondary">v0.3.0 · 30s</Badge>
            </div>
            <CardDescription>
              Procedural organic SVG frames, botanical flourishes, and four
              seasonal Light &amp; Dark palettes in motion.
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* 4 Season Themes — Interactive Inline-SVG Teaser Cards */}
      <section className="space-y-6">
        <div className="space-y-1 text-center">
          <Heading level={2} className="text-3xl sm:text-4xl">
            Four Curated Light &amp; Dark Themes
          </Heading>
          <p className="text-xs text-[var(--jugend-muted)] sm:text-sm">
            Select a theme to open the interactive Component Gallery in that
            palette.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {JUGEND_THEMES.map((season) => (
            <Link
              key={season.id}
              href={`/showcase?theme=${season.id}`}
              className="block w-[180px] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--jugend-stroke-accent)]"
            >
              <Card
                variant="teaser"
                data-jugend-theme={season.id}
                className="w-full"
              >
                <CardHeader>
                  <CardTitle className="text-2xl">{season.label}</CardTitle>
                  <CardDescription className="text-[11px]">
                    {mode === "dark" ? season.darkName : season.lightName}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Separator variant="canopy" />

      {/* 5 Organic Frame Styles Preview */}
      <section className="space-y-6">
        <div className="space-y-1 text-center">
          <Heading level={2} className="text-3xl sm:text-4xl">
            Five Organic Frame Styles
          </Heading>
          <p className="text-xs text-[var(--jugend-muted)] sm:text-sm">
            <code>variant=&quot;jugend&quot;</code> is the unified default across
            all 22 components; <code>Card</code> and <code>Button</code> unlock
            all five signature frames.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {JUGEND_STYLES.map((style) => (
            <Card key={style.id} variant={style.id} size="sm">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{style.label}</CardTitle>
                  <Badge variant="secondary">{style.badge}</Badge>
                </div>
                <CardDescription>{style.description}</CardDescription>
              </CardHeader>
              <CardFooter className="pt-2">
                <Button variant={style.id} size="sm" asChild>
                  <Link href="/showcase#hero-frames">
                    <code>{style.id}</code>
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Quick Start */}
      <section className="mx-auto w-full max-w-3xl space-y-10">
        <div className="space-y-3">
          <Heading level={2} className="text-3xl">
            Quick Install
          </Heading>
          <p className="text-sm text-[var(--jugend-muted)]">
            Install any component via the shadcn CLI. Theme tokens are injected
            automatically into your CSS.
          </p>
          <CodeBlock code={installSnippet} />
          <p className="text-xs text-[var(--jugend-muted)]">
            Switch themes globally via{" "}
            <code>data-jugend-theme=&quot;spring | summer | autumn | winter&quot;</code>{" "}
            on <code>&lt;html&gt;</code> or locally with{" "}
            <code>&lt;JugendTheme&gt;</code>.
          </p>
          <div className="pt-2">
            <Button variant="jugend" emphasized asChild>
              <Link href="/showcase">Browse all 22 components →</Link>
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <Heading level={2} className="text-3xl">
            Usage
          </Heading>
          <p className="text-sm text-[var(--jugend-muted)]">
            <code>variant=&quot;jugend&quot;</code> is active by default — pass{" "}
            <code>variant=&quot;default&quot;</code> for plain shadcn/ui.
          </p>
          <CodeBlock code={usageSnippet} />
          <div className="pt-2">
            <Card variant="dragonfly" className="max-w-md">
              <CardHeader>
                <CardTitle>Secession Pavilion</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="whiplash" emphasized>
                  Explore
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Heading level={2} className="text-3xl">
              Standalone HTML (No React)
            </Heading>
            <Badge variant="whiplash" emphasized>
              CSS + Vanilla JS
            </Badge>
          </div>
          <p className="text-sm leading-relaxed text-[var(--jugend-muted)]">
            Need Jugend UI in plain HTML, PHP, WordPress, or any non-React
            stack? Build the standalone bundle once into <code>dist/</code>{" "}
            (<code>jugend-ui.min.css</code>, <code>jugend-ui.min.js</code> &amp;
            Ambrosia font) and drop it in like Bootstrap or DaisyUI — including
            all 4 Light/Dark themes, procedural SVG frames, and pure-CSS
            Accordion &amp; Tabs.
          </p>
          <CodeBlock code={standaloneBuildSnippet} />
          <CodeBlock code={standaloneHtmlSnippet} />
          <div className="pt-2">
            <Button variant="whiplash" emphasized asChild>
              <a href="/showcase/standalone">
                Open Standalone HTML Gallery →
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
