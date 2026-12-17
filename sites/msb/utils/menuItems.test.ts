import { describe, expect, it } from 'vitest';
import type { MenuItem } from '@msb/cms-sdk';
import { visibleMenuItems } from './menuItems';

function item(overrides: Partial<MenuItem> = {}): MenuItem {
  return {
    label: 'Services',
    kind: 'link',
    href: '/services',
    action: null,
    icon: null,
    variant: null,
    iconOnly: false,
    newTab: false,
    children: [],
    ...overrides,
  };
}

const cookies = item({
  label: 'Change cookie settings',
  kind: 'action',
  href: null,
  action: 'cookieSettings',
});

describe('visibleMenuItems', () => {
  it('keeps links and buttons with an href, in order', () => {
    const items = [
      item({ label: 'Services' }),
      item({ label: 'Search', kind: 'cta', href: '/search' }),
      item({ label: 'Jobs', href: 'https://www.governmentjobs.com/x' }),
    ];
    expect(visibleMenuItems(items).map((i) => i.label)).toEqual([
      'Services',
      'Search',
      'Jobs',
    ]);
  });

  it('leaves out links and buttons whose page is missing or unpublished', () => {
    const items = [
      item({ label: 'Gone', href: null }),
      item({ label: 'Gone button', kind: 'cta', href: null }),
    ];
    expect(visibleMenuItems(items)).toEqual([]);
  });

  it('leaves out unsafe hrefs', () => {
    // The CMS resolves hrefs, but they still reach an <a>, so they are
    // checked like rich text links.
    const items = [item({ href: 'javascript:alert(1)' })];
    expect(visibleMenuItems(items)).toEqual([]);
  });

  it('keeps a group with the items under it that can show', () => {
    const group = item({
      label: 'Government',
      kind: 'group',
      href: null,
      children: [
        item({ label: 'Assembly', href: '/assembly' }),
        item({ label: 'Gone', href: null }),
        cookies,
      ],
    });
    const [visible] = visibleMenuItems([group]);
    expect(visible.kind).toBe('group');
    expect(
      visible.kind === 'group' && visible.children.map((c) => c.label),
    ).toEqual(['Assembly', 'Change cookie settings']);
  });

  it('leaves out a group with nothing left under it', () => {
    const group = item({
      kind: 'group',
      href: null,
      children: [item({ href: null })],
    });
    expect(visibleMenuItems([group])).toEqual([]);
  });

  it('does not nest groups', () => {
    const inner = item({ kind: 'group', href: null, children: [item()] });
    const outer = item({ kind: 'group', href: null, children: [inner] });
    expect(visibleMenuItems([outer])).toEqual([]);
  });

  it('keeps known actions, and drops them all when actions is false', () => {
    expect(visibleMenuItems([cookies]).map((i) => i.label)).toEqual([
      'Change cookie settings',
    ]);
    const group = item({ kind: 'group', href: null, children: [cookies] });
    expect(visibleMenuItems([cookies, group], { actions: false })).toEqual([]);
  });

  it('keeps only the actions a filter allows, and drops emptied groups', () => {
    const signIn = item({
      label: 'Sign in',
      kind: 'action',
      href: null,
      action: 'signInOut',
    });
    const group = item({ kind: 'group', href: null, children: [signIn] });
    const kept = visibleMenuItems([cookies, signIn, group], {
      actions: (action) => action !== 'signInOut',
    });
    expect(kept.map((i) => i.label)).toEqual(['Change cookie settings']);
  });

  it('leaves out actions and kinds this build does not know', () => {
    // A CMS that is newer than this build can send values the types
    // don't list yet.
    const items = [
      item({ kind: 'action', href: null, action: 'print' as never }),
      item({ kind: 'action', href: null, action: null }),
      item({ kind: 'divider' as never }),
    ];
    expect(visibleMenuItems(items)).toEqual([]);
  });
});
