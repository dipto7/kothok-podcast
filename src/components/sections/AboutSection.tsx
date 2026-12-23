"use client";

import { scrollToSection } from "@/lib/scroll";
import styles from "./AboutSection.module.css";
import { asset } from "@/lib/asset";

const beliefs = [
  {
    title: "Easy to start",
    text: "Record on your phone or laptop and publish in a few minutes.",
  },
  {
    title: "Open to everyone",
    text: "First-time hosts and big newsrooms use the same tools.",
  },
  {
    title: "Fair to creators",
    text: "Earn from tips and ads, and see every number in your studio.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <header className={styles.header}>
        <div className={styles.title}>
          <h2 className={styles.heading}>The one who tells the story</h2>
          <p className={styles.subtitle}>That is what Kothok means.</p>
        </div>
      </header>

      <div className={styles.story}>
        <img
          className={styles.photo}
          src={asset("/assets/about/studio-photo.jpg")}
          alt="Podcast studio with two microphones and headphones on a wooden table"
          width={746}
          height={460}
        />
        <div className={styles.text}>
          <h3 className={styles.storyHeading}>You should not need a studio to be heard</h3>
          <p className={styles.body}>
            Kothok started with a simple idea: a good story should not wait for a sponsor, a big
            name or an expensive microphone. A phone and something to say is enough.
          </p>
          <p className={styles.body}>
            Today people, brands, newsrooms and universities share one place. Listen for free, join
            a live room and ask your question, or start a channel of your own.
          </p>
          <button
            type="button"
            className={styles.button}
            onClick={() => scrollToSection("create-channel")}
          >
            Start your channel
          </button>
        </div>
      </div>

      <div className={styles.beliefs}>
        {beliefs.map((b) => (
          <div key={b.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{b.title}</h3>
            <p className={styles.cardText}>{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
