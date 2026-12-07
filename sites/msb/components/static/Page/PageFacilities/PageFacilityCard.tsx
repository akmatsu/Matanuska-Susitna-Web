import { CardBody, CardHeader, CardTitle, LinkCard } from '@matsugov/ui';
import { ElementType } from 'react';

export type FacilityCardData = {
  title?: string | null;
  slug?: string | null;
  description?: string | null;
  /** Where the facility's page is. Falls back to `/facilities/<slug>`. */
  path?: string | null;
};

export function FacilityCard(props: {
  facility?: FacilityCardData | null;
  as?: ElementType;
  className?: string;
}) {
  const { facility } = props;
  if (!facility) return null;

  return (
    <LinkCard
      as={props.as}
      className={props.className}
      href={facility.path ?? `/facilities/${facility.slug}`}
    >
      <CardHeader>
        <CardTitle>{facility.title}</CardTitle>
      </CardHeader>
      <CardBody>
        <p className="truncate">{facility.description}</p>
      </CardBody>
    </LinkCard>
  );
}
