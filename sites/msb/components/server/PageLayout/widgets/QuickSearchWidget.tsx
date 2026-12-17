import type { QuickSearchWidget as QuickSearchWidgetData } from '@msb/cms-sdk';
import { headingId, headingText } from '../headings';
import { LayoutSearch } from '../LayoutSearch';
import { text, widgetKey } from './parse';
import type { WidgetProps } from './types';
import { WidgetHeading, widgetHeadingLevels } from './WidgetHeading';

/** Keeps a quick search widget that has a key. */
export function parseQuickSearchWidget(
  raw: QuickSearchWidgetData,
): QuickSearchWidgetData | null {
  const key = widgetKey(raw);
  if (!key) return null;

  return {
    ...raw,
    key,
    heading: headingText(raw.heading),
    placeholder: text(raw.placeholder),
  };
}

/**
 * A search box for the site the page is shown on. The search landmark is
 * named by the widget heading, or "Site search" without one. The CMS
 * allows one search per page (in the hero or here), so the name is unique.
 */
export function QuickSearchWidget({
  widget,
  context,
}: WidgetProps<QuickSearchWidgetData>) {
  const levels = widgetHeadingLevels(widget.heading, context);

  return (
    <div>
      {widget.heading && (
        <WidgetHeading
          widgetKey={widget.key}
          text={widget.heading}
          level={levels.heading}
        />
      )}
      <LayoutSearch
        siteKey={context.siteKey}
        placeholder={widget.placeholder}
        labelledBy={widget.heading ? headingId(widget.key) : undefined}
      />
    </div>
  );
}
