import clsx from 'clsx';
import { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Our own domains. Their subdomains count too, e.g. `www.matsu.gov`. */
const INTERNAL_DOMAINS = ['matsu.gov', 'matsugov.us'];

/** Other hosts we serve files from. These must match exactly. */
const INTERNAL_HOSTS = ['msb-cms-documents.s3.us-west-2.amazonaws.com'];

/**
 * True when a URL points at one of our own sites or file hosts. Links to
 * these open in the same window, and PDFs show a "view" icon.
 *
 * It compares the parsed hostname, not the raw text. A text check like
 * `url.includes('matsu.gov')` would also match `https://evil.com/?matsu.gov`.
 * A relative or invalid URL returns false.
 */
export function isInternalUrl(url?: string | null): boolean {
  if (!url) return false;

  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    return false;
  }

  // Local CMS uploads are served from localhost in development.
  if (process.env.NODE_ENV === 'development' && hostname === 'localhost') {
    return true;
  }

  return (
    INTERNAL_HOSTS.includes(hostname) ||
    INTERNAL_DOMAINS.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    )
  );
}
