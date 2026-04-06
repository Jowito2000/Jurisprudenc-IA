'use client'

import { useState } from 'react'
import type { Resolution } from '@justicia/shared'
import { getCourtAbbreviation, getJurisdictionLabel, getResolutionTypeLabel } from '@justicia/shared'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { formatDate } from '@/lib/utils/format-date'

interface SidePanelProps {
  resolution: Resolution
}

export function SidePanel({ resolution }: SidePanelProps) {
  const [citeOpen, setCiteOpen] = useState(false)
  const [copied, setCopied] = useState('')

  async function copyText(text: string, label: string) {
    await navigator.clipboard.writeText(text)
    setCopied(label)
    setTimeout(() => setCopied(''), 2000)
  }

  const citeLegal = `${getResolutionTypeLabel(resolution.resolution_type)} del ${resolution.court_name}, de ${formatDate(resolution.resolution_date)} (${resolution.ecli})`

  return (
    <>
      <aside className="bg-white rounded-xl border border-neutral-200 shadow-card p-5 space-y-5 lg:sticky lg:top-20">
        <h2 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider">
          Informacion
        </h2>

        <div className="space-y-3">
          <InfoRow label="Tribunal" value={resolution.court_name} />
          <InfoRow label="Nivel">
            <Badge variant="primary">{getCourtAbbreviation(resolution.court_level)}</Badge>
          </InfoRow>
          {resolution.chamber && <InfoRow label="Sala" value={resolution.chamber} />}
          <InfoRow label="Jurisdiccion" value={getJurisdictionLabel(resolution.jurisdiction_order)} />
          <InfoRow label="Tipo" value={getResolutionTypeLabel(resolution.resolution_type)} />
          {resolution.ponente && <InfoRow label="Ponente" value={resolution.ponente} />}
          <InfoRow label="Fecha" value={formatDate(resolution.resolution_date)} />
          <InfoRow label="Territorio" value={resolution.territory} />

          <div className="pt-2 border-t border-neutral-100">
            <CopyableField
              label="ECLI"
              value={resolution.ecli}
              onCopy={() => copyText(resolution.ecli, 'ecli')}
              copied={copied === 'ecli'}
            />
            <CopyableField
              label="ROJ"
              value={resolution.roj}
              onCopy={() => copyText(resolution.roj, 'roj')}
              copied={copied === 'roj'}
            />
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-neutral-100">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => copyText(window.location.href, 'link')}
          >
            {copied === 'link' ? 'Enlace copiado' : 'Compartir enlace'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setCiteOpen(true)}
          >
            Citar resolucion
          </Button>
          {resolution.source_url && (
            <a
              href={resolution.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button variant="ghost" size="sm" className="w-full">
                Ver en fuente oficial ↗
              </Button>
            </a>
          )}
        </div>

        <div className="pt-2 border-t border-neutral-100">
          <p className="text-xs text-neutral-400">
            Fuente: {resolution.source_system}
            {resolution.is_anonymized && ' · Anonimizada'}
          </p>
        </div>
      </aside>

      <Dialog open={citeOpen} onClose={() => setCiteOpen(false)} title="Citar resolucion">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-neutral-500 mb-1">Formato juridico</p>
            <div className="bg-neutral-50 rounded-lg p-3 text-sm text-neutral-700">
              {citeLegal}
            </div>
            <button
              onClick={() => copyText(citeLegal, 'cite')}
              className="text-xs text-primary-600 hover:text-primary-700 mt-1 cursor-pointer"
            >
              {copied === 'cite' ? 'Copiado' : 'Copiar'}
            </button>
          </div>
          <div>
            <p className="text-xs font-medium text-neutral-500 mb-1">ECLI</p>
            <div className="bg-neutral-50 rounded-lg p-3 text-sm text-neutral-700 font-mono">
              {resolution.ecli}
            </div>
          </div>
        </div>
      </Dialog>
    </>
  )
}

function InfoRow({ label, value, children }: { label: string; value?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs font-medium text-neutral-500">{label}</span>
      {children || <span className="text-sm text-neutral-800">{value}</span>}
    </div>
  )
}

function CopyableField({
  label,
  value,
  onCopy,
  copied,
}: {
  label: string
  value: string
  onCopy: () => void
  copied: boolean
}) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex flex-col min-w-0">
        <span className="text-xs font-medium text-neutral-500">{label}</span>
        <span className="text-xs text-neutral-700 font-mono truncate">{value}</span>
      </div>
      <button
        onClick={onCopy}
        className="text-xs text-primary-600 hover:text-primary-700 shrink-0 ml-2 cursor-pointer"
        aria-label={`Copiar ${label}`}
      >
        {copied ? '✓' : 'Copiar'}
      </button>
    </div>
  )
}
