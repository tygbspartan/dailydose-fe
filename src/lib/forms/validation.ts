// Shared client-side form validation helpers. These mirror the backend rules
// so a form is rejected before any request is sent.

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];
export const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB — matches the backend limit

/** Returns an error message for an unacceptable image file, or null if it is fine. */
export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return `"${file.name}" is not a JPEG, PNG, WebP or GIF image`;
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return `"${file.name}" is larger than 2 MB`;
  }
  return null;
}

export const isBlank = (value: string | null | undefined) =>
  !value || value.trim() === "";

/** Pulls the most useful message out of an RTK Query / fetch error. */
export function getErrorMessage(err: unknown, fallback: string): string {
  const e = err as {
    data?: { message?: string; error?: string };
    error?: string;
    message?: string;
  };
  return e?.data?.message || e?.data?.error || e?.error || e?.message || fallback;
}
