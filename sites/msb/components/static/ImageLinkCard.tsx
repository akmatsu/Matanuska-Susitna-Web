import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { CardLinkText } from './CardLinkText';

/**
 * A card with its image on the left and the text on the right. The whole
 * card is one link, and its text starts with the title, so screen readers
 * read the title first. The image is decoration (the title names the
 * card), so it has empty alt text.
 *
 * It stacks the image above the text when the card is narrower than 20rem.
 * That is a container query on the card's own wrapper, so it follows the
 * space the card gets, not the screen.
 */
export function ImageLinkCard(props: {
  href: string;
  title: string;
  /** An image address without its `?position=` query. */
  image?: string | null;
  description?: string | null;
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
    <div className={clsx('@container', props.className)}>
      <Link
        href={props.href}
        className="group focus-ring border-msb-base-lighter hover:border-msb-base-light flex h-full flex-col gap-4 rounded border bg-white p-3 text-black no-underline shadow-md transition-colors @xs:flex-row"
      >
        {props.image && (
          <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-sm @xs:w-2/5">
            <Image
              src={props.image}
              alt=""
              loading="lazy"
              className="object-cover"
              fill
            />
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Heading className="text-lg font-bold">{props.title}</Heading>
          {props.description && <p>{props.description}</p>}
          {props.linkText && (
            <CardLinkText className="mt-auto pt-2">
              {props.linkText}
            </CardLinkText>
          )}
        </div>
      </Link>
    </div>
  );
}
