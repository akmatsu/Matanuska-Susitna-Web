import { isValidPageView, recordPageView } from '@msb/cms-sdk';

/** A page view body is tiny. Anything bigger isn't one. */
const MAX_BODY_BYTES = 1024;

/**
 * Counts a page view. `PageViewTracker` calls this from the browser, and
 * this route passes the view on to the CMS, which only takes requests from
 * the site's server (it needs the API key and has no CORS).
 *
 * Anyone can call this, so it only forwards views the CMS would accept, and
 * never returns the CMS's errors.
 */
export async function POST(request: Request) {
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
    return new Response(null, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }

  if (!isValidPageView(body)) return new Response(null, { status: 400 });

  try {
    await recordPageView({ pageType: body.pageType, pageId: body.pageId });
  } catch (error) {
    // A missed count isn't worth failing the visitor's request over.
    console.error('Error recording page view:', error);
  }

  return new Response(null, { status: 204 });
}
