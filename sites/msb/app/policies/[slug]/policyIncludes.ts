import type { PolicyDetail, PolicyInclude } from '@msb/cms-sdk';

/** Every relation the policy page shows. The draft preview uses the same list. */
export const POLICY_INCLUDES = [
  'actions',
  'contacts',
  'documents',
] as const satisfies readonly PolicyInclude[];

export type PolicyPageResult = PolicyDetail<(typeof POLICY_INCLUDES)[number]>;
