import { copyFile, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

declare const Bun: {
  build(options: {
    entrypoints: string[]
    outdir: string
    naming?: string
    target?: string
    format?: string
    minify?: boolean
    external?: string[]
  }): Promise<{ success: boolean; logs: unknown[] }>
}

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(SCRIPT_DIR, "..")
const DIST = path.join(ROOT, "dist")
const FONTS_DIST = path.join(DIST, "fonts")

function formatKB(bytes: number): string {
  return `${(bytes / 1024).toFixed(2)} KB`
}

async function fileSize(filePath: string): Promise<number> {
  return (await stat(filePath)).size
}

async function buildJs(minify: boolean, filename: string): Promise<number> {
  const result = await Bun.build({
    entrypoints: [path.join(ROOT, "standalone/jugend-ui.ts")],
    outdir: DIST,
    naming: filename,
    target: "browser",
    format: "iife",
    minify,
  })
  if (!result.success) {
    for (const log of result.logs) console.error(log)
    throw new Error(`Failed to build ${filename}`)
  }
  return fileSize(path.join(DIST, filename))
}

async function buildCss(): Promise<{ rawSize: number; minSize: number }> {
  const themesCss = await readFile(
    path.join(ROOT, "lib/jugend-themes.css"),
    "utf8"
  )
  const standaloneCss = await readFile(
    path.join(ROOT, "standalone/jugend-ui.css"),
    "utf8"
  )

  // Inline @import "../lib/jugend-themes.css"; so dist/jugend-ui.css is self-contained
  const combined = standaloneCss.replace(
    /@import\s+["']\.\.\/lib\/jugend-themes\.css["'];?\s*/,
    `${themesCss.trim()}\n\n`
  )

  const rawPath = path.join(DIST, "jugend-ui.css")
  await writeFile(rawPath, combined, "utf8")

  // Minify CSS using Bun's built-in CSS bundler (keeping ./fonts/... external)
  const minResult = await Bun.build({
    entrypoints: [rawPath],
    outdir: DIST,
    naming: "jugend-ui.min.css",
    minify: true,
    external: ["./fonts/*"],
  })
  if (!minResult.success) {
    for (const log of minResult.logs) console.error(log)
    throw new Error("Failed to minify jugend-ui.min.css")
  }

  return {
    rawSize: await fileSize(rawPath),
    minSize: await fileSize(path.join(DIST, "jugend-ui.min.css")),
  }
}

async function main() {
  await rm(DIST, { recursive: true, force: true })
  await mkdir(FONTS_DIST, { recursive: true })

  // 1. Copy Ambrosia & OpenDyslexic fonts
  const fontCopies: Array<[string, string]> = [
    [
      path.join(ROOT, "assets/fonts/ambrosia/ambrosia-medium.otf"),
      path.join(FONTS_DIST, "ambrosia-medium.otf"),
    ],
    ...[
      "opendyslexic-latin-400-normal.woff2",
      "opendyslexic-latin-700-normal.woff2",
      "opendyslexic-latin-400-italic.woff2",
      "opendyslexic-latin-700-italic.woff2",
    ].map(
      (file): [string, string] => [
        path.join(ROOT, "node_modules/@fontsource/opendyslexic/files", file),
        path.join(FONTS_DIST, file),
      ]
    ),
  ]
  await Promise.all(fontCopies.map(([src, dest]) => copyFile(src, dest)))

  // 2. Build JS (unminified + minified)
  const [jsSize, jsMinSize] = await Promise.all([
    buildJs(false, "jugend-ui.js"),
    buildJs(true, "jugend-ui.min.js"),
  ])

  // 3. Build CSS (unminified + minified)
  const { rawSize: cssSize, minSize: cssMinSize } = await buildCss()

  console.log("Jugend UI standalone build complete → dist/\n")
  console.log(`  dist/jugend-ui.css            ${formatKB(cssSize)}`)
  console.log(`  dist/jugend-ui.min.css        ${formatKB(cssMinSize)}`)
  console.log(`  dist/jugend-ui.js             ${formatKB(jsSize)}`)
  console.log(`  dist/jugend-ui.min.js         ${formatKB(jsMinSize)}`)
  for (const [, dest] of fontCopies) {
    const rel = path.relative(ROOT, dest)
    console.log(`  ${rel.padEnd(29)} ${formatKB(await fileSize(dest))}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
