import { createHmac, timingSafeEqual } from 'node:crypto';
import { isCmsTag } from '@msb/cms-sdk';

/** Webhooks older (or further in the future) than this are rejected, so a captured request can't be replayed later. */
export const MAX_WEBHOOK_AGE_SECONDS = 5 * 60;

/** The CMS sends just `cms` instead of more tags than this. */
export const MAX_WEBHOOK_TAGS = 64;

/** Bodies larger than this are rejected before they are read. */
export const MAX_WEBHOOK_BODY_BYTES = 16 * 1024;

/**
 * Checks the CMS webhook signature: an HMAC-SHA256 of
 * `<timestamp>.<raw body>` with the shared secret, sent as
 * `X-CMS-Signature: sha256=<hex>` next to `X-CMS-Timestamp: <unix seconds>`.
 */
export function verifyCmsSignature(args: {
  secret: string;
  timestamp: string | null;
  signature: string | null;
  rawBody: string;
  nowSeconds: number;
}): boolean {
  const { secret, timestamp, signature, rawBody, nowSeconds } = args;

  const hex = /^sha256=([0-9a-f]{64})$/i.exec(signature ?? '')?.[1];
  if (!hex || !timestamp || !/^\d{1,12}$/.test(timestamp)) return false;

  if (Math.abs(nowSeconds - Number(timestamp)) > MAX_WEBHOOK_AGE_SECONDS) {
    return false;
  }

  const expected = createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest();
  const given = Buffer.from(hex, 'hex');

  // Compare in constant time, so the response time doesn't reveal how much
  // of a guessed signature was right.
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/**
 * Reads the tags from a webhook body (`{ "tags": [...] }`). Returns `null`
 * when the body isn't valid, has no tags, has too many, or has a tag that
 * isn't a CMS cache tag.
 */
export function parseCmsTags(rawBody: string): string[] | null {
  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return null;
  }

  const tags = (body as { tags?: unknown } | null)?.tags;
  if (!Array.isArray(tags) || !tags.length || tags.length > MAX_WEBHOOK_TAGS) {
    return null;
  }
  if (!tags.every(isCmsTag)) return null;

  return [...new Set(tags)];
}
