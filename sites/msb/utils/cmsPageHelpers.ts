// Shared rules for pages that load from the Laravel CMS REST API.

import type { PageViewType } from '@msb/cms-sdk';
import type { ContentPageData } from '@/components/static/ContentPageLayout';
import type { ContactListData } from '@/components/static/Page/PageContacts';
import type { DocumentListData } from '@/components/static/Page/PageDocuments';
import type { PageEventData } from '@/components/static/Page/PageEvents';
import type { PageListData } from '@/components/static/Page/PageListItems';
import type { PagePublicNoticeData } from '@/components/static/Page/PagePublicNotices';
import type { TopicListData } from '@/components/static/Page/PageTopics';

/** How many upcoming events a content page shows. */
export const MAX_EVENTS = 4;
/** How many public notices a content page shows. */
export const MAX_PUBLIC_NOTICES = 5;

/**
 * The next few upcoming events. The CMS sends only upcoming events, already
 * sorted soonest first, so this keeps its order.
 */
export function upcomingEvents<T>(events: readonly T[]): T[] {
  return events.slice(0, MAX_EVENTS);
}

/**
 * The most important public notices. The CMS already sorts them by urgency
 * (highest first), then by publish date (newest first).
 */
export function topPublicNotices<T>(notices: readonly T[]): T[] {
  return notices.slice(0, MAX_PUBLIC_NOTICES);
}

/**
 * The fields most CMS page types share. Relations are optional, because a
 * page only has the ones it asked for with `include`.
 */
export type CommonCmsPage = {
  id: string;
  title: string;
  description: string;
  heroImage: string | null;
  hideSideNav: boolean;
  documents?: DocumentListData[];
  contacts?: ContactListData[];
  upcomingEvents?: PageEventData[];
  publicNotices?: PagePublicNoticeData[];
  topics?: TopicListData[];
  services?: PageListData[];
  communities?: PageListData[];
  orgUnits?: PageListData[];
  assemblyDistricts?: PageListData[];
  plans?: PageListData[];
};

/**
 * Maps the shared fields of a CMS page to the standard content page layout.
 * The CMS already sorts every relation (by title, contacts by name), so the
 * order is kept. Page types add or replace fields on the result.
 */
export function toCommonContentPageData(
  page: CommonCmsPage,
  /**
   * `pageType` is the Keystone list name (page-view tracking only accepts
   * those). `typeLabel` is shown above the title.
   */
  type: { pageType: PageViewType; typeLabel: string },
): ContentPageData {
  return {
    id: page.id,
    pageType: type.pageType,
    typeLabel: type.typeLabel,
    title: page.title,
    description: page.description,
    heroImage: page.heroImage,
    hideSideNav: page.hideSideNav,
    documents: page.documents,
    contacts: page.contacts,
    events: page.upcomingEvents && upcomingEvents(page.upcomingEvents),
    publicNotices: page.publicNotices && topPublicNotices(page.publicNotices),
    topics: page.topics,
    services: page.services,
    communities: page.communities,
    orgUnits: page.orgUnits,
    assemblyDistricts: page.assemblyDistricts,
    plans: page.plans,
  };
}
