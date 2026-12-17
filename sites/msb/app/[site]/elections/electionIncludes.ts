import type {
  ElectionDetail,
  ElectionInclude,
  ElectionsPage,
  ElectionsPageInclude,
  PageDetail,
  WithIncludes,
} from '@msb/cms-sdk';

/** Every relation the elections page shows for the current election. */
export const ELECTION_INCLUDES = [
  'documents',
  'candidateFilingDocuments',
  'electionBallots',
  'absenteeVotingApplication',
  'candidates',
  'electionBrochure',
  'result',
  'propositions',
] as const satisfies readonly ElectionInclude[];

/** Every relation the elections page shows from the Elections page record. */
export const ELECTIONS_PAGE_INCLUDES = [
  'earlyVotingLocations',
  'stateElectionContact',
  'boroughElectionContact',
  'referendumProcessDocument',
  'electionOfficialApplicationUrl',
  'pollingPlacesLink',
] as const satisfies readonly ElectionsPageInclude[];

export type CurrentElectionResult = ElectionDetail<
  (typeof ELECTION_INCLUDES)[number]
>;
export type CurrentElection = CurrentElectionResult['data'];

export type ElectionsPageResult = PageDetail<
  WithIncludes<ElectionsPage, (typeof ELECTIONS_PAGE_INCLUDES)[number]>
>;
export type ElectionsPageData = ElectionsPageResult['data'];

/**
 * What rich text needs to resolve its links and document lists. Pass it
 * to `RichContent` as `{...context}`.
 */
export type RichTextContext = Omit<PageDetail<unknown>, 'data'>;
