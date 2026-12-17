'use client';
import { TextField } from '@matsugov/ui/TextField';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';

/**
 * The search box for election results. It only puts the text in the URL
 * (`?q=`). The page reads it on the server and asks the CMS, because the
 * CMS API can't be called from the browser.
 */
export function ElectionSearch(props: { defaultValue?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(props.defaultValue ?? '');
  const [isPending, startTransition] = useTransition();
  const applied = useRef(props.defaultValue ?? '');

  useEffect(() => {
    const value = search.trim();
    if (value === applied.current) return;

    // Wait until typing pauses, so each key press isn't a request.
    const timeout = setTimeout(() => {
      applied.current = value;
      const query = value ? `?${new URLSearchParams({ q: value })}` : '';
      startTransition(() => {
        router.replace(`${pathname}${query}`, { scroll: false });
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, pathname, router]);

  return (
    <div className="mt-4 w-full">
      <TextField
        id="search-election-results"
        label="Search election results"
        showLabel={false}
        placeholder="Search..."
        className="w-full"
        value={search}
        loading={isPending}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
