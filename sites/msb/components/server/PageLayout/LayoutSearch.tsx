import { SearchDynamicWrapper } from '@/components/client/search/SearchDynamicWrapper';

/**
 * A site search box in a named search landmark, used by the hero and the
 * quick search widget. It doesn't take focus on load: that would skip the
 * header for keyboard and screen reader users.
 *
 * The landmark is named by the heading above it when there is one
 * (`labelledBy`), otherwise "Site search".
 */
export function LayoutSearch(props: {
  siteKey: string;
  placeholder?: string | null;
  labelledBy?: string;
  className?: string;
}) {
  return (
    <search
      aria-labelledby={props.labelledBy}
      aria-label={props.labelledBy ? undefined : 'Site search'}
      className={props.className}
    >
      <SearchDynamicWrapper
        site={props.siteKey}
        placeholder={props.placeholder}
        autoFocus={false}
      />
    </search>
  );
}
