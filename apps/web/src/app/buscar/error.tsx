'use client'

import { Button } from '@/components/ui/button'

export default function BuscarError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="container-app py-16 text-center">
      <h2 className="text-xl font-semibold text-neutral-900 mb-2">Error en la busqueda</h2>
      <p className="text-neutral-600 mb-6">{error.message || 'Ha ocurrido un error inesperado.'}</p>
      <Button onClick={reset}>Reintentar</Button>
    </div>
  )
}
