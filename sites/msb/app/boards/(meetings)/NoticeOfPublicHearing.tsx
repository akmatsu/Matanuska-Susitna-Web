import { LinkButton } from '@/components/static/LinkButton';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { Callout } from '@matsugov/ui';
import { listPublicNotices, type PublicNotice } from '@msb/cms-sdk';

/** The GovDelivery topic code of public hearing notices. */
const HEARING_NOTICE_TYPE =
  process.env.NEXT_PUBLIC_GOVDELIVERY_NOTICE_OF_PUBLIC_HEARING ||
  'AKMATSUGOV_NOTICE_OF_PUBLIC_HEARINGS';

/**
 * The newest notice of public hearing. The CMS only returns published
 * notices, and takes a notice off the site when its unpublish date passes.
 */
export async function NoticeOfPublicHearing() {
  let notice: PublicNotice | undefined;
  try {
    const result = await listPublicNotices({
      filter: { noticeType: [HEARING_NOTICE_TYPE] },
      sort: '-publishAt',
      perPage: 1,
      revalidate: NEXT_DEFAULT_REVALIDATE,
    });
    notice = result.data[0];
  } catch (error) {
    console.error('Error loading the notice of public hearing:', error);
    return null;
  }

  if (!notice) return null;

  return (
    <Callout color="info" className="not-prose space-y-4">
      <p className="text-xl font-bold">
        <span
          className="icon-[mdi--announcement] mr-2 -mb-1 size-6"
          aria-hidden="true"
        />
        {notice.title}
      </p>
      <p>{notice.description}</p>
      <LinkButton href={`/public-notices/${notice.slug}`} color="primary">
        View Public Hearing Items
      </LinkButton>
    </Callout>
  );
}
