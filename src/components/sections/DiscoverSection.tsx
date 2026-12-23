"use client";

import { useState } from "react";
import { scrollToSection } from "@/lib/scroll";
import styles from "./DiscoverSection.module.css";
import { asset } from "@/lib/asset";

const FRESH_EPISODES_ID = "fresh-episodes";

const chips = ["#jobs", "#abroad", "#football", "#freelancing", "#mindset", "#startup"] as const;

type Category = {
  name: string;
  shows: string;
  image: string;
  /** Wide cards have a solid colour block with the photo on the right. */
  wideColor?: string;
};

const categoryRows: Category[][] = [
  [
    { name: "Business", shows: "240 shows", image: asset("/assets/discover/category-business.jpg"), wideColor: "#1b1b1d" },
    { name: "Tech & AI", shows: "186 shows", image: asset("/assets/discover/category-tech-ai.jpg") },
    { name: "Life abroad", shows: "152 shows", image: asset("/assets/discover/category-life-abroad.jpg") },
  ],
  [
    { name: "Learning", shows: "310 shows", image: asset("/assets/discover/category-learning.jpg") },
    { name: "Comedy", shows: "98 shows", image: asset("/assets/discover/category-comedy.jpg") },
    { name: "Wellbeing", shows: "124 shows", image: asset("/assets/discover/category-wellbeing.jpg"), wideColor: "#2f5a4d" },
  ],
];

type Episode = { title: string; meta: string; duration: string; image: string };

const episodes: Episode[] = [
  { title: "10 years in Dubai: one man's story", meta: "Far From Home · 2 days ago", duration: "48:15", image: asset("/assets/discover/episode-dubai.jpg") },
  { title: "Stock market A to Z", meta: "Smart Money · 1 day ago", duration: "44:10", image: asset("/assets/discover/episode-stock-market.jpg") },
  { title: "Friends, money, mistakes", meta: "Mind Matters · 5 hours ago", duration: "31:20", image: asset("/assets/discover/episode-friends-money.jpg") },
  { title: "Stories from mum's kitchen", meta: "Elena Rossi · 3 days ago", duration: "26:05", image: asset("/assets/discover/episode-mums-kitchen.jpg") },
];

type Original = { title: string; day: string; image: string; large?: boolean };

const originals: Original[] = [
  { title: "Global Stories", day: "Saturdays", image: asset("/assets/discover/original-global-stories.jpg"), large: true },
  { title: "Professional Life", day: "Mondays", image: asset("/assets/discover/original-professional-life.jpg") },
  { title: "Technology & Engineering", day: "Wednesdays", image: asset("/assets/discover/original-technology-engineering.jpg") },
  { title: "Expert Talks", day: "Wednesdays", image: asset("/assets/discover/original-expert-talks.jpg") },
];

function CategoryCard({ category }: { category: Category }) {
  const onClick = () => scrollToSection(FRESH_EPISODES_ID);

  if (category.wideColor) {
    const color = category.wideColor;
    return (
      <button type="button" className={`${styles.category} ${styles.categoryWide}`} style={{ background: color }} onClick={onClick}>
        <img className={styles.widePhoto} src={category.image} alt="" />
        <span className={styles.wideShade} style={{ backgroundImage: `linear-gradient(to right, ${color}, ${color}00)` }} />
        <span className={`${styles.categoryTitleWide} ${styles.display}`}>{category.name}</span>
        <span className={`${styles.categoryShows} ${styles.wideShows}`}>{category.shows}</span>
      </button>
    );
  }

  return (
    <button type="button" className={`${styles.category} ${styles.categoryNarrow}`} onClick={onClick}>
      <img className={styles.coverImg} src={category.image} alt="" />
      <span className={styles.narrowShade} />
      <span className={`${styles.categoryTitle} ${styles.display}`}>{category.name}</span>
      <span className={styles.categoryShows}>{category.shows}</span>
    </button>
  );
}

function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <div className={styles.episode}>
      <div className={styles.episodeCover}>
        <img className={styles.episodePhoto} src={episode.image} alt="" />
        <span className={styles.length}>{episode.duration}</span>
      </div>
      <div className={styles.episodeText}>
        <p className={styles.episodeTitle}>{episode.title}</p>
        <p className={styles.episodeMeta}>{episode.meta}</p>
      </div>
    </div>
  );
}

export default function DiscoverSection() {
  const [selectedChip, setSelectedChip] = useState<string | null>(null);

  const onChipClick = (chip: string) => {
    setSelectedChip((prev) => (prev === chip ? null : chip));
    scrollToSection(FRESH_EPISODES_ID);
  };

  return (
    <section id="discover" className={styles.section}>
      <div className={styles.header}>
        <h2 className={`${styles.heading52} ${styles.display}`}>What are you in the mood for?</h2>
        <p className={styles.subtitle}>Pick a topic, or play something fresh.</p>
      </div>

      <div className={styles.chips}>
        {chips.map((chip) => {
          const selected = selectedChip === chip;
          return (
            <button
              key={chip}
              type="button"
              className={`${styles.chip} ${selected ? styles.chipSelected : ""}`}
              aria-pressed={selected}
              onClick={() => onChipClick(chip)}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <div className={styles.categories}>
        {categoryRows.map((row, i) => (
          <div key={i} className={styles.categoryRow}>
            {row.map((category) => (
              <CategoryCard key={category.name} category={category} />
            ))}
          </div>
        ))}
      </div>

      <div id={FRESH_EPISODES_ID} className={styles.block}>
        <h3 className={`${styles.heading44} ${styles.display}`}>Fresh episodes</h3>
        <div className={styles.episodeRow}>
          {episodes.map((episode) => (
            <EpisodeCard key={episode.title} episode={episode} />
          ))}
        </div>
      </div>

      <div className={styles.block}>
        <div className={styles.originalsHeader}>
          <h3 className={`${styles.heading44} ${styles.display}`}>Kothok Originals</h3>
          <p className={styles.originalsNote}>Three new episodes a week</p>
        </div>
        <div className={styles.originalsRow}>
          {originals.map((original) => (
            <div key={original.title} className={`${styles.original} ${original.large ? styles.originalLarge : ""}`}>
              <img className={styles.coverImg} src={original.image} alt="" />
              <span className={styles.originalShade} />
              <p className={`${original.large ? styles.originalTitleLarge : styles.originalTitle} ${styles.display}`}>
                {original.title}
              </p>
              <p className={styles.originalDay}>{original.day}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
