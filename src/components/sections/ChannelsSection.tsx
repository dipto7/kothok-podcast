import styles from "./ChannelsSection.module.css";
import { asset } from "@/lib/asset";

type Channel = { name: string; meta: string; image: string };

const featuredRow: (Channel & { large?: boolean })[] = [
  { name: "Bottom Line", meta: "Business, London · 420K", image: asset("/assets/channels/channel-bottom-line.jpg"), large: true },
  { name: "Coffee Break", meta: "Comedy, New York · 560K", image: asset("/assets/channels/channel-coffee-break.jpg") },
  { name: "Good Health Talk", meta: "Health, Toronto · 310K", image: asset("/assets/channels/channel-good-health-talk.jpg") },
];

const secondRow: Channel[] = [
  { name: "Dev Talk", meta: "Tech, Berlin · 280K", image: asset("/assets/channels/channel-dev-talk.jpg") },
  { name: "Pitch Report", meta: "Sports, Madrid · 220K", image: asset("/assets/channels/channel-pitch-report.jpg") },
  { name: "Money Matters", meta: "Finance, Singapore · 170K", image: asset("/assets/channels/channel-money-matters.jpg") },
  { name: "Campus Life", meta: "Learning, Sydney · 120K", image: asset("/assets/channels/channel-campus-life.jpg") },
];

type Brand = { name: string; followers: string; image: string };

const brandRows: Brand[][] = [
  [
    { name: "Northway Bank", followers: "95K followers", image: asset("/assets/channels/brand-northway-bank.jpg") },
    { name: "Orbit Telecom", followers: "240K followers", image: asset("/assets/channels/brand-orbit-telecom.jpg") },
    { name: "Halden Tech University", followers: "61K followers", image: asset("/assets/channels/brand-halden-tech-university.jpg") },
    { name: "Daybreak News", followers: "380K followers", image: asset("/assets/channels/brand-daybreak-news.jpg") },
  ],
  [
    { name: "Rivers Foundation", followers: "42K followers", image: asset("/assets/channels/brand-rivers-foundation.jpg") },
    { name: "Brightfield Ventures", followers: "33K followers", image: asset("/assets/channels/brand-brightfield-ventures.jpg") },
    { name: "Wellspring Hospital", followers: "110K followers", image: asset("/assets/channels/brand-wellspring-hospital.jpg") },
    { name: "Loom Fashion", followers: "78K followers", image: asset("/assets/channels/brand-loom-fashion.jpg") },
  ],
];

function ChannelCard({ channel, variant }: { channel: Channel; variant: "large" | "tall" | "short" }) {
  return (
    <div className={`${styles.channel} ${styles[variant]}`}>
      <img className={styles.channelImg} src={channel.image} alt="" />
      <span className={styles.shade} />
      <span className={styles.follow}>
        <img src={asset("/assets/channels/icon-plus.svg")} width={24} height={24} alt="" />
      </span>
      <div className={styles.channelText}>
        <p className={`${styles.display} ${variant === "large" ? styles.channelNameLarge : styles.channelName}`}>
          {channel.name}
        </p>
        <p className={styles.channelMeta}>{channel.meta}</p>
      </div>
    </div>
  );
}

export default function ChannelsSection() {
  return (
    <section id="channels" className={styles.section}>
      <div className={styles.header}>
        <h2 className={`${styles.display} ${styles.heading52}`}>Find a voice worth following</h2>
        <p className={styles.subtitle}>1,200 channels from people, brands, newsrooms and universities.</p>
      </div>

      <div className={styles.grid}>
        <div className={`${styles.row} ${styles.rowFeatured}`}>
          {featuredRow.map((c) => (
            <ChannelCard key={c.name} channel={c} variant={c.large ? "large" : "tall"} />
          ))}
        </div>
        <div className={styles.row}>
          {secondRow.map((c) => (
            <ChannelCard key={c.name} channel={c} variant="short" />
          ))}
        </div>
      </div>

      <div className={styles.block}>
        <h3 className={`${styles.display} ${styles.heading44}`}>Official voices</h3>
        <div className={styles.brands}>
          {brandRows.map((row, i) => (
            <div key={i} className={styles.row}>
              {row.map((b) => (
                <div key={b.name} className={styles.brand}>
                  <img className={styles.brandImg} src={b.image} alt="" />
                  <div className={styles.brandText}>
                    <p className={styles.brandName}>{b.name}</p>
                    <p className={styles.brandFollowers}>{b.followers}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
