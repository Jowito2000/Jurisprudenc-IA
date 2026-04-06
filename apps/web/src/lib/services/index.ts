import { MockSearchService } from './mock/search-service'
import { MockDocumentService } from './mock/document-service'
import { MockChatService } from './mock/chat-service'
import { MockBrowseService } from './mock/browse-service'

export const searchService = new MockSearchService()
export const documentService = new MockDocumentService()
export const chatService = new MockChatService()
export const browseService = new MockBrowseService()
