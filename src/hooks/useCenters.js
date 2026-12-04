import { useCallback } from 'react'
import useFetch from '@/hooks/useFetch'
import { getCenters } from '@/services/centersService'

export default function useCenters({ enabled = true } = {}) {
  const fetcher = useCallback(({ signal }) => getCenters({ signal }), [])

  const { data, loading, error, reload } = useFetch(fetcher, {
    initialData: [],
    errorContext: 'centers',
    enabled,
  })

  return {
    centers: data || [],
    loading,
    error,
    reload,
  }
}
