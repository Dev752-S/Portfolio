/**
 * Security utility functions for defense-in-depth.
 */

/**
 * Sanitize HTML content by removing potentially dangerous tags and attributes.
 * This is a defense-in-depth measure; React's JSX already escapes by default.
 */
export function sanitizeHtml(input: string): string {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, "")
    .replace(/<embed\b[^>]*>/gi, "")
    .replace(/on\w+\s*=\s*"[^"]*"/gi, "")
    .replace(/on\w+\s*=\s*'[^']*'/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/data:text\/html/gi, "");
}

/**
 * Security header constants for reference and validation.
 */
export const SECURITY_HEADERS = {
  CSP: "Content-Security-Policy",
  HSTS: "Strict-Transport-Security",
  X_CONTENT_TYPE: "X-Content-Type-Options",
  REFERRER: "Referrer-Policy",
  PERMISSIONS: "Permissions-Policy",
  FRAME_OPTIONS: "X-Frame-Options",
} as const;

/**
 * Validate that a URL is safe to redirect to (same-origin or allowed origins).
 */
export function isSafeRedirect(url: string, allowedOrigins: string[] = []): boolean {
  try {
    const parsed = new URL(url, "https://placeholder.local");

    // Allow relative URLs
    if (url.startsWith("/") && !url.startsWith("//")) {
      return true;
    }

    // Check against allowed origins
    return allowedOrigins.includes(parsed.origin);
  } catch {
    return false;
  }
}

/**
 * Generate a simple nonce for CSP (if needed in the future).
 * Note: For production, use crypto.randomUUID() or crypto.getRandomValues().
 */
export function generateNonce(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}
