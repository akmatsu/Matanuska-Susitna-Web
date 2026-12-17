import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { Link } from '@/components/static/Link';
import { LinkButton } from '@/components/static/LinkButton';
import { PageSection } from '@/components/static/Page';
import { InternalLinkButton } from '@/components/static/Page/PageActions';
import { PhoneLink } from '@/components/static/PhoneLink';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import type { ElectionsPageData, RichTextContext } from '../electionIncludes';

export function ElectionPollingPlaces(props: {
  page: ElectionsPageData;
  context: RichTextContext;
}) {
  const { page } = props;

  return (
    <PageSection title="Polling Places & Precincts" headerSize="lg">
      <ProseWrapper>
        {hasRichContent(page.pollingPlaceContent) ? (
          <RichContent doc={page.pollingPlaceContent} {...props.context} />
        ) : (
          <p>
            The precincts and polling places for the Matanuska-Susitna Borough
            are on the Polling Places & Precincts Page. If you don&apos;t know
            your assigned polling place, you may find it online by using the{' '}
            <Link href="https://www.elections.alaska.gov/election-polls/">
              Alaska State Division of Elections Online Polling Place Locator
            </Link>
            , or contact the Alaska State Division of Elections at{' '}
            <PhoneLink phoneNumber={page.stateElectionContact?.phone} /> (toll
            free), or the Borough Clerk&apos;s Office at{' '}
            <PhoneLink phoneNumber={page.boroughElectionContact?.phone} />.
          </p>
        )}
        {page.pollingPlacesLink ? (
          <InternalLinkButton
            link={page.pollingPlacesLink}
            className="not-prose"
            target="_blank"
            color="primary"
          />
        ) : (
          <LinkButton
            href="https://matsugov.us/maps/polling-places-and-precincts"
            className="not-prose"
            color="primary"
          >
            View Polling Places & Precincts
          </LinkButton>
        )}
      </ProseWrapper>
    </PageSection>
  );
}
