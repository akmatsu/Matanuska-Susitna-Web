import { ReactNode } from 'react';
import { Button } from '../Button';
import clsx from 'clsx';
import Link from 'next/link';

/** A document in a collection, shaped like the CMS REST API's document. */
export type DocumentCollectionDocument = {
  id: string;
  title: string;
  url: string | null;
  filename: string | null;
  /** In bytes. Shown next to the file type when it's known. */
  filesize?: number | null;
};

export type DocumentCollectionData = {
  title: string;
  documents: DocumentCollectionDocument[];
};

export function DocumentCollection({
  collection,
  linkStyle = 'button',
  hideTitle = false,
  centerLabel = true,
}: {
  collection: DocumentCollectionData;
  linkStyle?: 'button' | 'link';
  hideTitle?: boolean;
  label?: string;
  centerLabel?: boolean;
}) {
  return (
    <div className="w-full">
      {!hideTitle && <h4 className="text-xl">{collection.title}</h4>}
      <ul className="not-prose w-full">
        {collection.documents.map((document) => (
          <Document
            doc={document}
            linkStyle={linkStyle}
            centerLabel={centerLabel}
            key={document.id}
          />
        ))}
      </ul>
    </div>
  );
}

function Document({
  doc,
  linkStyle,
  centerLabel,
}: {
  doc: DocumentCollectionDocument;
  linkStyle: 'button' | 'link';
  centerLabel: boolean;
}) {
  const fileType = doc.filename?.split('.').pop()?.toUpperCase();

  const isInternal =
    doc.url?.includes('matsu.gov') ||
    doc.url?.includes('matsugov.us') ||
    doc.url?.includes('msb-cms-documents.s3.us-west-2.amazonaws.com');

  const className = clsx('flex items-center gap-1', {
    'justify-between': !centerLabel,
  });

  return (
    <li className="my-2">
      <Btn
        linkStyle={linkStyle}
        fileType={fileType}
        isInternal={isInternal}
        doc={doc}
        className={className}
      >
        <span>
          <span>
            {doc.title} {''}
          </span>
          <span className="text-xs">
            ({fileType}
            {doc.filesize ? ` | ${formatFileSize(doc.filesize)}` : ''})
          </span>
        </span>

        <span
          className={clsx('flex-none', {
            'icon-[mdi--download]': fileType !== 'PDF',
            'icon-[mdi--external-link]': fileType === 'PDF' && !isInternal,
            'icon-[mdi--eye]': fileType === 'PDF' && isInternal,
          })}
        />
      </Btn>
    </li>
  );
}

const Ln = ({
  doc,
  fileType,
  isInternal,
  ...props
}: {
  children?: ReactNode;
  doc: DocumentCollectionDocument;
  fileType?: string;
  isInternal?: boolean;
}) => {
  const target = isInternal ? '_parent' : '_blank';
  const download = fileType === 'PDF' ? undefined : (doc.filename ?? undefined);

  return (
    <Link
      href={doc.url || '#'}
      target={target}
      download={download}
      {...props}
    />
  );
};

const Btn = (p: {
  children?: ReactNode;
  linkStyle: 'button' | 'link';
  fileType?: string;
  isInternal?: boolean;
  doc: DocumentCollectionDocument;
  className?: string;
}) => {
  if (p.linkStyle === 'link')
    return (
      <Ln doc={p.doc} fileType={p.fileType} isInternal={p.isInternal}>
        {p.children}
      </Ln>
    );
  else
    return (
      <Button asChild block className={p.className} color="primary">
        <Ln doc={p.doc} fileType={p.fileType} isInternal={p.isInternal}>
          {p.children}
        </Ln>
      </Button>
    );
};

function formatFileSize(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${Math.round(size * 10) / 10} ${units[unitIndex]}`;
}
