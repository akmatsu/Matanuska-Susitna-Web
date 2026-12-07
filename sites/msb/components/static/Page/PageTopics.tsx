import { TopicItemView, type TopicItemData } from './TopicCard';
import { PageSection } from './PageSection';

export type TopicListData = TopicItemData & { id: string };

export function PageTopicsView(props: { topics?: TopicListData[] | null }) {
  const { topics } = props;
  if (!topics?.length) return null;

  return (
    <PageSection title="Related Topics">
      <ul>
        {topics.map((topic) => (
          <TopicItemView topic={topic} key={topic.id} />
        ))}
      </ul>
    </PageSection>
  );
}
