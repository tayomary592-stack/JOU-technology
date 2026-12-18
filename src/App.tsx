import { useState } from 'react';
import AboutSection from './components/AboutSection';
import ApproachSection from './components/ApproachSection';
import ContactSection from './components/ContactSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import { SERVICES } from './data/siteData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );

  const handleSelectServiceAndScroll = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header />

      <main id="top" className="flex-1">
        <HeroSection />
        <ServicesSection onSelectService={handleSelectServiceAndScroll} />
        <AboutSection />
        <WhyChooseUsSection />
        <ApproachSection />
        <CtaSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer onSelectService={handleSelectServiceAndScroll} />
    </div>
  );
}
