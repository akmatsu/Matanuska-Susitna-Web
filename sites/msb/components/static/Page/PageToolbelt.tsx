import type { FeaturedItem } from '@msb/cms-sdk';
import { ToolbeltHighlight } from './toolbeltHighlight';

/** The toolbelt shows at most this many featured items. */
const MAX_ITEMS = 9;

/** The home page's row of icon links, in the order saved in the CMS. */
export function PageToolbelt(props: { items?: FeaturedItem[] | null }) {
  if (!props.items?.length) return null;

  return (
    <section className="bg-msb-base-lightest flex justify-center px-2 py-4">
      <div className="w-full max-w-7xl">
        <div className="flex h-full w-full flex-row flex-wrap items-stretch justify-center gap-4 lg:gap-8">
          {props.items.slice(0, MAX_ITEMS).map((item) => (
            <ToolbeltHighlight item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
