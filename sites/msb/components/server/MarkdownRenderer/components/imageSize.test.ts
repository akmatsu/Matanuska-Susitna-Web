import { describe, expect, it } from 'vitest';
import { scaledImageWidth } from './imageSize';

describe('scaledImageWidth', () => {
  it.each([
    ['an image wider than its column', 3000, 800, 50, 400],
    ['an image narrower than its column', 600, 800, 50, 300],
    ['an enlarged image', 400, 800, 150, 600],
    ['a hidden column', 600, 0, 50, 300],
  ])('sizes %s', (_, natural, column, percent, expected) => {
    expect(scaledImageWidth(natural, column, percent)).toBe(expected);
  });
});
