import { BOARD_INCLUDES } from '@/app/[site]/boards/[slug]/boardIncludes';
import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import { DocumentLinkButtonView } from '@/components/static/DocumentLink';
import { Link } from '@/components/static/Link';
import { LinkButton } from '@/components/static/LinkButton';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { toCommonContentPageData } from '@/utils/cmsPageHelpers';
import { getBoard, listAllAssemblyDistricts } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

/** The Assembly is a board in the CMS. */
const ASSEMBLY_SLUG = 'assembly';

/** Metadata and the page make the same request, and Next memoizes it. */
function loadAssembly() {
  return getBoard(ASSEMBLY_SLUG, {
    include: BOARD_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata(): Promise<Metadata> {
  const result = await loadAssembly();
  return {
    title: `MSB - ${result?.data.title || 'Assembly'}`,
    description: result?.data.description,
  };
}

export default async function AssemblyPage({
  params,
}: PageProps<'/[site]/assembly'>) {
  const { site } = await params;
  const [result, districts] = await Promise.all([
    loadAssembly(),
    listAllAssemblyDistricts({
      site,
      sort: 'title',
      include: ['photo'],
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
  ]);

  if (!result) return notFound();

  const { data: board, references, documentCollections } = result;

  return (
    <ContentPageLayout
      page={toCommonContentPageData(board, {
        pageType: 'Board',
        typeLabel: 'Board',
      })}
      body={
        hasRichContent(board.content) ? (
          <RichContent
            doc={board.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={board.actions} />}
      hasInternalActions={hasInternalActions(board.actions)}
      mapSlot={
        board.directoryMembers?.length ? (
          <LinkButton
            href={`/boards/${board.slug}/directory`}
            block
            color="primary"
          >
            View Directory
          </LinkButton>
        ) : (
          board.directory && (
            <DocumentLinkButtonView
              document={board.directory}
              block
              color="primary"
            />
          )
        )
      }
      pageBodyProps={{
        actionSlot: (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {districts.map((district) => (
                <Link
                  href={district.path ?? `/assembly-districts/${district.slug}`}
                  className="not-prose text-ink hover:bg-msb-base-lightest group flex flex-col items-center rounded p-2 no-underline transition-colors"
                  key={district.slug}
                >
                  <Image
                    src={district.photo?.url || ''}
                    alt={district.memberName || 'district member photo'}
                    className="size-25 rounded-full object-cover object-top"
                    width={100}
                    height={100}
                  />
                  <p className="text-primary group-hover:text-primary-dark transitions-colors text-lg font-semibold">
                    {district.memberName}
                  </p>
                  <p>{district.title}</p>
                </Link>
              ))}
            </div>
          </div>
        ),
      }}
    />
  );
}
