import React from 'react';
import Link from 'next/link';
import { Card, CardBody, CardHeader, CardTitle } from '@matsugov/ui/Card';
import { PhoneLink } from './PhoneLink';
import { Text } from '@matsugov/ui/Text';
import type { Contact, ExternalLink } from '@msb/cms-sdk';

/** The contact fields the card shows. Shaped like the CMS REST API's Contact. */
export type ContactCardData = Pick<
  Contact,
  'name' | 'title' | 'phone' | 'email' | 'fax'
> & {
  website?: Pick<ExternalLink, 'label' | 'url' | 'title'> | null;
};

export function ContactCardView({
  contact: c,
}: {
  contact: ContactCardData;
  isPrimary?: boolean;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{c.name}</CardTitle>
        {c.title && <Text type="subtitle">{c.title}</Text>}
      </CardHeader>
      <CardBody>
        <ul className="space-y-1">
          {c.phone && (
            <li className="flex items-center gap-1">
              <div className="bg-primary inline-flex items-center justify-center rounded-full p-1">
                <span className="icon-[mdi--phone] size-4 text-white" />{' '}
              </div>
              <PhoneLink phoneNumber={c.phone} className="truncate" />
            </li>
          )}
          {c.email && (
            <li className="flex items-center gap-1">
              <div className="bg-primary inline-flex items-center justify-center rounded-full p-1">
                <span className="icon-[mdi--email] size-4 text-white" />
              </div>
              <Link href={`mailto:${c.email}`} className="truncate">
                {c.email}
              </Link>
            </li>
          )}
          {c.fax && (
            <li className="flex items-center gap-1">
              <div className="bg-primary inline-flex items-center justify-center rounded-full p-1">
                <span className="icon-[mdi--fax] size-4 text-white" />
              </div>
              <PhoneLink phoneNumber={c.fax} />
            </li>
          )}
          {c.website?.url && (
            <li className="flex items-center gap-1">
              <div className="bg-primary inline-flex items-center justify-center rounded-full p-1">
                <span className="icon-[mdi--web] size-4 text-white" />
              </div>
              <Link href={c.website.url}>
                {c.website.label || c.website.title || c.website.url}
              </Link>
            </li>
          )}
        </ul>
      </CardBody>
    </Card>
  );
}
