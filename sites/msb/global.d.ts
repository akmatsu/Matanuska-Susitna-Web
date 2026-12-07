import { ComponentProps } from 'react';
import { Process } from './components/server/MarkdownRenderer/components/Process';
import { Step } from './components/server/MarkdownRenderer/components/Step';
import { MdCallout } from './components/server/MarkdownRenderer/components/Callout';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      process: ComponentProps<typeof Process>;
      step: ComponentProps<typeof Step>;
      'doc-collection': { id: string };
      'internal-link': { children?: React.ReactNode };
      calloutblock: ComponentProps<typeof MdCallout>;
      columns: React.HTMLAttributes<HTMLDivElement> & { count?: string };
      column: React.HTMLAttributes<HTMLDivElement>;
      textalign: React.HTMLAttributes<HTMLDivElement> & {
        align: 'left' | 'center' | 'right';
      };
    }
  }
}
