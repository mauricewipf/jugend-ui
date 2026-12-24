"use client"

import {
  ArchiveIcon,
  ArrowLeftIcon,
  BellIcon,
  BookmarkIcon,
  CompassIcon,
  DownloadIcon,
  InfoIcon,
  LayersIcon,
  LeafIcon,
  PanelRightOpenIcon,
  SparklesIcon,
} from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import * as React from "react"

import { CodeBlock } from "@/components/code-block"
import {
  ThemeSwitcherBar,
  useJugendThemeState,
} from "@/components/theme-controls"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Blockquote } from "@/components/ui/blockquote"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyActions,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Heading } from "@/components/ui/heading"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  JUGEND_STYLES,
  type JugendThemeId,
} from "@/lib/jugend-frame"
import { mediums } from "@/lib/showcase-content"

const REGISTRY_REPO = "mauricewipf/jugend-ui"

function InstallSnippet({ name }: { name: string }) {
  return (
    <CodeBlock
      code={`bunx shadcn@latest add ${REGISTRY_REPO}/${name}`}
      className="text-xs"
    />
  )
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  installName,
}: {
  id?: string
  eyebrow: string
  title: string
  description: string
  installName?: string
}) {
  return (
    <div id={id} className="scroll-mt-24 space-y-3">
      <div className="space-y-1">
        <span className="text-xs font-semibold tracking-widest text-[var(--jugend-muted)] uppercase">
          {eyebrow}
        </span>
        <Heading level={2} className="text-3xl sm:text-4xl">
          {title}
        </Heading>
        <p className="max-w-2xl text-sm text-[var(--jugend-muted)]">
          {description}
        </p>
      </div>
      {installName && <InstallSnippet name={installName} />}
    </div>
  )
}

const ARCHIVE_ROWS = [
  { work: "Gismonda Poster", artist: "Alphonse Mucha", year: "1894", medium: "Lithograph" },
  { work: "Dragonfly Corsage", artist: "René Lalique", year: "1897", medium: "Plique-à-jour" },
  { work: "Secession Building", artist: "Joseph Maria Olbrich", year: "1898", medium: "Architecture" },
  { work: "Hôtel Tassel Staircase", artist: "Victor Horta", year: "1893", medium: "Wrought Iron" },
] as const

