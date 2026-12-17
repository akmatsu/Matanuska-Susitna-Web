import { Hero } from '@matsugov/ui';
import type { PageLayout } from '@msb/cms-sdk';
import clsx from 'clsx';
import { SearchDynamicWrapper } from '@/components/client/search/SearchDynamicWrapper';

type HeroVariant = PageLayout['hero']['variant'];

/**
 * Band heights, about the same as `Hero`'s for `large` and half of that
 * for `compact`. They are minimums, so the band grows when the text is
 * zoomed or wraps instead of overflowing.
 */
const BAND_HEIGHTS: Record<Exclude<HeroVariant, 'none'>, string> = {
  large:
    'h-auto min-h-37.5 md:h-auto md:min-h-50 lg:h-auto lg:min-h-62.5 xl:h-auto xl:min-h-75',
  compact:
    'h-auto min-h-20 md:h-auto md:min-h-25 lg:h-auto lg:min-h-31 xl:h-auto xl:min-h-37.5',
};

/** The hero variant. An unknown one shows no image, only the title. */
function heroVariant(variant: unknown): HeroVariant {
  return variant === 'large' || variant === 'compact' ? variant : 'none';
}

/**
 * The top of a page built in the layout editor. The page title is always
 * the visible h1. The image is decoration (the h1 says what the page is),
 * so it has empty alt text.
 */
export function PageLayoutHero(props: {
  title: string;
  heroImage?: string | null;
  hero: PageLayout['hero'];
  siteKey: string;
}) {
  const variant = heroVariant(props.hero?.variant);
  const search = props.hero?.showSearch ? (
    <HeroSearch
      siteKey={props.siteKey}
      placeholder={props.hero.searchPlaceholder}
    />
  ) : null;

  if (variant === 'none') {
    return (
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-12">
        <h1 className="text-4xl font-bold">{props.title}</h1>
        {search}
      </div>
    );
  }

  // A dark panel keeps the white text readable over any image.
  const panel = (
    <div className="bg-surface-primary/90 flex w-full max-w-3xl flex-col gap-4 rounded-sm px-6 py-5 text-white">
      <h1 className="text-3xl font-bold md:text-4xl">{props.title}</h1>
      {search}
    </div>
  );
  const bandClass = clsx(
    'flex items-center justify-center px-4 py-8',
    BAND_HEIGHTS[variant],
  );

  // Without an image, show a solid band rather than `Hero`'s default
  // photo, which no editor chose.
  if (!props.heroImage) {
    return <div className={clsx('bg-surface-primary', bandClass)}>{panel}</div>;
  }

  return (
    <Hero image={props.heroImage} alt="" className={bandClass}>
      {panel}
    </Hero>
  );
}

/**
 * The search box, in a named search landmark. It doesn't take focus on
 * load: that would skip the header for keyboard and screen reader users.
 */
function HeroSearch(props: { siteKey: string; placeholder?: string | null }) {
  return (
    <search aria-label="Site search" className="w-full max-w-125">
      <SearchDynamicWrapper
        site={props.siteKey}
        placeholder={props.placeholder}
        autoFocus={false}
      />
    </search>
  );
}
