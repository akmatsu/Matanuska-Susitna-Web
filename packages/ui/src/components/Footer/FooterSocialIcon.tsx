import clsx from 'clsx';

/**
 * A round social media button that shows only an icon. `label` is its
 * accessible name, so screen readers say which site it goes to.
 * `iconClassName` is a full icon class, like `icon-[mdi--facebook]`.
 * Other props, like `target` and `rel`, go to the link.
 */
export function FooterSocialIcon({
  as: Link = 'a',
  label,
  iconClassName,
  ...props
}: {
  label: string;
  href: string;
  iconClassName: string;
  as?: React.ElementType;
  target?: string;
  rel?: string;
}) {
  return (
    <Link
      {...props}
      className="bg-primary hover:bg-primary-dark flex aspect-square size-14 items-center justify-center rounded-full transition-colors"
      aria-label={label}
    >
      <span
        aria-hidden="true"
        className={clsx('iconify size-8 text-white', iconClassName)}
      ></span>
    </Link>
  );
}
