export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  structured_response?: ChatResponse
}

export interface ChatResponse {
  brief_answer: string
  legal_criteria: string[]
  cited_resolutions: CitedResolution[]
  relevant_fragments: RelevantFragment[]
  confidence_level: 1 | 2 | 3 | 4 | 5
  disclaimer: string
}

export interface CitedResolution {
  document_id: string
  title: string
  court: string
  date: string
  ecli: string
  roj: string
  relevant_excerpt: string
}

export interface RelevantFragment {
  text: string
  source_document_id: string
  source_title: string
  source_ecli: string
}
