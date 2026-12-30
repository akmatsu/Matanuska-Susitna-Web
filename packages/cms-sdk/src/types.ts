import type { components } from './generated/sites';
import type { TipTapDoc } from './tiptap';

type Schemas = components['schemas'];

/** An icon from the CMS's icon library, sent as the shapes to draw. */
export type IconVisual = Schemas['IconVisualResource'];
/** A logo a card shows in place of an icon. */
export type LogoVisual = Schemas['LogoVisualResource'];
/** What a card shows beside its title. */
export type CardVisual = IconVisual | LogoVisual;

/**
 * Makes `visual` optional. The spec says it is always sent, but it is
 * missing from responses of a CMS older than the icon library, and from
 * ones cached before it. Missing means "use the old `icon`". Null means
 * "show no icon".
 */
type WithOptionalVisual<T extends { visual: unknown }> = Omit<T, 'visual'> & {
  visual?: T['visual'];
};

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
export type OrgUnit = WithOptionalVisual<
  Omit<Schemas['OrgUnitResource'], 'content'>
> & {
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
/**
 * An alert. `body` is markdown. `sites` lists the site keys it shows on;
 * an empty list means every site.
 */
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

/** An event. Named CmsEvent so it doesn't clash with the DOM `Event` type. */
export type CmsEvent = WithTipTap<Schemas['EventResource']>;
/** The home page. */
export type HomePage = Schemas['HomePageResource'];
/** A card that links to a page, shown on the home page and landing pages. */
export type Highlight = Schemas['HighlightResource'];
/** A link with an icon in the home page's toolbelt. */
export type FeaturedItem = WithOptionalVisual<Schemas['FeaturedItemResource']>;
/**
 * A landing page, like Government. `content` is null until the page is
 * saved once with the rich text editor. Fall back to markdown `body` then.
 */
export type LandingPage = WithTipTap<Schemas['LandingPageResource']>;
/** A page and its view count, from the top pages list. */
export type TopPage = Schemas['TopPageResource'];

type SpecPageLayoutSection = Schemas['PageLayoutSectionResource'];
type SpecPageLayoutWidget =
  SpecPageLayoutSection['columns'][number]['widgets'][number];

type SpecFeaturedLinksWidget = Extract<
  SpecPageLayoutWidget,
  { type: 'featuredLinks' }
>;

/**
 * One widget in a page layout: every type the spec knows. The text
 * widget's `content` is typed with the TipTap node union. `visual` is
 * optional (see `WithOptionalVisual`).
 */
export type PageLayoutWidget =
  | (Omit<Extract<SpecPageLayoutWidget, { type: 'text' }>, 'content'> & {
      content: TipTapDoc;
    })
  | (Omit<SpecFeaturedLinksWidget, 'items'> & {
      items: WithOptionalVisual<SpecFeaturedLinksWidget['items'][number]>[];
    })
  | WithOptionalVisual<Extract<SpecPageLayoutWidget, { type: 'card' }>>
  | Exclude<SpecPageLayoutWidget, { type: 'text' | 'featuredLinks' | 'card' }>;
export type TextWidget = Extract<PageLayoutWidget, { type: 'text' }>;
export type HighlightsWidget = Extract<
  PageLayoutWidget,
  { type: 'highlights' }
>;
export type FeaturedLinksWidget = Extract<
  PageLayoutWidget,
  { type: 'featuredLinks' }
>;
export type PageCardsWidget = Extract<PageLayoutWidget, { type: 'pageCards' }>;
export type QuickSearchWidget = Extract<
  PageLayoutWidget,
  { type: 'quickSearch' }
>;
export type DocumentCollectionWidget = Extract<
  PageLayoutWidget,
  { type: 'documentCollection' }
>;
export type CardWidget = Extract<PageLayoutWidget, { type: 'card' }>;
/**
 * An icon class, like `icon-[mdi--pets]`, from the old fixed list. Only
 * used when `visual` is missing.
 */
export type PageIcon = Schemas['PageIcon'];

/** A band of one to three columns in a page layout. */
export type PageLayoutSection = Omit<SpecPageLayoutSection, 'columns'> & {
  columns: { widgets: PageLayoutWidget[] }[];
};
/** A page built in the CMS's layout editor: a hero, then sections. */
export type PageLayout = Omit<Schemas['PageLayoutResource'], 'sections'> & {
  sections: PageLayoutSection[];
};
/**
 * A hub page. It has no URL of its own: it shows at the root of each site
 * that picks it as its home page.
 */
export type HubPage = Omit<Schemas['HubPageResource'], 'layout'> & {
  layout: PageLayout;
};

/** A live website, as listed by `listSites()`. */
export type SiteSummary = Schemas['SiteSummaryResource'];
/** A live website with its settings and menus, from `getSite()`. */
export type Site = Omit<Schemas['SiteResource'], 'menus'> & {
  menus: Record<keyof Schemas['SiteResource']['menus'], Menu | null>;
};
/** One of a site's menus (header, footer or utility). */
export type Menu = Omit<Schemas['MenuResource'], 'items'> & {
  items: MenuItem[];
};
/**
 * A menu item. `href` is already resolved for the site, and is null for
 * groups, actions, and links whose page is missing or unpublished.
 */
export type MenuItem = Omit<
  WithOptionalVisual<Schemas['MenuItemResource']>,
  'children'
> & { children: MenuItem[] };
export type MenuItemKind = Schemas['MenuItemKind'];
/** A menu button the website handles itself, like cookie settings. */
export type MenuAction = Schemas['MenuAction'];
/**
 * A Material Design Icons name from the old fixed list. Only used when
 * `visual` is missing.
 */
export type MenuIcon = Schemas['MenuIcon'];
export type MenuItemVariant = Schemas['MenuItemVariant'];
/** A site's look. Each theme is defined in `packages/tw-config`. */
export type SiteTheme = Schemas['SiteTheme'];
export type SearchResult = Schemas['SearchResultResource'];
export type SearchType = Schemas['SearchTypeResource'];
export type PopularSearch = Schemas['PopularSearchResource'];
