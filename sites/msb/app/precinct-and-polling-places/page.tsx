import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getTopic } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOPIC_INCLUDES } from '../[slug]/topicIncludes';
import { PRECINCT_TOPIC_SLUG, PrecinctView } from './PrecinctView';

/** Metadata and the page make the same request; Next memoizes it. */
function loadTopic() {
  return getTopic(PRECINCT_TOPIC_SLUG, {
    include: TOPIC_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata(): Promise<Metadata> {
  const result = await loadTopic();
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function PrecinctPage() {
  const result = await loadTopic();

  if (!result) {
    return notFound();
  }

  return <PrecinctView result={result} />;
}
