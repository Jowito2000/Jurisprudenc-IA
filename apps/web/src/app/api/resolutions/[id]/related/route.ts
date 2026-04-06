import { NextRequest, NextResponse } from 'next/server'
import { documentService } from '@/lib/services'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const related = await documentService.getRelated(id)
  return NextResponse.json(related)
}
