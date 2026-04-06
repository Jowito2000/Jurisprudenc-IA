'use client'

import type { Resolution, ResolutionEnrichment, ResolutionSummary } from '@justicia/shared'
import { Tabs } from '@/components/ui/tabs'
import { TabFullText } from './tab-full-text'
import { TabSummary } from './tab-summary'
import { TabKeyFoundations } from './tab-key-foundations'
import { TabCitedNorms } from './tab-cited-norms'
import { TabHistory } from './tab-history'

interface DocumentTabsProps {
  resolution: Resolution
  enrichment?: ResolutionEnrichment
  related: ResolutionSummary[]
}

export function DocumentTabs({ resolution, enrichment, related }: DocumentTabsProps) {
  const tabs = [
    {
      id: 'texto',
      label: 'Texto completo',
      content: <TabFullText text={resolution.full_text} />,
    },
    {
      id: 'resumen',
      label: 'Resumen',
      content: <TabSummary enrichment={enrichment} />,
    },
    {
      id: 'fundamentos',
      label: 'Fundamentos clave',
      content: <TabKeyFoundations text={resolution.full_text} />,
    },
    {
      id: 'normas',
      label: 'Normas y resoluciones citadas',
      content: <TabCitedNorms resolution={resolution} enrichment={enrichment} />,
    },
    {
      id: 'historial',
      label: 'Historial y relacionados',
      content: <TabHistory resolution={resolution} enrichment={enrichment} related={related} />,
    },
  ]

  return <Tabs tabs={tabs} defaultTab="texto" />
}
