import Waveform from "./Waveform";
import styles from "./PlayerBar.module.css";
import { asset } from "@/lib/asset";

// Bar heights from the Figma player waveform (first 23 are "played").
const BARS = [
  6, 34, 16, 13, 31, 24, 17, 28, 25, 18, 18, 18, 24, 13, 17, 29, 29, 8, 29, 21, 34, 28, 9,
  16, 21, 20, 22, 22, 34, 36, 19, 18, 34, 17, 11, 14, 15, 11, 23, 18, 25, 32, 8, 15, 25, 23,
  20, 12, 31, 8, 13, 12, 19, 28, 20, 11, 19, 16, 19, 20,
];

export default function PlayerBar() {
  return (
    <div className={styles.bar}>
      <div className={styles.nowPlaying}>
        <img src={asset("/assets/shell/player-photo.png")} alt="" className={styles.photo} />
        <div className={styles.text}>
          <p className={styles.title}>10 years in Dubai: one man&apos;s story</p>
          <p className={styles.meta}>Far From Home · Ep 84</p>
        </div>
      </div>

      <div className={styles.controls}>
        <button className={styles.icon} aria-label="Previous">
          <img src={asset("/assets/shell/icon-prev.svg")} alt="" width={24} height={24} />
        </button>
        <button className={styles.pause} aria-label="Pause">
          <span className={styles.pauseBar} />
          <span className={styles.pauseBar} />
        </button>
        <button className={styles.icon} aria-label="Next">
          <img src={asset("/assets/shell/icon-next.svg")} alt="" width={24} height={24} />
        </button>
      </div>

      <div className={styles.progress}>
        <span className={styles.time}>18:24</span>
        <Waveform
          bars={BARS}
          played={23}
          barWidth={2.75}
          height={40}
          spread
          className={styles.wave}
          idleColor="var(--color-wave-idle)"
        />
        <span className={styles.time}>48:15</span>
      </div>

      <div className={styles.actions}>
        <button className={styles.icon} aria-label="Like">
          <img src={asset("/assets/shell/icon-heart.svg")} alt="" width={24} height={24} />
        </button>
        <button className={styles.icon} aria-label="Add to queue">
          <img src={asset("/assets/shell/icon-list.svg")} alt="" width={24} height={24} />
        </button>
        <button className={styles.icon} aria-label="Volume">
          <img src={asset("/assets/shell/icon-vol.svg")} alt="" width={24} height={24} />
        </button>
      </div>
    </div>
  );
}
