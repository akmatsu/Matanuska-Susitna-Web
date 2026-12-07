import type { Highlight } from '@msb/cms-sdk';
import { HomePageHighlightCard } from './HomePageHighlightCard';

/**
 * The home page highlights. The CMS already returns the top 3, sorted by
 * priority, then newest first.
 */
export function HomePageHighlights(props: { highlights?: Highlight[] | null }) {
  if (!props.highlights?.length) return null;

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-16">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
        {props.highlights.map((item) => (
          <HomePageHighlightCard highlight={item} key={item.id} />
        ))}
      </div>
    </section>
  );
}
