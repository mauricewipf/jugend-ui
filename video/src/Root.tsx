import "./styles.css"

import React, { useEffect, useState } from "react"
import {
  Composition,
  Still,
  continueRender,
  delayRender,
  staticFile,
} from "remotion"
import {
  JugendUIRelease,
  TOTAL_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./JugendUIRelease"
import { JugendUIThumbnail } from "./JugendUIThumbnail"

const REPO_FONTS: Array<{
  family: string
  file: string
  format: string
  weight: string
  style: string
}> = [
  {
    family: "Ambrosia",
    file: "fonts/ambrosia-medium.otf",
    format: "opentype",
    weight: "400",
    style: "normal",
  },
  {
    family: "OpenDyslexic",
    file: "fonts/opendyslexic-latin-400-normal.woff2",
    format: "woff2",
    weight: "400",
    style: "normal",
  },
  {
    family: "OpenDyslexic",
    file: "fonts/opendyslexic-latin-700-normal.woff2",
    format: "woff2",
    weight: "700",
    style: "normal",
  },
  {
    family: "OpenDyslexic",
    file: "fonts/opendyslexic-latin-400-italic.woff2",
    format: "woff2",
    weight: "400",
    style: "italic",
  },
  {
    family: "OpenDyslexic",
    file: "fonts/opendyslexic-latin-700-italic.woff2",
    format: "woff2",
    weight: "700",
    style: "italic",
  },
]

export const RemotionRoot: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading repo fonts"))

  useEffect(() => {
    Promise.all(
      REPO_FONTS.map(async (f) => {
        const face = new FontFace(
          f.family,
          `url(${staticFile(f.file)}) format("${f.format}")`,
          { weight: f.weight, style: f.style }
        )
        const loaded = await face.load()
        document.fonts.add(loaded)
      })
    )
      .then(() => document.fonts.ready)
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle))
  }, [handle])

  return (
    <>
      <Composition
        id="JugendUIRelease"
        component={JugendUIRelease}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="JugendUIReleasePortrait"
        component={JugendUIRelease}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={1080}
        height={1920}
      />

      <Still
        id="JugendUIThumbnail"
        component={JugendUIThumbnail}
        width={1200}
        height={630}
      />
    </>
  )
}
