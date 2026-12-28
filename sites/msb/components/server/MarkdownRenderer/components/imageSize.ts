/**
 * How wide to show an image that has a size percentage, in pixels.
 *
 * The old CMS editor first shrank an image to fit its column, then applied
 * the percentage. So 50% of a 3000px photo in an 800px column is 400px, not
 * 1500px.
 */
export function scaledImageWidth(
  naturalWidth: number,
  columnWidth: number,
  percent: number,
) {
  // The column has no width while it is hidden, like in a closed accordion.
  const fittedWidth =
    columnWidth > 0 ? Math.min(naturalWidth, columnWidth) : naturalWidth;
  return fittedWidth * (percent / 100);
}
