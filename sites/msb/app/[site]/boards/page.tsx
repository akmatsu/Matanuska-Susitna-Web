import { Card, CardBody, CardHeader, CardTitle } from '@matsugov/ui/Card';
import { Metadata } from 'next';
import { PageBodyView } from '@/components/static/Page/PageBody';
import { notFound } from 'next/navigation';
import { BoardsList } from './components/BoardsList';
import { BoardListLoading } from './components/BoardListLoading';
import { BoardDocuments } from '@/components/static/Page/BoardDocuments';
import Link from 'next/link';
import { CodeLink } from '@/components/static/CodeLink';
import { PhoneLink } from '@/components/static/PhoneLink';
import { DocumentLinkView } from '@/components/static/DocumentLink';
import { PageHeroImageView } from '@/components/static/Page/PageHeroImage';
import { PageContainer } from '@/components/static/Page';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getBoardPage } from '@msb/cms-sdk';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'MSB - Boards & Commissions',
  description:
    'The Matanuska-Susitna Borough (MSB) Boards, Commissions, and Community Councils',
};

export default async function BoardsPage() {
  const result = await getBoardPage({
    include: [
      'vacancyReport',
      'documents',
      'applicationForm',
      'parliTrainingLink',
    ],
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });

  if (!result) {
    return notFound();
  }

  const { data: page, references, documentCollections } = result;

  return (
    <>
      <PageHeroImageView image={page.heroImage} />
      <PageContainer size="lg">
        <div className="flex flex-col gap-8">
          <PageBodyView
            hideType
            title={page.title}
            description={page.description}
          >
            {hasRichContent(page.content) ? (
              <RichContent
                doc={page.content}
                references={references}
                documentCollections={documentCollections}
              />
            ) : null}
          </PageBodyView>

          <div className="grid grid-cols-12 gap-2">
            <Card
              containerClassName="col-span-12 md:col-span-6"
              className="h-full"
            >
              <CardHeader>
                <div className="max-w-fit">
                  <CardTitle>Requirements to Serve</CardTitle>
                  <div className="bg-secondary mt-1.5 h-1 max-w-full"></div>
                </div>
              </CardHeader>
              <CardBody>
                <p className="mb-4">
                  Borough Boards, commissions, and committees are governed by{' '}
                  <CodeLink code="4">MSB Title 4</CodeLink>, unless otherwise
                  provided by ordinance. Each board member shall be a registered
                  voter of the Borough, unless otherwise established in board
                  code. If you are applying for a position limited to a specific
                  geographic area, you must also be a resident of that area.
                </p>
              </CardBody>
            </Card>
            <Card
              containerClassName="col-span-12 md:col-span-6"
              className="h-full"
            >
              <CardHeader>
                <div className="max-w-fit">
                  <CardTitle>Training & Resources</CardTitle>
                  <div className="bg-secondary mt-1.5 h-1 max-w-full"></div>
                </div>
              </CardHeader>
              <CardBody>
                <BoardDocuments
                  documents={page.documents}
                  parliTrainingLink={page.parliTrainingLink}
                />
              </CardBody>
            </Card>
            <Card
              containerClassName="col-span-12 md:col-span-6"
              className="h-full"
            >
              <CardHeader>
                <div className="max-w-fit">
                  <CardTitle>How to Apply</CardTitle>
                  <div className="bg-secondary mt-1.5 h-1 max-w-full"></div>
                </div>
              </CardHeader>
              <CardBody>
                <p className="mb-4">
                  To apply for a board or commission, please fill out and submit
                  the Boards & Commissions Application. Completed applications
                  can be emailed to{' '}
                  <Link href="mailto:jamie.jokhy@matsu.gov">
                    jamie.jokhy@matsu.gov
                  </Link>
                  , delivered or mail to the Mat-Su Borough Clerk&apos;s Office,
                  350 E. Dahlia Ave, Palmer AK, 99645, or Faxed to 907-861-7845.
                </p>
                {page.applicationForm && (
                  <ul className="list-inside list-disc">
                    <li>
                      <DocumentLinkView document={page.applicationForm} />
                    </li>
                  </ul>
                )}
              </CardBody>
            </Card>
            <Card
              containerClassName="col-span-12 md:col-span-6"
              className="h-full"
            >
              <CardHeader>
                <div className="max-w-fit">
                  <CardTitle>Vacancy Report</CardTitle>
                  <div className="bg-secondary mt-1.5 h-1 max-w-full"></div>
                </div>
              </CardHeader>
              <CardBody>
                <p className="mb-4">
                  This report is pending Assembly confirmation. Please contact
                  the Mat-Su Borough Clerk&apos;s office for additional
                  information regarding the vacancy report. If you have
                  questions about the application process, please call the
                  Mat-Su Borough Clerk&apos;s office at{' '}
                  <PhoneLink phoneNumber="9078618675" />. Thank you for your
                  interest in serving.
                </p>
                {page.vacancyReport && (
                  <ul className="list-inside list-disc">
                    <li>
                      <DocumentLinkView document={page.vacancyReport} />
                    </li>
                  </ul>
                )}
              </CardBody>
            </Card>
          </div>
          <Suspense fallback={<BoardListLoading />}>
            <BoardsList />
          </Suspense>
        </div>
      </PageContainer>
    </>
  );
}
