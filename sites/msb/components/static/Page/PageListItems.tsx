import { PageSection } from './PageSection';
import { PageListItemView, type PageListItemData } from './PageListItem';

export type PageListData = PageListItemData & { id: string };

export function PageListItemsView(props: {
  items?: PageListData[] | null;
  title: string;
}) {
  const { items } = props;
  if (items?.length) {
    return (
      <PageSection title={props.title}>
        <ul>
          {items.map((item) => (
            <PageListItemView key={item.id} item={item} as="li" />
          ))}
        </ul>
      </PageSection>
    );
  }
}
