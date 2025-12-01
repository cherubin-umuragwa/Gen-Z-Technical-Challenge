/**
 * Navbar Component
 * 
 * Responsive navigation bar with:
 * - Sticky positioning on desktop
 * - Hamburger menu on mobile with smooth animation
 * - Keyboard accessible with focus trap
 * - ARIA attributes for screen readers
 */

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToggle } from '../../hooks/useToggle';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import './Navbar.css';

export const Navbar = () => {
  const [isMenuOpen, toggleMenu, , closeMenu] = useToggle(false);
  const menuRef = useFocusTrap<HTMLDivElement>(isMenuOpen);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMenu();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMenuOpen, closeMenu]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#features', label: 'Features' },
    { href: '#showcase', label: 'Showcase' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="navbar" role="banner">
      <nav className="navbar__container" aria-label="Main navigation">
        {/* Logo */}
        <a href="#home" className="navbar__logo" aria-label="GEN-Z Home">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="18" fill="var(--color-primary)" />
            <path
              d="M12 15h16l-12 10h12"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="navbar__logo-text">GEN-Z</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="navbar__links" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="navbar__link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger Button */}
        <button
          className="navbar__hamburger"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className={`hamburger__line ${isMenuOpen ? 'open' : ''}`} />
          <span className={`hamburger__line ${isMenuOpen ? 'open' : ''}`} />
          <span className={`hamburger__line ${isMenuOpen ? 'open' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="navbar__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              aria-hidden="true"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              ref={menuRef}
              id="mobile-menu"
              className="navbar__mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <ul className="mobile-menu__links" role="list">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a
                      href={link.href}
                      className="mobile-menu__link"
                      onClick={closeMenu}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
