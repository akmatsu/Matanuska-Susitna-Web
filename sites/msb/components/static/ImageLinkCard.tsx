import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import type { DrawableVisual } from '@/utils/cmsVisual';
import { CardLinkText } from './CardLinkText';
import { CmsVisual } from './CmsVisual';

export type ImageLinkCardLayout = 'imageLeft' | 'imageRight' | 'stacked';

const LAYOUT_CLASSES: Record<ImageLinkCardLayout, string> = {
  imageLeft: '@xs:flex-row',
  imageRight: '@xs:flex-row-reverse',
  stacked: '',
};

/**
 * A card with its image beside the text (left by default). The whole card
 * is one link, and its text starts with the title, so screen readers read
 * the title first. The image is decoration unless `imageAlt` is given.
 * Without an `href` the card is plain content and has no link.
 *
 * A card can also have a small icon or logo beside its title, with or
 * without an image. It is decoration, like the image.
 *
 * The side layouts stack the image above the text when the card is
 * narrower than 20rem. That is a container query on the card's own
 * wrapper, so it follows the space the card gets, not the screen.
 */
export function ImageLinkCard(props: {
  /** Leave out for a card that doesn't link anywhere. */
  href?: string | null;
  title: string;
  /** @default 'imageLeft' */
  layout?: ImageLinkCardLayout;
  /** Empty or missing means the image is decoration. */
  imageAlt?: string | null;
  /** An image address without its `?position=` query. */
  image?: string | null;
  /** An icon or logo to show beside the title. */
  visual?: DrawableVisual | null;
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

  const heading = (
    <Heading className="text-lg font-bold">{props.title}</Heading>
  );

  const layout = props.layout ?? 'imageLeft';
  const classes = clsx(
    'border-msb-base-lighter flex h-full flex-col gap-4 rounded border bg-white p-3 text-black no-underline shadow-md transition-colors',
    LAYOUT_CLASSES[layout],
    props.href && 'group focus-ring hover:border-msb-base-light',
  );

  const content = (
    <>
      {props.image && (
        <div
          className={clsx(
            'relative w-full shrink-0 overflow-hidden rounded-sm',
            layout === 'stacked' ? 'aspect-[2]' : 'aspect-square @xs:w-2/5',
          )}
        >
          <Image
            src={props.image}
            alt={props.imageAlt ?? ''}
            // Full width when stacked, 2/5 of the card beside the text.
            // The card is at most about a third of the page column.
            sizes={
              layout === 'stacked'
                ? '(min-width: 64rem) 33vw, 100vw'
                : '(min-width: 64rem) 15vw, 40vw'
            }
            loading="lazy"
            className="object-cover"
            fill
          />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {props.visual ? (
          <div className="flex items-center gap-3">
            {props.visual.type === 'logo' ? (
              <CmsVisual visual={props.visual} className="size-12 shrink-0" />
            ) : (
              <div className="bg-primary flex size-12 shrink-0 items-center justify-center rounded-full">
                <CmsVisual
                  visual={props.visual}
                  className="size-7 text-white"
                />
              </div>
            )}
            {heading}
          </div>
        ) : (
          heading
        )}
        {props.description && <p>{props.description}</p>}
        {props.href && props.linkText && (
          <CardLinkText className="mt-auto pt-2">{props.linkText}</CardLinkText>
        )}
      </div>
    </>
  );

  return (
    <div className={clsx('@container', props.className)}>
      {props.href ? (
        <Link href={props.href} className={classes}>
          {content}
        </Link>
      ) : (
        <div className={classes}>{content}</div>
      )}
    </div>
  );
}
