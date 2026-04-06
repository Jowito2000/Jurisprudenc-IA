import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function ResolucionNotFound() {
  return (
    <div className="container-app py-16 text-center">
      <h2 className="text-2xl font-bold text-neutral-900 mb-2">Resolucion no encontrada</h2>
      <p className="text-neutral-600 mb-6">La resolucion que buscas no existe o ha sido eliminada.</p>
      <Link href="/buscar">
        <Button>Volver al buscador</Button>
      </Link>
    </div>
  )
}
