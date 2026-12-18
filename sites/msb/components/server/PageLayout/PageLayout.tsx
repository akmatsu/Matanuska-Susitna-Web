import type {
  ContentDocumentCollections,
  ContentReferences,
  PageLayout as PageLayoutData,
  PageLayoutSection,
} from '@msb/cms-sdk';
import clsx from 'clsx';
import {
  headingId,
  headingText,
  nextHeadingLevel,
  PAGE_HEADING_LEVEL,
} from './headings';
import { renderWidget } from './widgets/registry';

type SectionLayout = {
  /** How many columns the layout has. Extra columns aren't shown. */
  columns: number;
  /** The grid on wider screens. Every layout is one column on phones. */
  grid: string;
  /** Extra classes per column, by position. */
  spans: string[];
};

/**
 * The grid for each section layout. Columns stay in DOM order at every
 * width (no CSS `order`), so the reading and keyboard order match what
 * people see. `twoThirdsRight` reads the narrow column first.
 */
const SECTION_LAYOUTS = {
  full: { columns: 1, grid: '', spans: [] },
  half: { columns: 2, grid: 'md:grid-cols-2', spans: [] },
  twoThirdsLeft: {
    columns: 2,
    grid: 'md:grid-cols-3',
    spans: ['md:col-span-2'],
  },
  twoThirdsRight: {
    columns: 2,
    grid: 'md:grid-cols-3',
    spans: ['', 'md:col-span-2'],
  },
  thirds: { columns: 3, grid: 'lg:grid-cols-3', spans: [] },
} satisfies Record<PageLayoutSection['layout'], SectionLayout>;

/** The section's layout. An unknown one is treated as `full`. */
function sectionLayout(layout: unknown): SectionLayout {
  return typeof layout === 'string' && Object.hasOwn(SECTION_LAYOUTS, layout)
    ? SECTION_LAYOUTS[layout as keyof typeof SECTION_LAYOUTS]
    : SECTION_LAYOUTS.full;
}

/**
 * Classes for each section background. The colors are tokens, so a site's
 * theme sets them (see `utils/siteThemeColors.ts`). `accent` and `dark`
 * set their own text color: it is the one the CMS checks contrast for.
 */
const SECTION_BACKGROUNDS = {
  none: undefined,
  muted: 'bg-msb-base-lightest',
  accent: 'bg-section-accent text-section-accent-foreground',
  dark: 'bg-section-dark text-section-dark-foreground',
} satisfies Record<PageLayoutSection['background'], string | undefined>;

/** The section's background. An unknown one is treated as `none`. */
function sectionBackground(
  background: unknown,
): keyof typeof SECTION_BACKGROUNDS {
  return typeof background === 'string' &&
    Object.hasOwn(SECTION_BACKGROUNDS, background)
    ? (background as keyof typeof SECTION_BACKGROUNDS)
    : 'none';
}

type LayoutContext = {
  siteKey: string;
  references: ContentReferences;
  documentCollections: ContentDocumentCollections;
};

/**
 * Renders the sections of a page built in the CMS's layout editor. The
 * page's h1 comes first, from the hero, so section headings are h2.
 */
export function PageLayout(props: {
  layout: PageLayoutData;
  siteKey: string;
  references?: ContentReferences;
  documentCollections?: ContentDocumentCollections;
}) {
  const sections = Array.isArray(props.layout?.sections)
    ? props.layout.sections
    : [];
  const context: LayoutContext = {
    siteKey: props.siteKey,
    references: props.references ?? {},
    documentCollections: props.documentCollections ?? {},
  };

  return (
    <>
      {sections.map((section, index) => {
        const key =
          typeof section?.key === 'string' && section.key
            ? section.key
            : `section-${index}`;
        return (
          <LayoutSection
            key={key}
            sectionKey={key}
            section={section}
            context={context}
          />
        );
      })}
    </>
  );
}

/**
 * One full-width band. With a heading it is a named region
 * (`<section aria-labelledby>`); without one it is a plain `<div>`.
 */
function LayoutSection(props: {
  sectionKey: string;
  section: PageLayoutSection;
  context: LayoutContext;
}) {
  const { section, sectionKey } = props;
  const layout = sectionLayout(section.layout);
  const heading = headingText(section.heading);
  const sectionLevel = nextHeadingLevel(PAGE_HEADING_LEVEL);
  const background = sectionBackground(section.background);
  const widgetContext = {
    ...props.context,
    parentLevel: heading ? sectionLevel : PAGE_HEADING_LEVEL,
    onDark: background === 'dark',
  };

  // An empty column is kept, so a wide column keeps its width.
  const columns = Array.from({ length: layout.columns }, (_, index) => {
    const widgets = section.columns?.[index]?.widgets;
    return (Array.isArray(widgets) ? widgets : [])
      .map((widget) => renderWidget(widget, widgetContext))
      .filter((element) => element !== null);
  });

  // The CMS leaves out sections without widgets. This covers sections
  // whose widgets were all skipped here.
  if (columns.every((widgets) => widgets.length === 0)) return null;

  const id = headingId(sectionKey);
  const Wrapper = heading ? 'section' : 'div';

  return (
    <Wrapper
      aria-labelledby={heading ? id : undefined}
      className={SECTION_BACKGROUNDS[background]}
    >
      <div className="mx-auto max-w-6xl px-4 py-12">
        {heading && (
          <h2 id={id} className="mb-6 text-3xl font-bold">
            {heading}
          </h2>
        )}
        <div className={clsx('grid grid-cols-1 gap-8', layout.grid)}>
          {columns.map((widgets, index) => (
            <div
              key={index}
              className={clsx(
                'flex min-w-0 flex-col gap-8',
                layout.spans[index],
              )}
            >
              {widgets}
            </div>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}
