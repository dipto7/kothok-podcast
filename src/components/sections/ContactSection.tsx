"use client";

import { useState, type FormEvent } from "react";
import styles from "./ContactSection.module.css";
import { asset } from "@/lib/asset";

const topics = ["Help", "Advertising", "Studio", "Press"] as const;
type Topic = (typeof topics)[number];

export default function ContactSection() {
  const [topic, setTopic] = useState<Topic>("Help");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className={styles.section}>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <h2 className={styles.title}>Talk to us</h2>
          <p className={styles.subtitle}>We answer within one working day.</p>
        </div>
      </header>

      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.row}>
          <div className={styles.column}>
            <div className={styles.topicStack}>
              <p className={styles.label}>What is it about?</p>
              <div className={styles.chips} role="group" aria-label="What is it about?">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`${styles.chip} ${topic === t ? styles.chipSelected : ""}`}
                    aria-pressed={topic === t}
                    onClick={() => setTopic(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldsStack}>
              <div className={styles.fieldRow}>
                <label className={styles.fieldGroup}>
                  <span className={styles.label}>Your name</span>
                  <span className={styles.field}>
                    <img src={asset("/assets/contact/icon-user.svg")} alt="" width={22} height={22} />
                    <input className={styles.input} type="text" name="name" placeholder="Leo Bennett" />
                  </span>
                </label>
                <label className={styles.fieldGroup}>
                  <span className={styles.label}>Email</span>
                  <span className={styles.field}>
                    <img src={asset("/assets/contact/icon-mail-field.svg")} alt="" width={22} height={22} />
                    <input className={styles.input} type="email" name="email" placeholder="leo@example.com" />
                  </span>
                </label>
              </div>

              <label className={styles.messageGroup}>
                <span className={styles.label}>Message</span>
                <textarea
                  className={styles.message}
                  name="message"
                  placeholder="Hi, I would like to move my old episodes to Kothok."
                />
              </label>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardTop}>
              <h3 className={styles.cardTitle}>Other ways</h3>
              <div className={styles.way}>
                <img className={styles.wayIcon} src={asset("/assets/contact/icon-mail.svg")} alt="" width={24} height={24} />
                <div className={styles.wayText}>
                  <p className={styles.wayTitle}>hello@kothok.example</p>
                  <p className={styles.wayMeta}>General questions</p>
                </div>
              </div>
            </div>
            <div className={styles.way}>
              <img className={styles.wayIcon} src={asset("/assets/contact/icon-phone.svg")} alt="" width={24} height={24} />
              <div className={styles.wayText}>
                <p className={styles.wayTitle}>+1 202 555 0123</p>
                <p className={styles.wayMeta}>Monday to Friday, 9 to 6</p>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className={styles.submit}>
          Send message
        </button>
      </form>
    </section>
  );
}
