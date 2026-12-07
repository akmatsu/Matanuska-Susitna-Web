import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Topic } from './types';

/** Relations that can be requested with `include`. */
export type TopicInclude = NonNullable<
  CmsQuery<'/topics/{slug}'>['include']
>[number];

export type TopicSort = NonNullable<CmsQuery<'/topics'>['sort']>;

export type TopicWith<I extends TopicInclude> = WithIncludes<Topic, I>;

export type TopicDetail<I extends TopicInclude> = PageDetail<TopicWith<I>>;

export type TopicFilter = {
  slug?: string[];
  /** Tag ids. Matches topics with any of them. */
  tags?: string[];
};

export type ListTopicsOptions<I extends readonly TopicInclude[]> =
  PageListOptions<I, TopicSort, TopicFilter>;

const topics = pageResource<Topic, TopicInclude, TopicSort, TopicFilter>({
  resource: 'topics',
  show: '/topics/{slug}',
  draft: '/topic-drafts/{id}',
  list: '/topics',
});

/**
 * Gets one published topic by slug, with the requested relations.
 * Returns `null` when the topic doesn't exist or isn't published.
 */
export const getTopic = topics.get;
/** Gets a topic draft through a signed preview link. See `pageResource`. */
export const getTopicDraft = topics.getDraft;
/** Gets one page of published topics. */
export const listTopics = topics.list;
/** Gets every published topic, walking all pages. */
export const listAllTopics = topics.listAll;
