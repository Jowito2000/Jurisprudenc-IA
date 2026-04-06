import { NextRequest, NextResponse } from 'next/server'
import { searchService } from '@/lib/services'
import type { SearchQuery } from '@justicia/shared'

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams

  const query: SearchQuery = {
    text: params.get('q') || undefined,
    court: (params.get('court') as SearchQuery['court']) || undefined,
    jurisdiction: (params.get('jurisdiction') as SearchQuery['jurisdiction']) || undefined,
    resolution_type: (params.get('resolution_type') as SearchQuery['resolution_type']) || undefined,
    date_from: params.get('date_from') || undefined,
    date_to: params.get('date_to') || undefined,
    ecli: params.get('ecli') || undefined,
    roj: params.get('roj') || undefined,
    ponente: params.get('ponente') || undefined,
    cited_legislation: params.get('cited_legislation') || undefined,
    page: params.get('page') ? Number(params.get('page')) : 1,
    page_size: params.get('page_size') ? Number(params.get('page_size')) : 10,
    sort_by: (params.get('sort_by') as SearchQuery['sort_by']) || 'relevance',
  }

  const result = await searchService.search(query)
  return NextResponse.json(result)
}
