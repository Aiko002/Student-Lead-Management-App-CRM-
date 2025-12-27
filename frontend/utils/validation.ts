export interface ValidationResult {
  isValid: boolean;
  errors: {
    name?: string;
    phone?: string;
    email?: string;
  };
}

export const validateLeadForm = (
  name: string,
  phone: string,
  email: string
): ValidationResult => {
  const errors: ValidationResult['errors'] = {};

  // Name validation
  if (!name || name.trim().length === 0) {
    errors.name = 'Name is required';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  // Phone validation
  if (!phone || phone.trim().length === 0) {
    errors.phone = 'Phone is required';
  } else if (!/^[0-9+\-\s()]{7,}$/.test(phone.trim())) {
    errors.phone = 'Please enter a valid phone number';
  }

  // Email validation
  if (!email || email.trim().length === 0) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email address';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
