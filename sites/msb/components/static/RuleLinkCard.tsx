import clsx from 'clsx';
import Link from 'next/link';
import { CardLinkText } from './CardLinkText';

/**
 * A text card with a rule down its left side, like the "Plan Your Visit"
 * columns. It has no border or background of its own, so it sits on the
 * section's background and keeps the section's text color. The rule uses
 * the site's `surface-primary` color, like the header strip. The whole card is one link, and its text
 * starts with the title.
 */
export function RuleLinkCard(props: {
  href: string;
  title: string;
  description?: string | null;
  linkText?: string | null;
  className?: string;
  /**
   * True on a dark section. The rule and the link text take the section's
   * text color, because the site's blue can't be read on dark blue.
   */
  onDark?: boolean;
  /**
   * The title's heading level, so it fits the headings above it.
   * @default 3
   */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}) {
  const Heading = `h${props.headingLevel ?? 3}` as const;

  return (
    <Link
      href={props.href}
      className={clsx(
        'group focus-ring flex flex-col gap-2 border-l-[3px] px-7 py-8 text-inherit no-underline',
        props.onDark
          ? 'border-section-dark-foreground'
          : 'border-surface-primary',
        props.className,
      )}
    >
      <Heading className="text-[1.375rem] leading-tight font-bold">
        {props.title}
      </Heading>
      {props.description && <p>{props.description}</p>}
      {props.linkText && (
        <CardLinkText inherit={props.onDark} className="mt-auto pt-3">
          {props.linkText}
        </CardLinkText>
      )}
    </Link>
  );
}
