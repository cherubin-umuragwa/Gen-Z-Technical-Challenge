/**
 * useFocusTrap Hook
 * 
 * Traps keyboard focus within a container element (e.g., modal, mobile menu).
 * Essential for accessibility - prevents focus from leaving the active component.
 * 
 * @param isActive - Whether the focus trap should be active
 * @returns ref - Ref to attach to the container element
 */

import { useEffect, useRef } from 'react';

export const useFocusTrap = <T extends HTMLElement>(isActive: boolean) => {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!isActive || !ref.current) return;

    const element = ref.current;
    
    // Get all focusable elements within the container
    const focusableElements = element.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Focus the first element when trap activates
    firstElement?.focus();

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      // Shift + Tab: move focus to last element if on first
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } 
      // Tab: move focus to first element if on last
      else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    element.addEventListener('keydown', handleTabKey);

    return () => {
      element.removeEventListener('keydown', handleTabKey);
    };
  }, [isActive]);

  return ref;
};
