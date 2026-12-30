import { Hero } from '@matsugov/ui';
import type { PageLayout } from '@msb/cms-sdk';
import clsx from 'clsx';
import { safeLinkHref } from '@/components/server/RichContent/safeUrl';
import { CmsVisual } from '@/components/static/CmsVisual';
import { LinkButton } from '@/components/static/LinkButton/LinkButton';
import { resolveIcon, type DrawableIcon } from '@/utils/cmsVisual';
import { headingText } from './headings';
import { LayoutSearch } from './LayoutSearch';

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

/** The most buttons a hero shows. The CMS allows the same. */
const MAX_HERO_BUTTONS = 2;

type HeroButton = {
  label: string;
  href: string;
  primary: boolean;
  icon: DrawableIcon | null;
};

/**
 * The hero's buttons the page can show: ones with a label and a safe
 * `href`. The CMS already leaves out unpublished targets (`href` is null),
 * and older responses have no `buttons` at all.
 */
function heroButtons(hero: PageLayout['hero'] | undefined): HeroButton[] {
  const raw: unknown = hero?.buttons;
  if (!Array.isArray(raw)) return [];

  return raw
    .flatMap((item: Partial<PageLayout['hero']['buttons'][number]>) => {
      const label = headingText(item?.label);
      const href = safeLinkHref(item?.href);
      return label && href
        ? [
            {
              label,
              href,
              primary: item.variant === 'primary',
              icon: resolveIcon(item.visual),
            },
          ]
        : [];
    })
    .slice(0, MAX_HERO_BUTTONS);
}

/**
 * The hero's call-to-action buttons. `primary` uses the site's accent
 * (secondary) color so it stands out, and `secondary` the site's primary
 * color. Both are checked for contrast against their text in the CMS.
 */
function HeroButtons({ buttons }: { buttons: HeroButton[] }) {
  if (buttons.length === 0) return null;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
      {buttons.map((button) => (
        <LinkButton
          key={`${button.label}-${button.href}`}
          href={button.href}
          color={button.primary ? 'secondary' : 'primary'}
          size="lg"
          blockOnMobile
        >
          <CmsVisual visual={button.icon} className="mr-2 size-5 shrink-0" />
          {button.label}
        </LinkButton>
      ))}
    </div>
  );
}

/**
 * The top of a page built in the layout editor. The visible h1 is the
 * hero's own title when the editor set one, otherwise the page title. The image is decoration (the h1 says what the page is),
 * so it has empty alt text.
 */
export function PageLayoutHero(props: {
  title: string;
  heroImage?: string | null;
  hero: PageLayout['hero'];
  siteKey: string;
}) {
  const variant = heroVariant(props.hero?.variant);
  const title = headingText(props.hero?.title) ?? props.title;
  const description = headingText(props.hero?.description);
  const buttons = heroButtons(props.hero);
  const search = props.hero?.showSearch ? (
    <LayoutSearch
      siteKey={props.siteKey}
      placeholder={props.hero.searchPlaceholder}
      className="w-full max-w-125"
    />
  ) : null;

  if (variant === 'none') {
    return (
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-12">
        <h1 className="text-4xl font-bold">{title}</h1>
        {description && <p className="text-lg">{description}</p>}
        {search}
        <HeroButtons buttons={buttons} />
      </div>
    );
  }

  // A dark panel keeps the white text readable over any image. It sits at
  // the start of the same content column the sections use (`max-w-6xl`
  // with `px-4`), so its left edge lines up with the page below it.
  const panel = (
    <div className="mx-auto w-full max-w-6xl px-4">
      <div className="bg-surface-primary/85 flex w-full max-w-xl flex-col gap-4 rounded-sm px-6 py-5 text-left text-white backdrop-blur-sm">
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        {description && <p className="text-lg md:text-xl">{description}</p>}
        {search}
        <HeroButtons buttons={buttons} />
      </div>
    </div>
  );
  const bandClass = clsx('flex items-center py-8', BAND_HEIGHTS[variant]);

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
