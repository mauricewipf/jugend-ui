import { readFile } from "node:fs/promises"
import path from "node:path"

const DIST_DIR = path.join(process.cwd(), "dist")

const ALLOWED_FILES: Record<string, string> = {
  "jugend-ui.css": "text/css; charset=utf-8",
  "jugend-ui.min.css": "text/css; charset=utf-8",
  "jugend-ui.js": "application/javascript; charset=utf-8",
  "jugend-ui.min.js": "application/javascript; charset=utf-8",
  "fonts/ambrosia-medium.otf": "font/otf",
  "fonts/opendyslexic-latin-400-normal.woff2": "font/woff2",
  "fonts/opendyslexic-latin-700-normal.woff2": "font/woff2",
  "fonts/opendyslexic-latin-400-italic.woff2": "font/woff2",
  "fonts/opendyslexic-latin-700-italic.woff2": "font/woff2",
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params
  const relPath = segments.join("/")
  const contentType = ALLOWED_FILES[relPath]

  if (!contentType) {
    return new Response("Not Found", { status: 404 })
  }

  try {
    const filePath = path.join(DIST_DIR, relPath)
    const buffer = await readFile(filePath)
    const cacheControl =
      process.env.NODE_ENV === "production"
        ? "public, max-age=3600, stale-while-revalidate=86400"
        : "no-store"
    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": cacheControl,
      },
    })
  } catch {
    return new Response(
      "Standalone bundle not built yet. Run `bun run build:standalone`.",
      { status: 404 }
    )
  }
}
