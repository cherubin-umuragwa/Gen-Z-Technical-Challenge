/**
 * useToggle Hook
 * 
 * A reusable hook for managing boolean state with toggle functionality.
 * Commonly used for modals, dropdowns, and expandable sections.
 * 
 * @param initialValue - Initial boolean state (default: false)
 * @returns [state, toggle, setTrue, setFalse] - State and control functions
 */

import { useState, useCallback } from 'react';

export const useToggle = (
  initialValue: boolean = false
): [boolean, () => void, () => void, () => void] => {
  const [value, setValue] = useState<boolean>(initialValue);

  // Toggle between true and false
  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  // Explicitly set to true
  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  // Explicitly set to false
  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  return [value, toggle, setTrue, setFalse];
};
