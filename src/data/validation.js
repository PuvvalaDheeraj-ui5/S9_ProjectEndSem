/**
 * Validates the profile form fields.
 * @param {{ name: string, email: string }} data
 * @returns {Record<string, string>} errors object — empty means valid
 */
export function validateProfile(data) {
  const errors = {}

  if (!data.name.trim()) {
    errors.name = 'Name is required.'
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/\S+@\S+\.\S+/.test(data.email)) {
    errors.email = 'Enter a valid email address.'
  }

  return errors
}
