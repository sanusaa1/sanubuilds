import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AISolutionsSection } from './components/AISolutionsSection';
import { ContactSection } from './components/ContactSection';
import { DetailModal, type ModalPayload } from './components/DetailModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { Studio3DSection } from './components/Studio3DSection';
import { UpdatesSection } from './components/UpdatesSection';
import type { ServiceOption } from './data/studioData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption>('Android App Development');
  const [modalPayload, setModalPayload] = useState<ModalPayload>(null);

  const handleInquireService = (service: ServiceOption) => {
    setSelectedService(service);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleInquireService} />
        <ProjectsSection
          onInspectProject={(project) => setModalPayload({ kind: 'project', data: project })}
        />
        <Studio3DSection
          onInspect3D={(item) => setModalPayload({ kind: 'studio3d', data: item })}
        />
        <AISolutionsSection onSelectService={handleInquireService} />
        <UpdatesSection
          onReadUpdate={(update) => setModalPayload({ kind: 'update', data: update })}
        />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer />

      <DetailModal
        payload={modalPayload}
        onClose={() => setModalPayload(null)}
        onInquireService={handleInquireService}
      />
    </div>
  );
}
