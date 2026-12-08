import React from "react"
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion"
import { springTiming, TransitionSeries } from "@remotion/transitions"
import { slide } from "@remotion/transitions/slide"

import { SceneFrames } from "./scenes/SceneFrames"
import { SceneInstall } from "./scenes/SceneInstall"
import { SceneIntro } from "./scenes/SceneIntro"
import { SceneOutro } from "./scenes/SceneOutro"
import { SceneThemes } from "./scenes/SceneThemes"

export const VIDEO_FPS = 30
export const VIDEO_WIDTH = 1920
export const VIDEO_HEIGHT = 1080

const TRANSITION_FRAMES = 18

const SCENE_DURATIONS = {
  intro: 201, // 6.7s (~2.6s hook + ~4.1s reveal)
  frames: 250, // 8.33s (5 variants × 50f)
  themes: 240, // 8.0s
  install: 165, // 5.5s
  outro: 135, // 4.5s
}

export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.intro +
  SCENE_DURATIONS.frames +
  SCENE_DURATIONS.themes +
  SCENE_DURATIONS.install +
  SCENE_DURATIONS.outro -
  TRANSITION_FRAMES * 4

const smoothSlideTiming = springTiming({
  config: { damping: 200 },
  durationInFrames: TRANSITION_FRAMES,
})

export const JugendUIRelease: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Royalty-free Art Nouveau neo-classical waltz (Pixabay Content License) */}
      <Audio
        src={staticFile("audio/music.mp3")}
        startFrom={0}
        volume={(f) =>
          interpolate(
            f,
            [0, 18, TOTAL_DURATION_FRAMES - 54, TOTAL_DURATION_FRAMES],
            [0, 0.85, 0.85, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          )
        }
      />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.intro}>
          <SceneIntro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={smoothSlideTiming}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.frames}>
          <SceneFrames />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={smoothSlideTiming}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.themes}>
          <SceneThemes />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={smoothSlideTiming}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.install}>
          <SceneInstall />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={smoothSlideTiming}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.outro}>
          <SceneOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  )
}
