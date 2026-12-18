import { describe, expect, it } from 'vitest';
import { themeColorStyle } from './siteThemeColors';

describe('themeColorStyle', () => {
  it('maps each known key to its CSS variable', () => {
    expect(
      themeColorStyle({ primary: '#112233', sectionDark: '#AABBCC' }),
    ).toEqual({
      '--color-primary': '#112233',
      '--color-section-dark': '#AABBCC',
    });
  });

  it('gives undefined when there are no overrides', () => {
    expect(themeColorStyle(null)).toBeUndefined();
    expect(themeColorStyle(undefined)).toBeUndefined();
    expect(themeColorStyle({})).toBeUndefined();
    expect(themeColorStyle([])).toBeUndefined();
    expect(themeColorStyle('#112233')).toBeUndefined();
  });

  it('ignores keys this build does not know', () => {
    expect(
      themeColorStyle({ somethingNew: '#112233', primary: '#112233' }),
    ).toEqual({ '--color-primary': '#112233' });
  });

  it('ignores names inherited from Object.prototype', () => {
    expect(themeColorStyle({ toString: '#112233' })).toBeUndefined();
  });

  it.each([
    'red',
    '#123',
    '#12345g',
    '#1122334',
    'url(javascript:alert(1))',
    '#112233; background: red',
    '',
    123,
    null,
  ])('drops a value that is not a six-digit hex color: %s', (value) => {
    expect(themeColorStyle({ primary: value })).toBeUndefined();
  });
});
