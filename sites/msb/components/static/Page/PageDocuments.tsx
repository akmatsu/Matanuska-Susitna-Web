import { DropdownButton } from '@matsugov/ui';
import { DocumentLinkButtonView, type DocumentLinkData } from '../DocumentLink';

export type DocumentListData = DocumentLinkData & { id: string };

export function PageDocumentsView(props: {
  documents?: DocumentListData[] | null;
}) {
  const { documents } = props;
  if (!documents?.length) return null;

  if (documents.length <= 2)
    return (
      <ul className="flex flex-col gap-2">
        {documents.map((doc) => (
          <DocumentLinkButtonView key={doc.id} document={doc} block />
        ))}
      </ul>
    );

  return (
    <DropdownButton
      buttonProps={{
        block: true,
      }}
      label="View Documents"
      items={documents.map((doc) => ({
        label: doc.title || '',
        href: doc.url ?? undefined,
        value: doc.id,
      }))}
    />
  );
}
