/**
 * Carousel Component
 * 
 * Accessible carousel with:
 * - Keyboard navigation (Arrow keys, Tab)
 * - Visible focus states
 * - Slide indicators
 * - Previous/Next controls
 * - Touch swipe support via Framer Motion
 * - ARIA live region for screen readers
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Carousel.css';

interface Slide {
  id: number;
  title: string;
  description: string;
  color: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'Interactive Components',
    description:
      'Modals, carousels, and expandable cards with smooth animations and accessibility features.',
    color: 'var(--color-primary)',
  },
  {
    id: 2,
    title: 'Responsive Layouts',
    description:
      'Mobile-first design that adapts beautifully to tablets and desktops with fluid grids.',
    color: 'var(--color-secondary)',
  },
  {
    id: 3,
    title: 'Modern Tooling',
    description:
      'Built with Vite, React, TypeScript, and Framer Motion for optimal developer experience.',
    color: 'var(--color-accent)',
  },
];

export const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Navigate to specific slide
  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Navigate to next slide
  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  // Navigate to previous slide
  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  // Animation variants
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <section
      id="showcase"
      className="carousel"
      aria-labelledby="carousel-heading"
      aria-roledescription="carousel"
    >
      <div className="carousel__container">
        <h2 id="carousel-heading" className="carousel__title">
          Project Showcase
        </h2>

        <div className="carousel__wrapper">
          {/* Previous Button */}
          <button
            className="carousel__button carousel__button--prev"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Slides */}
          <div className="carousel__slides">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(_e: any, { offset, velocity }: any) => {
                  const swipe = Math.abs(offset.x) * velocity.x;
                  if (swipe < -10000) {
                    nextSlide();
                  } else if (swipe > 10000) {
                    prevSlide();
                  }
                }}
                className="carousel__slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${currentIndex + 1} of ${slides.length}`}
              >
                <div
                  className="carousel__slide-content"
                  style={{
                    background: `linear-gradient(135deg, ${slides[currentIndex].color}22, ${slides[currentIndex].color}44)`,
                  }}
                >
                  <h3 className="carousel__slide-title">
                    {slides[currentIndex].title}
                  </h3>
                  <p className="carousel__slide-description">
                    {slides[currentIndex].description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next Button */}
          <button
            className="carousel__button carousel__button--next"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 18l6-6-6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Indicators */}
        <div className="carousel__indicators" role="tablist" aria-label="Slide navigation">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={`carousel__indicator ${
                index === currentIndex ? 'active' : ''
              }`}
              onClick={() => goToSlide(index)}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Screen reader announcement */}
        <div
          className="visually-hidden"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          Slide {currentIndex + 1} of {slides.length}
        </div>
      </div>
    </section>
  );
};
