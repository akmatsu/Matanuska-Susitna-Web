import { Card, CardBody, CardHeader, CardTitle } from '@matsugov/ui/Card';
import { PageSection } from './PageSection';
import type { Location } from '@msb/cms-sdk';

export type AddressData = Pick<
  Location,
  'title' | 'lineOne' | 'lineTwo' | 'city' | 'state' | 'zip'
>;

export function PageAddressView(props: { address?: AddressData | null }) {
  const { address } = props;
  if (!address) return null;

  return (
    <PageSection title="Address">
      <div className="flex flex-col">
        <Card>
          <CardHeader>
            <CardTitle as="h4">{address.title}</CardTitle>
          </CardHeader>
          <CardBody>
            <p>{address.lineOne},</p>
            {address.lineTwo && <p>{address.lineTwo}</p>}
            <p>
              {address.city}, {address.state}, {address.zip}
            </p>
          </CardBody>
        </Card>
      </div>
    </PageSection>
  );
}
