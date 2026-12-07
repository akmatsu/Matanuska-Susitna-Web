import { cmsGet, nullOn404 } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import type { DocumentCollection } from './types';

const RESOURCE = 'document-collections';

/**
 * Gets one document collection with its published documents, sorted by
 * title. Returns `null` when there is no such collection.
 */
export async function getDocumentCollection(
  id: string,
  options: CacheOptions = {},
): Promise<DocumentCollection | null> {
  const res = await nullOn404(
    cmsGet('/document-collections/{id}', {
      path: { id },
      next: cacheConfig([cmsTags.item(RESOURCE, id)], options),
    }),
  );
  return res?.data ?? null;
}
