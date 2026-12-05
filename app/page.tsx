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
  CardTitle,
} from "@/components/ui/card"
import { Heading } from "@/components/ui/heading"
import { Separator } from "@/components/ui/separator"
import { JUGEND_STYLES, JUGEND_THEMES } from "@/lib/jugend-frame"

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://jugend-ui.vercel.app"

export default function LandingPage() {
  const { mode, toggleMode } = useJugendThemeState()

  const installSnippet = `bunx shadcn@latest add ${SITE_URL}/r/card.json ${SITE_URL}/r/button.json`
  const usageSnippet = `import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Card variant="dragonfly">
      <CardHeader>
        <CardTitle>Secession Pavilion</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="dragonfly" emphasized>Explore</Button>
      </CardContent>
    </Card>
  )
}`

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-14 px-4 py-12 sm:px-6 sm:py-16">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <Badge emphasized>v0.2 · Procedural Inline-SVG Frames</Badge>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/mauricewipf/jugend-ui"
            className="text-xs font-medium text-[var(--jugend-muted)] underline-offset-4 hover:text-[var(--jugend-text)] hover:underline"
          >
            GitHub
          </a>
          <ModeToggleButton mode={mode} onToggle={toggleMode} />
        </div>
      </div>

      {/* Hero */}
      <header className="space-y-6 text-center">
        <Heading
          level={1}
          variant="jugend-flourish"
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

      <Separator variant="jugend-fleuron" />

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
      <section className="grid gap-6 md:grid-cols-2">
        <Card variant="jugend">
          <CardHeader>
            <CardTitle>Quick Install</CardTitle>
            <CardDescription>
              Install any component via the shadcn CLI. Theme tokens are
              injected automatically into your CSS.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <CodeBlock code={installSnippet} />
            <p className="text-xs text-[var(--jugend-muted)]">
              Switch themes globally via{" "}
              <code>data-jugend-theme=&quot;spring | summer | autumn | winter&quot;</code>{" "}
              on <code>&lt;html&gt;</code> or locally with{" "}
              <code>&lt;JugendTheme&gt;</code>.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="jugend" emphasized asChild>
              <Link href="/showcase">
                Browse all 22 components →
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card variant="jugend">
          <CardHeader>
            <CardTitle>Usage</CardTitle>
            <CardDescription>
              <code>variant=&quot;jugend&quot;</code> is active by default — pass{" "}
              <code>variant=&quot;default&quot;</code> for plain shadcn/ui.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CodeBlock code={usageSnippet} />
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
