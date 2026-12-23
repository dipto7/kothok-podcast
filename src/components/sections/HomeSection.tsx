"use client";

import Waveform from "@/components/Waveform";
import { scrollToSection } from "@/lib/scroll";
import styles from "./HomeSection.module.css";
import { asset } from "@/lib/asset";

/* ---------- Data ---------- */

const NOW_PLAYING_BARS = [
  5, 18, 14, 7, 25, 13, 13, 12, 14, 11, 11, 24, 9, 16, 22, 28, 15, 7, 10, 18, 14, 14, 15, 11, 13, 27,
  6, 11, 22, 25, 6, 14, 22, 14, 7, 16, 25, 13, 29, 6, 26, 28, 32, 13, 9, 22, 22, 16, 21, 21, 15, 12,
  22, 6, 33, 29, 15, 27, 5, 18, 20, 13,
];

type Stat = {
  label: string;
  value: string;
  caption: string;
  icon: string;
  iconSize: number;
  featured?: boolean;
};

const STATS: Stat[] = [
  { label: "Voices that matter", value: "1,200+", caption: "channels", icon: asset("/assets/home/icon-microphone.svg"), iconSize: 91, featured: true },
  { label: "Brands on board", value: "85+", caption: "brands and institutions", icon: asset("/assets/home/icon-briefcase.svg"), iconSize: 120 },
  { label: "Hours of stories", value: "48K", caption: "hours of audio", icon: asset("/assets/home/icon-headphones.svg"), iconSize: 120 },
  { label: "Across the globe", value: "32", caption: "countries listening", icon: asset("/assets/home/icon-globe.svg"), iconSize: 120 },
];

type Ranked = {
  rank: number;
  title: string;
  meta: string;
  photo: string;
  /** Gap between the big rank number and the text column. */
  numberGap: number;
  /** Gap between title and meta (keeps meta lines aligned). */
  textGap: number;
};

const MOST_PLAYED: Ranked[] = [
  { rank: 1, title: "From zero to a $3M business in 2 years", meta: "Bottom Line · 2.1M", photo: asset("/assets/home/rank-1.jpg"), numberGap: 36, textGap: 6 },
  { rank: 2, title: "Can you manage diabetes at home?", meta: "Good Health Talk · 1.4M", photo: asset("/assets/home/rank-2.jpg"), numberGap: 22, textGap: 6 },
  { rank: 3, title: "Will AI take your job?", meta: "Dev Talk · 1.1M", photo: asset("/assets/home/rank-3.jpg"), numberGap: 20, textGap: 29 },
  { rank: 4, title: "10 years in Dubai: one man's story", meta: "Far From Home · 980K", photo: asset("/assets/home/rank-4.jpg"), numberGap: 14, textGap: 6 },
  { rank: 5, title: "My first $10,000 in the stock market", meta: "Money Matters · 870K", photo: asset("/assets/home/rank-5.jpg"), numberGap: 16, textGap: 6 },
];

type Upload = {
  title: string;
  meta: string;
  photo: string;
  duration: string;
  bars: number[];
  waveTimeGap?: number;
  timePlayGap?: number;
};

const JUST_UPLOADED: Upload[] = [
  {
    title: "Startup funding 101",
    meta: "Leo Codes · 2 min ago",
    photo: asset("/assets/home/upload-startup-funding.jpg"),
    duration: "32:10",
    bars: [5, 22, 23, 11, 17, 6, 8, 12, 13, 20, 28, 21, 9, 10, 12, 21, 13, 6, 19, 9, 6, 13, 25, 21, 11, 22, 17, 12, 7, 17, 16, 19, 9, 8, 17, 18],
  },
  {
    title: "5 habits for a lighter mind",
    meta: "Mind Matters · 8 min ago",
    photo: asset("/assets/home/upload-lighter-mind.jpg"),
    duration: "24:45",
    bars: [5, 13, 16, 9, 13, 21, 22, 10, 11, 27, 29, 14, 30, 20, 26, 15, 6, 7, 19, 9, 16, 14, 20, 25, 11, 18, 22, 23, 15, 16, 11, 15, 17, 22, 11, 27],
    waveTimeGap: 22,
  },
  {
    title: "Exam prep: maths shortcuts",
    meta: "Study Hall · 15 min ago",
    photo: asset("/assets/home/upload-exam-prep.jpg"),
    duration: "41:02",
    bars: [5, 6, 11, 9, 15, 23, 16, 6, 7, 31, 28, 8, 22, 7, 16, 11, 17, 9, 24, 7, 29, 13, 12, 27, 11, 13, 23, 10, 18, 15, 9, 17, 8, 17, 26, 10],
  },
  {
    title: "Easy ways to save money",
    meta: "Smart Money · 32 min ago",
    photo: asset("/assets/home/upload-save-money.jpg"),
    duration: "18:30",
    bars: [5, 18, 10, 9, 16, 21, 7, 28, 28, 8, 25, 22, 15, 12, 10, 10, 16, 13, 27, 30, 15, 11, 29, 27, 10, 9, 6, 15, 10, 21, 6, 18, 19, 7, 16, 17],
  },
  {
    title: "Small town ghost stories",
    meta: "Campfire Tales · 1 hour ago",
    photo: asset("/assets/home/upload-ghost-stories.jpg"),
    duration: "32:18",
    bars: [5, 16, 7, 9, 15, 18, 23, 23, 22, 11, 20, 14, 10, 22, 6, 9, 11, 17, 28, 27, 26, 9, 18, 6, 9, 6, 9, 10, 20, 28, 28, 17, 31, 24, 29, 21],
    waveTimeGap: 24.5,
    timePlayGap: 24.5,
  },
  {
    title: "World Cup review",
    meta: "Pitch Report · 2 hours ago",
    photo: asset("/assets/home/upload-world-cup.jpg"),
    duration: "36:40",
    bars: [5, 10, 29, 8, 13, 13, 12, 16, 15, 11, 16, 11, 8, 15, 23, 7, 31, 20, 27, 22, 10, 7, 9, 7, 9, 21, 14, 23, 8, 7, 25, 14, 15, 13, 16, 23],
    waveTimeGap: 21,
  },
];

