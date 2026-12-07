import { CardBody, CardHeader, CardTitle, LinkCard } from '@matsugov/ui';
import type { PageSummary } from '@msb/cms-sdk';
import { ElementType } from 'react';

/** A linked page summary. Shaped like the CMS REST API's PageSummary. */
export type PageListItemData = Pick<
  PageSummary,
  'title' | 'description' | 'path'
>;

export function PageListItemView(props: {
  item: PageListItemData;
  as?: ElementType;
}) {
  const { item } = props;
  return (
    <LinkCard as={props.as} className="my-2" href={item.path}>
      <CardHeader>
        <CardTitle>{item.title}</CardTitle>
      </CardHeader>
      <CardBody>
        <p className="truncate">{item.description}</p>
      </CardBody>
    </LinkCard>
  );
}
