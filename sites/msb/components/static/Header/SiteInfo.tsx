import { Banner } from '@matsugov/ui/Banner';
import type { Site } from '@msb/cms-sdk';
import { Alerts } from '../../server/Alerts';

export function SiteInfo({ site }: { site: Pick<Site, 'key'> }) {
  return (
    <>
      <Banner orgName="Matanuska-Susitna Borough" />
      <Alerts site={site.key} />
    </>
  );
}
