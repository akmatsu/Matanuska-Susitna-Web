import clsx from 'clsx';
import NextLink from 'next/link';
import type { ComponentProps } from 'react';

/** A link in the list that a header menu group opens. */
export function MenuGroupLink({
  className,
  ...props
}: ComponentProps<typeof NextLink>) {
  return (
    <NextLink
      className={clsx(
        'text-msb-base-darker hover:bg-msb-base-lightest hover:text-primary focus-ring flex items-center rounded px-3 py-2 text-sm font-bold no-underline',
        className,
      )}
      {...props}
    />
  );
}
