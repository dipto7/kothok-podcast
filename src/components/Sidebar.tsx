"use client";

import { useEffect, useState } from "react";
import { scrollToSection } from "@/lib/scroll";
import styles from "./Sidebar.module.css";
import { asset } from "@/lib/asset";

const NAV = [
  { label: "Home", target: "home" },
  { label: "Discover", target: "discover" },
  { label: "Channels", target: "channels" },
  { label: "Live", target: "live", live: true },
  { label: "Library", target: "library" },
  { label: "About us", target: "about" },
  { label: "Contact us", target: "contact" },
] as const;

// Sections that belong to each nav item, for highlighting while scrolling.
const SPY: Record<string, string> = {
  home: "home",
  discover: "discover",
  channels: "channels",
  live: "live",
  library: "library",
  "create-channel": "library",
  studio: "library",
  premium: "library",
  about: "about",
  contact: "contact",
};

export default function Sidebar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = Object.keys(SPY);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(SPY[visible[0].target.id] ?? "home");
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.top}>
        <div className={styles.logoRow}>
          <button className={styles.logo} onClick={() => scrollToSection("home")} aria-label="Kothok home">
            <img src={asset("/assets/shell/logo.svg")} alt="Kothok" width={156.186} height={36} />
          </button>
        </div>
        <nav className={styles.menu}>
          {NAV.map((item) => (
            <button
              key={item.target}
              className={`${styles.navItem} ${active === item.target ? styles.navActive : ""}`}
              onClick={() => scrollToSection(item.target)}
            >
              <span>{item.label}</span>
              {"live" in item && item.live && (
                <img src={asset("/assets/shell/live-dot.svg")} alt="" width={8} height={8} className={styles.liveDot} />
              )}
            </button>
          ))}
        </nav>
      </div>
      <div className={styles.bottom}>
        <button className={`${styles.action} ${styles.actionPrimary}`} onClick={() => scrollToSection("create-channel")}>
          Create channel
        </button>
        <button className={styles.action} onClick={() => scrollToSection("studio")}>
          Open Studio
        </button>
        <button className={`${styles.action} ${styles.actionAccent}`} onClick={() => scrollToSection("premium")}>
          Try Premium
        </button>
      </div>
    </aside>
  );
}
