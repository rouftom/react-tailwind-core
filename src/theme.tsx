import { createElement, useEffect } from 'react'
import type { CSSProperties, ElementType, ReactNode } from 'react'

import { createTokens, tokensToCssText, tokensToCssVars } from './tokens'
import type { DeepPartial, ThemeTokens } from './tokens'

export interface ThemeProviderProps {
  /** Jetons complets (prioritaires sur `tokens`). */
  theme?: ThemeTokens
  /** Surcharges appliquées aux jetons par défaut. */
  tokens?: DeepPartial<ThemeTokens>
  /**
   * Écrit les variables sur `<html>` via une balise `<style>` : tous les
   * composants de la page héritent du thème, y compris les portails rendus
   * hors du conteneur React.
   */
  global?: boolean
  /** Pose `color-scheme` pour les contrôles natifs (champs date/heure). */
  colorScheme?: 'light' | 'dark'
  /** Élément hôte quand `global` est faux. Défaut : `div`. */
  as?: ElementType
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/**
 * Applique les jetons `--rt-*` à un sous-arbre.
 *
 * Les libs Tailwind ne lisent que des variables CSS : poser le thème sur un
 * ancêtre commun suffit à uniformiser scheduler, uploader et webcam, sans
 * passer un objet de thème à chaque composant.
 *
 * ```tsx
 * <ThemeProvider global theme={createTokens({ color: { primary: '#16a34a' } })}>
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({
  theme,
  tokens,
  global = false,
  colorScheme,
  as = 'div',
  className,
  style,
  children
}: ThemeProviderProps) {
  const resolved = theme ?? createTokens(tokens)

  // La règle CSS suffit au premier rendu (et en SSR), mais `applyTheme` des
  // démos pose `color-scheme` en style inline sur `<html>` : on aligne
  // l'élément racine pour que le changement de thème gagne.
  useEffect(() => {
    if (!global || !colorScheme || typeof document === 'undefined') return

    document.documentElement.style.colorScheme = colorScheme
  }, [global, colorScheme])

  if (global) {
    const scope = colorScheme
      ? `${tokensToCssText(resolved)}\n:root { color-scheme: ${colorScheme}; }`
      : tokensToCssText(resolved)

    return (
      <>
        <style data-rt-theme="">{scope}</style>
        {children}
      </>
    )
  }

  const vars = tokensToCssVars(resolved) as CSSProperties

  return createElement(
    as,
    {
      'data-rt-theme': '',
      className,
      style: { ...vars, colorScheme, ...style }
    },
    children
  )
}
