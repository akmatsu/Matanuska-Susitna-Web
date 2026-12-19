/**
 * A CMS image address as `next/image` can load it. Images uploaded to the
 * CMS come as a path on the CMS server, like `/storage/images/a.png`. The
 * website doesn't serve that path, so it is made a full address on the
 * CMS's own host (the origin of `CMS_API_URL`). That host must be in
 * `images.remotePatterns` in `next.config.mjs`. Full addresses pass
 * through. Server only. Returns null when a path can't be resolved, like
 * when `CMS_API_URL` is not set.
 */
export function cmsImageUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (!url.startsWith('/')) return url;
  try {
    return new URL(url, new URL(process.env.CMS_API_URL ?? '').origin).href;
  } catch {
    return null;
  }
}
