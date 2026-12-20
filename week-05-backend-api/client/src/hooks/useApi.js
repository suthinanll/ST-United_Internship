import { useCallback, useEffect, useState } from 'react'

/**
 * Runs `load` when the page opens and tracks its loading and error states.
 * Wrap `load` in useCallback, or define it outside the component.
 */
export function useApi(load) {
  const [state, setState] = useState({ data: null, error: null, loading: true })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false // true once the page changed, so late answers are dropped
    setState({ data: null, error: null, loading: true })
    load().then(
      (data) => !ignore && setState({ data, error: null, loading: false }),
      (error) => !ignore && setState({ data: null, error, loading: false }),
    )
    return () => {
      ignore = true
    }
  }, [load, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  /** Updates the loaded data on screen without calling the API again. */
  const setData = useCallback(
    (update) => setState((current) => ({ ...current, data: update(current.data) })),
    [],
  )

  return { ...state, retry, setData }
}
