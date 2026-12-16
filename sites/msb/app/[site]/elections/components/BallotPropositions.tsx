import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { DocumentLinkButtonView } from '@/components/static/DocumentLink';
import { PageSection } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { PhoneLink } from '@matsugov/ui';
import type { Contact, Proposition } from '@msb/cms-sdk';

export function BallotPropositions(props: {
  propositions?: Proposition[] | null;
  contact?: Contact | null;
}) {
  const { propositions, contact } = props;
  if (!propositions?.length) return null;

  return (
    <PageSection title="Ballot Propositions" headerSize="lg">
      <ProseWrapper>
        <blockquote className="border-l-4 border-green-500 bg-green-100 not-italic">
          The Legislation placing propositions on the ballot is available to
          download below. Alternatively you can call the {contact?.name} at{' '}
          <PhoneLink phoneNumber={contact?.phone || ''} /> for more information.
          A copy of the ordinances and resolution will be available at all
          voting locations.
        </blockquote>
        {propositions.map((prop) => (
          <section key={prop.id}>
            <h3>{prop.title}</h3>
            <div className="flex grid-cols-5 flex-col-reverse md:grid md:gap-6">
              <div className="col-span-5 md:col-span-3">
                {/* The CMS sends no references for propositions, so links
                    to other CMS records in this text show as broken. */}
                {hasRichContent(prop.descriptionContent) ? (
                  <RichContent doc={prop.descriptionContent} />
                ) : (
                  <p>{prop.description}</p>
                )}
              </div>
              <div className="md:col-span-2 md:block">
                <DocumentLinkButtonView
                  document={prop.document}
                  className="not-prose md:w-full"
                  color="primary"
                />
              </div>
            </div>
          </section>
        ))}
      </ProseWrapper>
    </PageSection>
  );
}
