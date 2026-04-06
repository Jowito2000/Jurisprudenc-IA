import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-auto no-print">
      <div className="container-app py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Navegacion
            </h3>
            <ul className="space-y-2">
              <li><Link href="/buscar" className="text-sm text-neutral-400 hover:text-white no-underline transition-colors">Buscar jurisprudencia</Link></li>
              <li><Link href="/asistente" className="text-sm text-neutral-400 hover:text-white no-underline transition-colors">Asistente juridico</Link></li>
              <li><Link href="/explorar" className="text-sm text-neutral-400 hover:text-white no-underline transition-colors">Explorar por materia</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              <li><Link href="/aviso-legal" className="text-sm text-neutral-400 hover:text-white no-underline transition-colors">Aviso legal</Link></li>
              <li><Link href="/privacidad" className="text-sm text-neutral-400 hover:text-white no-underline transition-colors">Politica de privacidad</Link></li>
              <li><Link href="/cookies" className="text-sm text-neutral-400 hover:text-white no-underline transition-colors">Politica de cookies</Link></li>
              <li><Link href="/condiciones" className="text-sm text-neutral-400 hover:text-white no-underline transition-colors">Condiciones de uso</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Fuentes oficiales
            </h3>
            <ul className="space-y-2">
              <li><span className="text-sm text-neutral-400">CENDOJ (CGPJ)</span></li>
              <li><span className="text-sm text-neutral-400">Tribunal Constitucional</span></li>
              <li><span className="text-sm text-neutral-400">BOE</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-neutral-500">justic</span>
              <span className="text-sm font-bold text-accent-500">IA</span>
            </div>
            <p className="text-xs text-neutral-500 text-center sm:text-right max-w-md">
              Esta plataforma no constituye asesoramiento juridico profesional individualizado.
              Verifique siempre las fuentes oficiales. Datos procedentes de fuentes publicas.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
