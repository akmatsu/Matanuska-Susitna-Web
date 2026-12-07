import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import { DocumentLinkButtonView } from '@/components/static/DocumentLink';
import { LinkButton } from '@/components/static/LinkButton';
import { BoardMeetings } from '@/components/static/Page/BoardMeetings';
import { ExternalLinkButton } from '@/components/static/Page/ExternalActionButtont';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { PageSection } from '@/components/static/Page/PageSection';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { toCommonContentPageData } from '@/utils/cmsPageHelpers';
import type { ReactNode } from 'react';
import type { BoardPageResult } from './boardIncludes';

type BoardData = BoardPageResult['data'];

/**
 * The directory link: a page built from the directory spreadsheet when the
 * CMS has one, otherwise the directory document.
 */
function BoardDirectoryLink({
  board,
  wrap,
}: {
  board: Pick<BoardData, 'slug' | 'directoryMembers' | 'directory'>;
  /** Wraps the document button, e.g. in a section. */
  wrap?: (button: ReactNode) => ReactNode;
}) {
  if (board.directoryMembers?.length) {
    return (
      <LinkButton
        href={`/boards/${board.slug}/directory`}
        block
        color="primary"
      >
        View Directory
      </LinkButton>
    );
  }
  if (!board.directory) return null;

  const button = (
    <DocumentLinkButtonView document={board.directory} block color="primary">
      View Directory
    </DocumentLinkButtonView>
  );
  return wrap ? wrap(button) : button;
}

/**
 * Renders a board from the Laravel CMS. The live page and the draft preview
 * both use it, so a preview looks exactly like the published page.
 */
export function BoardView({ result }: { result: BoardPageResult }) {
  const { data: board, references, documentCollections } = result;
  const isSchoolBoard = board.title === 'School Board';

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
        <BoardDirectoryLink
          board={board}
          wrap={(button) => (
            <PageSection title="Directory">{button}</PageSection>
          )}
        />
      }
      pageBodyProps={{
        actionSlot: (
          <div className="not-prose flex flex-wrap gap-2 sm:mb-2">
            <ExternalLinkButton
              link={board.agendasLink}
              blockOnMobile
              color="primary"
            />
            <ExternalLinkButton
              link={board.publicOpinionLink}
              blockOnMobile
              color="primary"
            />
            <ExternalLinkButton
              link={board.resolutionsLink}
              blockOnMobile
              color="primary"
            />
            <LinkButton
              href={
                isSchoolBoard
                  ? 'https://www.matsuk12.us/about-us/calendars'
                  : '/boards/public-meetings-calendar'
              }
              blockOnMobile
              color="primary"
            >
              {isSchoolBoard
                ? 'School District Calendar'
                : 'Public Meetings Calendar'}
            </LinkButton>
          </div>
        ),
      }}
    >
      {/* Keystone pages rendered this without the board, so it never shows. */}
      <BoardMeetings />
    </ContentPageLayout>
  );
}
