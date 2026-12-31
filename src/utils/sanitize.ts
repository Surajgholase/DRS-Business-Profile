/**
 * Input sanitization helpers for inquiry forms.
 * Note: Client-side sanitization protects mailto:/clipboard construction and UX;
 * any future server-side API must also validate and sanitize on the server.
 */

export const FIELD_LIMITS = {
  fullName: 100,
  companyName: 120,
  email: 150,
  phone: 25,
  requirements: 2000,
} as const

/** Strips ASCII control chars (including CRLF header-injection bytes) and trims. */
export function sanitizeSingleLine(value: string, maxLen: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen)
}

/** Strips unsafe control characters while preserving safe line breaks for textareas. */
export function sanitizeMultiline(value: string, maxLen: number): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLen)
}

export function isValidEmail(value: string): boolean {
  const clean = value.trim()
  if (clean.length === 0 || clean.length > FIELD_LIMITS.email) return false
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(clean)
}

export function isValidPhone(value: string): boolean {
  const clean = value.trim()
  if (!/^[+\d\s\-()]{8,25}$/.test(clean)) return false
  const digits = clean.replace(/\D/g, '')
  return digits.length >= 8 && digits.length <= 15
}
