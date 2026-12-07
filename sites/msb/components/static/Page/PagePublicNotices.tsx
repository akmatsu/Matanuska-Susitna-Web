import { PageSection } from './PageSection';
import type { PublicNoticeSummary } from '@msb/cms-sdk';
import {
  PublicNoticeCardView,
  type PublicNoticeCardData,
} from './PublicNoticeCard';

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
