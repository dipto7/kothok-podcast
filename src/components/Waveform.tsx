import type { CSSProperties } from "react";
import styles from "./Waveform.module.css";

type WaveformProps = {
  /** Bar heights in px, in order. */
  bars: number[];
  /** How many leading bars use `playedColor`; the rest use `idleColor`. Defaults to all. */
  played?: number;
  playedColor?: string;
  idleColor?: string;
  barWidth?: number;
  gap?: number;
  /** Container height in px. */
  height: number;
  /** Container width in px, or undefined for auto. */
  width?: number;
  /** Spread bars across the full width instead of using a fixed gap. */
  spread?: boolean;
  className?: string;
};

export default function Waveform({
  bars,
  played = bars.length,
  playedColor = "var(--color-accent-default)",
  idleColor = "var(--color-wave-idle)",
  barWidth = 3,
  gap = 2.4,
  height,
  width,
  spread = false,
  className,
}: WaveformProps) {
  const style: CSSProperties = {
    height,
    width,
    gap: spread ? undefined : gap,
    justifyContent: spread ? "space-between" : undefined,
  };
  return (
    <div className={`${styles.wave} ${className ?? ""}`} style={style} aria-hidden>
      {bars.map((h, i) => (
        <span
          key={i}
          className={styles.bar}
          style={{
            height: h,
            width: barWidth,
            background: i < played ? playedColor : idleColor,
          }}
        />
      ))}
    </div>
  );
}
