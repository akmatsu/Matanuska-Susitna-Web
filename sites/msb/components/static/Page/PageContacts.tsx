import {
  ContactCardView,
  type ContactCardData,
} from '@/components/static/ContactCard';
import { PageSection } from './PageSection';

export type ContactListData = ContactCardData & { id: string };

export function PageContactsView(props: {
  primaryContact?: ContactListData | null;
  contacts?: ContactListData[] | null;
  className?: string;
}) {
  const { primaryContact, contacts } = props;
  if (primaryContact || !!contacts?.length)
    return (
      <PageSection title="Contact" className={props.className}>
        <ul className="mb-4 flex flex-col gap-4">
          {primaryContact && (
            <ContactCardView contact={primaryContact} isPrimary />
          )}
          {contacts &&
            contacts.map((contact) => (
              <ContactCardView key={contact.id} contact={contact} />
            ))}
        </ul>
      </PageSection>
    );
}
