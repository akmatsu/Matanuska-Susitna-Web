import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ElectionsView } from './ElectionsView';
import { loadCurrentElection, loadElectionsPage } from './loadElections';

export async function generateMetadata(): Promise<Metadata> {
  const result = await loadElectionsPage();

  return {
    title: `MSB - ${result?.data.title || 'Elections'}`,
    description: result?.data.description,
  };
}

export default async function ElectionsPage() {
  const [page, election] = await Promise.all([
    loadElectionsPage(),
    loadCurrentElection(),
  ]);

  if (!page) {
    notFound();
  }

  return <ElectionsView page={page} election={election} />;
}
