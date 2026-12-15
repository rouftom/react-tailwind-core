import { useCallback, useRef, useState } from 'react'

export interface UseControllableStateOptions<T> {
  /** Valeur contrôlée. Si `undefined`, le hook gère son propre état. */
  value?: T
  /** Valeur initiale du mode non contrôlé. */
  defaultValue: T
  /** Appelé à chaque changement, contrôlé ou non. */
  onChange?: (value: T) => void
}

/**
 * État « contrôlable » : le composant fonctionne en contrôlé (`value` +
 * `onChange`) comme en non contrôlé (`defaultValue`), sans bifurcation dans le
 * code appelant.
 *
 * Le callback est lu via une ref pour ne pas recréer le setter à chaque rendu
 * (les composants mémoïsés en aval ne se re-rendent pas inutilement).
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange
}: UseControllableStateOptions<T>): [T, (next: T | ((prev: T) => T)) => void] {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const isControlled = value !== undefined
  const currentValue = isControlled ? (value as T) : uncontrolledValue

  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved =
        typeof next === 'function'
          ? (next as (prev: T) => T)(currentValue)
          : next

      if (!isControlled) {
        setUncontrolledValue(resolved)
      }

      onChangeRef.current?.(resolved)
    },
    [currentValue, isControlled]
  )

  return [currentValue, setValue]
}
