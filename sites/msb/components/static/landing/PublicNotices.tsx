import { LinkButton } from '../LinkButton';
import type { PagePublicNoticeData } from '../Page/PagePublicNotices';
import { PublicNoticeCardView } from '../Page/PublicNoticeCard';

/**
 * The top public notices. The CMS already sorts them (most urgent first,
 * then newest), so this keeps its order and features the first one.
 */
export function PublicNotices(props: { items: PagePublicNoticeData[] }) {
  if (!props.items.length) return null;

  return (
    <div className="flex flex-col items-center gap-4">
      <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {props.items.map((item, index) => (
          <PublicNoticeCardView
            publicNotice={item}
            key={item.id}
            flag={index === 0}
          />
        ))}
      </ul>
      <LinkButton href="/public-notices" size="lg" color="primary">
        View All Announcements & Public Notices
      </LinkButton>
    </div>
  );
}
