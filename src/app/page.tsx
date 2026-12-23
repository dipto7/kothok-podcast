import Sidebar from "@/components/Sidebar";
import PlayerBar from "@/components/PlayerBar";
import HomeSection from "@/components/sections/HomeSection";
import DiscoverSection from "@/components/sections/DiscoverSection";
import ChannelsSection from "@/components/sections/ChannelsSection";
import LiveSection from "@/components/sections/LiveSection";
import LibrarySection from "@/components/sections/LibrarySection";
import CreateChannelSection from "@/components/sections/CreateChannelSection";
import StudioSection from "@/components/sections/StudioSection";
import PremiumSection from "@/components/sections/PremiumSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import styles from "./page.module.css";

export default function Landing() {
  return (
    <div className={styles.page}>
      <Sidebar />
      <main className={styles.column}>
        <div className={styles.content}>
          <HomeSection />
          <div className={styles.sections}>
            <DiscoverSection />
            <ChannelsSection />
            <LiveSection />
            <LibrarySection />
            <CreateChannelSection />
            <StudioSection />
            <PremiumSection />
            <AboutSection />
            <ContactSection />
          </div>
        </div>
        <PlayerBar />
      </main>
    </div>
  );
}
