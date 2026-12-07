import { revalidateTag } from 'next/cache';
import { cmsTags } from '@msb/cms-sdk';
import {
  MAX_WEBHOOK_BODY_BYTES,
  parseCmsTags,
  verifyCmsSignature,
} from '@/utils/cmsWebhook';

/**
 * The CMS calls this after it saves something, with the cache tags of the
 * data that changed. See `utils/cmsWebhook.ts` for the signature.
 */
export async function POST(request: Request) {
  const secret = process.env.CMS_REVALIDATE_SECRET;
  if (!secret) {
    console.error(
      'CMS_REVALIDATE_SECRET is not set, so CMS revalidation webhooks are rejected.',
    );
    return new Response(null, { status: 500 });
  }

  if (Number(request.headers.get('content-length')) > MAX_WEBHOOK_BODY_BYTES) {
    return new Response(null, { status: 413 });
  }

  const rawBody = await request.text();
  const verified = verifyCmsSignature({
    secret,
    timestamp: request.headers.get('x-cms-timestamp'),
    signature: request.headers.get('x-cms-signature'),
    rawBody,
    nowSeconds: Math.floor(Date.now() / 1000),
  });
  if (!verified) return new Response(null, { status: 401 });

  const tags = parseCmsTags(rawBody);
  if (!tags) return new Response(null, { status: 400 });

  for (const tag of tags) {
    if (tag === cmsTags.all) {
      // `cms` is on every CMS request. The CMS sends it when a change could
      // show up on many pages (a renamed contact, for example). Marking it
      // stale, instead of expiring it, refreshes each page in the background
      // on its next visit, so the API doesn't get a burst of requests.
      revalidateTag(tag, 'max');
    } else {
      // Expire specific tags right away, so the next visitor sees the edit.
      revalidateTag(tag, { expire: 0 });
    }
  }

  return new Response(null, { status: 204 });
}
