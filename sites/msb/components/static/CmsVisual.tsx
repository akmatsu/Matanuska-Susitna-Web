import clsx from 'clsx';
import Image from 'next/image';
import type { DrawableVisual } from '@/utils/cmsVisual';
import { CmsIcon } from './CmsIcon';

/**
 * Draws an icon or a logo from the CMS, or nothing. Get `visual` from
 * `resolveVisual` or `resolveIcon`. Set the size with `className`.
 *
 * Both are decoration, because the text beside them already says what they
 * show. A logo is fitted inside the size it is given and never cropped, so
 * put it on a plain, light background and not in an icon's colored circle.
 */
export function CmsVisual({
  visual,
  className,
}: {
  visual: DrawableVisual | null;
  className?: string;
}) {
  switch (visual?.type) {
    case 'icon':
      return <CmsIcon icon={visual} className={className} />;
    case 'iconClass':
      return (
        <span
          aria-hidden="true"
          className={clsx(className, visual.className)}
        />
      );
    case 'logo':
      return (
        <span className={clsx('relative block', className)}>
          <Image
            src={visual.url}
            alt=""
            // Logos are shown small. This is the largest one, `size-20`.
            sizes="80px"
            className="object-contain"
            fill
          />
        </span>
      );
    default:
      return null;
  }
}
