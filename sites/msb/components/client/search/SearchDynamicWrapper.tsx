'use client';
import dynamic from 'next/dynamic';

const Autocomplete = dynamic(
  () => import('./Autocomplete').then((mod) => mod.Autocomplete),
  {
    ssr: false,
  },
);

export function SearchDynamicWrapper({
  site,
  placeholder,
  autoFocus = true,
}: {
  site: string;
  placeholder?: string | null;
  /**
   * Moves focus to the box when the page loads. Turn it off where the box
   * isn't the page's main task, so keyboard and screen reader users start
   * at the top of the page.
   */
  autoFocus?: boolean;
}) {
  return (
    <Autocomplete
      autoFocus={autoFocus}
      variant="home"
      site={site}
      placeholder={placeholder ?? undefined}
    />
  );
}
