import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { api } from '@/lib/api'
import type { PipelineRunResult } from '@/types'

interface PipelineRunsState {
  query: string
  setQuery: (q: string) => void
  original: PipelineRunResult | null
  optimized: PipelineRunResult | null
  loadingOriginal: boolean
  loadingOptimized: boolean
  errorOriginal: string | null
  errorOptimized: string | null
  runOriginal: () => Promise<void>
  runOptimized: () => Promise<void>
  runBoth: () => Promise<void>
}

const PipelineRunsContext = createContext<PipelineRunsState | null>(null)

const DEFAULT_QUERY = 'Who is the current CEO of Google, and what is their strategy for AI infrastructure?'

export function PipelineRunsProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState(DEFAULT_QUERY)
  const [original, setOriginal] = useState<PipelineRunResult | null>(null)
  const [optimized, setOptimized] = useState<PipelineRunResult | null>(null)
  const [loadingOriginal, setLoadingOriginal] = useState(false)
  const [loadingOptimized, setLoadingOptimized] = useState(false)
  const [errorOriginal, setErrorOriginal] = useState<string | null>(null)
  const [errorOptimized, setErrorOptimized] = useState<string | null>(null)

  const runOriginal = useCallback(async () => {
    setLoadingOriginal(true)
    setErrorOriginal(null)
    try {
      const res = await api.runOriginal(query)
      setOriginal(res)
    } catch (e) {
      setErrorOriginal(e instanceof Error ? e.message : 'Failed to run pipeline')
    } finally {
      setLoadingOriginal(false)
    }
  }, [query])

  const runOptimized = useCallback(async () => {
    setLoadingOptimized(true)
    setErrorOptimized(null)
    try {
      const res = await api.runOptimized(query)
      setOptimized(res)
    } catch (e) {
      setErrorOptimized(e instanceof Error ? e.message : 'Failed to run pipeline')
    } finally {
      setLoadingOptimized(false)
    }
  }, [query])

  const runBoth = useCallback(async () => {
    await Promise.all([runOriginal(), runOptimized()])
  }, [runOriginal, runOptimized])

  const value = useMemo(
    () => ({
      query,
      setQuery,
      original,
      optimized,
      loadingOriginal,
      loadingOptimized,
      errorOriginal,
      errorOptimized,
      runOriginal,
      runOptimized,
      runBoth,
    }),
    [
      query,
      original,
      optimized,
      loadingOriginal,
      loadingOptimized,
      errorOriginal,
      errorOptimized,
      runOriginal,
      runOptimized,
      runBoth,
    ]
  )

  return <PipelineRunsContext.Provider value={value}>{children}</PipelineRunsContext.Provider>
}

export function usePipelineRuns() {
  const ctx = useContext(PipelineRunsContext)
  if (!ctx) throw new Error('usePipelineRuns must be used within a PipelineRunsProvider')
  return ctx
}