/* ---------- Component ---------- */

export default function HomeSection() {
  return (
    <section id="home" className={styles.section}>
      <div className={styles.top}>
        {/* Hero */}
        <div className={styles.hero}>
          <button type="button" className={styles.heroCard} aria-label="Open featured episode">
            <img src={asset("/assets/home/hero-photo.jpg")} alt="" className={styles.heroPhoto} />
            <span className={styles.shadeBottom} />
            <span className={styles.shadeTop} />
          </button>

          <button type="button" className={styles.search} onClick={() => scrollToSection("discover")}>
            <img src={asset("/assets/home/icon-search.svg")} alt="" width={20} height={20} />
            <span>Search shows, channels, guests</span>
          </button>

          <button type="button" className={styles.bell} aria-label="Notifications" onClick={() => scrollToSection("live")}>
            <img src={asset("/assets/home/icon-bell.svg")} alt="" width={22} height={22} />
          </button>

          <button type="button" className={styles.avatar} aria-label="Your library" onClick={() => scrollToSection("library")}>
            <img src={asset("/assets/home/avatar.jpg")} alt="" />
          </button>

          <h1 className={styles.heroTitle}>
            The best podcasts,
            <br />
            heard here first
          </h1>
          <p className={styles.heroSub}>People, brands, universities and media, all in one place.</p>
          <button type="button" className={styles.startBtn}>
            <img src={asset("/assets/home/icon-play-start.svg")} alt="" width={18} height={18} />
            <span>Start listening</span>
          </button>

          {/* Now playing card */}
          <div className={styles.nowPlaying} role="button" tabIndex={0}>
            <div className={styles.npHead}>
              <p className={styles.npShow}>Money Stories, Ep 24</p>
              <p className={styles.npTitle}>Where should your first salary go?</p>
            </div>
            <div className={styles.npBottom}>
              <Waveform
                bars={NOW_PLAYING_BARS}
                played={17}
                playedColor="var(--color-accent-default)"
                idleColor="var(--color-fill-bright)"
                barWidth={3.3}
                gap={2.7}
                height={34}
                width={370}
                className={styles.npWave}
              />
              <div className={styles.npRow}>
                <span className={styles.npPlay}>
                  <img src={asset("/assets/home/icon-play-now.svg")} alt="" width={20.16} height={20.16} />
                </span>
                <div className={styles.npMeta}>
                  <p className={styles.npChannel}>Bottom Line</p>
                  <p className={styles.npListening}>6.1K listening</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Platform stats */}
        <div className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.caption} className={`${styles.stat} ${s.featured ? styles.statFeatured : ""}`}>
              <div className={styles.statRow}>
                <div className={styles.statCol}>
                  <p className={styles.statLabel}>{s.label}</p>
                  <p className={styles.statValue}>{s.value}</p>
                </div>
                <img src={s.icon} alt="" width={s.iconSize} height={s.iconSize} className={styles.statIcon} />
              </div>
              <p className={styles.statCaption}>{s.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Most played this week */}
      <div className={styles.group}>
        <div className={styles.groupHead}>
          <h2 className={styles.groupTitle}>Most played this week</h2>
        </div>
        <div className={styles.ranked}>
          {MOST_PLAYED.map((r) => (
            <button key={r.rank} type="button" className={styles.rankCard}>
              <img src={r.photo} alt="" className={styles.rankPhoto} />
              <div className={styles.rankRow} style={{ gap: r.numberGap }}>
                <span className={styles.rankNum}>{r.rank}</span>
                <div className={styles.rankText} style={{ gap: r.textGap }}>
                  <p className={styles.rankTitle}>{r.title}</p>
                  <p className={styles.rankMeta}>{r.meta}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Just uploaded */}
      <div className={styles.group}>
        <div className={styles.groupHead}>
          <div className={styles.groupHeadLeft}>
            <h2 className={styles.groupTitle}>Just uploaded</h2>
            <p className={styles.groupCount}>2,348 new today</p>
          </div>
          <button type="button" className={styles.browseAll} onClick={() => scrollToSection("discover")}>
            Browse all audio
          </button>
        </div>
        <div className={styles.uploads}>
          {JUST_UPLOADED.map((u) => (
            <div key={u.title} className={styles.upload} role="button" tabIndex={0}>
              <div className={styles.uploadInfo}>
                <img src={u.photo} alt="" className={styles.uploadPhoto} />
                <div className={styles.uploadText}>
                  <p className={styles.uploadTitle}>{u.title}</p>
                  <p className={styles.uploadMeta}>{u.meta}</p>
                </div>
              </div>
              <div className={styles.uploadControls}>
                <div className={styles.uploadWave} style={{ gap: u.waveTimeGap ?? 24 }}>
                  <Waveform
                    bars={u.bars}
                    playedColor="var(--color-wave-played-soft)"
                    barWidth={2.903}
                    gap={2.4}
                    height={32}
                    width={190}
                    className={styles.uploadWaveform}
                  />
                  <span className={styles.uploadDuration}>{u.duration}</span>
                </div>
                <button
                  type="button"
                  className={styles.uploadPlay}
                  aria-label={`Play ${u.title}`}
                  style={{ marginLeft: (u.timePlayGap ?? 24) - 24 }}
                >
                  <img src={asset("/assets/home/icon-play-row.svg")} alt="" width={20.16} height={20.16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
