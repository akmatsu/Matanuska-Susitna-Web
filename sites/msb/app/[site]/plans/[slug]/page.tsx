import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getPlan } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { PLAN_INCLUDES } from './planIncludes';
import { PlanView } from './PlanView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Plan pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadPlan(site: string, slug: string) {
  return getPlan(slug, {
    site,
    include: PLAN_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadPlan(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function PlanPage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadPlan(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  // Some plans live on another website. The draft preview doesn't redirect,
  // so editors can still check the page.
  const effortUrl = result.data.effort?.url;
  if (result.data.autoRedirectToExternalWebsite && effortUrl) {
    return redirect(effortUrl);
  }

  return <PlanView result={result} />;
}
