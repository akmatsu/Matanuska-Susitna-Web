import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getElection, getElectionsPage, listElections } from '@msb/cms-sdk';
import { ELECTION_INCLUDES, ELECTIONS_PAGE_INCLUDES } from './electionIncludes';

/** The Elections page record, with everything the page shows. */
export function loadElectionsPage() {
  return getElectionsPage({
    include: ELECTIONS_PAGE_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

/**
 * The current election is the one with the latest election date. It is
 * loaded by slug because only the single-election endpoint returns the
 * `references` its rich text links need.
 */
export async function loadCurrentElection() {
  const { data } = await listElections({
    sort: '-electionDate',
    perPage: 1,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
  const slug = data[0]?.slug;
  if (!slug) return null;

  return getElection(slug, {
    include: ELECTION_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}
