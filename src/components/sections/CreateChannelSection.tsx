import Waveform from "../Waveform";
import styles from "./CreateChannelSection.module.css";
import { asset } from "@/lib/asset";

const CREATOR_FACES = [
  asset("/assets/create-channel/face-1.png"),
  asset("/assets/create-channel/face-2.png"),
  asset("/assets/create-channel/face-3.png"),
  asset("/assets/create-channel/face-4.png"),
];

/** Recorder waveform bar heights (px), from Figma. First 44 are "recorded". */
const RECORDED_BARS = [
  28, 54, 74, 74, 54, 85, 105, 98, 65, 90, 105, 93, 60, 73, 82, 71, 45, 50, 57, 51, 34, 39,
  50, 48, 37, 42, 60, 65, 53, 56, 81, 87, 68, 65, 90, 91, 70, 57, 74, 70, 48, 33, 57, 74,
];
const IDLE_BAR_COUNT = 16;
const WAVE_BARS = [...RECORDED_BARS, ...Array<number>(IDLE_BAR_COUNT).fill(6)];

type Step = { label: string; value: string; accent?: boolean };

const STEPS: Step[] = [
  { label: "Episode published", value: "Just now" },
  { label: "Followers told", value: "12.8K people" },
  { label: "Sponsor added", value: "2 ads" },
  { label: "Earned this month", value: "$1,245", accent: true },
];

export default function CreateChannelSection() {
  return (
    <section id="create-channel" className={styles.section}>
      <div className={styles.band}>
        <div className={styles.pitch}>
          <h2 className={styles.headline}>
            You talk.
            <br />
            We do
            <br />
            the rest.
          </h2>
          <div className={styles.action}>
            <p className={styles.lede}>
              Record on your phone or laptop. We publish it, tell your followers and bring in the
              sponsors.
            </p>
            <div className={styles.row}>
              <button type="button" className={styles.createButton}>
                Create a free channel
              </button>
              <div className={styles.creators}>
                {CREATOR_FACES.map((src) => (
                  <img key={src} src={src} alt="" width={44} height={44} className={styles.face} />
                ))}
              </div>
              <p className={styles.creatorsText}>4,200+ creators already here</p>
            </div>
          </div>
        </div>

        <div className={styles.recorder}>
          <div className={styles.recording}>
            <div className={styles.status}>
              <img src={asset("/assets/create-channel/live-dot.svg")} alt="" width={10} height={10} />
              <p className={styles.statusLabel}>Recording</p>
              <p className={styles.statusEpisode}>Far From Home, Ep 85</p>
            </div>
            <p className={styles.timer}>12:48</p>
            <Waveform
              bars={WAVE_BARS}
              played={RECORDED_BARS.length}
              playedColor="var(--color-accent-default)"
              idleColor="var(--color-wave-idle)"
              barWidth={5}
              height={150}
              spread
              className={styles.wave}
            />
          </div>

          <div className={styles.rest}>
            <p className={styles.restTitle}>When you stop, Kothok takes over</p>
            <ul className={styles.steps}>
              {STEPS.map((step) => (
                <li key={step.label} className={styles.step}>
                  <img src={asset("/assets/create-channel/icon-done.svg")} alt="" width={24} height={24} />
                  <span className={styles.stepLabel}>{step.label}</span>
                  <span className={step.accent ? styles.stepValueAccent : styles.stepValue}>
                    {step.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
