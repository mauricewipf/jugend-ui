# Contributing

Thanks for your interest in Jugend UI!

## Development

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page and [http://localhost:3000/showcase](http://localhost:3000/showcase) for the interactive component gallery (supports `?theme=spring|summer|autumn|winter`).

## Project structure

| Path | Description |
|------|-------------|
| `/app` | Next.js App Router pages (`/` and `/showcase`) |
| `/components/ui` | 22 shadcn/ui components with procedural Jugendstil frames + `jugend-frame.tsx`, `jugend-theme.tsx`, `jugend-teaser.tsx` |
| `/lib/jugend-frame` | Procedural inline-SVG geometry builders (`jugend`, `whiplash`, `canopy`, `iris`, `dragonfly`) and `teaser-paths.ts` |
| `/lib/jugend-themes.css` | 4 Light/Dark CSS `light-dark()` themes and shadcn base token mappings |
| `/assets` | Shared static assets (Ambrosia OFL font, showcase imagery) |
| `/registry.json` | shadcn registry source (includes CSS token delivery on `jugend-frame`) |
| `/public/r` | Built registry JSON (`bun run registry:build`) |
| `/tests` | Playwright visual regression tests (`bun run test:visual`) |

## Adding or changing a component

1. Edit the component under `components/ui/` using `<JugendFrameOverlay />` or `var(--jugend-*)` tokens.
2. Keep `variant="jugend"` as the default (`defaultVariants: { variant: "jugend" }`) and preserve `variant="default"` for plain shadcn/ui.
3. Update `registry.json` with any file or dependency changes (and keep `lib/jugend-themes.css` in sync with `jugend-frame.css`).
4. Rebuild the registry: `bun run registry:build`.
5. Run verification: `bunx tsc --noEmit`, `bun run lint`, `bun run build`, and `bun run test:visual`.

## Pull requests

- Keep changes focused.
- Ensure typecheck, lint, build, and visual regression tests pass.
- Include screenshots for visual changes when helpful.
