/**
 * Landing Page Component
 * 
 * Main landing page that composes all sections:
 * - Navbar (sticky navigation)
 * - Hero (with CTA to open contact modal)
 * - Features (expandable cards)
 * - Carousel (project showcase)
 * - Footer
 * 
 * Manages modal state for contact form.
 */

import { useToggle } from '../hooks/useToggle';
import { Navbar } from '../components/Navbar/Navbar';
import { Hero } from '../components/Hero/Hero';
import { Features } from '../components/Features/Features';
import { Carousel } from '../components/Carousel/Carousel';
import { Contact } from '../components/Contact/Contact';
import { ContactModal } from '../components/Modal/ContactModal';
import { Footer } from '../components/Footer/Footer';

export const Landing = () => {
  const [isModalOpen, , openModal, closeModal] = useToggle(false);

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero onCTAClick={openModal} />
        <Features />
        <Carousel />
        <Contact onOpenModal={openModal} />
      </main>

      <Footer />

      {/* Contact Modal */}
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};
