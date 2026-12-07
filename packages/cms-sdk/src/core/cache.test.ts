import { describe, expect, it } from 'vitest';
import { cmsTags, isCmsTag } from './cache';

describe('isCmsTag', () => {
  it.each([
    cmsTags.all,
    cmsTags.list('public-notices'),
    cmsTags.item('parks', 'lazy-moose'),
    cmsTags.item('document-collections', '42'),
    'cms:home-page',
  ])('accepts %s', (tag) => {
    expect(isCmsTag(tag)).toBe(true);
  });

  it.each([
    'posts',
    'cms:',
    'cms:Parks',
    'cms:parks:lazy moose',
    'cms:parks:a:b',
    `cms:parks:${'a'.repeat(300)}`,
    42,
    null,
  ])('rejects %s', (tag) => {
    expect(isCmsTag(tag)).toBe(false);
  });
});