function ShowcaseInner() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const queryTheme = searchParams.get("theme")

  const { theme, mode, setTheme, toggleMode } = useJugendThemeState(queryTheme)
  const [showBookmarks, setShowBookmarks] = React.useState(true)
  const [showNotes, setShowNotes] = React.useState(false)
  const [activeGroupView, setActiveGroupView] = React.useState<
    "gallery" | "plates" | "archive"
  >("gallery")
  const [demoProgress, setDemoProgress] = React.useState(72)

  const handleThemeChange = (next: JugendThemeId) => {
    setTheme(next)
    router.replace(`/showcase?theme=${next}`, { scroll: false })
  }

  return (
    <div className="min-h-screen">
      {/* Sticky Navigation & Theme Controls */}
      <header className="sticky top-0 z-40 border-b border-[var(--jugend-ink)]/18 bg-[var(--jugend-bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--jugend-muted)] hover:text-[var(--jugend-text)]"
            >
              <ArrowLeftIcon className="size-3.5" />
              Home
            </Link>
            <span className="text-[var(--jugend-ink)]/30">/</span>
            <Heading level={1} className="text-xl sm:text-2xl">
              Component Gallery
            </Heading>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`/showcase/standalone?theme=${theme}`}
              data-testid="standalone-gallery-link"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--jugend-ink)]/30 bg-[var(--jugend-surface)] px-3 text-xs font-medium text-[var(--jugend-text)] transition-colors hover:bg-[var(--jugend-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jugend-stroke-accent)]"
            >
              <span>Standalone HTML →</span>
            </a>
            <ThemeSwitcherBar
              theme={theme}
              mode={mode}
              onThemeChange={handleThemeChange}
              onModeToggle={toggleMode}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-12 sm:px-6 sm:py-16">
        {/* 1. Hero Frames: Card (5 styles + teaser) & Button (5 styles) */}
        <section className="space-y-8" data-testid="showcase-hero">
          <SectionHeading
            id="hero-frames"
            eyebrow="Hero Components · 5 Organic Frame Styles"
            title="Card & Button"
            description="All 5 procedural inline-SVG frame styles adapt smoothly to any container size. variant='jugend' is the default across all 22 components."
            installName="card"
          />

          <div className="space-y-8">
            {JUGEND_STYLES.map((style) => (
              <div
                key={style.id}
                className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_280px]"
              >
                <Card variant={style.id}>
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle>{style.label}</CardTitle>
                      <Badge variant="secondary">
                        variant=&quot;{style.id}&quot;
                      </Badge>
                    </div>
                    <CardDescription>{style.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed">
                    Between 1890 and 1910, Art Nouveau lithographs embraced
                    whiplash curves, botanical rhythms, and airy compositions
                    that frame content organically.
                  </CardContent>
                  <CardFooter className="gap-3">
                    <Button variant={style.id} emphasized>
                      <SparklesIcon className="size-4" />
                      Primary
                    </Button>
                    <Button variant={style.id}>
                      <CompassIcon className="size-4" />
                      Explore
                    </Button>
                    <Button
                      variant={style.id}
                      size="icon"
                      aria-label="Bookmark"
                    >
                      <BookmarkIcon className="size-4" />
                    </Button>
                  </CardFooter>
                </Card>

                <Card variant={style.id} size="sm">
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle className="text-xl">{style.label}</CardTitle>
                      <Badge variant="secondary">size=&quot;sm&quot;</Badge>
                    </div>
                    <CardDescription className="text-xs">
                      Compact tile scale
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-xs leading-relaxed text-[var(--jugend-muted)]">
                    Compact tile frame for dense grids and metric cards.
                  </CardContent>
                </Card>
              </div>
            ))}

            {/* Special Teaser Card (no outer frame) */}
            <div className="flex flex-col gap-4 pt-2">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Heading level={3} className="text-2xl">
                    Teaser Poster Card
                  </Heading>
                  <Badge variant="secondary">variant=&quot;teaser&quot;</Badge>
                </div>
                <p className="text-sm text-[var(--jugend-muted)]">
                  Dedicated 150:218 portrait inline-SVG butterfly illustration
                  that automatically adapts to all 4 Light &amp; Dark themes.
                </p>
              </div>
              <Card variant="teaser" className="w-[220px] shrink-0">
                <CardHeader>
                  <CardTitle className="text-3xl">Atelier</CardTitle>
                  <CardDescription className="text-xs">
                    1895 · Vienna
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>

          {/* Buttons overview */}
          <div className="space-y-5 pt-4">
            <Heading level={3} className="text-2xl">
              Button
            </Heading>
            <div className="space-y-4">
              {JUGEND_STYLES.map((style) => (
                <div
                  key={`btn-row-${style.id}`}
                  className="flex flex-wrap items-center gap-3"
                >
                  <span className="w-36 text-xs text-[var(--jugend-muted)]">
                    <code>variant=&quot;{style.id}&quot;</code>
                  </span>
                  <Button variant={style.id} emphasized>
                    <SparklesIcon className="size-4" />
                    Emphasized
                  </Button>
                  <Button variant={style.id}>
                    <CompassIcon className="size-4" />
                    {style.label}
                  </Button>
                  <Button
                    variant={style.id}
                    size="icon"
                    aria-label={`${style.label} icon`}
                  >
                    <BookmarkIcon className="size-4" />
                  </Button>
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="w-36 text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;default&quot;</code>
                </span>
                <Button variant="default">Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </div>
            <InstallSnippet name="button" />
          </div>

          {/* Button Group */}
          <div className="space-y-5 pt-4">
            <div className="space-y-1">
              <Heading level={3} className="text-2xl">
                Button Group
              </Heading>
              <p className="max-w-2xl text-sm text-[var(--jugend-muted)]">
                A single unified Jugend frame encloses flat inner segments with
                fine ink hairlines and an emphasized fill for the active
                selection.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <span className="w-36 text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;jugend&quot;</code>
                </span>
                <ButtonGroup aria-label="View mode">
                  {(
                    [
                      { id: "gallery", label: "Gallery" },
                      { id: "plates", label: "Plates" },
                      { id: "archive", label: "Archive" },
                    ] as const
                  ).map((item) => (
                    <Button
                      key={item.id}
                      type="button"
                      aria-pressed={activeGroupView === item.id}
                      onClick={() => setActiveGroupView(item.id)}
                    >
                      {item.label}
                    </Button>
                  ))}
                </ButtonGroup>

                <ButtonGroup aria-label="Archive actions">
                  <ButtonGroupText>Folio:</ButtonGroupText>
                  <Button type="button" size="icon" aria-label="Bookmark">
                    <BookmarkIcon className="size-4" />
                  </Button>
                  <ButtonGroupSeparator />
                  <Button type="button" size="icon" aria-label="Download">
                    <DownloadIcon className="size-4" />
                  </Button>
                  <ButtonGroupSeparator />
                  <Button type="button" size="icon" aria-label="Archive">
                    <ArchiveIcon className="size-4" />
                  </Button>
                </ButtonGroup>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <span className="w-36 text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;default&quot;</code>
                </span>
                <ButtonGroup variant="default" aria-label="Default shadcn group">
                  <Button variant="outline" size="sm">
                    Prev
                  </Button>
                  <Button variant="outline" size="sm">
                    Today
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </ButtonGroup>
              </div>
            </div>

            <InstallSnippet name="button-group" />
          </div>
        </section>

        <Separator variant="canopy" />

        {/* 2. Image Card Example */}
        <section className="space-y-8" data-testid="showcase-image-card">
          <SectionHeading
            id="image-card"
            eyebrow="Editorial & Media"
            title="Card with Image"
            description="Combine Card with CardMedia for either a framed passepartout inset or edge-to-edge bleed right up to the organic frame line."
          />

          <div className="grid items-start gap-8 md:grid-cols-2">
            <Card variant="jugend" size="default">
              <CardMedia inset>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/showcase-artwork.jpg"
                  alt="Art Nouveau botanical iris lithograph"
                  className="aspect-video"
                />
              </CardMedia>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>Passepartout Inset</CardTitle>
                  <Badge variant="secondary">CardMedia inset</Badge>
                </div>
                <CardDescription>
                  <code>size=&quot;default&quot;</code> · rounded corners &amp;
                  inner border
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed">
                <code>&lt;CardMedia inset&gt;</code> keeps breathing room inside
                the frame with rounded corners — ideal for the full{" "}
                <code>size=&quot;default&quot;</code> frame with top crest and
                corner volutes.
              </CardContent>
              <CardFooter className="gap-3">
                <Button variant="dragonfly" emphasized>
                  <SparklesIcon className="size-4" />
                  Inspect Plate
                </Button>
                <Button variant="whiplash">Save</Button>
              </CardFooter>
            </Card>

            <Card variant="jugend" size="sm">
              <CardMedia>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/showcase-artwork.jpg"
                  alt="Art Nouveau botanical iris lithograph"
                  className="aspect-video"
                />
              </CardMedia>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>Full-Bleed Frame</CardTitle>
                  <Badge variant="secondary">CardMedia</Badge>
                </div>
                <CardDescription>
                  <code>size=&quot;sm&quot;</code> · flush to top &amp; side
                  borders
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed">
                Default <code>&lt;CardMedia&gt;</code> extends the artwork flush
                to the top, left, and right frame lines with crisp bottom
                corners — tailored for compact <code>size=&quot;sm&quot;</code>{" "}
                cards.
              </CardContent>
              <CardFooter className="gap-3">
                <Button variant="dragonfly" emphasized>
                  <SparklesIcon className="size-4" />
                  Inspect Plate
                </Button>
                <Button variant="whiplash">Save</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        <Separator variant="canopy" />

        {/* 3. Typography, Separator & Blockquote */}
        <section className="space-y-10" data-testid="showcase-typography">
          <SectionHeading
            id="typography"
            eyebrow="Typography & Editorial"
            title="Heading, Blockquote & Separator"
            description="Display typography using the bundled Ambrosia OFL font paired with procedural inline-SVG ornaments."
          />

          {/* Heading */}
          <div className="space-y-5">
            <Heading level={3} className="text-2xl">
              Heading
            </Heading>
            <div className="space-y-6">
              <div className="space-y-2.5">
                <span className="text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;jugend&quot;</code>
                </span>
                <div className="space-y-2">
                  {([1, 2, 3, 4, 5, 6] as const).map((level) => (
                    <div key={level} className="flex items-baseline gap-3">
                      <code className="w-6 shrink-0 text-xs text-[var(--jugend-muted)]">
                        h{level}
                      </code>
                      <Heading level={level} variant="jugend">
                        Jugend Display Heading
                      </Heading>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <span className="block text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;whiplash&quot;</code> (h3)
                </span>
                <Heading level={3} variant="whiplash">
                  Whiplash Flourish
                </Heading>
              </div>
              <div className="space-y-1">
                <span className="block text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;dragonfly&quot;</code> (h3)
                </span>
                <Heading level={3} variant="dragonfly">
                  Dragonfly Plaque
                </Heading>
              </div>
            </div>
            <InstallSnippet name="heading" />
          </div>

          {/* Blockquote */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Blockquote
            </Heading>
            <Blockquote author="Alphonse Mucha, 1898" className="max-w-2xl">
              Art exists only to communicate a spiritual message — beauty and
              craft belong in everyday objects, not behind museum glass.
            </Blockquote>
            <InstallSnippet name="blockquote" />
          </div>

          {/* Separator */}
          <div className="space-y-5">
            <Heading level={3} className="text-2xl">
              Separator
            </Heading>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;jugend&quot;</code>
                </span>
                <Separator variant="jugend" />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;canopy&quot;</code>
                </span>
                <Separator variant="canopy" />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;iris&quot;</code>
                </span>
                <Separator variant="iris" />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;dragonfly&quot;</code>
                </span>
                <Separator variant="dragonfly" />
              </div>
            </div>
            <InstallSnippet name="separator" />
          </div>
        </section>

        <Separator />

        {/* 3. Feedback & Status */}
        <section className="space-y-10" data-testid="showcase-feedback">
          <SectionHeading
            id="feedback"
            eyebrow="Feedback & Status"
            title="Alert, Badge, Progress, Skeleton & Empty"
            description="Unified jugend framing across status indicators, loading states, and empty alcoves."
          />

          {/* Alert */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Alert
            </Heading>
            <div className="grid gap-4 md:grid-cols-2">
              <Alert>
                <InfoIcon />
                <AlertTitle>Exhibition Opening</AlertTitle>
                <AlertDescription>
                  The new lithograph collection opens Friday evening in the main
                  pavilion.
                </AlertDescription>
                <AlertAction>
                  <Button variant="iris" size="sm" emphasized>
                    Reserve Pass
                  </Button>
                </AlertAction>
              </Alert>
              <Alert tone="destructive">
                <BellIcon />
                <AlertTitle>Archival Notice</AlertTitle>
                <AlertDescription>
                  Fragile glass plates require curator approval before loan.
                </AlertDescription>
              </Alert>
            </div>
            <InstallSnippet name="alert" />
          </div>

          {/* Badge */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Badge
            </Heading>
            <div className="flex flex-wrap items-center gap-3">
              <Badge>Whiplash Default</Badge>
              <Badge emphasized>
                <LeafIcon />
                Emphasized
              </Badge>
              <Badge variant="default">Plain Default</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
            <InstallSnippet name="badge" />
          </div>

          {/* Progress */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Progress
            </Heading>
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <label
                  htmlFor="progress-demo-slider"
                  className="w-36 shrink-0 text-xs text-[var(--jugend-muted)]"
                >
                  Demo
                </label>
                <div className="min-w-0 flex-1 max-w-xl">
                  <input
                    id="progress-demo-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={demoProgress}
                    onChange={(e) => setDemoProgress(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-[var(--jugend-petal-primary)]"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <span className="w-36 shrink-0 text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;jugend&quot;</code>
                </span>
                <div className="min-w-0 flex-1 max-w-xl space-y-2">
                  <div className="flex justify-between text-xs text-[var(--jugend-muted)]">
                    <span>Catalogue Restoration</span>
                    <span>{demoProgress}%</span>
                  </div>
                  <Progress variant="jugend" value={demoProgress} />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <span className="w-36 shrink-0 text-xs text-[var(--jugend-muted)]">
                  <code>variant=&quot;iris&quot;</code>
                </span>
                <div className="min-w-0 flex-1 max-w-xl space-y-2">
                  <div className="flex justify-between text-xs text-[var(--jugend-muted)]">
                    <span>Botanical Plates</span>
                    <span>{demoProgress}%</span>
                  </div>
                  <Progress variant="iris" value={demoProgress} />
                </div>
              </div>
            </div>
            <InstallSnippet name="progress" />
          </div>

          {/* Skeleton */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Skeleton
            </Heading>
            <div className="grid items-start gap-8 lg:grid-cols-2">
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <span className="text-xs text-[var(--jugend-muted)]">
                    <code>variant=&quot;jugend&quot;</code>
                  </span>
                  <Skeleton className="h-8 w-2/3" />
                  <Skeleton className="h-28 w-full" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs text-[var(--jugend-muted)]">
                    <code>variant=&quot;whiplash&quot;</code>
                  </span>
                  <Skeleton variant="whiplash" className="h-24 w-full" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs text-[var(--jugend-muted)]">
                    <code>variant=&quot;canopy&quot;</code> ·{" "}
                    <code>variant=&quot;iris&quot;</code>
                  </span>
                  <Skeleton variant="canopy" className="h-24 w-full" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs text-[var(--jugend-muted)]">
                    <code>variant=&quot;dragonfly&quot;</code>
                  </span>
                  <Skeleton variant="dragonfly" className="h-24 w-full" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs text-[var(--jugend-muted)]">
                    <code>variant=&quot;default&quot;</code>
                  </span>
                  <Skeleton variant="default" className="h-8 w-2/3" />
                </div>
              </div>

              <Card variant="jugend">
                <CardMedia inset>
                  <Skeleton className="aspect-video w-full rounded-none" />
                </CardMedia>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle>Botanical Iris Plate</CardTitle>
                    <Badge variant="secondary">Loading Media</Badge>
                  </div>
                  <CardDescription>
                    Lithograph study · Vienna Secession, 1898
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed">
                  Use <code>&lt;Skeleton /&gt;</code> inside{" "}
                  <code>&lt;CardMedia&gt;</code> as a patterned placeholder
                  while artwork loads.
                </CardContent>
                <CardFooter className="gap-3">
                  <Button variant="jugend" emphasized>
                    <SparklesIcon className="size-4" />
                    Inspect Plate
                  </Button>
                  <Button variant="jugend">Save</Button>
                </CardFooter>
              </Card>
            </div>
            <InstallSnippet name="skeleton" />
          </div>

          {/* Empty */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Empty
            </Heading>
            <Empty>
              <EmptyMedia>
                <ArchiveIcon />
              </EmptyMedia>
              <EmptyTitle>No Exhibits Archived</EmptyTitle>
              <EmptyDescription>
                Add your first botanical plate or architectural study to begin
                curating this folio.
              </EmptyDescription>
              <EmptyActions>
                <Button emphasized>Add Artwork</Button>
                <Button>Import Folio</Button>
              </EmptyActions>
            </Empty>
            <InstallSnippet name="empty" />
          </div>
        </section>

        <Separator />

        {/* 4. Navigation & Data */}
        <section className="space-y-10" data-testid="showcase-navigation">
          <SectionHeading
            id="navigation"
            eyebrow="Navigation & Structure"
            title="Tabs, Accordion, Breadcrumb, Pagination & Table"
            description="Only the active Tab and active Pagination page wear a frame, and Accordion uses a single unified outer frame to keep dense layouts calm."
          />

          {/* Tabs */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Tabs
            </Heading>
            <Tabs defaultValue="posters">
              <TabsList>
                <TabsTrigger value="posters">Posters</TabsTrigger>
                <TabsTrigger value="glass">Stained Glass</TabsTrigger>
                <TabsTrigger value="jewelry">Jewelry</TabsTrigger>
              </TabsList>
              <TabsContent value="posters">
                <p className="leading-relaxed">
                  Color lithography transformed Parisian boulevards into open
                  galleries of sweeping botanical borders and luminous muted
                  palettes.
                </p>
              </TabsContent>
              <TabsContent value="glass">
                <p className="leading-relaxed">
                  Opalescent glassworks by Tiffany and Gallé layered organic
                  veining and translucent floral silhouettes.
                </p>
              </TabsContent>
              <TabsContent value="jewelry">
                <p className="leading-relaxed">
                  René Lalique pioneered plique-à-jour enamel dragonflies set
                  with cabochon stones and delicate gold filigree.
                </p>
              </TabsContent>
            </Tabs>
            <InstallSnippet name="tabs" />
          </div>

          {/* Accordion */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Accordion
            </Heading>
            <Accordion type="single" collapsible defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  Why inline SVG instead of border-image?
                </AccordionTrigger>
                <AccordionContent>
                  Procedural inline SVGs compute crisp geometry for any
                  container aspect ratio, eliminate tiling seams, and respond
                  instantly to Light &amp; Dark CSS tokens.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  How do themes work across Light &amp; Dark?
                </AccordionTrigger>
                <AccordionContent>
                  All 4 themes use CSS <code>light-dark()</code> and{" "}
                  <code>color-scheme</code>, so global and section-scoped
                  themes inherit cleanly without extra runtime code.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  Can I opt back into plain shadcn/ui?
                </AccordionTrigger>
                <AccordionContent>
                  Yes — pass <code>variant=&quot;default&quot;</code> on any
                  component to render the standard unframed shadcn/ui style
                  using the mapped theme tokens.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <InstallSnippet name="accordion" />
          </div>

          {/* Breadcrumb */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Breadcrumb
            </Heading>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#hero-frames">Atelier</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#navigation">Collections</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Vienna 1898</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <InstallSnippet name="breadcrumb" />
          </div>

          {/* Pagination */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Pagination
            </Heading>
            <Pagination className="justify-start">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#navigation" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#navigation">1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#navigation" isActive>
                    2
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#navigation">3</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#navigation" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
            <InstallSnippet name="pagination" />
          </div>

          {/* Table */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Table
            </Heading>
            <Table>
              <TableCaption>Selected works from the 1893–1898 catalogue.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Work</TableHead>
                  <TableHead>Artist</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>Medium</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ARCHIVE_ROWS.map((row) => (
                  <TableRow key={row.work}>
                    <TableCell className="font-medium">{row.work}</TableCell>
                    <TableCell>{row.artist}</TableCell>
                    <TableCell>{row.year}</TableCell>
                    <TableCell>{row.medium}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <InstallSnippet name="table" />
          </div>
        </section>

        <Separator />

        {/* 5. Overlays & Menus */}
        <section className="space-y-10" data-testid="showcase-overlays">
          <SectionHeading
            id="overlays"
            eyebrow="Overlays & Menus"
            title="Dialog, AlertDialog, Sheet, Popover, DropdownMenu & Tooltip"
            description="Portal overlays automatically inherit the active global theme and Light/Dark mode."
          />

          {/* Dialog */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Dialog
            </Heading>
            <div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button emphasized>Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Curator Folio</DialogTitle>
                    <DialogDescription>
                      Inspect provenance notes and lithograph edition details.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogBody>
                    Printed in Paris on heavy cream rag paper using five
                    botanical ink plates.
                  </DialogBody>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button>Close</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button emphasized>Save Note</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <InstallSnippet name="dialog" />
          </div>

          {/* AlertDialog */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              AlertDialog
            </Heading>
            <div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button>Open AlertDialog</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogMedia>
                      <ArchiveIcon />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Archive Plate?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This moves the entry into the permanent vault catalogue.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Confirm</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            <InstallSnippet name="alert-dialog" />
          </div>

          {/* Sheet */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Sheet
            </Heading>
            <div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button>
                    <PanelRightOpenIcon className="size-4" />
                    Open Sheet
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Exhibition Notes</SheetTitle>
                    <SheetDescription>
                      Slide-out drawer framed in the unified jugend style.
                    </SheetDescription>
                  </SheetHeader>
                  <SheetBody>
                    Use sheets for inspector panels, filter drawers, and
                    contextual documentation.
                  </SheetBody>
                  <SheetFooter>
                    <SheetClose asChild>
                      <Button emphasized>Done</Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>
            <InstallSnippet name="sheet" />
          </div>

          {/* Popover */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Popover
            </Heading>
            <div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button>Open Popover</Button>
                </PopoverTrigger>
                <PopoverContent>
                  <PopoverHeader>
                    <PopoverTitle>Lithograph Plate</PopoverTitle>
                    <PopoverDescription>
                      Five-color stone print · Edition of 250.
                    </PopoverDescription>
                  </PopoverHeader>
                  <p className="text-xs text-[var(--jugend-muted)]">
                    Stored in climate-controlled flat drawers.
                  </p>
                </PopoverContent>
              </Popover>
            </div>
            <InstallSnippet name="popover" />
          </div>

          {/* DropdownMenu */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              DropdownMenu
            </Heading>
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button>
                    <LayersIcon className="size-4" />
                    Menu
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Folio Actions</DropdownMenuLabel>
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <DownloadIcon />
                      Export Plate
                      <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuCheckboxItem
                      checked={showBookmarks}
                      onCheckedChange={setShowBookmarks}
                    >
                      Show Bookmarks
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem
                      checked={showNotes}
                      onCheckedChange={setShowNotes}
                    >
                      Show Margin Notes
                    </DropdownMenuCheckboxItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    Remove Entry
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <InstallSnippet name="dropdown-menu" />
          </div>

          {/* Tooltip */}
          <div className="space-y-4">
            <Heading level={3} className="text-2xl">
              Tooltip
            </Heading>
            <div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button>Hover Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent>
                  Procedural inline-SVG badge frame
                </TooltipContent>
              </Tooltip>
            </div>
            <InstallSnippet name="tooltip" />
          </div>
        </section>

        <Separator />

        {/* 6. Avatar */}
        <section className="space-y-6" data-testid="showcase-avatar">
          <SectionHeading
            id="avatar"
            eyebrow="Medallions"
            title="Avatar"
            description="Circular inline-SVG medallion avatars with procedural botanical halo rings in 4 sizes."
          />

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar size="sm">
                <AvatarFallback>AM</AvatarFallback>
              </Avatar>
              <Avatar size="default">
                <AvatarFallback>RL</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarFallback>VH</AvatarFallback>
              </Avatar>
              <Avatar size="xl">
                <AvatarFallback>GK</AvatarFallback>
              </Avatar>
            </div>
            <AvatarGroup>
              <Avatar size="sm">
                <AvatarFallback>AM</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>RL</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>VH</AvatarFallback>
              </Avatar>
            </AvatarGroup>
            <InstallSnippet name="avatar" />
          </div>
        </section>

        <Separator />

        {/* 7. Form Controls (mapped shadcn tokens) */}
        <section className="space-y-6" data-testid="showcase-forms">
          <SectionHeading
            id="forms"
            eyebrow="Theme Token Harmony"
            title="Form Controls"
            description="Standard shadcn/ui Input, Select, Textarea & Label inherit the mapped theme tokens automatically."
          />

          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Atelier Inquiry</CardTitle>
              <CardDescription>
                Standard shadcn Input, Select &amp; Textarea inheriting theme
                tokens.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="curator-email">Curator Email</Label>
                <Input
                  id="curator-email"
                  type="email"
                  placeholder="clara@atelier.example"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="artwork-medium">Medium</Label>
                <Select defaultValue="poster">
                  <SelectTrigger id="artwork-medium">
                    <SelectValue placeholder="Choose a medium" />
                  </SelectTrigger>
                  <SelectContent>
                    {mediums.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="curator-notes">Notes</Label>
                <Textarea
                  id="curator-notes"
                  placeholder="Provenance or restoration details…"
                  rows={2}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button emphasized>Send Inquiry</Button>
              <Button variant="default">Plain Default</Button>
            </CardFooter>
          </Card>
        </section>
      </main>
    </div>
  )
}

export default function ShowcasePage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen" />}>
      <ShowcaseInner />
    </React.Suspense>
  )
}
