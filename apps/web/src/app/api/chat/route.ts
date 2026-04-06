import { NextRequest, NextResponse } from 'next/server'
import { chatService } from '@/lib/services'
import type { ChatMessage } from '@justicia/shared'

export async function POST(request: NextRequest) {
  const body = await request.json() as { messages: ChatMessage[] }

  if (!body.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json({ error: 'Se requieren mensajes' }, { status: 400 })
  }

  const response = await chatService.sendMessage(body.messages)
  return NextResponse.json(response)
}
