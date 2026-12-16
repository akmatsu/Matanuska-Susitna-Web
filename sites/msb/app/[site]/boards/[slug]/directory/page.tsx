import { PageColumnController } from '@/components/client/PageColumnController';
import { LinkButton } from '@/components/static/LinkButton';
import {
  BoardDirectoryDisplay,
  type DirectoryMember,
} from '@/components/static/Page/BoardDirectoryDisplay';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getBoard } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = PageProps<'/[site]/boards/[slug]/directory'>;

/** Metadata and the page make the same request, and Next memoizes it. */
function loadBoard(site: string, slug: string) {
  return getBoard(slug, {
    site,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadBoard(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title} Directory`,
    description: `Directory information for the ${result.data.title}.`,
  };
}

export default async function BoardDirectoryPage(props: Props) {
  const { site, slug } = await props.params;
  const result = await loadBoard(site, slug);

  if (!result) {
    return notFound();
  }

  const board = result.data;
  // The rows come from the directory spreadsheet, keyed by its column names.
  const members = (board.directoryMembers ??
    []) as unknown as DirectoryMember[];

  return (
    <PageColumnController
      right={
        <LinkButton block href={`/boards/${slug}`} color="primary">
          Back to Board
        </LinkButton>
      }
    >
      <ProseWrapper>
        <h1 className="text-3xl">{board.title} Directory</h1>
      </ProseWrapper>
      <LinkButton
        block
        href={`/boards/${slug}`}
        color="primary"
        className="lg:hidden"
      >
        Back to Board
      </LinkButton>
      <BoardDirectoryDisplay data={members} />
    </PageColumnController>
  );
}
