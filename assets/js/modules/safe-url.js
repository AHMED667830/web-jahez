import { ALLOWED_HOSTS } from '../config.js';

/** يرجّع الرابط فقط إذا كان داخليًا (#، /) أو https لمضيف مسموح. يمنع javascript: وغيرها. */
export function safeUrl(value) {
  if (typeof value !== 'string' || !value) return null;
  if (value.startsWith('#') || (value.startsWith('/') && !value.startsWith('//'))) return value;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;
    return ALLOWED_HOSTS.includes(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
}
