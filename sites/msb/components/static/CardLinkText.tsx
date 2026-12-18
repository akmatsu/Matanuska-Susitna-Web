import clsx from 'clsx';

/**
 * The link text at the bottom of a card, like "Explore the Chalet". The
 * whole card is already one link, so this is a plain `span`, not a second
 * link. The arrow is decoration.
 */
export function CardLinkText(props: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        'text-primary group-hover:text-primary-dark flex items-center gap-1 font-semibold transition-colors',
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
