import type { MetadataRoute } from 'next'
import { MOCK_RESOLUTIONS } from '@/lib/services/mock/data/resolutions'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://justicia.es'

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/buscar`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/asistente`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/explorar`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/aviso-legal`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/privacidad`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/cookies`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/condiciones`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ]

  const resolutionPages: MetadataRoute.Sitemap = MOCK_RESOLUTIONS.map(r => ({
    url: `${baseUrl}/resolucion/${r.document_id}`,
    lastModified: new Date(r.publication_date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...resolutionPages]
}
