import type { IconVisual } from '@msb/cms-sdk';
import { createElement } from 'react';
import { iconShapes } from '@/utils/cmsVisual';

/**
 * An icon drawn from the shapes the CMS sends. It takes the text color, and
 * its size and color come from `className`. It is decoration, so it is
 * hidden from screen readers.
 */
export function CmsIcon({
  icon,
  className,
}: {
  icon: Pick<IconVisual, 'viewBox' | 'nodes'>;
  className?: string;
}) {
  return (
    <svg
      viewBox={icon.viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {iconShapes(icon.nodes).map(({ tag, props }, index) =>
        createElement(tag, { ...props, key: index }),
      )}
    </svg>
  );
}
