interface TabFullTextProps {
  text: string
}

export function TabFullText({ text }: TabFullTextProps) {
  const sections = text.split('\n').filter(l => l.trim())

  return (
    <div className="py-6 prose-legal max-w-none">
      {sections.map((line, i) => {
        const trimmed = line.trim()
        if (/^(SENTENCIA|FALLO|ANTECEDENTES|FUNDAMENTOS)/.test(trimmed)) {
          return (
            <h3 key={i} className="text-lg font-bold mt-8 mb-3 text-neutral-900 first:mt-0">
              {trimmed}
            </h3>
          )
        }
        if (/^(PRIMERO|SEGUNDO|TERCERO|CUARTO|QUINTO|I\.|II\.|III\.|IV\.)/.test(trimmed)) {
          return (
            <p key={i} className="mb-4 font-serif text-neutral-800 leading-relaxed">
              <strong className="text-neutral-900">{trimmed.split('.-')[0]}.-</strong>
              {trimmed.split('.-').slice(1).join('.-')}
            </p>
          )
        }
        return (
          <p key={i} className="mb-4 font-serif text-neutral-800 leading-relaxed">
            {trimmed}
          </p>
        )
      })}
    </div>
  )
}
