import { DocumentCollection } from '@matsugov/ui/DocumentCollection';
import { getDocumentCollection } from '@msb/cms-sdk';

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { id } = await params;
  const { link_style, center_label, hide_title } = await searchParams;

  const doNotCenterLabel = center_label === 'false';
  const hideTitle = hide_title === 'true';

  // Errors are thrown, so Next shows its error page instead of the raw
  // error message.
  const collection = await getDocumentCollection(id, { revalidate: 60 * 5 });

  return (
    <div className="h-screen w-screen">
      {collection ? (
        <DocumentCollection
          centerLabel={!doNotCenterLabel}
          linkStyle={link_style as 'button' | 'link' | undefined}
          collection={collection}
          hideTitle={hideTitle}
        />
      ) : (
        <p>Not Found</p>
      )}
    </div>
  );
}
