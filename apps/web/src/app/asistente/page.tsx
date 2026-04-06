import type { Metadata } from 'next'
import { ChatInterface } from '@/components/chat/chat-interface'

export const metadata: Metadata = {
  title: 'Asistente juridico',
  description: 'Consulta jurisprudencia espanola en lenguaje natural con respuestas fundamentadas en resoluciones oficiales.',
}

export default function AsistentePage() {
  return <ChatInterface />
}
