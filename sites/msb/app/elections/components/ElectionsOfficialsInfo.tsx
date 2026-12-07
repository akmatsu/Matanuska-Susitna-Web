import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { PageSection } from '@/components/static/Page';
import { ExternalLinkButton } from '@/components/static/Page/ExternalActionButtont';
import { PhoneLink } from '@/components/static/PhoneLink';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import type {
  CurrentElection,
  ElectionsPageData,
  RichTextContext,
} from '../electionIncludes';

export function ElectionOfficialsInfo(props: {
  election?: CurrentElection | null;
  page: ElectionsPageData;
  context?: RichTextContext;
}) {
  const { election: data, page } = props;
  const deadline = data?.electionOfficialApplicationDeadline;
  const isAfterDeadline = !!deadline && new Date() > new Date(deadline);

  if (isAfterDeadline) {
    return null;
  }

  return (
    <PageSection title="Elections Officials Wanted" headerSize="lg">
      <ProseWrapper>
        {hasRichContent(data?.electionOfficialContent) ? (
          <RichContent doc={data.electionOfficialContent} {...props.context} />
        ) : (
          <>
            <p className="font-bold">
              Are you interested in serving as an Election Official for the next
              Borough Election?
            </p>

            <p>
              The Borough Clerk&apos;s Office is always looking for dependable
              workers for our elections. If you are interested in applying to
              serve as an election worker for the upcoming election, please
              apply with the Borough Clerk&apos;s Office. You may fill out the
              application online or print from the link below.
            </p>
            <p>
              Applications are also available by contacting the{' '}
              {page.boroughElectionContact?.name} at{' '}
              <PhoneLink phoneNumber={page.boroughElectionContact?.phone} />. In
              order to serve, you must be a registered voter of the Borough.
              Training and compensation are provided.
            </p>
            <ExternalLinkButton
              link={page.electionOfficialApplicationUrl}
              color="primary"
              className="not-prose"
            />
          </>
        )}
      </ProseWrapper>
    </PageSection>
  );
}
