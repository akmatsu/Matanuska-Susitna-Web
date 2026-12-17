/**
 * A footer column: a list under an optional title. Without a title it is
 * just the list, for links that aren't in a group.
 */
export function FooterSection(props: {
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="text-center text-sm md:text-left">
      {props.title && <p className="text-lg font-semibold">{props.title}</p>}
      <ul className="flex flex-col items-center gap-2 md:items-start">
        {props.children}
      </ul>
    </section>
  );
}
