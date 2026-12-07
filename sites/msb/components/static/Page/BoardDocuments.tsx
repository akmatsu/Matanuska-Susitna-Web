import type { ExternalLink } from '@msb/cms-sdk';
import { DocumentLinkView } from '../DocumentLink';
import { Link } from '../Link';
import type { DocumentListData } from './PageDocuments';

export function BoardDocuments(props: {
  documents?: DocumentListData[] | null;
  parliTrainingLink?: Pick<ExternalLink, 'label' | 'title' | 'url'> | null;
}) {
  const { documents, parliTrainingLink } = props;

  return (
    <ul className="list-inside list-disc">
      {parliTrainingLink?.url && (
        <li>
          <Link
            href={parliTrainingLink.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {(parliTrainingLink.label || parliTrainingLink.title)?.replace(
              /^\d+\s?-?.?\s/g,
              '',
            )}
          </Link>
        </li>
      )}
      {documents?.map((doc) => (
        <li key={doc.id} className="list-inside list-disc">
          <DocumentLinkView document={doc} />
        </li>
      ))}
    </ul>
  );
}
