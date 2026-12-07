import { LinkButton } from '../LinkButton';
import {
  sortPublicNotices,
  type PagePublicNoticeData,
} from '../Page/PagePublicNotices';
import { PublicNoticeCardView } from '../Page/PublicNoticeCard';

export function PublicNotices(props: { items: PagePublicNoticeData[] }) {
  if (!props.items.length) return null;

  const sorted = sortPublicNotices(props.items);

  return (
    <div className="flex flex-col items-center gap-4">
      <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {sorted.map((item, index) => (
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
