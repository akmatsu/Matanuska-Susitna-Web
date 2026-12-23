import { PageSection } from './PageSection';
import {
  PublicNoticeCardView,
  type PublicNoticeCardData,
} from './PublicNoticeCard';

export type PagePublicNoticeData = PublicNoticeCardData;

/**
 * A page's public notices. The CMS already sorts them (most urgent first,
 * then newest), so this keeps its order and features the first one.
 */
export function PagePublicNoticesView(props: {
  items?: PagePublicNoticeData[] | null;
}) {
  const items = props.items;
  if (!items?.length) return null;

  return (
    <PageSection title="Public Notices & Announcements">
      <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((notice, i) => (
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
