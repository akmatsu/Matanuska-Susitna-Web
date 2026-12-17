import { PageSection } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { EmailLink, PhoneLink } from '@matsugov/ui';
import type { Contact } from '@msb/cms-sdk';

export function ElectionPageContact(props: { contact?: Contact | null }) {
  const contact = props.contact;

  return (
    <PageSection title="Contact Us" headerSize="lg">
      <ProseWrapper>
        <p>If you have any questions, please contact the {contact?.name} at:</p>
        <ul>
          {contact?.email && (
            <li>
              Email: <EmailLink email={contact.email} />
            </li>
          )}
          {contact?.phone && (
            <li>
              Phone: <PhoneLink phoneNumber={contact.phone} />
            </li>
          )}
        </ul>
      </ProseWrapper>
    </PageSection>
  );
}
