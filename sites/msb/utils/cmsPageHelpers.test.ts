import { describe, expect, it } from 'vitest';
import {
  toCommonContentPageData,
  topPublicNotices,
  upcomingEvents,
  type CommonCmsPage,
} from './cmsPageHelpers';

describe('upcomingEvents', () => {
  it('keeps the soonest-first order from the CMS and takes the next 4', () => {
    const events = ['jan', 'feb', 'mar', 'apr', 'may'];
    expect(upcomingEvents(events)).toEqual(['jan', 'feb', 'mar', 'apr']);
  });
});

describe('topPublicNotices', () => {
  it('keeps the CMS order and takes the first 5', () => {
    const notices = [1, 2, 3, 4, 5, 6];
    expect(topPublicNotices(notices)).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('toCommonContentPageData', () => {
  const page = {
    id: 'park-1',
    title: 'Lazy Moose Park',
    description: 'A park',
    heroImage: null,
    hideSideNav: false,
    upcomingEvents: ['e1', 'e2', 'e3', 'e4', 'e5'].map((id) => ({ id })),
    publicNotices: ['n1', 'n2', 'n3', 'n4', 'n5', 'n6'].map((id) => ({ id })),
    services: [{ id: 'b' }, { id: 'a' }],
  } as unknown as CommonCmsPage;

  it('maps the shared fields and keeps the CMS order', () => {
    const data = toCommonContentPageData(page, {
      pageType: 'Park',
      typeLabel: 'Park',
    });

    expect(data).toMatchObject({
      id: 'park-1',
      pageType: 'Park',
      typeLabel: 'Park',
      title: 'Lazy Moose Park',
    });
    expect(data.services?.map((s) => s.id)).toEqual(['b', 'a']);
    expect(data.events).toHaveLength(4);
    expect(data.publicNotices).toHaveLength(5);
  });

  it('leaves out relations the page did not include', () => {
    const data = toCommonContentPageData(
      { ...page, upcomingEvents: undefined, publicNotices: undefined },
      { pageType: 'Park', typeLabel: 'Park' },
    );

    expect(data.events).toBeUndefined();
    expect(data.publicNotices).toBeUndefined();
  });
});
