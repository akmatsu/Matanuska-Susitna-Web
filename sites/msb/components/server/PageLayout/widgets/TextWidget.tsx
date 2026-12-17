import type { TextWidget as TextWidgetData } from '@msb/cms-sdk';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { RichContent } from '@/components/server/RichContent';
import { headingText } from '../headings';
import type { WidgetProps } from './types';
import { WidgetHeading, widgetHeadingLevels } from './WidgetHeading';

/**
 * Keeps a text widget only when it has a key and some rich text. The
 * heading and variant fall back to "no heading" and `plain`.
 */
export function parseTextWidget(raw: TextWidgetData): TextWidgetData | null {
  if (typeof raw.key !== 'string' || !raw.key) return null;
  const blocks = raw.content?.content;
  if (!Array.isArray(blocks) || blocks.length === 0) return null;

  return {
    ...raw,
    heading: headingText(raw.heading),
    variant: raw.variant === 'card' ? 'card' : 'plain',
  };
}

/**
 * Rich text from the CMS. The headings inside move to fit under the
 * widget heading (or the section heading), so the levels never skip.
 */
export function TextWidget({ widget, context }: WidgetProps<TextWidgetData>) {
  const levels = widgetHeadingLevels(widget.heading, context);

  return (
    <div
      className={
        widget.variant === 'card'
          ? 'border-msb-base-lighter rounded-sm border bg-white p-6'
          : undefined
      }
    >
      {widget.heading && (
        <WidgetHeading
          widgetKey={widget.key}
          text={widget.heading}
          level={levels.heading}
        />
      )}
      <ProseWrapper>
        <RichContent
          doc={widget.content}
          references={context.references}
          documentCollections={context.documentCollections}
          headingBase={levels.content}
        />
      </ProseWrapper>
    </div>
  );
}
