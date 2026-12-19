import { afterEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

// The `@matsugov/ui` barrel can't load outside a Next build (see
// RichContent.test.tsx). The text widget only needs these from it.
vi.mock('@matsugov/ui', () => ({
  Callout: () => null,
  Button: () => null,
  Pagination: () => null,
}));

import type { TextWidget } from '@msb/cms-sdk';
import type { ReactElement } from 'react';
import { renderWidget, WIDGETS } from './registry';
import { parseTextWidget } from './TextWidget';
import type { WidgetContext } from './types';

const context: WidgetContext = {
  parentLevel: 2,
  siteKey: 'planning',
  references: {},
  documentCollections: {},
};

const textWidget = {
  type: 'text',
  key: 'w1',
  heading: 'About',
  variant: 'plain',
  content: {
    type: 'doc',
    content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hi' }] }],
  },
} satisfies TextWidget;

function warnSpy() {
  return vi.spyOn(console, 'warn').mockImplementation(() => {});
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('WIDGETS', () => {
  it('lists every widget type in the spec', () => {
    expect(Object.keys(WIDGETS).sort()).toEqual(
      [
        'card',
        'documentCollection',
        'featuredLinks',
        'highlights',
        'pageCards',
        'quickSearch',
        'text',
      ].sort(),
    );
  });
});

describe('renderWidget', () => {
  it('renders a known widget with its context', () => {
    const warn = warnSpy();
    const element = renderWidget(textWidget, context) as ReactElement<{
      widget: TextWidget;
      context: WidgetContext;
    }>;

    expect(element.key).toBe('w1');
    expect(element.props.widget.heading).toBe('About');
    expect(element.props.context).toBe(context);
    expect(warn).not.toHaveBeenCalled();
  });

  it('skips an unknown type with one warning', () => {
    const warn = warnSpy();

    expect(renderWidget({ type: 'mapEmbed', key: 'w2' }, context)).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('"w2"');
    expect(warn.mock.calls[0][0]).toContain('"mapEmbed"');
    expect(warn.mock.calls[0][0]).toContain('unknown type');
  });

  it('skips a type that is known but not rendered yet', () => {
    const warn = warnSpy();
    // Every type is rendered today. A new one is listed as null until its
    // widget is built, so set one to null for this test.
    const widgets = WIDGETS as Record<string, unknown>;
    const quickSearch = widgets.quickSearch;
    widgets.quickSearch = null;

    try {
      expect(
        renderWidget({ type: 'quickSearch', key: 'w3' }, context),
      ).toBeNull();
    } finally {
      widgets.quickSearch = quickSearch;
    }
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('not rendered yet');
  });

  it('renders every type in the spec', () => {
    for (const entry of Object.values(WIDGETS)) {
      expect(entry).not.toBeNull();
    }
  });

  it('does not find types on the object prototype', () => {
    const warn = warnSpy();

    expect(
      renderWidget({ type: 'constructor', key: 'w4' }, context),
    ).toBeNull();
    expect(renderWidget({ type: 'toString', key: 'w5' }, context)).toBeNull();
    expect(warn).toHaveBeenCalledTimes(2);
  });

  it('skips data that is not a widget at all', () => {
    const warn = warnSpy();

    expect(renderWidget(null, context)).toBeNull();
    expect(renderWidget('text', context)).toBeNull();
    expect(renderWidget({ key: 'w6' }, context)).toBeNull();
    expect(warn).toHaveBeenCalledTimes(3);
  });

  it('skips a widget whose data is not valid, with one warning', () => {
    const warn = warnSpy();

    expect(
      renderWidget({ ...textWidget, content: 'not a document' }, context),
    ).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain("isn't valid");
  });
});

describe('parseTextWidget', () => {
  it('keeps a valid widget', () => {
    expect(parseTextWidget(textWidget)).toEqual(textWidget);
  });

  it('rejects a widget without a key', () => {
    expect(parseTextWidget({ ...textWidget, key: '' })).toBeNull();
    expect(
      parseTextWidget({
        ...textWidget,
        key: undefined,
      } as unknown as TextWidget),
    ).toBeNull();
  });

  it('rejects missing, malformed, or empty content', () => {
    const bad = [
      undefined,
      null,
      'text',
      { type: 'doc' },
      { type: 'doc', content: 'text' },
      { type: 'doc', content: [] },
    ];
    for (const content of bad) {
      expect(
        parseTextWidget({ ...textWidget, content } as unknown as TextWidget),
      ).toBeNull();
    }
  });

  it('drops an empty or blank heading and trims the rest', () => {
    expect(parseTextWidget({ ...textWidget, heading: '   ' })?.heading).toBe(
      null,
    );
    expect(
      parseTextWidget({ ...textWidget, heading: 42 } as unknown as TextWidget)
        ?.heading,
    ).toBe(null);
    expect(
      parseTextWidget({ ...textWidget, heading: ' About ' })?.heading,
    ).toBe('About');
  });

  it('treats an unknown variant as plain', () => {
    expect(
      parseTextWidget({
        ...textWidget,
        variant: 'fancy',
      } as unknown as TextWidget)?.variant,
    ).toBe('plain');
    expect(parseTextWidget({ ...textWidget, variant: 'card' })?.variant).toBe(
      'card',
    );
  });
});
