import { z } from "zod";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(MAX_NAME_LENGTH, `Name must be under ${MAX_NAME_LENGTH} characters`)
    .trim(),
  email: z
    .string()
    .min(1, "Email is required")
    .max(MAX_EMAIL_LENGTH, `Email must be under ${MAX_EMAIL_LENGTH} characters`)
    .email("Please enter a valid email address")
    .trim()
    .toLowerCase(),
  subject: z
    .string()
    .min(1, "Subject is required")
    .max(
      MAX_SUBJECT_LENGTH,
      `Subject must be under ${MAX_SUBJECT_LENGTH} characters`
    )
    .trim(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(
      MAX_MESSAGE_LENGTH,
      `Message must be under ${MAX_MESSAGE_LENGTH} characters`
    )
    .trim(),
  // Honeypot field — should always be empty
  website: z.string().max(0).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

/**
 * Sanitize a string by removing potentially dangerous characters.
 * This is a defense-in-depth measure; output encoding is the primary XSS defense.
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "") // Remove angle brackets
    .replace(/javascript:/gi, "") // Remove javascript: protocol
    .replace(/on\w+=/gi, "") // Remove inline event handlers
    .trim();
}

/**
 * Encode output for safe HTML rendering.
 */
export function encodeOutput(input: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#x27;",
    "/": "&#x2F;",
  };
  return input.replace(/[&<>"'/]/g, (char) => map[char] || char);
}

/**
 * Validate email format with a reasonable regex.
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email) && email.length <= MAX_EMAIL_LENGTH;
}
