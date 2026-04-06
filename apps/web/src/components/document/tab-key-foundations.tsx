interface TabKeyFoundationsProps {
  text: string
}

export function TabKeyFoundations({ text }: TabKeyFoundationsProps) {
  const lines = text.split('\n')
  const foundations: { title: string; content: string }[] = []
  let current: { title: string; content: string } | null = null

  for (const line of lines) {
    const trimmed = line.trim()
    if (/^(PRIMERO|SEGUNDO|TERCERO|CUARTO|QUINTO)\.-/.test(trimmed) ||
        /^(\d+)\.\s/.test(trimmed)) {
      if (current) foundations.push(current)
      const parts = trimmed.split(/\.-\s*/)
      current = {
        title: parts[0] + '.',
        content: parts.slice(1).join('.- '),
      }
    } else if (current && trimmed) {
      current.content += ' ' + trimmed
    }
  }
  if (current) foundations.push(current)

  if (foundations.length === 0) {
    return (
      <div className="py-8 text-center text-neutral-500">
        <p>No se han podido extraer los fundamentos clave de esta resolucion.</p>
      </div>
    )
  }

  return (
    <div className="py-6 space-y-4">
      <p className="text-sm text-neutral-500 mb-4">
        Fundamentos juridicos extraidos del texto de la resolucion.
      </p>
      {foundations.map((f, i) => (
        <div key={i} className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="flex items-start gap-3">
            <span className="shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold">
              {i + 1}
            </span>
            <div>
              <h4 className="text-sm font-semibold text-neutral-900 mb-2">{f.title}</h4>
              <p className="text-sm text-neutral-700 leading-relaxed">{f.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
