import { afterEach, describe, expect, it, vi } from 'vitest';
import { isInternalUrl } from './utils';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('isInternalUrl', () => {
  it.each([
    'https://matsu.gov/file.pdf',
    'https://www.matsu.gov/file.pdf',
    'https://cms.matsu.gov/storage/file.pdf',
    'https://WWW.MATSU.GOV/file.pdf',
    'https://matsugov.us/file.pdf',
    'https://msb-cms-documents.s3.us-west-2.amazonaws.com/file.pdf',
  ])('accepts our own host: %s', (url) => {
    expect(isInternalUrl(url)).toBe(true);
  });

  it.each([
    // The domain appears in the URL, but not as the host.
    'https://evil.com/?matsu.gov',
    'https://evil.com/matsu.gov/file.pdf',
    'https://matsu.gov.evil.com/file.pdf',
    'https://notmatsu.gov/file.pdf',
    'https://evil.com/msb-cms-documents.s3.us-west-2.amazonaws.com',
    'https://other-bucket.s3.us-west-2.amazonaws.com/file.pdf',
  ])('rejects another host: %s', (url) => {
    expect(isInternalUrl(url)).toBe(false);
  });

  it.each([null, undefined, '', '/documents/file.pdf', 'not a url'])(
    'rejects a missing, relative or invalid URL: %s',
    (url) => {
      expect(isInternalUrl(url)).toBe(false);
    },
  );

  it('accepts localhost only in development', () => {
    vi.stubEnv('NODE_ENV', 'production');
    expect(isInternalUrl('http://localhost:8000/file.pdf')).toBe(false);

    vi.stubEnv('NODE_ENV', 'development');
    expect(isInternalUrl('http://localhost:8000/file.pdf')).toBe(true);
  });
});
