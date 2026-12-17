import { DateTime } from '@/components/client/DateTime';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { CodeLink } from '@/components/static/CodeLink';
import { DocumentLinkView } from '@/components/static/DocumentLink';
import { PageSection } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import type { CurrentElection, RichTextContext } from '../electionIncludes';

export function CandidateFilingInfo(props: {
  election?: CurrentElection | null;
  context?: RichTextContext;
}) {
  const data = props.election;
  const isWithinFilingPeriod = checkIsWithinFilingPeriod();

  function checkIsWithinFilingPeriod() {
    if (!data) return false;

    const deadline = data.candidateFilingDeadline;
    if (!deadline) return false;

    return new Date() <= new Date(deadline);
  }

  if (!isWithinFilingPeriod || !data) {
    return null;
  }

  return (
    <PageSection title="Candidate Filing Information" headerSize="lg">
      <ProseWrapper>
        {hasRichContent(data.candidateContent) ? (
          <RichContent doc={data.candidateContent} {...props.context} />
        ) : (
          <>
            <p>
              The candidate filing period for {data.title} starts on{' '}
              <span className="font-semibold">
                <DateTime
                  date={data.candidateFilingStartDate}
                  formatStr="PPPp"
                />
              </span>{' '}
              and ends on{' '}
              <span className="font-semibold">
                <DateTime
                  date={data.candidateFilingDeadline}
                  formatStr="PPPp"
                />
              </span>
            </p>
            <ul>
              {data.candidateFilingDocuments.map((doc) => (
                <li key={doc.id}>
                  <DocumentLinkView document={doc} />
                </li>
              ))}
            </ul>
            <blockquote className="rounded border-l-green-500 bg-green-100 not-italic">
              <h3 className="mt-0">Candidate Qualifications</h3>
              <ul>
                <li>
                  <span className="font-semibold">Candidates for Assembly</span>{' '}
                  seats shall reside in the Borough and in the Assembly District
                  for which they file for one year immediately prior to the
                  election and meet the requirements of{' '}
                  <CodeLink code="2.12.030">MSB 2.12.030</CodeLink> and{' '}
                  <CodeLink code="25.15.010">25.15.010</CodeLink>
                </li>

                <li>
                  <span className="font-semibold">
                    Candidates for the School Board
                  </span>{' '}
                  seats shall reside in the Borough and within the Assembly
                  District boundaries for which they file
                  <CodeLink code="19.04">MSB 19.04</CodeLink>.
                </li>

                <li>
                  Candidates shall provide proof that they are eligible or shall
                  be eligible by the date of the election, to be recognized as a
                  candidate for any election and meet the requirements of{' '}
                  <CodeLink code="25.15.010">MSB 25.15.010</CodeLink>.
                </li>
              </ul>
            </blockquote>
            <p>
              The Matanuska-Susitna Borough will hold a regular election on{' '}
              <span className="font-semibold">
                <DateTime date={data.electionDate} formatStr="PPPP" />
              </span>
              .
            </p>
            {hasRichContent(data.officesToBeFilledContent) && (
              <>
                <p> The following offices will be filled in this election:</p>
                <RichContent
                  doc={data.officesToBeFilledContent}
                  {...props.context}
                />
              </>
            )}
          </>
        )}
      </ProseWrapper>
    </PageSection>
  );
}
