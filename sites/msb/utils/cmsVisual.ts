import type { CardVisual, IconVisual, MenuItem } from '@msb/cms-sdk';
import { safeImageSrc } from '@/components/server/RichContent/safeUrl';
import { cmsImageUrl } from './cmsImageUrl';
import { menuIconClass } from './menuIcons';

/**
 * An icon the page can draw: shapes from the CMS, or an icon class like
 * `icon-[mdi--home]` that Tailwind built.
 */
export type DrawableIcon =
  IconVisual | { type: 'iconClass'; className: string };

/** A logo with an address that is safe to load. */
export type DrawableLogo = { type: 'logo'; url: string };

export type DrawableVisual = DrawableIcon | DrawableLogo;

/**
 * Decides what to draw for a CMS record's `visual`. Every place that shows
 * a CMS icon uses this (or `resolveIcon`), so the rule lives only here:
 *
 * - `undefined`: the CMS is older than `visual`, or the response was cached
 *   before it. Use `fallbackClass`, the old `icon`'s class name.
 * - `null`: there is no icon to show. The fallback isn't used.
 * - an icon with nothing to draw, a logo with an unsafe address, or a type
 *   this build doesn't know: show nothing.
 *
 * Server only, because a logo's address is made from `CMS_API_URL`.
 */
export function resolveVisual(
  visual: CardVisual | null | undefined,
  fallbackClass?: string | null,
): DrawableVisual | null {
  if (visual === undefined) {
    return fallbackClass
      ? { type: 'iconClass', className: fallbackClass }
      : null;
  }

  switch (visual?.type) {
    case 'icon':
      return visual.viewBox && iconShapes(visual.nodes).length ? visual : null;
    case 'logo': {
      const url = cmsImageUrl(safeImageSrc(visual.url));
      return url ? { type: 'logo', url: url.split('?')[0] } : null;
    }
    default:
      return null;
  }
}

/** Like `resolveVisual`, for places that have no room for a logo. */
export function resolveIcon(
  visual: CardVisual | null | undefined,
  fallbackClass?: string | null,
): DrawableIcon | null {
  const resolved = resolveVisual(visual, fallbackClass);
  return resolved?.type === 'logo' ? null : resolved;
}

/** The icon a menu item shows, or null when it has none. */
export function menuItemIcon(item: MenuItem): DrawableIcon | null {
  return resolveIcon(item.visual, menuIconClass(item.icon));
}

const SHAPE_TAGS = new Set([
  'path',
  'circle',
  'rect',
  'line',
  'polyline',
  'polygon',
  'ellipse',
]);

const SHAPE_ATTRIBUTES = new Set([
  // Geometry
  'd',
  'r',
  'cx',
  'cy',
  'rx',
  'ry',
  'x',
  'y',
  'width',
  'height',
  'x1',
  'y1',
  'x2',
  'y2',
  'points',
  // Styling
  'fill',
  'fill-rule',
  'fill-opacity',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-opacity',
  'opacity',
  'transform',
]);

/** `stroke-width` to `strokeWidth`, the name React uses. */
function reactName(attribute: string) {
  return attribute.replace(/-([a-z])/g, (_, letter: string) =>
    letter.toUpperCase(),
  );
}

export type IconShape = { tag: string; props: Record<string, string> };

/**
 * The shapes of an icon that are safe to draw, in order, with their
 * attributes named as in React. Tags and attributes that aren't on the
 * lists above are left out, so nothing else from the CMS (a script, an
 * event handler) can reach the page.
 */
export function iconShapes(nodes: IconVisual['nodes']): IconShape[] {
  // Typed, but at runtime a newer CMS could send anything.
  if (!Array.isArray(nodes)) return [];

  return nodes.flatMap((node) => {
    if (!Array.isArray(node) || !SHAPE_TAGS.has(node[0])) return [];
    const props = Object.entries(node[1] ?? {})
      .filter(
        ([name, value]) =>
          SHAPE_ATTRIBUTES.has(name) && typeof value === 'string',
      )
      .map(([name, value]) => [reactName(name), value]);
    return [{ tag: node[0], props: Object.fromEntries(props) }];
  });
}
