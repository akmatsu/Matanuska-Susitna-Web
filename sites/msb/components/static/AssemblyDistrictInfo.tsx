import { Card, CardBody, CardHeader, CardTitle } from '@matsugov/ui';
import type { AssemblyDistrict, CmsImage } from '@msb/cms-sdk';
import { PageSection } from './Page';
import Link from 'next/link';
import Image from 'next/image';
import { PhoneLink } from './PhoneLink';
import { DateTime } from '../client/DateTime';

export type AssemblyMemberData = Pick<
  AssemblyDistrict,
  'title' | 'memberName' | 'phone' | 'email' | 'bio' | 'termStart' | 'termEnd'
> & { photo?: Pick<CmsImage, 'url'> | null };

export function AssemblyMemberInfo({ page }: { page: AssemblyMemberData }) {
  return (
    <PageSection title="Assembly Member">
      <Card>
        <CardHeader>
          <div className="flex flex-col items-center justify-between gap-4">
            {page.photo?.url && (
              <Image
                src={page.photo.url}
                className="size-20 rounded-full object-cover object-top"
                alt={page.memberName || `Assembly Member of ${page.title}`}
                width={80}
                height={80}
              />
            )}
            <CardTitle>{page.memberName}</CardTitle>
          </div>
        </CardHeader>
        <CardBody className="text-center">
          <p>{page.bio}</p>
          <p>{page.phone && <PhoneLink phoneNumber={page.phone} />}</p>
          {page.email && (
            <Link href={`mailto:${page.email}`}>{page.email}</Link>
          )}
          <p>
            <span className="font-semibold">Term</span>:{' '}
            <DateTime date={page.termStart ?? undefined} formatStr="MMM yyyy" />{' '}
            - <DateTime date={page.termEnd ?? undefined} formatStr="MMM yyyy" />
          </p>
        </CardBody>
      </Card>
    </PageSection>
  );
}
