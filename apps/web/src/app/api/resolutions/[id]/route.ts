import { NextRequest, NextResponse } from 'next/server'
import { documentService } from '@/lib/services'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const resolution = await documentService.getById(id)

  if (!resolution) {
    return NextResponse.json({ error: 'Resolucion no encontrada' }, { status: 404 })
  }

  return NextResponse.json(resolution)
}
