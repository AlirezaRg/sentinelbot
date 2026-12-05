import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Caption } from "../components/Caption";
import type { Scene } from "../script";
import type { Lang } from "../Video";

const THRESHOLD = 5;
const TOTAL_TICKS = 8;
// One tick every this many frames — slow enough to read, not a race.
const FRAMES_PER_TICK = 18;
const RING_RADIUS = 150;
const RING_STROKE = 18;

export const CounterScene: React.FC<{ scene: Scene; lang: Lang }> = ({ scene, lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rawCount = Math.floor(frame / FRAMES_PER_TICK) + 1;
  const count = Math.min(Math.max(rawCount, 1), TOTAL_TICKS);
  const crossed = count >= THRESHOLD;

  // A short highlight pulse right when the threshold tick lands.
  const crossFrame = (THRESHOLD - 1) * FRAMES_PER_TICK;
  const pulse = interpolate(frame, [crossFrame, crossFrame + 10, crossFrame + 28], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const circumference = 2 * Math.PI * RING_RADIUS;
  const progress = Math.min(count / THRESHOLD, 1);
  const dashOffset = circumference * (1 - progress);

  const alertOpacity = interpolate(frame, [crossFrame + 6, crossFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "relative", width: 360, height: 360 }}>
        <svg width={360} height={360} style={{ transform: "rotate(-90deg)" }}>
          <circle
            cx={180}
            cy={180}
            r={RING_RADIUS}
            fill="none"
            stroke={theme.panelBorder}
            strokeWidth={RING_STROKE}
          />
          <circle
            cx={180}
            cy={180}
            r={RING_RADIUS}
            fill="none"
            stroke={crossed ? theme.danger : theme.accent2}
            strokeWidth={RING_STROKE}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{
              filter: crossed ? `drop-shadow(0 0 ${12 + pulse * 18}px ${theme.danger})` : undefined,
            }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              color: crossed ? theme.danger : theme.text,
              fontFamily: theme.mono,
              lineHeight: 1,
            }}
          >
            {count}
          </div>
          <div style={{ color: theme.dim, fontFamily: theme.mono, fontSize: 18, marginTop: 10 }}>
            {lang === "fa" ? `آستانه: ${THRESHOLD}` : `threshold: ${THRESHOLD}`}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 30,
          fontFamily: theme.mono,
          fontSize: 20,
          color: theme.dim,
        }}
      >
        {lang === "fa"
          ? "تلاش‌های ناموفق از ۱۹۸.۵۱.۱۰۰.۲۳"
          : "failed attempts from 198.51.100.23"}
      </div>

      <div
        style={{
          marginTop: 22,
          opacity: alertOpacity,
          transform: `translateY(${interpolate(alertOpacity, [0, 1], [10, 0])}px)`,
          padding: "12px 26px",
          borderRadius: 12,
          border: `1px solid ${theme.danger}`,
          color: theme.danger,
          fontFamily: theme.mono,
          fontSize: 22,
          fontWeight: 700,
        }}
      >
        {lang === "fa" ? "ssh_bruteforce_detected" : "ssh_bruteforce_detected"}
      </div>

      <Caption text={scene.caption[lang]} lang={lang} />
    </AbsoluteFill>
  );
};
