import { HeroSection } from "./components/hero-section";
import { Footer } from "./components/footer";
import { LifeAtStella } from "./components/life-at-stella";
import { Navbar } from "./components/navbar";
import { StudentExperienceSection } from "./components/student-experience-section";
import { StudentFeedback } from "./components/student-feedback";

export default function Home() {
  return (
    <main className="site-shell">
      <header className="sticky-nav">
        <Navbar />
      </header>
      <HeroSection />
      <StudentExperienceSection />
      <LifeAtStella />
      <StudentFeedback />
      <Footer />
    </main>
  );
}
