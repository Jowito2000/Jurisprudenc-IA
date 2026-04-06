import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="container-app py-24 text-center">
      <h1 className="text-6xl font-bold text-neutral-300 mb-4">404</h1>
      <h2 className="text-xl font-semibold text-neutral-900 mb-2">Pagina no encontrada</h2>
      <p className="text-neutral-600 mb-8 max-w-md mx-auto">
        La pagina que buscas no existe. Prueba a buscar lo que necesitas en nuestro buscador de jurisprudencia.
      </p>
      <div className="flex gap-3 justify-center">
        <Link href="/">
          <Button variant="secondary">Inicio</Button>
        </Link>
        <Link href="/buscar">
          <Button>Buscar jurisprudencia</Button>
        </Link>
      </div>
    </div>
  )
}
