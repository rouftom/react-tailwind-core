import { useEffect, useState } from 'react'

/**
 * Valeur qui ne suit la source qu'après un délai d'inactivité.
 *
 * Utilisé par la recherche du scheduler : la saisie reste immédiate (champ
 * contrôlé) alors que le filtrage ne part qu'une fois la frappe calmée. Un
 * `delay` de 0 (ou négatif) reste asynchrone d'un rendu, ce qui suffit à
 * regrouper plusieurs `setState` d'un même événement.
 */
export function useDebouncedValue<T>(value: T, delay = 200): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    if (delay <= 0) {
      setDebounced(value)
      return
    }

    const timer = setTimeout(() => setDebounced(value), delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
