"use client";

import { scrollToSection } from "@/lib/scroll";
import styles from "./PremiumSection.module.css";
import { asset } from "@/lib/asset";

type Plan = {
  name: string;
  price: string;
  period: string;
  note: string;
  features: string[];
  cta: string;
  featured?: boolean;
  onClick?: () => void;
};

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    note: "All you need to start listening",
    features: ["Every public episode", "Follow any channel", "Join live rooms", "Upload your own audio"],
    cta: "Keep listening free",
    onClick: () => scrollToSection("home"),
  },
  {
    name: "One year",
    price: "$49.99",
    period: "a year",
    note: "Just $4.17 a month, save 17%",
    features: [
      "Every episode, ad free",
      "Unlimited downloads",
      "Bonus episodes",
      "Early access to Originals",
      "Support your creators",
    ],
    cta: "Try 7 days free",
    featured: true,
  },
  {
    name: "One month",
    price: "$4.99",
    period: "a month",
    note: "Good for trying it out",
    features: ["Every episode, ad free", "Unlimited downloads", "Bonus episodes", "Early access to Originals"],
    cta: "Try 7 days free",
  },
];

export default function PremiumSection() {
  return (
    <section id="premium" className={styles.section}>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <h2 className={styles.title}>Just the stories, no ads in between</h2>
          <p className={styles.subtitle}>Try Premium free for 7 days. Cancel any time.</p>
        </div>
      </header>

      <div className={styles.body}>
        <div className={styles.row}>
          {plans.map((plan, i) => {
            const v = plan.featured ? styles.featured : i === 0 ? styles.free : styles.month;
            return (
              <div key={plan.name} className={`${styles.plan} ${v}`}>
                <div className={styles.planBody}>
                  <div className={styles.planHead}>
                    <div className={styles.priceBlock}>
                      <p className={`${styles.inset} ${styles.planName}`}>{plan.name}</p>
                      <div className={styles.priceRow}>
                        <p className={styles.price}>{plan.price}</p>
                        <p className={styles.period}>{plan.period}</p>
                      </div>
                    </div>
                    <p className={`${styles.inset} ${styles.note}`}>{plan.note}</p>
                  </div>
                  <ul className={`${styles.inset} ${styles.features}`}>
                    {plan.features.map((f) => (
                      <li key={f} className={styles.feature}>
                        <img
                          className={styles.check}
                          src={plan.featured ? asset("/assets/premium/icon-check-inverse.svg") : asset("/assets/premium/icon-check.svg")}
                          alt=""
                          width={22}
                          height={22}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={styles.inset}>
                  <button type="button" className={styles.cta} onClick={plan.onClick}>
                    {plan.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <p className={styles.footnote}>Cancel within 7 days and you won&apos;t be charged.</p>
      </div>
    </section>
  );
}
