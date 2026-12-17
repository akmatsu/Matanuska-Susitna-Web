import clsx from 'clsx';

export function ProcessList({ children }: { children?: React.ReactNode }) {
  return (
    <ol className="relative m-0 list-none pt-5 pr-0 pl-4 [counter-reset:process-list]">
      {children}
    </ol>
  );
}

export function ProcessListItem({
  children,
  title,
  headingLevel = 4,
}: {
  children: React.ReactNode;
  title: string;
  /**
   * The heading level of the step title. Set it when the steps sit under
   * a heading of a known level, so the levels don't skip. Default h4.
   */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}) {
  const Heading = `h${headingLevel}` as const;
  return (
    <li
      className={clsx(
        // list-item:before styles
        'before:content-[counter(process-list,decimal)]',
        'before:[counter-increment:process-list]',
        'before:text-lg',
        'before:font-bold',
        'before:bg-white',
        'before:border-[.25rem]',
        'before:rounded-full',
        'before:flex',
        'before:justify-center',
        'before:items-center',
        'before:w-[2.5rem]',
        'before:h-[2.5rem]',
        'before:border-msb-base-darkest',
        'before:size-10',
        'before:absolute',
        'before:left-0',
        'before:[box-shadow:0_0_0_0.25rem_#fff]',
        'before:-mt-[0.4rem]',

        // list-item styles
        'border-l-[0.5rem]',
        'border-us-blue-10v',
        'last:border-transparent',
        'pl-[calc(calc(2.5rem/2-.25rem)*2)]',
        'pb-8',
        'prose',
      )}
    >
      <Heading className="m-0 text-xl font-bold">{title}</Heading>
      {children}
    </li>
  );
}
