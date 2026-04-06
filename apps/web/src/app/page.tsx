import Link from 'next/link'
import { SearchBar } from '@/components/search/search-bar'
import { ResultCard } from '@/components/search/result-card'
import { searchService } from '@/lib/services'

export default async function Home() {
  const recent = await searchService.search({ sort_by: 'date_desc', page_size: 4 })

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-primary-900 via-primary-800 to-primary-700 text-white">
        <div className="container-app py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            justic<span className="text-accent-400">IA</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-200 max-w-2xl mx-auto mb-10 text-balance">
            Jurisprudencia espanola con inteligencia artificial.
            Busca, explora y consulta resoluciones de fuentes oficiales.
          </p>
          <div className="max-w-3xl mx-auto">
            <SearchBar size="large" autoFocus />
          </div>
        </div>
      </section>

      {/* 3 Entry Points */}
      <section className="container-app -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <EntryCard
            href="/buscar"
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" strokeLinecap="round" />
              </svg>
            }
            title="Buscar jurisprudencia"
            description="Busqueda avanzada con filtros por tribunal, jurisdiccion, fecha, ponente y normativa citada"
          />
          <EntryCard
            href="/asistente"
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path d="M8 10h.01M12 10h.01M16 10h.01M9 16h6M21 12c0 4.97-4.03 9-9 9a9 9 0 01-4.36-1.11L3 21l1.11-4.64A9 9 0 013 12c0-4.97 4.03-9 9-9s9 4.03 9 9z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            title="Preguntar al asistente"
            description="Consulta en lenguaje natural con respuestas fundamentadas en resoluciones oficiales"
          />
          <EntryCard
            href="/explorar"
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            title="Explorar por materia"
            description="Navega la jurisprudencia organizada por ramas del derecho y materias juridicas"
          />
        </div>
      </section>

      {/* Recent Resolutions */}
      <section className="container-app py-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-neutral-900">
            Ultimas resoluciones
          </h2>
          <Link
            href="/buscar?sort_by=date_desc"
            className="text-sm font-medium text-primary-600 hover:text-primary-700 no-underline"
          >
            Ver todas →
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {recent.items.map(item => (
            <ResultCard key={item.document_id} result={item} compact />
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-neutral-100 border-t border-neutral-200">
        <div className="container-app py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <StatItem value="12" label="Resoluciones indexadas" />
            <StatItem value="5" label="Tribunales" />
            <StatItem value="6" label="Jurisdicciones" />
            <StatItem value="3" label="Fuentes oficiales" />
          </div>
          <p className="text-xs text-neutral-500 text-center mt-6">
            Datos procedentes de CENDOJ (CGPJ), Tribunal Constitucional y BOE.
            Esta plataforma no constituye asesoramiento juridico profesional.
          </p>
        </div>
      </section>
    </div>
  )
}

function EntryCard({
  href,
  icon,
  title,
  description,
}: {
  href: string
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <Link
      href={href}
      className="bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-elevated
        transition-all p-6 flex flex-col gap-3 no-underline group"
    >
      <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center
        group-hover:bg-primary-100 transition-colors">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-neutral-900">{title}</h3>
      <p className="text-sm text-neutral-600 leading-relaxed">{description}</p>
    </Link>
  )
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-3xl font-bold text-primary-700">{value}</p>
      <p className="text-sm text-neutral-600 mt-1">{label}</p>
    </div>
  )
}
