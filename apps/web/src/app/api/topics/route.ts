import { NextResponse } from 'next/server'
import { browseService } from '@/lib/services'

export async function GET() {
  const topics = await browseService.getTopicTree()
  return NextResponse.json(topics)
}
