import styles from "./LiveSection.module.css";
import { asset } from "@/lib/asset";

type LiveRoom = {
  title: string;
  meta: string;
  avatars: [string, string, string];
};

const rooms: LiveRoom[] = [
  {
    title: "Freelancer Q&A",
    meta: "Dev Talk · 840 listening",
    avatars: [asset("/assets/live/host-1.png"), asset("/assets/live/host-2.png"), asset("/assets/live/host-3.png")],
  },
  {
    title: "Mums abroad: open chat",
    meta: "Dubai Diaries · 760 listening",
    avatars: [asset("/assets/live/host-4.png"), asset("/assets/live/host-5.png"), asset("/assets/live/host-6.png")],
  },
  {
    title: "Transfer window: who went where?",
    meta: "Pitch Report · 2.6K listening",
    avatars: [asset("/assets/live/host-7.png"), asset("/assets/live/host-8.png"), asset("/assets/live/host-2.png")],
  },
];

/* Figma: first two photos sit in a 40px-gap row (0, 88), the third overlaps at left 44 */
const avatarOffsets = [0, 88, 44];

export default function LiveSection() {
  return (
    <section id="live" className={styles.section}>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <h2 className={styles.title}>Live now: raise your hand and ask</h2>
          <p className={styles.subtitle}>Join a room, listen in, or take the mic.</p>
        </div>
      </header>

      <div className={styles.row}>
        <div className={styles.feature}>
          <img className={styles.featureImage} src={asset("/assets/live/live-feature.png")} alt="" />
          <div className={styles.shade} />
          <div className={styles.liveBadge}>
            <span>Live · 12.4K</span>
          </div>
          <div className={styles.featureBody}>
            <h3 className={styles.featureTitle}>
              Will the young
              <br />
              leave home?
            </h3>
            <div className={styles.featureFooter}>
              <p className={styles.featureMeta}>Daybreak News and four guests</p>
              <button type="button" className={styles.btnPrimary}>
                Join live
              </button>
            </div>
          </div>
        </div>

        <div className={styles.rooms}>
          {rooms.map((room) => (
            <div key={room.title} className={styles.room}>
              <div className={styles.roomText}>
                <p className={styles.roomTitle}>{room.title}</p>
                <p className={styles.roomMeta}>{room.meta}</p>
              </div>
              <div className={styles.roomFooter}>
                <div className={styles.avatars}>
                  {room.avatars.map((src, i) => (
                    <span key={i} className={styles.avatar} style={{ left: avatarOffsets[i] }}>
                      <img src={src} alt="" />
                    </span>
                  ))}
                </div>
                <button type="button" className={styles.btnSecondary}>
                  Join
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
