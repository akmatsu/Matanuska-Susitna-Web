import { afterEach, describe, expect, it, vi } from 'vitest';
import type { CardVisual, IconVisual } from '@msb/cms-sdk';
import {
  iconShapes,
  menuItemIcon,
  resolveIcon,
  resolveVisual,
} from './cmsVisual';

const icon: IconVisual = {
  type: 'icon',
  key: 'mdi:square',
  viewBox: '0 0 24 24',
  nodes: [['path', { d: 'M3,3V21H21V3' }]],
};
const logo: CardVisual = {
  type: 'logo',
  url: 'https://images.matsu.gov/logo.png?v=2',
  width: 240,
  height: 300,
  alt: '',
};

afterEach(() => vi.unstubAllEnvs());

describe('resolveVisual', () => {
  it('uses the old icon only when the visual is missing', () => {
    expect(resolveVisual(undefined, 'icon-[mdi--map]')).toEqual({
      type: 'iconClass',
      className: 'icon-[mdi--map]',
    });
    expect(resolveVisual(undefined, null)).toBeNull();
    expect(resolveVisual(undefined)).toBeNull();
  });

  it('shows nothing for null, even with an old icon', () => {
    expect(resolveVisual(null, 'icon-[mdi--map]')).toBeNull();
  });

  it('uses the visual over the old icon', () => {
    expect(resolveVisual(icon, 'icon-[mdi--map]')).toBe(icon);
  });

  it('shows nothing for a visual it cannot draw', () => {
    const visuals: unknown[] = [
      { type: 'video', url: 'https://images.matsu.gov/a.mp4' },
      { ...icon, nodes: [] },
      { ...icon, nodes: undefined },
      { ...icon, nodes: [['script', {}]] },
      { ...icon, viewBox: '' },
      'mdi:square',
    ];
    for (const visual of visuals) {
      expect(resolveVisual(visual as CardVisual, 'icon-[mdi--map]')).toBeNull();
    }
  });

  it('cleans the address of a logo', () => {
    expect(resolveVisual(logo)).toEqual({
      type: 'logo',
      url: 'https://images.matsu.gov/logo.png',
    });

    vi.stubEnv('CMS_API_URL', 'http://localhost:8000/api');
    expect(resolveVisual({ ...logo, url: '/storage/logo.png' })).toEqual({
      type: 'logo',
      url: 'http://localhost:8000/storage/logo.png',
    });
  });

  it('drops a logo with an unsafe address', () => {
    for (const url of [
      'javascript:alert(1)',
      'data:image/png,x',
      '//evil.com/a.png',
    ]) {
      expect(resolveVisual({ ...logo, url })).toBeNull();
    }
  });
});

describe('resolveIcon', () => {
  it('drops a logo and keeps an icon', () => {
    expect(resolveIcon(logo)).toBeNull();
    expect(resolveIcon(icon)).toBe(icon);
    expect(resolveIcon(undefined, 'icon-[mdi--map]')?.type).toBe('iconClass');
  });
});

describe('menuItemIcon', () => {
  const item = {
    label: 'Search',
    kind: 'link' as const,
    href: '/search',
    action: null,
    icon: 'magnify' as const,
    variant: null,
    iconOnly: false,
    newTab: false,
    children: [],
  };

  it('maps the old icon name to its class when the visual is missing', () => {
    expect(menuItemIcon(item)).toEqual({
      type: 'iconClass',
      className: 'icon-[mdi--magnify]',
    });
    expect(menuItemIcon({ ...item, visual: null })).toBeNull();
    expect(menuItemIcon({ ...item, visual: icon })).toBe(icon);
  });
});

describe('iconShapes', () => {
  it('keeps allowed shapes in order, with attributes named as in React', () => {
    expect(
      iconShapes([
        ['circle', { cx: '12', cy: '12', r: '4', 'stroke-width': '2' }],
        ['path', { d: 'M0 0', 'fill-rule': 'evenodd', fill: 'none' }],
      ]),
    ).toEqual([
      {
        tag: 'circle',
        props: { cx: '12', cy: '12', r: '4', strokeWidth: '2' },
      },
      { tag: 'path', props: { d: 'M0 0', fillRule: 'evenodd', fill: 'none' } },
    ]);
  });

  it('skips unknown tags and attributes', () => {
    const nodes = [
      ['script', { href: 'https://evil.com/a.js' }],
      ['foreignObject', {}],
      ['constructor', {}],
      'path',
      null,
      ['path', { d: 'M0 0', onload: 'alert(1)', style: 'color:red', r: 4 }],
      ['rect'],
    ] as unknown as IconVisual['nodes'];

    expect(iconShapes(nodes)).toEqual([
      { tag: 'path', props: { d: 'M0 0' } },
      { tag: 'rect', props: {} },
    ]);
  });
});
