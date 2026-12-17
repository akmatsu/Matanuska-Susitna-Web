'use client';
import { Button } from '@matsugov/ui/Button';
import { Combobox } from '@matsugov/ui/Combobox';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { plural } from 'pluralize';
import v from 'voca';

type PageSuggestion = {
  id: string;
  title: string;
  type: string;
  description: string;
  url?: string;
};

type InstantSearchResult = {
  id: string;
  title: string;
  description?: string;
  type?: string;
  url?: string;
  slug?: string;
};

type AutocompleteProps = {
  defaultQuery?: string;
  defaultType?: string;
  autoFocus?: boolean;
  availableTypes?: string[];
  variant?: 'default' | 'home';
  /** The site to search. Without it, the search uses the site for the host. */
  site?: string;
  /** Hint text in the empty box. Each variant has a default. */
  placeholder?: string;
};

export function Autocomplete({
  defaultQuery = '',
  defaultType = '',
  autoFocus = false,
  availableTypes = [],
  variant = 'default',
  site,
  placeholder,
}: AutocompleteProps) {
  const isHomeVariant = variant === 'home';

  const [query, setQuery] = useState(defaultQuery);
  const [typedQuery, setTypedQuery] = useState(defaultQuery);
  const [selectedType, setSelectedType] = useState(defaultType);
  const [instantResults, setInstantResults] = useState<InstantSearchResult[]>(
    [],
  );
  const [error, setError] = useState('');
  const submittedQueryRef = useRef<string | null>(null);
  const selectedResultRef = useRef<PageSuggestion | null>(null);

  const router = useRouter();

  // Fetch matching page suggestions as the user types
  useEffect(() => {
    const trimmedQuery = typedQuery.trim();
    if (!trimmedQuery) return;

    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ q: trimmedQuery });
        if (site) params.set('site', site);
        const response = await fetch(`/api/search/instant?${params}`);
        if (response.ok) {
          const data = await response.json();
          setInstantResults(
            data.results.map((result: InstantSearchResult) => {
              let url = result.url;
              if (!url && result.slug && result.type) {
                const typeSlug = v.slugify(result.type).toLowerCase();
                // OrgUnits, departments, and divisions all go to /departments
                if (
                  typeSlug.includes('org-unit') ||
                  typeSlug.includes('orgunit') ||
                  typeSlug.includes('department') ||
                  typeSlug.includes('division')
                ) {
                  url = `/departments/${result.slug}`;
                } else {
                  const formattedType = plural(typeSlug);
                  url =
                    formattedType === 'topics'
                      ? `/${result.slug}`
                      : `/${formattedType}/${result.slug}`;
                }
              } else if (!url) {
                url = `/search?query=${trimmedQuery}`;
              }
              return {
                ...result,
                url,
              };
            }),
          );
        }
      } catch (error) {
        console.error('Failed to fetch instant search results:', error);
      }
    }, 300); // Debounce by 300ms

    return () => clearTimeout(timer);
  }, [typedQuery, site]);

  const submitSearch = useCallback(
    (searchQuery: string, searchType: string) => {
      const trimmedQuery = searchQuery.trim();
      const trimmedType = searchType.trim();

      // Allow submission if query is present OR type is selected
      if (!trimmedQuery && !trimmedType) {
        if (isHomeVariant) {
          router.push('/search');
        }
        return;
      }

      const params = new URLSearchParams();
      if (trimmedQuery) {
        params.set('query', trimmedQuery);
      }
      if (trimmedType) {
        params.set('type', trimmedType);
      }

      router.push(`/search?${params.toString()}`);
    },
    [isHomeVariant, router],
  );

  const suggestions = useMemo(() => {
    // Don't show suggestions until user starts typing
    const trimmedQuery = typedQuery.trim();
    if (!trimmedQuery) {
      return [];
    }

    return instantResults.map((result) => ({
      id: result.id,
      title: result.title,
      type: result.type || 'Page',
      description: result.description || 'Click to view',
      url: result.url,
    }));
  }, [instantResults, typedQuery]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submittedQuery = query.trim();
    const trimmedType = selectedType.trim();

    // If a suggested page is selected, navigate to it directly
    if (selectedResultRef.current?.url) {
      router.push(selectedResultRef.current.url);
      return;
    }

    if (!submittedQuery && !trimmedType) {
      if (!isHomeVariant) {
        setError('Please enter a search query or select a type to continue.');
      }
      return;
    }

    setError('');
    submittedQueryRef.current = submittedQuery;
    setQuery(submittedQuery);
    setTypedQuery(submittedQuery);
    submitSearch(submittedQuery, selectedType);
  }

  function onChange(value?: PageSuggestion | null) {
    if (!value?.title) {
      selectedResultRef.current = null;
      return;
    }

    setError('');
    submittedQueryRef.current = value.title;
    setTypedQuery(value.title);
    setQuery(value.title);
    selectedResultRef.current = value;

    // Navigate directly to the suggested page if we have one, otherwise
    // fall back to a query search
    if (value.url) {
      router.push(value.url);
    } else {
      submitSearch(value.title, selectedType);
    }
  }

  function onActiveItemChange(value?: PageSuggestion | null) {
    if (!value?.title) {
      selectedResultRef.current = null;
      if (submittedQueryRef.current !== null) {
        setQuery(submittedQueryRef.current);
        setTypedQuery(submittedQueryRef.current);
        return;
      }

      setQuery(typedQuery);
      return;
    }

    selectedResultRef.current = value;
    setQuery(value.title);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div
        className={
          isHomeVariant
            ? 'flex items-stretch overflow-hidden rounded-xs border border-white/70 bg-white shadow-lg backdrop-blur'
            : 'grid gap-3 md:grid-cols-[minmax(0,1fr)_220px_auto] md:items-end'
        }
      >
        <div className={isHomeVariant ? 'min-w-0 flex-1' : ''}>
          <Combobox<PageSuggestion>
            label="Search website"
            displayValueKey="title"
            displayTypeKey="type"
            idKey="id"
            descriptionKey="description"
            items={suggestions}
            onChangeQuery={(e) => {
              setError('');
              submittedQueryRef.current = null;
              selectedResultRef.current = null;
              setQuery(e.target.value);
              setTypedQuery(e.target.value);
            }}
            onChange={onChange}
            onActiveItemChange={onActiveItemChange}
            placeholder={
              placeholder ||
              (isHomeVariant
                ? 'Search services, pages, and departments'
                : 'Search website')
            }
            autoFocus={autoFocus}
            value={query ? ({ title: query } as PageSuggestion) : null}
            queryOptionValue={typedQuery}
            inputClassName={
              isHomeVariant
                ? 'h-12 rounded-none border-none bg-transparent px-4 text-base shadow-none focus:ring-0'
                : undefined
            }
          />
        </div>

        {!isHomeVariant && (
          <div>
            <label htmlFor="search-type" className="mb-1 block font-semibold">
              Type
            </label>
            <select
              id="search-type"
              value={selectedType}
              onChange={(e) => {
                setError('');
                setSelectedType(e.target.value);
              }}
              className="focus-ring border-msb-base-lighter h-10 w-full cursor-pointer rounded border bg-white px-2 shadow-md"
            >
              <option value="">All types</option>
              {availableTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        )}

        <Button
          type="submit"
          color="primary"
          className={
            isHomeVariant
              ? 'border-primary-dark h-12 rounded-none border-l px-4'
              : 'h-10 px-4'
          }
          size="sm"
          aria-label="Search"
        >
          {isHomeVariant ? (
            <span aria-hidden="true" className="icon-[mdi--magnify] size-5" />
          ) : (
            'Search'
          )}
        </Button>
      </div>
      {error && (
        <div
          role="alert"
          className="rounded border border-red-500 bg-red-50 px-4 py-3 text-red-700"
        >
          {error}
        </div>
      )}
    </form>
  );
}
