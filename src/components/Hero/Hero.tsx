/**
 * Hero Section Component
 * 
 * Eye-catching hero section with:
 * - Large headline and description
 * - CTA button that opens contact modal
 * - Animated background elements
 * - Responsive typography
 */

import { motion } from 'framer-motion';
import './Hero.css';

interface HeroProps {
  onCTAClick: () => void;
}

export const Hero = ({ onCTAClick }: HeroProps) => {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      {/* Animated Background Shapes */}
      <div className="hero__background" aria-hidden="true">
        <motion.div
          className="hero__shape hero__shape--1"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="hero__shape hero__shape--2"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="hero__shape hero__shape--3"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="hero__container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.h1
            id="hero-heading"
            className="hero__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Crafting Digital
            <span className="hero__title-highlight"> Experiences</span>
            <br />
            That Inspire
          </motion.h1>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            A modern, accessible React showcase demonstrating advanced frontend
            development with interactive components, responsive design, and
            pixel-perfect attention to detail.
          </motion.p>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <button
              className="hero__button hero__button--primary"
              onClick={onCTAClick}
              aria-label="Open contact form"
            >
              Get In Touch
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 10h12m0 0l-4-4m4 4l-4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <a href="#features" className="hero__button hero__button--secondary">
              Explore Features
            </a>
          </motion.div>
        </motion.div>

        {/* Decorative SVG Illustration */}
        <motion.div
          className="hero__illustration"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Abstract geometric illustration */}
            <circle cx="200" cy="200" r="150" fill="var(--color-primary)" opacity="0.1" />
            <circle cx="200" cy="200" r="100" fill="var(--color-secondary)" opacity="0.15" />
            <circle cx="200" cy="200" r="50" fill="var(--color-accent)" opacity="0.2" />
            
            <path
              d="M200 100 L250 150 L200 200 L150 150 Z"
              fill="var(--color-primary)"
              opacity="0.8"
            />
            <path
              d="M200 200 L250 250 L200 300 L150 250 Z"
              fill="var(--color-secondary)"
              opacity="0.8"
            />
            <path
              d="M100 200 L150 250 L100 300 L50 250 Z"
              fill="var(--color-accent)"
              opacity="0.8"
            />
            <path
              d="M300 200 L350 250 L300 300 L250 250 Z"
              fill="var(--color-accent)"
              opacity="0.8"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
};
