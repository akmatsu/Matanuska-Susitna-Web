import { DocumentLinkButtonView } from '@/components/static/DocumentLink';
import { PageSection } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import type { CmsDocument } from '@msb/cms-sdk';

export function InitiativeAndReferendumProcess(props: {
  document?: CmsDocument | null;
}) {
  if (!props.document) return null;

  return (
    <PageSection title="Initiative/Referendum Process" headerSize="lg">
      <ProseWrapper>
        <div className="flex grid-cols-5 flex-col-reverse md:grid md:gap-6">
          <div className="col-span-5 md:col-span-3">
            <p>
              Are you interested in understanding how the initiative &
              referendum process works? See our fact sheet for more information.
            </p>
          </div>
          <div className="md:col-span-2 md:block">
            <DocumentLinkButtonView
              document={props.document}
              className="not-prose md:w-full"
              color="primary"
            />
          </div>
        </div>
      </ProseWrapper>
    </PageSection>
  );
}
