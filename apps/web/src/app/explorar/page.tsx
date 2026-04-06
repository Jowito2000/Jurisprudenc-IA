import type { Metadata } from 'next'
import { browseService } from '@/lib/services'
import { TopicTree } from '@/components/browse/topic-tree'

export const metadata: Metadata = {
  title: 'Explorar por materia',
  description: 'Navega la jurisprudencia espanola organizada por ramas del derecho y materias juridicas.',
}

export default async function ExplorarPage() {
  const topics = await browseService.getTopicTree()

  return (
    <div className="container-app py-8">
      <h1 className="text-2xl font-bold text-neutral-900 mb-2">Explorar por materia</h1>
      <p className="text-neutral-600 mb-8">
        Navega la jurisprudencia organizada por ramas del derecho. Selecciona una materia para ver las resoluciones relacionadas.
      </p>
      <TopicTree topics={topics} />
    </div>
  )
}
