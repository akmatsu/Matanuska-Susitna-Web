import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getElectionDraft } from '@msb/cms-sdk';
import { notFound } from 'next/navigation';
import { ELECTION_INCLUDES } from '../../electionIncludes';
import { ElectionsView } from '../../ElectionsView';
import { loadElectionsPage } from '../../loadElections';

export const metadata = draftPreviewMetadata('Election');

/**
 * The CMS's Preview button for an election opens
 * `/elections/<slug>/draft`. msb has no page per election, so the draft is
 * shown on the elections page in place of the current election.
 */
export default async function ElectionDraftPage(
  props: PageProps<'/[site]/elections/[slug]/draft'>,
) {
  const page = await loadElectionsPage();
  if (!page) notFound();

  return (
    <DraftPreview
      livePath="/elections"
      searchParams={await props.searchParams}
      load={(link) => getElectionDraft(link, { include: ELECTION_INCLUDES })}
    >
      {(election) => <ElectionsView page={page} election={election} />}
    </DraftPreview>
  );
}
