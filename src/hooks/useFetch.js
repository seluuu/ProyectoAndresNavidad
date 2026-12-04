import { useCallback, useEffect, useState } from 'react'
import { mapApiError } from '@/utils/errors'

export default function useFetch(fetcher, { initialData = null, errorContext = 'default', enabled = true } = {}) {
  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(enabled)
  const [error, setError] = useState('')
  const [reloadTick, setReloadTick] = useState(0)

  const reload = useCallback(() => {
    setReloadTick((prev) => prev + 1)
  }, [])

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    const controller = new AbortController()
    let active = true

    Promise.resolve()
      .then(() => {
        if (!active) return null
        setLoading(true)
        setError('')
        return fetcher({ signal: controller.signal })
      })
      .then((result) => {
        if (!active || controller.signal.aborted) return
        setData(result)
      })
      .catch((err) => {
        if (!active || controller.signal.aborted || err?.code === 'ERR_CANCELED') return
        setError(mapApiError(err, errorContext))
      })
      .finally(() => {
        if (active && !controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [fetcher, errorContext, enabled, reloadTick])

  return {
    data,
    loading: enabled ? loading : false,
    error: enabled ? error : '',
    reload,
  }
}
