import { describe, expect, it } from 'vitest';
import type { MenuIcon } from '@msb/cms-sdk';
import { MENU_ICON_CLASSES, isSocialIcon, menuIconClass } from './menuIcons';

describe('MENU_ICON_CLASSES', () => {
  it('maps every icon to its Material Design Icons class', () => {
    // Tailwind only builds classes written out in full, so each one must be
    // the exact `icon-[mdi--<name>]` class for its icon name.
    for (const [name, className] of Object.entries(MENU_ICON_CLASSES)) {
      expect(className).toBe(`icon-[mdi--${name}]`);
    }
  });
});

describe('menuIconClass', () => {
  it('gives the class for a known icon', () => {
    expect(menuIconClass('magnify')).toBe('icon-[mdi--magnify]');
  });

  it('gives undefined for no icon', () => {
    expect(menuIconClass(null)).toBeUndefined();
  });

  it('gives undefined for an icon this build does not know', () => {
    // A CMS that is newer than this build can send an icon the types
    // don't list yet.
    expect(menuIconClass('pets' as MenuIcon)).toBeUndefined();
    expect(menuIconClass('toString' as MenuIcon)).toBeUndefined();
  });
});

describe('isSocialIcon', () => {
  it('is true for the social media icons only', () => {
    for (const icon of ['facebook', 'twitter', 'youtube', 'instagram', 'rss']) {
      expect(isSocialIcon(icon as MenuIcon)).toBe(true);
    }
    expect(isSocialIcon('magnify')).toBe(false);
    expect(isSocialIcon(null)).toBe(false);
  });
});
