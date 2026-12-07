import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { CmsEvent } from './types';

/** Relations that can be requested with `include`. */
export type EventInclude = NonNullable<
  CmsQuery<'/events/{slug}'>['include']
>[number];

export type EventSort = NonNullable<CmsQuery<'/events'>['sort']>;

export type EventWith<I extends EventInclude> = WithIncludes<CmsEvent, I>;

export type EventDetail<I extends EventInclude> = PageDetail<EventWith<I>>;

export type EventFilter = {
  slug?: string[];
  /** Tag ids. Matches events with any of them. */
  tags?: string[];
  /** Matches events whose title contains this, ignoring case. */
  title?: string;
  /** `true` keeps only events that haven't started yet. */
  upcoming?: boolean;
  /** `true` keeps only events linked to a published community. */
  hasCommunity?: boolean;
};

export type ListEventsOptions<I extends readonly EventInclude[]> =
  PageListOptions<I, EventSort, EventFilter>;

const resource = pageResource<CmsEvent, EventInclude, EventSort, EventFilter>({
  resource: 'events',
  show: '/events/{slug}',
  draft: '/event-drafts/{id}',
  list: '/events',
});

/**
 * Gets one published event by slug, with the requested relations.
 * Returns `null` when the event doesn't exist or isn't published.
 */
export const getEvent = resource.get;
/** Gets an event draft through a signed preview link. See `pageResource`. */
export const getEventDraft = resource.getDraft;
/** Gets one page of published events. */
export const listEvents = resource.list;
/** Gets every published event, walking all pages. */
export const listAllEvents = resource.listAll;
