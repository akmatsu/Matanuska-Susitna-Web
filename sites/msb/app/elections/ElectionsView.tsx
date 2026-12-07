import { Hero } from '@matsugov/ui';
import { PageViewTracker } from '@/components/client/PageViewTracker';
import { SideNavDrawer } from '@/components/client/SideNavDrawer';
import { PageColumnController } from '@/components/client/PageColumnController';
import type {
  CurrentElectionResult,
  ElectionsPageResult,
} from './electionIncludes';
import { ElectionPageHeader } from './components/ElectionPageHeader';
import { ElectionPageQuickLinks } from './components/ElectionPageQuickLinks';
import { UpcomingElectionDetails } from './components/UpcomingElectionDetails';
import { ElectionVoterInformation } from './components/ElectionVoterInformation';
import { CandidateFilingInfo } from './components/CandidateFilingInfo';
import { ElectionPollingPlaces } from './components/ElectionPollingPlaces';
import { ElectionPageContact } from './components/ElectionPageContact';
import { ElectionOfficialsInfo } from './components/ElectionsOfficialsInfo';
import { ElectionResultsSection } from './components/ElectionsResultsSection';
import { AbsenteeVotingInfo } from './components/AbsenteeVotingInfo';
import { EarlyVotingLocations } from './components/EarlyVotingLocations';
import { BallotPropositions } from './components/BallotPropositions';
import { InitiativeAndReferendumProcess } from './components/InitiativeAndReferendumProcess';

/**
 * The elections page: the Elections page record plus the current election.
 * The draft preview passes a draft election instead.
 */
export function ElectionsView(props: {
  page: ElectionsPageResult;
  election: CurrentElectionResult | null;
}) {
  const { data: page, ...pageContext } = props.page;
  const election = props.election?.data ?? null;
  const electionContext = props.election
    ? {
        references: props.election.references,
        documentCollections: props.election.documentCollections,
      }
    : undefined;

  const quickLinks = (
    <ElectionPageQuickLinks
      election={election}
      electionOfficialApplicationUrl={page.electionOfficialApplicationUrl}
    />
  );

  return (
    <>
      {page.heroImage && <Hero image={page.heroImage} />}
      <PageColumnController right={quickLinks}>
        <SideNavDrawer />
        <ElectionPageHeader page={page} context={pageContext} />
        <div className="lg:hidden">{quickLinks}</div>
        <UpcomingElectionDetails election={election} />
        <ElectionVoterInformation
          election={election}
          context={electionContext}
        />
        <ElectionOfficialsInfo
          election={election}
          page={page}
          context={electionContext}
        />
        <CandidateFilingInfo election={election} context={electionContext} />
        <AbsenteeVotingInfo election={election} context={electionContext} />
        <EarlyVotingLocations page={page} election={election} />
        <ElectionPollingPlaces page={page} context={pageContext} />
        <InitiativeAndReferendumProcess
          document={page.referendumProcessDocument}
        />
        <BallotPropositions
          propositions={election?.propositions}
          contact={page.boroughElectionContact}
        />
        <ElectionResultsSection election={election} />
        <ElectionPageContact contact={page.boroughElectionContact} />
      </PageColumnController>
      <PageViewTracker pageId={String(page.id)} pageType="ElectionsPage" />
    </>
  );
}
