import React from "react";
import { Composition, Folder, staticFile, type CalculateMetadataFunction } from "remotion";
import { Video, TRANSITION_FRAMES, type VideoProps, type Lang } from "./Video";
import { getAudioDurationSeconds, getProportionalSceneFrames, getSceneDurationsInFrames } from "./durations";
import { script } from "./script";

const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;

// Shown before the real audio durations are known (first Studio load). Each
// composition's calculateMetadata overrides this with the real, audio-derived
// length as soon as it can read the files in public/audio/<lang>/.
const PLACEHOLDER_FRAMES = script.scenes.map(() => 150);
const placeholderTotal =
  PLACEHOLDER_FRAMES.reduce((sum, frames) => sum + frames, 0) -
  (PLACEHOLDER_FRAMES.length - 1) * TRANSITION_FRAMES;

const makeCalculateMetadata = (
  lang: Lang,
): CalculateMetadataFunction<VideoProps> => {
  return async () => {
    // A single continuous recording (the whole script read in one take)
    // takes priority over per-scene clips when present.
    const continuousSrc = staticFile(`audio/${lang}/full.mp3`);
    try {
      const continuousSeconds = await getAudioDurationSeconds(continuousSrc);
      const sceneFrames = getProportionalSceneFrames(lang, continuousSeconds, FPS);
      const total = Math.ceil(continuousSeconds * FPS);
      return {
        durationInFrames: Math.max(total, FPS),
        props: { lang, sceneFrames, continuousAudioSrc: continuousSrc },
      };
    } catch {
      // No continuous recording for this language — fall back to per-scene clips.
    }

    const sceneFrames = await getSceneDurationsInFrames(lang, FPS);
    const total =
      sceneFrames.reduce((sum, frames) => sum + frames, 0) -
      (sceneFrames.length - 1) * TRANSITION_FRAMES;
    return {
      durationInFrames: Math.max(total, FPS),
      props: { lang, sceneFrames },
    };
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="SentinelBot">
      <Composition
        id="SentinelBotEN"
        component={Video}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        durationInFrames={placeholderTotal}
        defaultProps={{ lang: "en", sceneFrames: PLACEHOLDER_FRAMES } satisfies VideoProps}
        calculateMetadata={makeCalculateMetadata("en")}
      />
      <Composition
        id="SentinelBotFA"
        component={Video}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        durationInFrames={placeholderTotal}
        defaultProps={{ lang: "fa", sceneFrames: PLACEHOLDER_FRAMES } satisfies VideoProps}
        calculateMetadata={makeCalculateMetadata("fa")}
      />
    </Folder>
  );
};
