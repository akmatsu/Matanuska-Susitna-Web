import { describe, expect, it } from 'vitest';
import type { SiteTheme } from '@msb/cms-sdk';
import { themeAttribute } from './siteTheme';

describe('themeAttribute', () => {
  it('gives the data-theme value for a known theme', () => {
    expect(themeAttribute('default')).toBe('default');
  });

  it('gives undefined for a theme this build does not know', () => {
    // A CMS that is newer than this build can send a theme the types
    // don't list yet.
    expect(themeAttribute('parks' as SiteTheme)).toBeUndefined();
  });

  it('ignores names inherited from Object.prototype', () => {
    expect(themeAttribute('toString' as SiteTheme)).toBeUndefined();
  });
});
