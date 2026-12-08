# jugend-ui

Art Nouveau / Jugendstil UI components built on shadcn/ui. Free. Open Source.

[Live site](https://jugend-ui.vercel.app) · [Component gallery](https://jugend-ui.vercel.app/showcase)

https://github.com/user-attachments/assets/bb690ee9-4450-4a96-a456-c5f0bef31a81

![Jugend UI showcase](./public/readme-showcase.png)

## Features

- **22 copy-paste shadcn/ui components** with `variant="jugend"` active by default (`variant="default"` available for plain shadcn/ui)
- **Procedural inline-SVG frame engine** — crisp vector frames that adapt to any container size with zero tiling seams and a shared `ResizeObserver`
- **5 organic frame styles on `Card` & `Button`**: `jugend` *(default)*, `whiplash`, `canopy`, `iris`, `dragonfly` — plus the themeable inline-SVG butterfly `teaser` poster variant on `Card`
- **4 curated Light & Dark themes** powered by CSS `light-dark()` and `color-scheme` (which also drive shadcn base tokens like `--background`, `--primary`, `--border`, and `--ring`):
  - `spring` *(default)* — Mucha Koralle (Light) / Salbei · Bunt (Dark)
  - `summer` — Atelier Pergament (Light) / Nacht Bernstein (Dark)
  - `autumn` — Autumn (Light) / Mucha Bordeaux (Dark)
  - `winter` — Winter (Light) / Mitternacht Pfau (Dark)

## Quick start

```bash
bun install && bun dev
```

## Install a component

```bash
bunx shadcn@latest add mauricewipf/jugend-ui/card
bunx shadcn@latest add mauricewipf/jugend-ui/button
```

Installing any component automatically pulls `jugend-frame` and injects the CSS theme tokens into your stylesheet.

## Theming

Set a theme globally on `<html>` (defaults to `spring`), or scope any section with `<JugendTheme>` (or `data-jugend-theme` on any element):

```tsx
import { JugendTheme } from "@/components/ui/jugend-theme"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <JugendTheme theme="winter" mode="dark">
      <Card variant="dragonfly">
        <CardHeader>
          <CardTitle>Secession Pavilion</CardTitle>
        </CardHeader>
        <CardContent>
          <Button variant="dragonfly" emphasized>Explore</Button>
        </CardContent>
      </Card>
    </JugendTheme>
  )
}
```

## Breaking notes (v0.2)

- **`variant="jugend"` is now the default** across all 22 components when `variant` is omitted. Pass `variant="default"` if you want unframed shadcn/ui styling.
- **`buttonVariants()` / `badgeVariants()`:** Because organic frames are rendered as inline-SVG React elements, applying `className={buttonVariants()}` directly to a `<Link>` will not render the SVG frame. Use `<Button asChild><Link href="...">...</Link></Button>` instead.

## Fonts & assets

- **Ambrosia** ([Font Library](https://fontlibrary.org/en/font/ambrosia)) — OFL, bundled for `Heading` and framed display titles
- **Procedural inline-SVG frames** — MIT-licensed with the code
- **Release video soundtrack** — *The Language of Flowers – Romantic Neo-Classical Waltz* by MoonpetalMedia (Jaida Grace) via [Pixabay Music](https://pixabay.com/music/beautiful-plays-the-language-of-flowers-romantic-neo-classical-waltz-542830/) (Pixabay Content License)

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Licensed under the [MIT license](LICENSE).
