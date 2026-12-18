import clsx from 'clsx';
import Link from 'next/link';
import { CardLinkText } from './CardLinkText';

/**
 * A link card with a round icon beside the title. The icon is decoration,
 * so screen readers read only the title and description.
 */
export function LinkIconCard(props: {
  href: string;
  icon?: string | null;
  title?: string | null;
  description?: string | null;
  /** Optional link text under the description, like "View plans". */
  linkText?: string | null;
  className?: string;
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
        'group border-msb-base-lighter hover:border-msb-base-light col-span-1 flex w-full flex-col gap-3 overflow-hidden rounded border text-black no-underline transition-colors md:flex-row',
        props.className,
      )}
    >
      <div className="bg-msb-base-lightest flex h-fit w-full items-center justify-center p-4 md:h-full md:w-fit">
        <div className="bg-primary group-hover:bg-primary-dark flex aspect-square size-20 items-center justify-center rounded-full p-4 transition-colors">
          <span
            aria-hidden="true"
            className={clsx('size-full text-white', props.icon)}
          />
        </div>
      </div>
      <div className="p-4">
        <Heading className="text-primary group-hover:text-primary-dark transitions-colors text-xl font-semibold">
          {props.title}
        </Heading>
        <p>{props.description}</p>
        {props.linkText && (
          <CardLinkText className="mt-2">{props.linkText}</CardLinkText>
        )}
      </div>
    </Link>
  );
}
