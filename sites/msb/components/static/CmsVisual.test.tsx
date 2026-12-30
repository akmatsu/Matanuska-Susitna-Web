import { describe, expect, it, vi } from 'vitest';
import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// A plain element in place of Next's, so the tests see the props passed to
// it instead of the image loader's output.
vi.mock('next/image', () => ({
  // `fill` isn't an `<img>` attribute.
  default: (props: ComponentProps<'img'> & { fill?: boolean }) =>
    createElement('img', { ...props, fill: undefined }),
}));

import type { IconVisual } from '@msb/cms-sdk';
import { CmsIcon } from './CmsIcon';
import { CmsVisual } from './CmsVisual';

const icon: IconVisual = {
  type: 'icon',
  key: 'fa7-solid:magnifying-glass-dollar',
  viewBox: '0 0 640 640',
  nodes: [
    ['path', { d: 'M3,3V21H21V3', 'stroke-width': '2', onload: 'alert(1)' }],
    ['script', { href: 'https://evil.com/a.js' }],
  ],
};

describe('CmsIcon', () => {
  const html = renderToStaticMarkup(<CmsIcon icon={icon} className="size-6" />);

  it('draws the shapes in a hidden svg with the viewBox of the icon', () => {
    expect(html).toBe(
      '<svg viewBox="0 0 640 640" fill="currentColor" aria-hidden="true" focusable="false" class="size-6"><path d="M3,3V21H21V3" stroke-width="2"></path></svg>',
    );
  });

  it('leaves out tags and attributes that are not allowed', () => {
    expect(html).not.toMatch(/script|onload|evil/i);
  });
});

describe('CmsVisual', () => {
  it('draws an icon', () => {
    const html = renderToStaticMarkup(<CmsVisual visual={icon} />);
    expect(html).toMatch(/^<svg /);
  });

  it('draws an icon class as a hidden span', () => {
    const html = renderToStaticMarkup(
      <CmsVisual
        visual={{ type: 'iconClass', className: 'icon-[mdi--map]' }}
        className="size-6"
      />,
    );
    expect(html).toBe(
      '<span aria-hidden="true" class="size-6 icon-[mdi--map]"></span>',
    );
  });

  it('fits a logo inside its space, with empty alt text', () => {
    const html = renderToStaticMarkup(
      <CmsVisual
        visual={{ type: 'logo', url: 'https://images.matsu.gov/logo.png' }}
        className="size-20"
      />,
    );
    expect(html).toContain('src="https://images.matsu.gov/logo.png"');
    expect(html).toContain('alt=""');
    expect(html).toContain('class="object-contain"');
  });

  it('draws nothing without a visual', () => {
    expect(renderToStaticMarkup(<CmsVisual visual={null} />)).toBe('');
  });
});
