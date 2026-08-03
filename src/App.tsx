import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientsSection } from './components/ClientsSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { ImageSlotManager } from './components/ImageSlotManager';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>(undefined);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});

  // Load saved images from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('rohlfing_custom_images');
      if (saved) {
        setCustomImages(JSON.parse(saved));
      }
    } catch (err) {
      console.error('Error reading localStorage custom images:', err);
    }
  }, []);

  const handleUpdateImage = (key: string, value: string) => {
    const updated = { ...customImages, [key]: value };
    setCustomImages(updated);
    try {
      localStorage.setItem('rohlfing_custom_images', JSON.stringify(updated));
    } catch (err) {
      console.error('Error saving to localStorage:', err);
    }
  };

  const handleResetImages = () => {
    setCustomImages({});
    try {
      localStorage.removeItem('rohlfing_custom_images');
    } catch (err) {
      console.error('Error resetting localStorage:', err);
    }
  };

  const handleOpenBooking = (serviceTitle?: string) => {
    setSelectedServiceForBooking(serviceTitle);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 font-sans selection:bg-blue-600 selection:text-white antialiased">
      
      {/* Header Navbar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        customLogoUrl={customImages.officialLogo}
      />

      {/* Hero Section */}
      <Hero
        onOpenBooking={() => handleOpenBooking()}
        customImages={customImages}
      />

      {/* Clientes Section */}
      <ClientsSection
        customImages={customImages}
      />

      {/* Servicios Section */}
      <ServicesSection
        onOpenBooking={(title) => handleOpenBooking(title)}
      />

      {/* Casos de Éxito Section */}
      <CaseStudiesSection
        customImages={customImages}
        onOpenBooking={(title) => handleOpenBooking(title)}
      />

      {/* Portafolio Section */}
      <PortfolioSection
        customImages={customImages}
        onOpenBooking={(title) => handleOpenBooking(title)}
      />

      {/* Proceso Section */}
      <ProcessSection />

      {/* Sobre Nosotros Section */}
      <AboutSection
        customImages={customImages}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* CTA Final */}
      <CtaSection
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Footer */}
      <Footer
        customLogoUrl={customImages.officialLogo}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Booking & Quote Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preselectedService={selectedServiceForBooking}
      />

      {/* Image Upload & Slot Manager */}
      <ImageSlotManager
        customImages={customImages}
        onUpdateImage={handleUpdateImage}
        onResetAll={handleResetImages}
      />

    </div>
  );
}
