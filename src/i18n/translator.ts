import { createContext, useContext } from 'react'

import { getMessages } from './messages'
import type { CommonMessages } from './messages'

/**
 * Surcharges de messages : les clés communes, plus n'importe quelle clé propre
 * à un composant (`t('uploader.drop')` par exemple).
 */
export type MessageOverrides = Partial<CommonMessages> &
  Record<string, string | undefined>

export type Translator = (
  key: string,
  values?: Record<string, string | number>
) => string

const INTERPOLATION = /\{(\w+)\}/g

function interpolate(
  template: string,
  values?: Record<string, string | number>
): string {
  if (!values) return template

  return template.replace(INTERPOLATION, (match, name: string) =>
    name in values ? String(values[name]) : match
  )
}

/**
 * Traducteur minimal, sans dépendance i18n externe.
 *
 * Ordre de résolution : surcharges de l'appelant → dictionnaire de la locale →
 * anglais → clé brute. Les libellés embarqués viennent de `MESSAGES` ; un
 * composant peut surcharger n'importe quelle clé ou en ajouter.
 *
 * ```ts
 * const t = createTranslator('fr', { month: 'Période' })
 * t('month')        // 'Période'
 * t('allDay')       // 'Journée entière'
 * t('absent.key')   // 'absent.key'
 * ```
 */
export function createTranslator(
  locale?: string,
  overrides: MessageOverrides = {}
): Translator {
  const messages = getMessages(locale) as unknown as Record<
    string,
    string | undefined
  >

  return (key, values) => {
    const template = overrides[key] ?? messages[key]

    return interpolate(template ?? key, values)
  }
}

/**
 * Traducteur courant. Le défaut anglais permet de monter un composant isolé
 * (test, storybook) sans provider.
 */
export const TranslatorContext = createContext<Translator>(
  createTranslator('en')
)

export function useTranslator(): Translator {
  return useContext(TranslatorContext)
}
