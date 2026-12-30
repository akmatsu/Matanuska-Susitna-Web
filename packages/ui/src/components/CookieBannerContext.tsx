'use client';
import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from 'react';

type CookieConsent = 'accepted' | 'declined' | null;

const STORAGE_KEY = 'cookie-consent';

function subscribeToConsent(onChange: () => void) {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}

function storedConsent() {
  return localStorage.getItem(STORAGE_KEY) as CookieConsent;
}

function storeConsent(consent: 'accepted' | 'declined') {
  localStorage.setItem(STORAGE_KEY, consent);
  // The browser only sends this event to other tabs, so send it here too.
  window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }));
}

const acceptCookies = () => storeConsent('accepted');
const declineCookies = () => storeConsent('declined');

const CookieBannerContext = createContext<{
  /** Null until the visitor opens or closes the banner. */
  isOpen: boolean | null;
  showCookieBanner: () => void;
  hideCookieBanner: () => void;
}>({
  isOpen: false,
  showCookieBanner: () => {},
  hideCookieBanner: () => {},
});

export function CookieBannerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  return (
    <CookieBannerContext.Provider
      value={{
        isOpen,
        showCookieBanner: () => setIsOpen(true),
        hideCookieBanner: () => setIsOpen(false),
      }}
    >
      {children}
    </CookieBannerContext.Provider>
  );
}

/**
 * The visitor's cookie choice, and whether the cookie banner should show.
 * Until they open or close the banner, it shows when they haven't chosen.
 *
 * The server can't read the choice, so it is undefined there and while
 * React hydrates. That way both render the same HTML. Keep this read in the
 * hook, not in the provider: a component inside `<Suspense>` hydrates after
 * the provider, and would get the real choice too early.
 */
export function useCookieBanner() {
  const { isOpen, showCookieBanner, hideCookieBanner } =
    useContext(CookieBannerContext);
  const stored = useSyncExternalStore(
    subscribeToConsent,
    storedConsent,
    () => undefined,
  );
  const consent = stored || null;

  return {
    shouldShowCookieBanner:
      isOpen ?? (stored !== undefined && consent === null),
    consent,
    showCookieBanner,
    hideCookieBanner,
    acceptCookies,
    declineCookies,
  };
}
