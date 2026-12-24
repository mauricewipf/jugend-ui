import { statSync } from "node:fs"
import path from "node:path"

import { JUGEND_THEMES } from "@/lib/jugend-frame"

const VALID_THEMES = new Set(["spring", "summer", "autumn", "winter"])

const SUN_ICON_SVG = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
const MOON_ICON_SVG = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`

function getBundleVersion(): string {
  try {
    const cssStat = statSync(path.join(process.cwd(), "dist/jugend-ui.min.css"))
    return String(Math.floor(cssStat.mtimeMs))
  } catch {
    return "0"
  }
}

function renderStandaloneShowcaseHtml(initialTheme: string): string {
  const theme = VALID_THEMES.has(initialTheme) ? initialTheme : "spring"
  const v = getBundleVersion()

  return `<!DOCTYPE html>
<html lang="en" data-jugend-theme="${theme}" data-jugend-mode="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Jugend UI — Standalone HTML Showcase</title>
    <link rel="stylesheet" href="/standalone/jugend-ui.min.css?v=${v}" />
    <script src="/standalone/jugend-ui.min.js?v=${v}" defer></script>
    <style>
      .site-header {
        position: sticky;
        top: 0;
        z-index: 40;
        border-bottom: 1px solid color-mix(in oklab, var(--jugend-ink) 18%, transparent);
        background: color-mix(in oklab, var(--jugend-bg) 90%, transparent);
        backdrop-filter: blur(12px);
      }
      .site-header-inner {
        max-width: 72rem;
        margin: 0 auto;
        padding: 0.75rem 1.5rem;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
      }
      .header-left,
      .header-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.625rem;
      }
      .header-link {
        color: var(--jugend-muted);
        text-decoration: none;
        font-size: 0.75rem;
        font-weight: 500;
      }
      .header-link:hover {
        color: var(--jugend-text);
      }
      .header-title {
        font-size: 1.25rem;
      }
      @media (min-width: 640px) {
        .header-title {
          font-size: 1.5rem;
        }
      }
      .pill-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        height: 2.25rem;
        padding: 0 0.75rem;
        border-radius: 9999px;
        border: 1px solid color-mix(in oklab, var(--jugend-ink) 30%, transparent);
        background: var(--jugend-surface);
        color: var(--jugend-text);
        font-family: inherit;
        font-size: 0.75rem;
        font-weight: 500;
        text-decoration: none;
        cursor: pointer;
        transition: background-color 150ms ease, color 150ms ease;
      }
      .pill-btn:hover {
        background: var(--jugend-surface-hover);
      }
      .pill-btn[aria-pressed="true"] {
        border-color: var(--jugend-ink);
        background: var(--jugend-ink);
        color: var(--jugend-surface);
      }
      .swatch-group {
        display: inline-flex;
        align-items: center;
      }
      .swatch-dot {
        width: 10px;
        height: 10px;
        border-radius: 9999px;
        border: 1px solid rgba(0, 0, 0, 0.25);
      }
      .swatch-dot + .swatch-dot {
        margin-left: -4px;
      }
      .page-main {
        max-width: 72rem;
        margin: 0 auto;
        padding: 3rem 1.5rem 5rem;
        display: flex;
        flex-direction: column;
        gap: 3.5rem;
      }
      .info-banner {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.875rem 1.125rem;
        border-radius: 0.5rem;
        border: 1px solid color-mix(in oklab, var(--jugend-ink) 20%, transparent);
        background: color-mix(in oklab, var(--jugend-pill-bg) 60%, transparent);
        font-size: 0.8125rem;
      }
      .showcase-section {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }
      .section-intro {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .eyebrow {
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--jugend-muted);
      }
      .section-desc {
        margin: 0;
        max-width: 42rem;
        font-size: 0.875rem;
        color: var(--jugend-muted);
      }
      .row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem;
      }
      .grid-2 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.75rem;
        align-items: start;
      }
      .grid-3 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1.5rem;
        align-items: start;
      }
      code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 0.85em;
      }
    </style>
    <script>
      // Sync saved theme & mode before first paint
      ;(function () {
        try {
          var params = new URLSearchParams(window.location.search)
          var qTheme = params.get("theme")
          var savedTheme = qTheme || localStorage.getItem("jugend-theme")
          if (savedTheme && /^(spring|summer|autumn|winter)$/.test(savedTheme)) {
            document.documentElement.setAttribute("data-jugend-theme", savedTheme)
          }
          var savedMode = localStorage.getItem("jugend-mode")
          if (savedMode === "dark") {
            document.documentElement.setAttribute("data-jugend-mode", "dark")
            document.documentElement.classList.add("dark")
          }
        } catch (_) {}
      })()
    </script>
  </head>
  <body>
    <header class="site-header">
      <div class="site-header-inner">
        <div class="header-left">
          <a href="/" class="header-link">← Home</a>
          <span style="opacity: 0.3">/</span>
          <h1 class="heading header-title">Standalone HTML Gallery</h1>
        </div>

        <div class="header-controls">
          <a href="/showcase" id="react-gallery-link" class="pill-btn">React Gallery →</a>
          ${JUGEND_THEMES.map(
            (t) => `<button type="button" class="pill-btn" data-theme-btn="${t.id}" data-swatches-light="${t.swatches.light.join(",")}" data-swatches-dark="${t.swatches.dark.join(",")}">
            <span class="swatch-group" aria-hidden="true">${t.swatches.light.map((hex) => `<span class="swatch-dot" style="background-color:${hex}"></span>`).join("")}</span>
            <span>${t.label}</span>
          </button>`
          ).join("\n          ")}
          <button type="button" class="pill-btn" id="mode-toggle">${MOON_ICON_SVG}<span>Dark</span></button>
        </div>
      </div>
    </header>

    <main class="page-main">
      <div class="info-banner" data-testid="standalone-page-banner">
        <span>
          <strong>100% Static HTML:</strong> This page loads zero React and zero
          Tailwind — only <code>/standalone/jugend-ui.min.css</code> and
          <code>/standalone/jugend-ui.min.js</code>.
        </span>
        <a href="/standalone/jugend-ui.min.css" class="header-link" style="text-decoration: underline">
          Inspect CSS
        </a>
      </div>

      <!-- 1. Buttons, Button Group & Badges -->
      <section class="showcase-section" data-testid="standalone-buttons">
        <div class="section-intro">
          <span class="eyebrow">Controls · 5 Frame Styles</span>
          <h2 class="heading heading-2">Buttons, Button Group &amp; Badges</h2>
          <p class="section-desc">
            Short DaisyUI-style classes (<code>.btn</code>, <code>.btn-group</code>,
            <code>.badge</code>) with optional <code>data-jugend-frame</code>.
          </p>
        </div>

        <div class="row">
          <button class="btn">Jugend (Default)</button>
          <button class="btn btn-emphasized">Emphasized</button>
          <button class="btn" data-jugend-frame="whiplash">Whiplash</button>
          <button class="btn" data-jugend-frame="canopy">Canopy</button>
          <button class="btn" data-jugend-frame="iris">Iris</button>
          <button class="btn" data-jugend-frame="dragonfly">Dragonfly</button>
          <button class="btn btn-sm">Small</button>
          <button class="btn btn-lg">Large</button>
        </div>

        <div class="row">
          <div class="btn-group" id="demo-btn-group" role="group" aria-label="View mode">
            <button class="btn" aria-pressed="true">Gallery</button>
            <button class="btn" aria-pressed="false">Plates</button>
            <button class="btn" aria-pressed="false">Archive</button>
          </div>
        </div>

        <div class="row">
          <span class="badge">Whiplash</span>
          <span class="badge badge-emphasized" data-jugend-frame="jugend">Jugend</span>
          <span class="badge" data-jugend-frame="canopy">Canopy</span>
          <span class="badge" data-jugend-frame="iris">Iris</span>
          <span class="badge" data-jugend-frame="dragonfly">Dragonfly</span>
        </div>
      </section>

      <div class="separator separator-iris" role="separator"></div>

      <!-- 2. Cards & Teaser -->
      <section class="showcase-section" data-testid="standalone-cards">
        <div class="section-intro">
          <span class="eyebrow">Surfaces · Procedural Frames</span>
          <h2 class="heading heading-2">Cards &amp; Teaser</h2>
          <p class="section-desc">
            Every frame adapts automatically via <code>ResizeObserver</code>.
          </p>
        </div>

        <div class="grid-2">
          <article class="card">
            <div class="card-header">
              <h3 class="card-title">Jugend Card</h3>
              <p class="card-description">Symmetrical Art Nouveau frame</p>
            </div>
            <div class="card-content">
              Procedural inline-SVG paths generated directly from
              <code>lib/jugend-frame/geometry.ts</code>.
            </div>
            <div class="card-footer">
              <button class="btn btn-sm btn-emphasized">Explore</button>
              <button class="btn btn-sm" data-jugend-frame="whiplash">Details</button>
            </div>
          </article>

          <article class="card" data-jugend-frame="canopy">
            <div class="card-header">
              <h3 class="card-title">Canopy Card</h3>
              <p class="card-description">Open bottom with gradient fade</p>
            </div>
            <div class="card-content">
              Switch any container frame with
              <code>data-jugend-frame="canopy | whiplash | iris | dragonfly"</code>.
            </div>
            <div class="card-footer">
              <span class="badge" data-jugend-frame="iris">Art Nouveau</span>
            </div>
          </article>
        </div>

        <div class="grid-3">
          <article class="card card-sm" data-jugend-frame="iris">
            <div class="card-header">
              <h3 class="card-title">Iris Tile</h3>
              <p class="card-description">Compact <code>.card-sm</code></p>
            </div>
            <div class="card-content">
              Uses <code>scale="tile"</code> without top crest automatically.
            </div>
          </article>

          <article class="card card-sm" data-jugend-frame="dragonfly">
            <div class="card-header">
              <h3 class="card-title">Dragonfly Tile</h3>
              <p class="card-description">Lalique jewel frame</p>
            </div>
            <div class="card-content">
              Drop-in HTML card with zero framework dependencies.
            </div>
          </article>

          <article class="card-teaser" style="max-width: 240px">
            <h3 class="card-title" style="font-size: 1.35rem">Teaser</h3>
            <p class="card-description">
              Botanical 1900s poster card via <code>.card-teaser</code>.
            </p>
          </article>
        </div>
      </section>

      <div class="separator" role="separator"></div>

      <!-- 3. Pure-CSS Accordion & Tabs -->
      <section class="showcase-section" data-testid="standalone-interactive">
        <div class="section-intro">
          <span class="eyebrow">Pure HTML &amp; CSS Interaction</span>
          <h2 class="heading heading-2">Accordion &amp; Tabs</h2>
          <p class="section-desc">
            Native <code>&lt;details name="..."&gt;</code> accordion and
            <code>:checked</code> radio tabs — zero interaction JS required.
          </p>
        </div>

        <div class="grid-2">
          <div class="accordion" data-jugend-frame="iris">
            <details name="standalone-acc" class="accordion-item" open>
              <summary class="accordion-trigger">Native HTML Accordion</summary>
              <div class="accordion-content">
                Uses native <code>&lt;details name="standalone-acc"&gt;</code>.
                Opening another item closes this one automatically, and the
                outer SVG frame resizes smoothly.
              </div>
            </details>
            <details name="standalone-acc" class="accordion-item">
              <summary class="accordion-trigger">Exclusive Disclosure</summary>
              <div class="accordion-content">
                No JavaScript event listeners needed for open/close state or
                ornament rotation.
              </div>
            </details>
            <details name="standalone-acc" class="accordion-item">
              <summary class="accordion-trigger">Configurable Frame Styles</summary>
              <div class="accordion-content">
                Swap <code>data-jugend-frame</code> to <code>jugend</code>,
                <code>whiplash</code>, <code>canopy</code>, or
                <code>dragonfly</code>.
              </div>
            </details>
          </div>

          <div class="tabs">
            <input type="radio" name="standalone-tabs" id="st-1" class="tab-input" checked />
            <label for="st-1" class="tab-trigger">Overview</label>
            <div class="tab-content">
              <strong>Pure CSS Tabs!</strong> Powered by
              <code>&lt;input type="radio"&gt;</code> + <code>:checked</code>,
              with native arrow-key navigation and active SVG tab framing.
            </div>

            <input type="radio" name="standalone-tabs" id="st-2" class="tab-input" />
            <label for="st-2" class="tab-trigger">Themes</label>
            <div class="tab-content">
              All 4 seasonal palettes (<code>spring</code>, <code>summer</code>,
              <code>autumn</code>, <code>winter</code>) use CSS
              <code>light-dark()</code> tokens and switch instantaneously.
            </div>

            <input type="radio" name="standalone-tabs" id="st-3" class="tab-input" />
            <label for="st-3" class="tab-trigger">Bundle</label>
            <div class="tab-content">
              Built once via <code>bun run build:standalone</code> into
              <code>dist/</code> (~29 KB min CSS + ~78 KB min JS).
            </div>
          </div>
        </div>
      </section>

      <div class="separator separator-canopy" role="separator"></div>

      <!-- 4. Typography, Alerts & Blockquote -->
      <section class="showcase-section" data-testid="standalone-typography">
        <div class="section-intro">
          <span class="eyebrow">Typography &amp; Feedback</span>
          <h2 class="heading heading-2">Headings, Alerts &amp; Blockquote</h2>
        </div>

        <div class="row" style="gap: 2rem; align-items: baseline">
          <h3 class="heading heading-3">Ambrosia Classic</h3>
          <h3 class="heading heading-3 heading-whiplash">Whiplash Flourish</h3>
          <h3 class="heading heading-3 heading-dragonfly">Dragonfly Jewel</h3>
        </div>

        <div class="grid-2">
          <div class="alert" role="alert">
            <h3 class="alert-title">Atelier Notice</h3>
            <p class="alert-description">
              Framed panel alert styled purely through theme tokens.
            </p>
          </div>
          <div class="alert alert-destructive" role="alert">
            <h3 class="alert-title">Destructive Alert</h3>
            <p class="alert-description">
              Add <code>.alert-destructive</code> for warning and error states.
            </p>
          </div>
        </div>

        <blockquote class="blockquote" data-jugend-frame="whiplash">
          <div class="blockquote-text">
            “Art exists only to communicate a spiritual message.”
          </div>
          <footer class="blockquote-author">— Alphonse Mucha</footer>
        </blockquote>
      </section>

      <div class="separator separator-dragonfly" role="separator"></div>

      <!-- 5. Data, Media & Navigation -->
      <section class="showcase-section" data-testid="standalone-data">
        <div class="section-intro">
          <span class="eyebrow">Data, Progress &amp; Navigation</span>
          <h2 class="heading heading-2">Table, Progress, Avatar, Skeleton &amp; Nav</h2>
        </div>

        <div class="table-wrap">
          <div class="table-scroll">
            <table class="table">
              <thead>
                <tr>
                  <th>Work</th>
                  <th>Artist</th>
                  <th>Year</th>
                  <th>Style</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gismonda Poster</td>
                  <td>Alphonse Mucha</td>
                  <td>1894</td>
                  <td><span class="badge">Whiplash</span></td>
                </tr>
                <tr>
                  <td>Dragonfly Corsage</td>
                  <td>René Lalique</td>
                  <td>1897</td>
                  <td><span class="badge" data-jugend-frame="dragonfly">Dragonfly</span></td>
                </tr>
                <tr>
                  <td>Secession Building</td>
                  <td>Joseph Maria Olbrich</td>
                  <td>1898</td>
                  <td><span class="badge" data-jugend-frame="canopy">Canopy</span></td>
                </tr>
              </tbody>
              <caption>Selected works of European Art Nouveau</caption>
            </table>
          </div>
        </div>

        <div class="row" style="gap: 1.5rem">
          <div class="avatar avatar-sm"><span class="avatar-fallback">AM</span></div>
          <div class="avatar"><span class="avatar-fallback">RL</span></div>
          <div class="avatar avatar-lg"><span class="avatar-fallback">VH</span></div>
          <div class="avatar-group">
            <div class="avatar avatar-sm"><span class="avatar-fallback">A</span></div>
            <div class="avatar avatar-sm"><span class="avatar-fallback">M</span></div>
            <div class="avatar avatar-sm"><span class="avatar-fallback">J</span></div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 520px">
          <div class="progress" data-value="68" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100"></div>
          <div class="progress progress-iris" data-value="76" role="progressbar" aria-valuenow="76" aria-valuemin="0" aria-valuemax="100"></div>
        </div>

        <div class="grid-3">
          <div class="skeleton" style="height: 88px"></div>
          <div class="skeleton skeleton-waves" style="height: 88px"></div>
          <div class="skeleton skeleton-diamonds" style="height: 88px"></div>
        </div>

        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol class="breadcrumb-list">
            <li class="breadcrumb-item"><a class="breadcrumb-link" href="/">Home</a></li>
            <li class="breadcrumb-separator" aria-hidden="true"></li>
            <li class="breadcrumb-item"><span class="breadcrumb-ellipsis"><span class="sr-only">More</span></span></li>
            <li class="breadcrumb-separator" aria-hidden="true"></li>
            <li class="breadcrumb-item"><a class="breadcrumb-link" href="/showcase">Showcase</a></li>
            <li class="breadcrumb-separator" aria-hidden="true"></li>
            <li class="breadcrumb-item"><span class="breadcrumb-page" aria-current="page">Standalone</span></li>
          </ol>
        </nav>

        <nav class="pagination" aria-label="Pagination">
          <ul class="pagination-content">
            <li><a class="pagination-prev" href="#prev">Previous</a></li>
            <li><a class="pagination-link" href="#1">1</a></li>
            <li><a class="pagination-link" href="#2" aria-current="page">2</a></li>
            <li><a class="pagination-link" href="#3">3</a></li>
            <li><span class="pagination-ellipsis"><span class="sr-only">More</span></span></li>
            <li><a class="pagination-next" href="#next">Next</a></li>
          </ul>
        </nav>

        <div class="empty">
          <div class="empty-media" aria-hidden="true">✦</div>
          <h3 class="empty-title">No Archive Plates Yet</h3>
          <p class="empty-description">
            Add your first plate to populate this gallery with Art Nouveau works.
          </p>
          <div class="empty-actions">
            <button class="btn btn-emphasized">Add Plate</button>
          </div>
        </div>
      </section>
    </main>

    <script>
      document.addEventListener("DOMContentLoaded", function () {
        var root = document.documentElement
        var themeButtons = document.querySelectorAll("[data-theme-btn]")
        var reactLink = document.getElementById("react-gallery-link")
        var modeBtn = document.getElementById("mode-toggle")

        function syncHeader() {
          var currentTheme = root.getAttribute("data-jugend-theme") || "spring"
          var isDark = root.classList.contains("dark")
          themeButtons.forEach(function (btn) {
            btn.setAttribute(
              "aria-pressed",
              String(btn.getAttribute("data-theme-btn") === currentTheme)
            )
            var raw = btn.getAttribute(
              isDark ? "data-swatches-dark" : "data-swatches-light"
            )
            if (raw) {
              var colors = raw.split(",")
              var dots = btn.querySelectorAll(".swatch-dot")
              dots.forEach(function (dot, idx) {
                if (colors[idx]) dot.style.backgroundColor = colors[idx]
              })
            }
          })
          if (reactLink) {
            reactLink.setAttribute("href", "/showcase?theme=" + currentTheme)
          }
          if (modeBtn) {
            modeBtn.innerHTML = isDark
              ? '${SUN_ICON_SVG}<span>Light</span>'
              : '${MOON_ICON_SVG}<span>Dark</span>'
          }
        }

        themeButtons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            var next = btn.getAttribute("data-theme-btn")
            if (window.JugendUI) window.JugendUI.setTheme(next)
            try {
              localStorage.setItem("jugend-theme", next)
            } catch (_) {}
            window.history.replaceState(null, "", "/showcase/standalone?theme=" + next)
            syncHeader()
          })
        })

        if (modeBtn) {
          modeBtn.addEventListener("click", function () {
            var next = root.classList.contains("dark") ? "light" : "dark"
            if (window.JugendUI) window.JugendUI.setMode(next)
            try {
              localStorage.setItem("jugend-mode", next)
            } catch (_) {}
            syncHeader()
          })
        }

        var groupButtons = document.querySelectorAll("#demo-btn-group .btn")
        groupButtons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            groupButtons.forEach(function (b) {
              b.setAttribute("aria-pressed", String(b === btn))
            })
          })
        })

        syncHeader()
      })
    </script>
  </body>
</html>`
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const theme = url.searchParams.get("theme") ?? "spring"
  const html = renderStandaloneShowcaseHtml(theme)

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  })
}
