import { MarkdownRenderer } from '@/components/server/MarkdownRenderer';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import type { LandingPageResult } from '@/utils/landingPages';

/**
 * A landing page's text. `content` is null until the page is saved once
 * with the CMS's rich text editor, so the markdown `body` is the fallback,
 * then the description.
 */
export function LandingPageBody({ result }: { result: LandingPageResult }) {
  const { data: page, references, documentCollections } = result;

  if (hasRichContent(page.content)) {
    return (
      <RichContent
        doc={page.content}
        references={references}
        documentCollections={documentCollections}
      />
    );
  }

  if (page.body) return <MarkdownRenderer>{page.body}</MarkdownRenderer>;

  return <p>{page.description}</p>;
}
