import { useCallback, useSyncExternalStore } from 'react'

export interface UseMediaQueryOptions {
  /** Valeur renvoyée au rendu serveur et pendant l'hydratation. */
  defaultValue?: boolean
}

/**
 * `window.matchMedia` réactif, compatible SSR.
 *
 * `useSyncExternalStore` garantit la cohérence de l'hydratation : le serveur et
 * le premier rendu client utilisent `defaultValue`, puis la vraie valeur est
 * appliquée après abonnement - sans `useEffect` ni état intermédiaire.
 */
export function useMediaQuery(
  query: string,
  options: UseMediaQueryOptions = {}
): boolean {
  const { defaultValue = false } = options

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === 'undefined' || !window.matchMedia) {
        return () => {}
      }

      const mql = window.matchMedia(query)
      mql.addEventListener('change', onStoreChange)

      return () => mql.removeEventListener('change', onStoreChange)
    },
    [query]
  )

  const getSnapshot = useCallback(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return defaultValue
    }

    return window.matchMedia(query).matches
  }, [query, defaultValue])

  const getServerSnapshot = useCallback(() => defaultValue, [defaultValue])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
