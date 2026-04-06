import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { documentService } from '@/lib/services'
import { getResolutionTypeLabel } from '@justicia/shared'
import { DocumentTabs } from '@/components/document/document-tabs'
import { SidePanel } from '@/components/document/side-panel'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const doc = await documentService.getById(id)
  if (!doc) return { title: 'Resolucion no encontrada' }

  return {
    title: `${getResolutionTypeLabel(doc.resolution_type)} ${doc.roj}`,
    description: doc.summary_official.slice(0, 160),
  }
}

export default async function ResolucionPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const doc = await documentService.getById(id)

  if (!doc) notFound()

  const related = await documentService.getRelated(id)

  return (
    <div className="container-app py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900">
          {getResolutionTypeLabel(doc.resolution_type)} {doc.roj}
        </h1>
        <p className="text-sm text-neutral-500 mt-1">{doc.court_name}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-xl border border-neutral-200 shadow-card">
            <DocumentTabs
              resolution={doc}
              enrichment={doc.enrichment}
              related={related}
            />
          </div>
        </div>
        <div className="lg:w-80 shrink-0">
          <SidePanel resolution={doc} />
        </div>
      </div>
    </div>
  )
}
