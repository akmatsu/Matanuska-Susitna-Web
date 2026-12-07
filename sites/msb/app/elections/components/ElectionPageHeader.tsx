import { RichContent } from '@/components/server/RichContent';
import { PageSection } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import type { ElectionsPageData, RichTextContext } from '../electionIncludes';

export function ElectionPageHeader(props: {
  page: ElectionsPageData;
  context: RichTextContext;
}) {
  const { page } = props;

  return (
    <PageSection>
      <ProseWrapper>
        <h1>{page.title}</h1>
        <p className="mb-0 italic">
          Ensuring fair, transparent, and accessible elections for all Borough
          residents
        </p>

        <RichContent doc={page.howElectionsWorkContent} {...props.context} />
      </ProseWrapper>
    </PageSection>
  );
}
