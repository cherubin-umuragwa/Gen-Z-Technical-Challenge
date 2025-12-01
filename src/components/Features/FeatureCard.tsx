/**
 * FeatureCard Component
 * 
 * Interactive card with:
 * - Hover elevation effect on desktop
 * - Expandable accordion for additional content
 * - Keyboard accessible (Enter/Space to toggle)
 * - ARIA attributes for screen readers
 */

import { motion, AnimatePresence } from 'framer-motion';
import { useToggle } from '../../hooks/useToggle';
import './Features.css';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string;
  index: number;
}

export const FeatureCard = ({
  icon,
  title,
  description,
  details,
  index,
}: FeatureCardProps) => {
  const [isExpanded, toggleExpanded] = useToggle(false);

  // Handle keyboard interaction
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleExpanded();
    }
  };

  return (
    <motion.article
      className="feature-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <div className="feature-card__icon" aria-hidden="true">
        {icon}
      </div>

      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__description">{description}</p>

      {/* Expandable Section */}
      <button
        className="feature-card__toggle"
        onClick={toggleExpanded}
        onKeyDown={handleKeyDown}
        aria-expanded={isExpanded}
        aria-controls={`feature-details-${index}`}
      >
        {isExpanded ? 'Show Less' : 'Learn More'}
        <motion.svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </button>

      {/* Accordion Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            id={`feature-details-${index}`}
            className="feature-card__details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p>{details}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};
