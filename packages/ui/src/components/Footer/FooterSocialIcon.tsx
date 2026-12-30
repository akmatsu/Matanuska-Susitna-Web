import clsx from 'clsx';

/**
 * A round social media button that shows only an icon. `label` is its
 * accessible name, so screen readers say which site it goes to.
 *
 * Give it either `iconClassName`, a full icon class like
 * `icon-[mdi--facebook]`, or `icon`, an element to show as it is. The
 * element sets its own size and color, and must be hidden from screen
 * readers. Other props, like `target` and `rel`, go to the link.
 */
export function FooterSocialIcon({
  as: Link = 'a',
  label,
  iconClassName,
  icon,
  ...props
}: {
  label: string;
  href: string;
  as?: React.ElementType;
  target?: string;
  rel?: string;
} & (
  | { iconClassName: string; icon?: undefined }
  | { icon: React.ReactElement; iconClassName?: undefined }
)) {
  return (
    <Link
      {...props}
      className="bg-primary hover:bg-primary-dark flex aspect-square size-14 items-center justify-center rounded-full transition-colors"
      aria-label={label}
    >
      {icon ?? (
        <span
          aria-hidden="true"
          className={clsx('iconify size-8 text-white', iconClassName)}
        ></span>
      )}
    </Link>
  );
}
