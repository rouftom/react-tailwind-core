import { afterEach, describe, expect, test } from 'bun:test'

import { act, cleanup, renderHook } from '@testing-library/react'

import { useControllableState } from '../hooks/useControllableState'
import { useMediaQuery } from '../hooks/useMediaQuery'

afterEach(cleanup)

describe('useControllableState', () => {
  test('fonctionne en non contrôlé', () => {
    const changes: number[] = []
    const { result } = renderHook(() =>
      useControllableState({
        defaultValue: 0,
        onChange: value => changes.push(value)
      })
    )

    act(() => result.current[1](1))
    act(() => result.current[1](previous => previous + 1))

    expect(result.current[0]).toBe(2)
    expect(changes).toEqual([1, 2])
  })

  test('en contrôlé, la valeur vient de la prop', () => {
    const { result, rerender } = renderHook(
      ({ value }: { value: number }) =>
        useControllableState({ value, defaultValue: 0 }),
      { initialProps: { value: 5 } }
    )

    act(() => result.current[1](9))
    expect(result.current[0]).toBe(5)

    rerender({ value: 9 })
    expect(result.current[0]).toBe(9)
  })
})

describe('useMediaQuery', () => {
  const originalMatchMedia = window.matchMedia

  afterEach(() => {
    window.matchMedia = originalMatchMedia
  })

  test('suit le résultat de matchMedia', () => {
    window.matchMedia = ((query: string) => ({
      matches: query === '(min-width: 640px)',
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {}
    })) as unknown as typeof window.matchMedia

    const { result } = renderHook(() => useMediaQuery('(min-width: 640px)'))

    expect(result.current).toBe(true)
  })

  test('renvoie defaultValue sans matchMedia (SSR)', () => {
    window.matchMedia = undefined as unknown as typeof window.matchMedia

    const { result } = renderHook(() =>
      useMediaQuery('(min-width: 640px)', { defaultValue: true })
    )

    expect(result.current).toBe(true)
  })
})
