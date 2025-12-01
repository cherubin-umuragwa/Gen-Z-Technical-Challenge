/**
 * Contact Section Component
 * 
 * Dedicated contact section with:
 * - Call-to-action to open contact modal
 * - Contact information display
 * - Anchor point for navigation links
 */

import { motion } from 'framer-motion';
import './Contact.css';

interface ContactProps {
  onOpenModal: () => void;
}

export const Contact = ({ onOpenModal }: ContactProps) => {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact__container">
        <motion.div
          className="contact__content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 id="contact-heading" className="contact__title">
            Let's Work Together
          </h2>
          <p className="contact__description">
            Have a project in mind or want to discuss opportunities? 
            I'd love to hear from you. Send me a message and I'll get back to you as soon as possible.
          </p>

          <button
            className="contact__button"
            onClick={onOpenModal}
            aria-label="Open contact form"
          >
            Send a Message
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 10h16m0 0l-6-6m6 6l-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="contact__info">
            <div className="contact__info-item">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  stroke="var(--color-primary)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>cherubinamani09@gmail.com</span>
            </div>

            <div className="contact__info-item">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  stroke="var(--color-secondary)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  stroke="var(--color-secondary)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Remote / Worldwide</span>
            </div>

            <div className="contact__info-item">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                />
                <path
                  d="M12 6v6l4 2"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>Available for new projects</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact__visual"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Decorative contact illustration */}
            <circle
              cx="200"
              cy="200"
              r="120"
              fill="var(--color-primary)"
              opacity="0.1"
            />
            <circle
              cx="200"
              cy="200"
              r="80"
              fill="var(--color-secondary)"
              opacity="0.15"
            />
            
            {/* Envelope icon */}
            <rect
              x="120"
              y="160"
              width="160"
              height="120"
              rx="8"
              stroke="var(--color-primary)"
              strokeWidth="4"
              fill="white"
            />
            <path
              d="M120 160 L200 220 L280 160"
              stroke="var(--color-primary)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Decorative dots */}
            <circle cx="100" cy="100" r="8" fill="var(--color-accent)" opacity="0.6" />
            <circle cx="300" cy="100" r="6" fill="var(--color-secondary)" opacity="0.6" />
            <circle cx="80" cy="300" r="10" fill="var(--color-primary)" opacity="0.6" />
            <circle cx="320" cy="280" r="8" fill="var(--color-accent)" opacity="0.6" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
};
