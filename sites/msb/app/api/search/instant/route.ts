import { instantSearch } from '@msb/cms-sdk';
import { NextRequest, NextResponse } from 'next/server';
import { findSiteForHost } from '@/utils/sites';

/**
 * Suggestions for the search box as a visitor types. API routes don't go
 * through the proxy's site rewrite, so the search box sends its site. A site
 * that shares a host with another (like `/planning`) needs it; without it,
 * the site comes from the host.
 */
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q');

  if (!query || typeof query !== 'string') {
    return NextResponse.json({ results: [] });
  }

  try {
    const site =
      request.nextUrl.searchParams.get('site') ||
      (await findSiteForHost(request.headers.get('host')))?.key;
    const results = await instantSearch({ q: query, site });
    return NextResponse.json({ results });
  } catch (error) {
    console.error('Failed to perform instant search:', error);
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}
