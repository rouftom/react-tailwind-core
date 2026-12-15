import { useEffect, useLayoutEffect } from 'react'

/**
 * `useLayoutEffect` côté navigateur, `useEffect` côté serveur.
 *
 * Évite l'avertissement React au rendu SSR (React 19 hydrate sans exécuter les
 * layout effects, mais le warning reste émis pour `useLayoutEffect`).
 */
export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect
