'use client';

import { NavLink } from '@matsugov/ui/Header';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

/**
 * A group in the header menu: a button that shows and hides a list of links
 * under it. This is the "disclosure" pattern, not an ARIA menu: the links
 * stay ordinary links that Tab moves through.
 *
 * The list closes when you press Escape (focus goes back to the button),
 * click or tap outside the group, move focus out of it, or go to another
 * page.
 *
 * `children` are the list's `<li>` items.
 */
export function HeaderMenuGroup({
  label,
  buttonClassName,
  children,
}: {
  label: string;
  /** Replaces the button's default look, which is the main header's. */
  buttonClassName?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  // The header stays on screen when a link inside the list goes to another
  // page, so the list is open only on the page where it was opened.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = openOnPath === pathname;
  const close = () => setOpenOnPath(null);

  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const isOutside = (target: EventTarget | null) =>
      !(target instanceof Node && rootRef.current?.contains(target));

    function onPointerDown(event: PointerEvent) {
      if (isOutside(event.target)) setOpenOnPath(null);
    }
    function onFocusIn(event: FocusEvent) {
      if (isOutside(event.target)) setOpenOnPath(null);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpenOnPath(null);
      if (!isOutside(document.activeElement)) buttonRef.current?.focus();
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const buttonProps = {
    ref: buttonRef,
    type: 'button' as const,
    'aria-expanded': open,
    'aria-controls': listId,
    onClick: () => (open ? close() : setOpenOnPath(pathname)),
    className: clsx('flex cursor-pointer items-center', buttonClassName),
    children: (
      <>
        {label}
        <span
          aria-hidden="true"
          className={clsx(
            'icon-[mdi--chevron-down] ml-1 size-4 transition-transform',
            open && 'rotate-180',
          )}
        />
      </>
    ),
  };

  return (
    <div ref={rootRef} className="relative">
      {buttonClassName ? (
        <button {...buttonProps} />
      ) : (
        <NavLink as="button" {...buttonProps} />
      )}
      <ul
        id={listId}
        hidden={!open}
        className="border-msb-base-lighter absolute top-full left-0 z-40 min-w-56 rounded border bg-white p-2 shadow"
      >
        {children}
      </ul>
    </div>
  );
}
