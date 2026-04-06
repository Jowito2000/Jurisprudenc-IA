import { NextRequest, NextResponse } from 'next/server'
import { browseService } from '@/lib/services'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const resolutions = await browseService.getResolutionsByTopic(id)
  return NextResponse.json(resolutions)
}
