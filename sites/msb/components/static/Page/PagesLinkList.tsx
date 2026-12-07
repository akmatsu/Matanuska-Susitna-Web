import type { PageSummary } from '@msb/cms-sdk';
import { PageSection } from './PageSection';
import { Link } from '../Link';
import { ComponentProps } from 'react';

export type PageLinkData = Pick<PageSummary, 'id' | 'slug' | 'title' | 'path'>;

export function PagesLinkList(props: {
  pages?: PageLinkData[] | null;
  title: string;
  margins?: ComponentProps<typeof PageSection>['margins'];
}) {
  if (!props.pages?.length) return null;

  return (
    <PageSection title={props.title} margins={props.margins}>
      <ul>
        {props.pages.map((page) => (
          <li key={page.id}>
            <Link href={page.path ?? `/${page.slug}`}>{page.title}</Link>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
