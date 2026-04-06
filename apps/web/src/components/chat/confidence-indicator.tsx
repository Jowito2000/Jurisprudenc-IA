import { cn } from '@/lib/utils/cn'

interface ConfidenceIndicatorProps {
  level: 1 | 2 | 3 | 4 | 5
}

const LABELS: Record<number, string> = {
  1: 'Muy baja',
  2: 'Baja',
  3: 'Media',
  4: 'Alta',
  5: 'Muy alta',
}

export function ConfidenceIndicator({ level }: ConfidenceIndicatorProps) {
  return (
    <div className="flex items-center gap-2" title={`Confianza: ${LABELS[level]}`}>
      <span className="text-xs text-neutral-500">Confianza:</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          <div
            key={i}
            className={cn(
              'w-2.5 h-2.5 rounded-full',
              i <= level
                ? level >= 4 ? 'bg-success-500' : level >= 3 ? 'bg-warning-500' : 'bg-error-500'
                : 'bg-neutral-200'
            )}
          />
        ))}
      </div>
      <span className="text-xs text-neutral-500">{LABELS[level]}</span>
    </div>
  )
}
