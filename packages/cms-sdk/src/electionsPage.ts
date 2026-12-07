import type { CmsQuery } from './core/client';
import { singletonResource } from './core/pageResource';
import type { ElectionsPage } from './types';

/** Relations that can be requested with `include`. */
export type ElectionsPageInclude = NonNullable<
  CmsQuery<'/elections-page'>['include']
>[number];

/** Gets the Elections page. */
export const getElectionsPage = singletonResource<
  ElectionsPage,
  ElectionsPageInclude
>({
  resource: 'elections-page',
  path: '/elections-page',
});
