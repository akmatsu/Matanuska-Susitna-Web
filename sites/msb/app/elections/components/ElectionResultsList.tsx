import { DocumentLinkView } from '@/components/static/DocumentLink';
import { DataTable } from '@matsugov/ui';
import type { Election, ElectionResult } from '@msb/cms-sdk';

/** One row of the results table. */
export type ElectionResultRow = Pick<
  Election,
  'id' | 'title' | 'electionDate'
> & { result: ElectionResult | null };

export function ElectionResultsList(props: {
  elections?: ElectionResultRow[] | null;
}) {
  if (!props.elections) return null;

  return (
    <div className="not-prose mt-4">
      <DataTable
        data={props.elections}
        columns={[
          {
            key: 'title',
            label: 'Election',
            cell: (_, row) =>
              row.title || row.electionDate || row.result?.document?.title,
          },
          {
            key: 'result',
            label: 'Results',
            cell: (_, row) => (
              <DocumentLinkView document={row.result?.document}>
                View
              </DocumentLinkView>
            ),
          },
        ]}
        noDataMessage="Elections results are not available at this time."
      />
    </div>
  );
}
