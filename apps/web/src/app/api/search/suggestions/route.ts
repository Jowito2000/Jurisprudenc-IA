import { NextRequest, NextResponse } from 'next/server'
import { searchService } from '@/lib/services'

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q')
  if (!q || q.length < 2) {
    return NextResponse.json([])
  }

  const suggestions = await searchService.suggest(q)
  return NextResponse.json(suggestions)
}
