/**
 * Features Section Component
 * 
 * Grid of interactive feature cards showcasing key capabilities.
 * Each card can expand to show additional details.
 */

import { FeatureCard } from './FeatureCard';
import './Features.css';

export const Features = () => {
  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 2L2 7l10 5 10-5-10-5z"
            fill="var(--color-primary)"
            opacity="0.2"
          />
          <path
            d="M2 17l10 5 10-5M2 12l10 5 10-5"
            stroke="var(--color-primary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: 'Component Architecture',
      description:
        'Modular, reusable components built with React hooks and TypeScript for type safety.',
      details:
        'Each component is self-contained with its own styles and logic. Using functional components with hooks ensures clean, maintainable code. TypeScript provides compile-time type checking to catch errors early.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="3"
            y="3"
            width="7"
            height="7"
            rx="1"
            fill="var(--color-secondary)"
            opacity="0.2"
          />
          <rect
            x="14"
            y="3"
            width="7"
            height="7"
            rx="1"
            fill="var(--color-accent)"
            opacity="0.2"
          />
          <rect
            x="3"
            y="14"
            width="7"
            height="7"
            rx="1"
            fill="var(--color-accent)"
            opacity="0.2"
          />
          <rect
            x="14"
            y="14"
            width="7"
            height="7"
            rx="1"
            fill="var(--color-primary)"
            opacity="0.2"
          />
        </svg>
      ),
      title: 'Responsive Design',
      description:
        'Mobile-first approach with fluid layouts that adapt seamlessly to any screen size.',
      details:
        'Built with CSS Grid and Flexbox for flexible layouts. Breakpoints are carefully chosen to ensure optimal viewing on phones, tablets, and desktops. All interactive elements are touch-friendly.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="3" fill="var(--color-accent)" />
          <path
            d="M12 1v6m0 6v6M23 12h-6m-6 0H1"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ),
      title: 'Accessibility First',
      description:
        'WCAG AA compliant with semantic HTML, ARIA attributes, and keyboard navigation.',
      details:
        'All interactive elements are keyboard accessible with visible focus states. Screen reader support through proper ARIA labels and roles. Color contrast ratios meet WCAG AA standards for readability.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
            fill="var(--color-secondary)"
            opacity="0.3"
            stroke="var(--color-secondary)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: 'Performance Optimized',
      description:
        'Fast load times with code splitting, lazy loading, and optimized animations.',
      details:
        'Framer Motion provides hardware-accelerated animations. React.memo prevents unnecessary re-renders. Vite ensures fast builds and hot module replacement during development.',
    },
  ];

  return (
    <section id="features" className="features" aria-labelledby="features-heading">
      <div className="features__container">
        <header className="features__header">
          <h2 id="features-heading" className="features__title">
            Built With Excellence
          </h2>
          <p className="features__subtitle">
            Modern development practices meet thoughtful design
          </p>
        </header>

        <div className="features__grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
