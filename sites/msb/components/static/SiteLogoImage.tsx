import type { CmsImage } from '@msb/cms-sdk';
import Image from 'next/image';
import { cmsImageUrl } from '@/utils/cmsImageUrl';

/**
 * A site's logo from the CMS, shown at a fixed height with its own width.
 *
 * `height` is the tallest the logo is ever shown, in CSS pixels. The image
 * is sized to that height, so the browser loads a small file instead of the
 * full upload. Set the shown height with `className` (like `h-10 w-auto`).
 * A logo without stored dimensions is treated as square. Renders nothing
 * when there is no logo or its file is missing.
 */
export function SiteLogoImage({
  logo,
  height,
  className,
}: {
  logo: CmsImage | null;
  height: number;
  className?: string;
}) {
  const src = cmsImageUrl(logo?.url);
  if (!logo || !src) return null;

  const width =
    logo.width && logo.height
      ? Math.round((height * logo.width) / logo.height)
      : height;

  return (
    <Image
      src={src}
      alt={logo.description}
      width={width}
      height={height}
      className={className}
    />
  );
}
