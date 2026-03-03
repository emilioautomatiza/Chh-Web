import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { MissionVisionSection } from "./components/sections/MissionVisionSection";
import { AboutSection } from "./components/sections/AboutSection";
import { MetricsSection } from "./components/sections/MetricsSection";
import { ImpactSection } from "./components/sections/ImpactSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { ContactSection } from "./components/sections/ContactSection";
import { ConsultationSection } from "./components/sections/ConsultationSection";
import { WhatsAppFloat } from "./components/common/WhatsAppFloat";
import { usePageEnhancements } from "./hooks/usePageEnhancements";

function App() {
  usePageEnhancements();

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MissionVisionSection />
        <AboutSection />
        <MetricsSection />
        <ImpactSection />
        <ServicesSection />
        <ContactSection />
        <ConsultationSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default App;
