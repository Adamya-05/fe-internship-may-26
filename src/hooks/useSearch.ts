import { useState, useEffect } from 'react'
import type { Item } from '../types'
import { searchItems } from '../services/mockApi'

export interface UseSearchReturn {
  query: string
  setQuery: (q: string) => void
  results: Item[]
  isLoading: boolean
  error: string | null
}

export function useSearch(): UseSearchReturn {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Item[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const timer = setTimeout(() => {
      setIsLoading(true)
      setError(null)

      searchItems(query)
        .then((items) => {
          if (cancelled) return
          setIsLoading(false)
          setResults(items)
        })
        .catch((err) => {
          if (cancelled) return
          setIsLoading(false)
          setError(err instanceof Error ? err.message : 'Search failed')
        })
    }, 300)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query])

  return { query, setQuery, results, isLoading, error }
}
