import { PageContainer } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { Text } from '@matsugov/ui/Text';
import { notFound } from 'next/navigation';
import { listAllOrgUnits } from '@msb/cms-sdk';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { LinkIconCard } from '@/components/static/LinkIconCard';
import { DarkFlatCard } from '@/components/static/LandingPage/ProminentCard';
import { LandingPageBody } from '@/components/static/landing/LandingPageBody';
import { resolveIcon } from '@/utils/cmsVisual';
import { landingPageMetadata, loadLandingPage } from '@/utils/landingPages';

const LANDING_PAGE_KEY = 'departments';

export function generateMetadata() {
  return landingPageMetadata(LANDING_PAGE_KEY, 'Departments');
}

const pageSize = 'lg';

export default async function DepartmentsPage({
  params,
}: PageProps<'/[site]/departments'>) {
  const { site } = await params;
  // The org units are sorted by title.
  const [result, orgUnits] = await Promise.all([
    loadLandingPage(LANDING_PAGE_KEY),
    listAllOrgUnits({
      site,
      filter: { unitType: ['department', 'office'], showPage: true },
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
  ]);

  const offices = orgUnits.filter((o) => o.unitType === 'office');
  const departments = orgUnits.filter((o) => o.unitType === 'department');

  if (!result) return notFound();
  const page = result.data;

  return (
    <div className="flex flex-col gap-8">
      <PageContainer size={pageSize}>
        <ProseWrapper>
          <h1>{page.title}</h1>
          <LandingPageBody result={result} />
        </ProseWrapper>
      </PageContainer>
      <section className="bg-surface-primary pb-8 text-white">
        <PageContainer size={pageSize}>
          <Text type="heading2">Officers</Text>
          <div className="flex flex-wrap items-stretch justify-center gap-4">
            {offices.map((o) => (
              <DarkFlatCard
                key={o.id}
                title={o.title}
                visual={resolveIcon(o.visual, o.icon)}
                description={o.description}
                href={`/departments/${o.slug}`}
              />
            ))}
          </div>
        </PageContainer>
      </section>
      <section>
        <PageContainer size={pageSize}>
          <Text type="heading2">Departments</Text>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {departments.map((d) => (
              <LinkIconCard
                key={d.id}
                href={`/departments/${d.slug}`}
                visual={resolveIcon(d.visual, d.icon)}
                title={d.title}
                description={d.description}
              />
            ))}
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
