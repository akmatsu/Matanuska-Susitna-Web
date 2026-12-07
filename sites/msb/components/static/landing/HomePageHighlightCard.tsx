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

export function HomePageHighlightCard(props: { highlight: Highlight }) {
  const item = props.highlight;

  return (
    <LinkCard
      href={internalLinkHref(item.linkedItem) ?? ''}
      className="group h-full"
    >
      {item.image && (
        <CardMedia className="relative aspect-[2] overflow-hidden">
          <Image
            src={item.image.split('?')[0]} // Remove query params
            alt={'Featured Image of ' + item.title}
            loading="lazy"
            className="aspect-[2] h-full w-full object-cover"
            fill
          />
        </CardMedia>
      )}

      <CardHeader>
        <div className="flex w-full items-center gap-2">
          <CardTitle className="text-primary transitions-colors group-hover:text-primary-dark">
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
