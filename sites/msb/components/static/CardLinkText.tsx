import clsx from 'clsx';

/**
 * The link text at the bottom of a card, like "Explore the Chalet". The
 * whole card is already one link, so this is a plain `span`, not a second
 * link. It is underlined so it reads as a link. The arrow is decoration.
 */
export function CardLinkText(props: {
  children: React.ReactNode;
  className?: string;
  /** Takes the surrounding text color, for text drawn on a dark section. */
  inherit?: boolean;
}) {
  return (
    <span
      className={clsx(
        'flex items-center gap-1 font-semibold underline underline-offset-2 transition-colors',
        props.inherit
          ? 'text-inherit'
          : 'text-primary group-hover:text-primary-dark',
        props.className,
      )}
    >
      {props.children}
      <span
        aria-hidden="true"
        className="icon-[mdi--arrow-right] size-5 shrink-0"
      />
    </span>
  );
}
