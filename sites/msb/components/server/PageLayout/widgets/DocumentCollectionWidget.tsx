import type { DocumentCollectionWidget as DocumentCollectionWidgetData } from '@msb/cms-sdk';
import { DocCollectionView } from '@/components/client/DocCollectionView';
import { safeLinkHref } from '@/components/server/RichContent/safeUrl';
import { headingText } from '../headings';
import { isRecord, parseItems, widgetKey } from './parse';
import type { WidgetProps } from './types';
import { WidgetHeading, widgetHeadingLevels } from './WidgetHeading';

type CollectionDocument =
  DocumentCollectionWidgetData['collection']['documents'][number];

/** Keeps a document that has an id and a safe link to its file. */
function parseDocument(
  raw: Record<string, unknown>,
): CollectionDocument | null {
  const doc = raw as CollectionDocument;
  const url = safeLinkHref(doc.url);
  if (typeof doc.id !== 'string' || !url) return null;

  return {
    ...doc,
    url,
    title: typeof doc.title === 'string' ? doc.title : '',
    filename: typeof doc.filename === 'string' ? doc.filename : '',
  };
}

/** Keeps a document collection widget that has at least one document. */
export function parseDocumentCollectionWidget(
  raw: DocumentCollectionWidgetData,
): DocumentCollectionWidgetData | null {
  const key = widgetKey(raw);
  if (!key || !isRecord(raw.collection)) return null;
  const documents = parseItems(raw.collection.documents, parseDocument);
  if (documents.length === 0) return null;

  return {
    ...raw,
    key,
    heading: headingText(raw.heading),
    collection: {
      ...raw.collection,
      title:
        typeof raw.collection.title === 'string' ? raw.collection.title : '',
      documents,
    },
  };
}

/**
 * A document collection's published documents, in the same sortable,
 * paged box as collections in rich text. When the widget has a heading,
 * the heading names the box, and the collection's own title isn't shown
 * again inside it.
 */
export function DocumentCollectionWidget({
  widget,
  context,
}: WidgetProps<DocumentCollectionWidgetData>) {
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
      <DocCollectionView
        title={widget.heading ? null : widget.collection.title}
        documents={widget.collection.documents}
      />
    </div>
  );
}
