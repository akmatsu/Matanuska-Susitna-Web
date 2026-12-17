import type { Location, Site } from '@msb/cms-sdk';
import { PhoneLink } from '../PhoneLink';
import { SiteFooterLink } from './SiteFooterLink';

/** One line, like "350 E. Dahlia Ave., Palmer, AK 99645". */
function addressText(address: Location) {
  const street = [address.lineOne, address.lineTwo].filter(Boolean).join(', ');
  return `${street}, ${address.city}, ${address.state} ${address.zip}`;
}

/** A Google Maps search for the address (Google's documented URL format). */
function mapsUrl(text: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text)}`;
}

/**
 * The footer's bottom bar: the site's address, phone, and hours from the
 * CMS, then the copyright line. Each detail is left out when the CMS has
 * none. The copyright line always shows: the borough owns every site.
 */
export function FooterDetails({ footer }: { footer: Site['footer'] }) {
  const { address, hours } = footer;
  const phone = footer.contact?.phone;
  const text = address ? addressText(address) : null;

  return (
    <div className="bg-surface-primary flex flex-col items-center justify-center px-4 py-5 text-sm text-white">
      {address && text && (
        <p className="text-center">
          {address.title && `${address.title}: `}
          <SiteFooterLink href={mapsUrl(text)}>{text}</SiteFooterLink>
        </p>
      )}
      {(phone || hours) && (
        <p className="text-center">
          {phone && (
            <PhoneLink
              phoneNumber={phone}
              className="text-secondary hover:text-secondary-dark"
            />
          )}
          {phone && hours && <span aria-hidden="true"> | </span>}
          {hours && `Hours: ${hours}`}
        </p>
      )}
      <p className="mt-4 text-center">
        &copy; {new Date().getFullYear()} Matanuska-Susitna Borough
      </p>
    </div>
  );
}
