import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getBoard } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BOARD_INCLUDES } from './boardIncludes';
import { BoardView } from './BoardView';

type Props = { params: Promise<{ slug: string }> };

/**
 * Board pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadBoard(slug: string) {
  return getBoard(slug, {
    include: BOARD_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadBoard(slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function BoardPage({ params }: Props) {
  const { slug } = await params;
  const result = await loadBoard(slug);

  if (!result) {
    return notFound();
  }

  return <BoardView result={result} />;
}
