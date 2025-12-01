/**
 * Form Validation Utilities
 * 
 * Pure functions for validating form inputs.
 * Returns error messages or null if valid.
 */

/**
 * Validates email format using regex
 * @param email - Email string to validate
 * @returns Error message or null if valid
 */
export const validateEmail = (email: string): string | null => {
  if (!email.trim()) {
    return 'Email is required';
  }

  // RFC 5322 compliant email regex (simplified)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }

  return null;
};

/**
 * Validates required text fields
 * @param value - Text value to validate
 * @param fieldName - Name of the field for error message
 * @param minLength - Minimum length requirement (default: 1)
 * @returns Error message or null if valid
 */
export const validateRequired = (
  value: string,
  fieldName: string,
  minLength: number = 1
): string | null => {
  if (!value.trim()) {
    return `${fieldName} is required`;
  }

  if (value.trim().length < minLength) {
    return `${fieldName} must be at least ${minLength} characters`;
  }

  return null;
};

/**
 * Validates message/textarea fields
 * @param message - Message text to validate
 * @param minLength - Minimum length (default: 10)
 * @param maxLength - Maximum length (default: 500)
 * @returns Error message or null if valid
 */
export const validateMessage = (
  message: string,
  minLength: number = 10,
  maxLength: number = 500
): string | null => {
  if (!message.trim()) {
    return 'Message is required';
  }

  if (message.trim().length < minLength) {
    return `Message must be at least ${minLength} characters`;
  }

  if (message.length > maxLength) {
    return `Message must not exceed ${maxLength} characters`;
  }

  return null;
};
