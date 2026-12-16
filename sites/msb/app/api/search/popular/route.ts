import { listPopularSearches } from '@msb/cms-sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams.get('q') || '';
    // Popular searches are counted across every site.
    const queries = await listPopularSearches({
      q: query || undefined,
      limit: 10,
    });
    return NextResponse.json({ queries });
  } catch (error) {
    console.error('Failed to fetch popular searches:', error);
    return NextResponse.json({ queries: [] }, { status: 500 });
  }
}
