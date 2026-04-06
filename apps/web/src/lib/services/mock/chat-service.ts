import type { ChatMessage, ChatResponse } from '@justicia/shared'
import { MOCK_CHAT_PATTERNS, FALLBACK_RESPONSE } from './data/chat-responses'

export class MockChatService {
  async sendMessage(messages: ChatMessage[]): Promise<ChatResponse> {
    const lastMessage = messages.filter(m => m.role === 'user').pop()
    if (!lastMessage) return FALLBACK_RESPONSE

    const text = lastMessage.content.toLowerCase()

    for (const pattern of MOCK_CHAT_PATTERNS) {
      const matchCount = pattern.keywords.filter(k => text.includes(k)).length
      if (matchCount >= 2 || (pattern.keywords.length === 1 && matchCount === 1)) {
        return pattern.response
      }
    }

    for (const pattern of MOCK_CHAT_PATTERNS) {
      if (pattern.keywords.some(k => text.includes(k))) {
        return pattern.response
      }
    }

    return FALLBACK_RESPONSE
  }
}
