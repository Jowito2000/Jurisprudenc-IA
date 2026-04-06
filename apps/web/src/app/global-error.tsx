'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="es">
      <body className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center px-4">
          <h1 className="text-2xl font-bold text-neutral-900 mb-2">Error inesperado</h1>
          <p className="text-neutral-600 mb-6">
            Ha ocurrido un error inesperado. Disculpa las molestias.
          </p>
          <button
            onClick={reset}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Reintentar
          </button>
        </div>
      </body>
    </html>
  )
}
