import type { components } from './generated/sites';
import type { TipTapDoc } from './tiptap';

type Schemas = components['schemas'];

/**
 * A service. `content` is typed with the hand-written TipTap node union
 * instead of the spec's generic node.
 */
export type Service = Omit<Schemas['ServiceResource'], 'content'> & {
  content: TipTapDoc | null;
};

/**
 * A topic. `content` is typed with the hand-written TipTap node union
 * instead of the spec's generic node.
 */
export type Topic = Omit<Schemas['TopicResource'], 'content'> & {
  content: TipTapDoc | null;
};

/**
 * An org unit (a department, office or division). `content` is typed with
 * the hand-written TipTap node union instead of the spec's generic node.
 */
export type OrgUnit = Omit<Schemas['OrgUnitResource'], 'content'> & {
  content: TipTapDoc | null;
};

/** What kind of org unit it is. Null when it isn't set in the CMS. */
export type OrgUnitType = NonNullable<OrgUnit['unitType']>;

export type Contact = Schemas['ContactResource'];
/** Named CmsDocument so it doesn't clash with the DOM `Document` type. */
export type CmsDocument = Schemas['DocumentResource'];
export type DocumentCollection = Schemas['DocumentCollectionResource'];
export type ExternalLink = Schemas['ExternalLinkResource'];
/** A link to another CMS record. `target` is null when it's missing or unpublished. */
export type InternalLink = Schemas['InternalLinkResource'];
export type PageSummary = Schemas['PageSummaryResource'];
export type EventSummary = Schemas['EventSummaryResource'];
export type PublicNoticeSummary = Schemas['PublicNoticeSummaryResource'];
export type Tag = Schemas['TagResource'];
/** A site-wide alert. `body` is markdown. */
export type Alert = Schemas['AlertResource'];
/** A redirect. `to.target` is null when the target is missing or unpublished. */
export type Redirect = Schemas['RedirectResource'];

/** Rich text pages share this: `content` is typed with the TipTap node union. */
type WithTipTap<T> = WithTipTapFields<T, 'content' & keyof T>;

/** Types the named rich text fields with the TipTap node union. */
type WithTipTapFields<T, K extends keyof T> = Omit<T, K> & {
  [P in K]: TipTapDoc | null;
};

export type Park = WithTipTap<Schemas['ParkResource']>;
export type Trail = WithTipTap<Schemas['TrailResource']>;
export type Facility = WithTipTap<Schemas['FacilityResource']>;

/** A street address. */
export type Location = Schemas['LocationResource'];
/** Opening hours for one day or range of days. `open`/`close` are 24-hour times. */
export type OperatingHour = Schemas['OperatingHourResource'];
export type Community = WithTipTap<Schemas['CommunityResource']>;
export type AssemblyDistrict = WithTipTap<Schemas['AssemblyDistrictResource']>;
/** An image. Use `description` as the alt text. */
export type CmsImage = Schemas['ImageResource'];
export type PublicNotice = WithTipTap<Schemas['PublicNoticeResource']>;
export type Plan = WithTipTap<Schemas['PlanResource']>;
export type Policy = WithTipTap<Schemas['PolicyResource']>;
/** A plan document with its label, e.g. the current adopted plan. */
export type PlanDocument = Schemas['PlanDocumentResource'];

export type Board = WithTipTap<Schemas['BoardResource']>;
/** The Boards & Commissions page. */
export type BoardPage = WithTipTap<Schemas['BoardPageResource']>;

/** A ballot proposition. `description` is markdown; `descriptionContent` is the same text as TipTap. */
export type Proposition = WithTipTapFields<
  Schemas['PropositionResource'],
  'descriptionContent'
>;
/** An election's results. `isOfficial` is false while they are unofficial. */
export type ElectionResult = Schemas['ElectionResultResource'];
/**
 * An election. Each rich text field has a markdown twin (`voterInfoBody`
 * for `voterInfoContent`, and so on). Render the TipTap one.
 */
export type Election = Omit<
  WithTipTapFields<
    Schemas['ElectionResource'],
    | 'content'
    | 'voterInfoContent'
    | 'absenteeVotingContent'
    | 'candidateContent'
    | 'officesToBeFilledContent'
    | 'electionOfficialContent'
  >,
  'propositions'
> & { propositions?: Proposition[] };
/** The Elections page. Its rich text fields have markdown twins too. */
export type ElectionsPage = WithTipTapFields<
  Schemas['ElectionsPageResource'],
  'howElectionsWorkContent' | 'pollingPlaceContent'
>;
export type EarlyVotingLocation = Schemas['EarlyVotingLocationResource'];
