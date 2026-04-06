'use client'

import { useState, useRef, useEffect } from 'react'
import type { ChatMessage, ChatResponse } from '@justicia/shared'
import { AssistantResponse } from './assistant-response'
import { ChatInput } from './chat-input'

const EXAMPLES = [
  '¿Que dice el Supremo sobre despido por uso del correo corporativo?',
  'Jurisprudencia reciente sobre clausulas suelo',
  '¿Que sentencias hablan sobre el derecho al olvido?',
  'Desconexion digital y teletrabajo',
  'Propiedad intelectual e inteligencia artificial',
]

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function handleSend(text: string) {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    }

    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      })
      const response: ChatResponse = await res.json()

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.brief_answer,
        timestamp: new Date().toISOString(),
        structured_response: response,
      }

      setMessages(prev => [...prev, assistantMsg])
    } catch {
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: 'Ha ocurrido un error al procesar tu consulta. Intentalo de nuevo.',
        timestamp: new Date().toISOString(),
      }
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-50 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M8 10h.01M12 10h.01M16 10h.01M9 16h6M21 12c0 4.97-4.03 9-9 9a9 9 0 01-4.36-1.11L3 21l1.11-4.64A9 9 0 013 12c0-4.97 4.03-9 9-9s9 4.03 9 9z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-neutral-900 mb-2">
                Asistente juridico
              </h2>
              <p className="text-neutral-600 max-w-md mx-auto mb-6">
                Consulta jurisprudencia en lenguaje natural. Las respuestas incluyen citas a resoluciones oficiales verificables.
              </p>
              <div className="bg-warning-50 border border-warning-500/20 rounded-lg p-3 max-w-md mx-auto mb-8">
                <p className="text-xs text-warning-700">
                  Este asistente no sustituye el asesoramiento juridico profesional. Verifique siempre las fuentes citadas.
                </p>
              </div>
              <p className="text-sm text-neutral-500 mb-3">Prueba con alguna de estas consultas:</p>
              <div className="flex flex-wrap gap-2 justify-center max-w-lg mx-auto">
                {EXAMPLES.map(ex => (
                  <button
                    key={ex}
                    onClick={() => handleSend(ex)}
                    className="px-3 py-2 text-sm bg-white border border-neutral-200 rounded-lg text-neutral-600
                      hover:bg-primary-50 hover:text-primary-700 hover:border-primary-200 transition-colors cursor-pointer text-left"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map(msg => (
                <div key={msg.id}>
                  {msg.role === 'user' ? (
                    <div className="flex justify-end">
                      <div className="bg-primary-600 text-white rounded-2xl rounded-br-md px-4 py-3 max-w-lg">
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    </div>
                  ) : msg.structured_response ? (
                    <AssistantResponse response={msg.structured_response} />
                  ) : (
                    <div className="flex justify-start">
                      <div className="bg-neutral-100 text-neutral-800 rounded-2xl rounded-bl-md px-4 py-3 max-w-lg">
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-neutral-100 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-neutral-200 bg-white p-4">
        <div className="max-w-3xl mx-auto">
          <ChatInput onSend={handleSend} disabled={loading} />
        </div>
      </div>
    </div>
  )
}
