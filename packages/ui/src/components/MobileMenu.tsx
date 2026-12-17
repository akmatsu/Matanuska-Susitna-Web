'use client';
import { useEffect, useId, useRef, useState } from 'react';

export function MobileMenu(props: {
  children: React.ReactNode;
  /** The nav landmark's name for screen readers, like "Main". */
  label?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const drawerId = useId();
  const openButtonRef = useRef<HTMLButtonElement>(null);

  // The drawer covers the open button, so focus goes back to that button
  // when the drawer closes. Otherwise it would be lost on a hidden element.
  function close() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      openButtonRef.current?.focus();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <div className="h-full lg:hidden">
      <button
        ref={openButtonRef}
        onClick={() => setIsOpen(true)}
        className="bg-primary hover:bg-primary-dark active:bg-primary-darker focus-ring relative z-10 flex aspect-square h-full items-center justify-center p-1 text-center text-sm leading-none text-white shadow-2xs"
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls={drawerId}
        color="primary"
      >
        <span className="icon-[mdi--hamburger-menu] size-full"></span>
      </button>

      {/*
        `invisible` when closed takes the drawer's links out of the tab order
        and away from screen readers. Visibility is part of the transition so
        the drawer stays visible while it fades out.
      */}
      <div
        id={drawerId}
        className={`fixed inset-0 z-50 bg-black/50 transition-[opacity,visibility] lg:hidden ${isOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'}`}
      >
        <div
          className={`fixed inset-y-0 right-0 w-64 transform bg-white shadow-lg transition-transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} h-full overflow-y-auto`}
        >
          <div className="h-full p-4">
            <button
              onClick={close}
              aria-label="Close menu"
              className="bg-primary hover:bg-primary-dark active:bg-primary-darker focus-ring flex size-8 items-center justify-center rounded-xs text-white"
            >
              <span className="icon-[mdi--close] size-4"></span>
            </button>

            <nav aria-label={props.label}>
              <ul className="flex flex-col gap-4">{props.children}</ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
