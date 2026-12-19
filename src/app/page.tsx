import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import AboutSection from "./components/sections/AboutSection";
import AgarwoodSection from "./components/sections/AgarwoodSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import HeroSection from "./components/sections/HeroSection";
import JournalSection from "./components/sections/JournalSection";
import ScienceSection from "./components/sections/ScienceSection";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[var(--brand-bg)] text-[color:var(--brand-dark)]">
      <Header />
      <HeroSection />
      <AboutSection />
      <ScienceSection />
      <AgarwoodSection />
      <JournalSection />
      <ExperienceSection />
      <Footer />
    </main>
  );
}
