/**
 * Keeps data from the CMS in memory and loads it again after `ttlMs`.
 *
 * The proxy runs on every page request. Asking the CMS each time would let
 * bots that request random paths use up the site's API rate limit. So the
 * proxy loads a whole table at once and keeps it for a short time.
 *
 * - Requests that arrive while a load is running share that load.
 * - When a load fails, the error is logged and the last table is kept until
 *   the CMS answers again. Before the first successful load, `get()`
 *   returns `null`.
 */
export function memoryTable<T>(
  name: string,
  load: () => Promise<T>,
  ttlMs: number,
) {
  let table: { data: T; expiresAt: number } | null = null;
  let pending: Promise<T> | null = null;

  return {
    async get(): Promise<T | null> {
      if (table && table.expiresAt > Date.now()) return table.data;

      pending ??= load()
        .then((data) => {
          table = { data, expiresAt: Date.now() + ttlMs };
          return data;
        })
        .finally(() => {
          pending = null;
        });

      try {
        return await pending;
      } catch (error) {
        console.error(`Error fetching ${name}:`, error);
        return table?.data ?? null;
      }
    },

    /** Clears the table. For tests only. */
    reset() {
      table = null;
      pending = null;
    },
  };
}
