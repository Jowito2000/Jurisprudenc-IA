'use client'

import { useState, useRef, useEffect, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { SearchSuggestion } from '@justicia/shared'

const EXAMPLE_QUERIES = [
  'clausula suelo',
  'despido improcedente',
  'derecho al olvido',
  'custodia compartida',
  'Art. 24 CE',
]

interface SearchBarProps {
  defaultValue?: string
  autoFocus?: boolean
  size?: 'default' | 'large'
}

export function SearchBar({ defaultValue = '', autoFocus = false, size = 'default' }: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue)
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    setQuery(defaultValue)
  }, [defaultValue])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    setShowSuggestions(false)
    router.push(`/buscar?q=${encodeURIComponent(query.trim())}`)
  }

  function handleInput(value: string) {
    setQuery(value)
    setSelectedIndex(-1)

    if (timerRef.current) clearTimeout(timerRef.current)

    if (value.length < 2) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }

    timerRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search/suggestions?q=${encodeURIComponent(value)}`)
        const data = await res.json()
        setSuggestions(data)
        setShowSuggestions(data.length > 0)
      } catch {
        setSuggestions([])
      }
    }, 200)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!showSuggestions) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(i => Math.min(i + 1, suggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(i => Math.max(i - 1, -1))
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault()
      const s = suggestions[selectedIndex]
      setQuery(s.text)
      setShowSuggestions(false)
      router.push(`/buscar?q=${encodeURIComponent(s.text)}`)
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
    }
  }

  const isLarge = size === 'large'

  return (
    <div className="w-full relative">
      <form onSubmit={handleSubmit} role="search">
        <div className="relative">
          <svg
            className={`absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 ${isLarge ? 'w-6 h-6' : 'w-5 h-5'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={e => handleInput(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            onKeyDown={handleKeyDown}
            placeholder="Busca por concepto, articulo, ECLI, ROJ, ponente, tribunal o pregunta en lenguaje natural"
            autoFocus={autoFocus}
            className={`w-full bg-white border border-neutral-300 rounded-xl shadow-card transition-shadow
              focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:shadow-elevated
              placeholder:text-neutral-400 text-neutral-800
              ${isLarge ? 'pl-14 pr-32 py-5 text-lg' : 'pl-12 pr-28 py-3 text-sm'}`}
            aria-label="Buscar jurisprudencia"
            aria-autocomplete="list"
            aria-controls="search-suggestions"
            aria-expanded={showSuggestions}
          />
          <button
            type="submit"
            className={`absolute right-2 top-1/2 -translate-y-1/2 bg-primary-600 text-white font-medium rounded-lg
              hover:bg-primary-700 transition-colors cursor-pointer
              ${isLarge ? 'px-6 py-3 text-base' : 'px-4 py-2 text-sm'}`}
          >
            Buscar
          </button>
        </div>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul
          id="search-suggestions"
          role="listbox"
          className="absolute z-30 top-full mt-1 w-full bg-white rounded-xl border border-neutral-200 shadow-elevated overflow-hidden"
        >
          {suggestions.map((s, i) => (
            <li
              key={`${s.type}-${s.text}`}
              role="option"
              aria-selected={i === selectedIndex}
              onMouseDown={() => {
                setQuery(s.text)
                setShowSuggestions(false)
                router.push(`/buscar?q=${encodeURIComponent(s.text)}`)
              }}
              className={`px-4 py-2.5 text-sm cursor-pointer flex items-center gap-3
                ${i === selectedIndex ? 'bg-primary-50 text-primary-700' : 'text-neutral-700 hover:bg-neutral-50'}`}
            >
              <span className="text-xs text-neutral-400 uppercase w-14 shrink-0">{s.type}</span>
              <span>{s.text}</span>
            </li>
          ))}
        </ul>
      )}

      {!query && size === 'large' && (
        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {EXAMPLE_QUERIES.map(eq => (
            <button
              key={eq}
              type="button"
              onClick={() => {
                setQuery(eq)
                router.push(`/buscar?q=${encodeURIComponent(eq)}`)
              }}
              className="px-3 py-1.5 text-sm bg-white border border-neutral-200 rounded-full text-neutral-600
                hover:bg-primary-50 hover:text-primary-700 hover:border-primary-200 transition-colors cursor-pointer"
            >
              {eq}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
