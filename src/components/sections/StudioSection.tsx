import styles from "./StudioSection.module.css";

type Stat = { label: string; value: string; note: string };

const STATS: Stat[] = [
  { label: "Plays this week", value: "18.2K", note: "in your first week" },
  { label: "Followers", value: "2.4K", note: "310 new" },
  { label: "Hours listened", value: "6.1K", note: "this week" },
  { label: "Earned", value: "$312.40", note: "this month" },
];

type DayPlays = { day: string; plays: string; height: number; highlight?: boolean };

const PLAYS_BY_DAY: DayPlays[] = [
  { day: "Fri", plays: "1.6K", height: 56 },
  { day: "Sat", plays: "2.1K", height: 73.5 },
  { day: "Sun", plays: "2.4K", height: 84 },
  { day: "Mon", plays: "2.2K", height: 77 },
  { day: "Tue", plays: "2.7K", height: 94.5 },
  { day: "Wed", plays: "3.2K", height: 112 },
  { day: "Today", plays: "4.0K", height: 140, highlight: true },
];

export default function StudioSection() {
  return (
    <section id="studio" className={styles.section}>
      <header className={styles.header}>
        <h2 className={styles.title}>See how your show is doing</h2>
        <p className={styles.subtitle}>Plays, followers and earnings in one place.</p>
      </header>

      <div className={styles.stats}>
        {STATS.map((stat) => (
          <div key={stat.label} className={styles.card}>
            <div className={styles.cardStack}>
              <p className={styles.cardLabel}>{stat.label}</p>
              <p className={styles.cardValue}>{stat.value}</p>
            </div>
            <p className={styles.cardNote}>{stat.note}</p>
          </div>
        ))}
      </div>

      <div className={styles.playsByDay}>
        <h3 className={styles.chartTitle}>Plays by day</h3>
        <div className={styles.chart}>
          {PLAYS_BY_DAY.map((d) => (
            <div key={d.day} className={styles.column}>
              <div className={styles.columnStack}>
                <p className={styles.plays}>{d.plays}</p>
                <div
                  className={d.highlight ? styles.barToday : styles.bar}
                  style={{ height: d.height }}
                />
              </div>
              <p className={styles.day}>{d.day}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
