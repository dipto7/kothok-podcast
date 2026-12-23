import styles from "./LibrarySection.module.css";
import { asset } from "@/lib/asset";

type InProgress = {
  title: string;
  left: string;
  photo: string;
  /** Width of the white "done" bar inside the 336px track (Figma). */
  done: number;
};

type Playlist = {
  title: string;
  meta: string;
  covers: [string, string, string, string];
};

const photo = (n: number) => asset(`/assets/library/photo-${n}.png`);

const inProgress: InProgress[] = [
  { title: "10 years in Dubai: one man's story", left: "30 min left", photo: photo(0), done: 127.7 },
  { title: "Stock market A to Z", left: "31 min left", photo: photo(1), done: 100.8 },
  { title: "Stories from mum's kitchen", left: "4 min left", photo: photo(2), done: 285.6 },
  { title: "Friends, money, mistakes", left: "18 min left", photo: photo(3), done: 141.1 },
];

const playlists: Playlist[] = [
  {
    title: "For the night bus",
    meta: "8 episodes · 5 hr 14 min",
    covers: [photo(0), photo(4), photo(3), photo(5)],
  },
  {
    title: "Morning walk",
    meta: "12 episodes · 6 hr 40 min",
    covers: [photo(6), photo(7), photo(8), photo(9)],
  },
  {
    title: "Money lessons",
    meta: "6 episodes · 4 hr 5 min",
    covers: [photo(10), photo(11), photo(1), photo(12)],
  },
  {
    title: "With mum",
    meta: "9 episodes · 3 hr 50 min",
    covers: [photo(2), photo(13), photo(14), photo(15)],
  },
];

export default function LibrarySection() {
  return (
    <section id="library" className={styles.section}>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <h2 className={styles.title}>Your library</h2>
          <p className={styles.subtitle}>Pick up where you stopped.</p>
        </div>
      </header>

      <div className={styles.stack}>
        <h3 className={styles.stackTitle}>Finish listening</h3>
        <div className={styles.row}>
          {inProgress.map((ep) => (
            <div key={ep.title} className={styles.episode}>
              <img className={styles.episodePhoto} src={ep.photo} alt="" />
              <div className={styles.progressInset}>
                <div className={styles.progress}>
                  <div className={styles.progressDone} style={{ width: `${(ep.done / 336) * 100}%` }} />
                </div>
              </div>
              <div className={styles.episodeText}>
                <p className={styles.episodeTitle}>{ep.title}</p>
                <p className={styles.episodeMeta}>{ep.left}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.stack}>
        <h3 className={styles.stackTitle}>Your playlists</h3>
        <div className={styles.row}>
          {playlists.map((pl) => (
            <div key={pl.title} className={styles.playlist}>
              <div className={styles.covers}>
                {pl.covers.map((src, i) => (
                  <img key={i} className={styles.cover} src={src} alt="" />
                ))}
              </div>
              <div className={styles.playlistText}>
                <p className={styles.playlistTitle}>{pl.title}</p>
                <p className={styles.playlistMeta}>{pl.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
