import { DocumentLinkButtonView } from '@/components/static/DocumentLink';
import { LinkButton } from '@/components/static/LinkButton';
import { ExternalLinkButton } from '@/components/static/Page/ExternalActionButtont';
import { PageSection } from '@/components/static/Page/PageSection';
import { DropdownButton } from '@matsugov/ui';
import type { ExternalLink } from '@msb/cms-sdk';
import { Fragment } from 'react';
import type { CurrentElection } from '../electionIncludes';

export function ElectionPageQuickLinks(props: {
  election?: CurrentElection | null;
  electionOfficialApplicationUrl?: ExternalLink | null;
}) {
  const data = props.election;
  if (!data) return null;

  return (
    <PageSection title="Quick Links">
      <div className="flex flex-col gap-2">
        <DocumentLinkButtonView
          document={data.result?.document}
          color="primary"
          block
        />
        {data.documents.map((doc) => (
          <Fragment key={doc.id}>
            <DocumentLinkButtonView document={doc} color="primary" block />

            {/* The ballots and brochure are listed right after the notice. */}
            {doc.title === 'Notice of Election' && (
              <>
                {data.electionBallots.length > 0 && (
                  <DropdownButton
                    label="Sample Election Ballots"
                    items={data.electionBallots.map((item) => ({
                      label: item.title,
                      value: item.id,
                      href: item.url ?? undefined,
                    }))}
                    buttonProps={{ color: 'primary', block: true }}
                  />
                )}
                <DocumentLinkButtonView
                  document={data.electionBrochure}
                  color="primary"
                  block
                />
              </>
            )}
          </Fragment>
        ))}

        <DocumentLinkButtonView
          document={data.candidates}
          color="primary"
          block
        />
        {data.propositions.length > 0 && (
          <LinkButton href="#ballot-propositions" color="primary" block>
            Propositions
          </LinkButton>
        )}

        <ExternalLinkButton
          link={props.electionOfficialApplicationUrl}
          color="primary"
          block
        />
        <DocumentLinkButtonView
          document={data.absenteeVotingApplication}
          color="primary"
          block
        />

        <LinkButton
          href="#early-absentee-voting-information"
          color="primary"
          block
        >
          Early and Absentee Voting Information
        </LinkButton>
      </div>
    </PageSection>
  );
}
