import { staticFile } from "remotion";
import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { script } from "./script";
import type { Lang } from "./Video";

// Extra time around each clip so a scene doesn't cut the instant speech stops.
const HEAD_PAD_SECONDS = 0.4;
const TAIL_PAD_SECONDS = 0.7;
// Falls back to this length (in seconds) when a recording is missing, so the
// project still renders something playable before every clip is recorded.
const PLACEHOLDER_SECONDS = 4;

export const getAudioDurationSeconds = async (src: string): Promise<number> => {
  const input = new Input({
    formats: ALL_FORMATS,
    source: new UrlSource(src, { getRetryDelay: () => null }),
  });
  return input.computeDuration();
};

// Splits one continuous recording's total length across scenes, weighted by
// how long each scene's narration text is (a proxy for how long it takes to
// say), since there's no per-scene silence to detect boundaries from.
export const getProportionalSceneFrames = (
  lang: Lang,
  totalSeconds: number,
  fps: number,
): number[] => {
  const weights = script.scenes.map((scene) => scene.narration[lang].length);
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  const framesNeeded =
    Math.ceil(totalSeconds * fps) + (script.scenes.length - 1) * TRANSITION_FRAMES_FOR_SPLIT;
  const raw = weights.map((w) => (w / totalWeight) * framesNeeded);
  const floored = raw.map((v) => Math.floor(v));
  let remainder = framesNeeded - floored.reduce((sum, v) => sum + v, 0);
  // Hand out leftover frames (from flooring) to the scenes with the largest
  // fractional part, so the total matches framesNeeded exactly.
  const order = raw
    .map((v, i) => ({ i, frac: v - Math.floor(v) }))
    .sort((a, b) => b.frac - a.frac);
  const result = [...floored];
  for (let k = 0; k < order.length && remainder > 0; k++, remainder--) {
    result[order[k].i] += 1;
  }
  return result;
};

// Kept separate from Video.tsx's TRANSITION_FRAMES to avoid a circular import
// (Video.tsx imports from this file). Must stay equal to that constant.
const TRANSITION_FRAMES_FOR_SPLIT = 15;

export const getSceneDurationsInFrames = async (
  lang: Lang,
  fps: number,
): Promise<number[]> => {
  const durations = await Promise.all(
    script.scenes.map(async (scene) => {
      const src = staticFile(`audio/${lang}/scene-${scene.id}.mp3`);
      let seconds = PLACEHOLDER_SECONDS;
      try {
        seconds = await getAudioDurationSeconds(src);
      } catch {
        // Recording not made yet (or the file is silent/corrupt). Use the
        // placeholder length so the Studio preview and test renders still work.
      }
      const padded = seconds + HEAD_PAD_SECONDS + TAIL_PAD_SECONDS;
      return Math.ceil(padded * fps);
    }),
  );
  return durations;
};
