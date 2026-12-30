import clsx from 'clsx';
import { Link } from '../Link';
import { Text } from '@matsugov/ui/Text';
import type { DrawableIcon } from '@/utils/cmsVisual';
import { CmsVisual } from '../CmsVisual';

/**
 * A link card with a round icon beside its text, or above it when
 * `vertical`. The icon is decoration, so screen readers skip it. A card
 * without one shows only its text.
 */
export function DarkFlatCard({
  maxWith = 'sm',
  ...props
}: {
  title: string;
  href: string;
  /** The CMS's icon. Null or missing shows the hard-coded `icon`. */
  visual?: DrawableIcon | null;
  /**
   * An icon class written in the code, for a card whose icon doesn't come
   * from the CMS. Don't pass the CMS's old `icon` here, or a page whose
   * icon was removed would still show it. Give it to `resolveIcon`.
   */
  icon?: string;
  description?: string | null;
  className?: string;
  light?: boolean;
  vertical?: boolean;
  maxWith?: 'sm' | 'md' | 'lg';
}) {
  const visual: DrawableIcon | null =
    props.visual ??
    (props.icon ? { type: 'iconClass', className: props.icon } : null);

  return (
    <Link
      href={props.href}
      className={clsx(
        'group not-prose flex gap-3 rounded p-2 no-underline transition-colors hover:bg-white/3',
        {
          'text-white': !props.light,
          'text-black': props.light,
          'flex-col items-center justify-center': props.vertical,
          'max-w-xs': maxWith === 'sm',
          'max-w-sm': maxWith === 'md',
          'max-w-md': maxWith === 'lg',
        },
        props.className,
      )}
    >
      {visual && (
        <div>
          <div className="bg-primary flex aspect-square size-20 items-center justify-center rounded-full p-4">
            <CmsVisual visual={visual} className="size-full text-white" />
          </div>
        </div>
      )}
      <div>
        <Text type="heading3" color={props.light ? 'dark' : 'secondary'}>
          {props.title}
        </Text>
        {props.description && <Text type="body-sm">{props.description}</Text>}
      </div>
    </Link>
  );
}
