import { PageSection } from './PageSection';
import { FragmentType, getFragmentData, gql } from '@msb/js-sdk/gql';
import type { PublicNoticeSummary } from '@msb/cms-sdk';
import {
  PublicNoticeCardView,
  toPublicNoticeCardData,
  type PublicNoticeCardData,
} from './PublicNoticeCard';

const PagePublicNoticesFragment = gql(`
  fragment PagePublicNotices on BasePageWithDefaultRelationships {
    publicNotices(take: 5, orderBy: { urgency: desc }) {
      id
      urgency
      publishAt
      ...PublicNoticeFields
    }
  }
`);

export type PagePublicNoticeData = PublicNoticeCardData & {
  urgency: PublicNoticeSummary['urgency'] | null;
  publishAt: PublicNoticeSummary['publishAt'];
};

/** Missing dates sort as equal, so notices without one keep their order. */
function timeOf(value: string | null) {
  return value ? new Date(value).getTime() : 0;
}

/**
 * Sorts notices for display: by urgency number, lowest first, then newest
 * first. The first one is flagged.
 */
export function sortPublicNotices<T extends PagePublicNoticeData>(
  items: readonly T[],
): T[] {
  return [...items].sort((a, b) => {
    const aPriority = a.urgency ?? Infinity;
    const bPriority = b.urgency ?? Infinity;
    if (aPriority === bPriority) {
      return timeOf(b.publishAt) - timeOf(a.publishAt);
    }

    return aPriority - bPriority;
  });
}

export function PagePublicNoticesView(props: {
  items?: PagePublicNoticeData[] | null;
}) {
  const items = props.items;
  if (!items?.length) return null;

  const sorted = sortPublicNotices(items);

  return (
    <PageSection title="Public Notices & Announcements">
      <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {sorted.map((notice, i) => (
          <PublicNoticeCardView
            key={notice.id}
            publicNotice={notice}
            flag={i === 0}
          />
        ))}
      </ul>
    </PageSection>
  );
}

/** Maps the Keystone GraphQL page public notices fragment to view data. */
export function toPagePublicNoticesData(
  ref?: FragmentType<typeof PagePublicNoticesFragment>,
): PagePublicNoticeData[] | null {
  const data = getFragmentData(PagePublicNoticesFragment, ref);
  if (!data) return null;

  const items = 'publicNotices' in data ? data.publicNotices : null;
  return (
    items?.map((notice) => ({
      ...toPublicNoticeCardData(notice),
      urgency: notice.urgency ?? null,
      publishAt: typeof notice.publishAt === 'string' ? notice.publishAt : null,
    })) ?? null
  );
}

export function PagePublicNotices(props: {
  data?: FragmentType<typeof PagePublicNoticesFragment>;
}) {
  return <PagePublicNoticesView items={toPagePublicNoticesData(props.data)} />;
}
