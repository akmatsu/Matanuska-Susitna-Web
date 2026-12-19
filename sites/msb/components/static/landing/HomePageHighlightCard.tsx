import {
  CardBody,
  CardHeader,
  CardMedia,
  CardTitle,
  LinkCard,
} from '@matsugov/ui';
import type { Highlight } from '@msb/cms-sdk';
import Image from 'next/image';
import { internalLinkHref } from '../Page/PageActions';

export function HomePageHighlightCard(props: {
  highlight: Highlight;
  /** Where the card links. Default: the highlight's linked page. */
  href?: string;
  /**
   * The title's heading level, so it fits the headings above it.
   * @default 4
   */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * The image's alt text. Pass `""` when the image is decoration (the
   * title already names the card). Default: "Featured Image of <title>".
   */
  imageAlt?: string;
}) {
  const item = props.highlight;

  return (
    <LinkCard
      href={props.href ?? internalLinkHref(item.linkedItem) ?? ''}
      className="group h-full"
    >
      {item.image && (
        <CardMedia className="relative aspect-[2] overflow-hidden">
          <Image
            src={item.image.split('?')[0]} // Remove query params
            alt={props.imageAlt ?? 'Featured Image of ' + item.title}
            // Cards sit in grids of up to three across.
            sizes="(min-width: 64rem) 33vw, 100vw"
            loading="lazy"
            className="aspect-[2] h-full w-full object-cover"
            fill
          />
        </CardMedia>
      )}

      <CardHeader>
        <div className="flex w-full items-center gap-2">
          <CardTitle
            as={`h${props.headingLevel ?? 4}`}
            className="text-primary transitions-colors group-hover:text-primary-dark"
          >
            {item.title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardBody>
        <p>{item.message}</p>
      </CardBody>
    </LinkCard>
  );
}
