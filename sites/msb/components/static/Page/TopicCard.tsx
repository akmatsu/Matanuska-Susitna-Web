import React from 'react';
import type { PageSummary } from '@msb/cms-sdk';
import { Link } from '../Link';

export type TopicItemData = Pick<PageSummary, 'title' | 'path'>;

export function TopicItemView(props: { topic: TopicItemData }) {
  const { topic } = props;
  if (!topic.path) return null;

  return (
    <li>
      <Link href={topic.path}>{topic.title}</Link>
    </li>
  );
}
