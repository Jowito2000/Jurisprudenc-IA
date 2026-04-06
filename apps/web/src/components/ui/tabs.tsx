'use client'

import { cn } from '@/lib/utils/cn'
import { useState, useId, type ReactNode, type KeyboardEvent } from 'react'

interface Tab {
  id: string
  label: string
  content: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  defaultTab?: string
  className?: string
}

export function Tabs({ tabs, defaultTab, className }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id)
  const baseId = useId()

  function handleKeyDown(e: KeyboardEvent, index: number) {
    let nextIndex = index
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length
    } else if (e.key === 'Home') {
      nextIndex = 0
    } else if (e.key === 'End') {
      nextIndex = tabs.length - 1
    } else {
      return
    }
    e.preventDefault()
    setActiveTab(tabs[nextIndex].id)
    const btn = document.getElementById(`${baseId}-tab-${tabs[nextIndex].id}`)
    btn?.focus()
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Pestanas"
        className="flex border-b border-neutral-200 overflow-x-auto"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={`${baseId}-tab-${tab.id}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`${baseId}-panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              'px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer',
              'border-b-2 -mb-px',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset',
              activeTab === tab.id
                ? 'border-primary-600 text-primary-700'
                : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map(tab => (
        <div
          key={tab.id}
          id={`${baseId}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={activeTab !== tab.id}
          tabIndex={0}
          className="focus-visible:outline-none"
        >
          {activeTab === tab.id && tab.content}
        </div>
      ))}
    </div>
  )
}
