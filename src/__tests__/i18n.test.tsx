import { afterEach, describe, expect, test } from 'bun:test'

import { cleanup, renderHook } from '@testing-library/react'

import { getMessages, messageKeys, MESSAGES } from '../i18n/messages'
import {
  createTranslator,
  TranslatorContext,
  useTranslator
} from '../i18n/translator'
import { supportedLocales } from '../date/locales'
import React from 'react'

afterEach(cleanup)

describe('dictionnaires', () => {
  test('chaque locale expose exactement les clés de l’anglais', () => {
    const reference = [...messageKeys].sort()

    for (const locale of supportedLocales) {
      expect({ locale, keys: Object.keys(MESSAGES[locale]).sort() }).toEqual({
        locale,
        keys: reference
      })
    }
  })

  test('aucun libellé vide', () => {
    for (const locale of supportedLocales) {
      for (const [key, value] of Object.entries(MESSAGES[locale])) {
        expect({ locale, key, empty: value.trim() === '' }).toEqual({
          locale,
          key,
          empty: false
        })
      }
    }
  })

  test('getMessages gère les variantes et l’inconnu', () => {
    expect(getMessages('fr-FR')).toEqual(MESSAGES.fr)
    expect(getMessages('zh_Hans')).toEqual(MESSAGES.zh)
    expect(getMessages('xx')).toEqual(MESSAGES.en)
    expect(getMessages()).toEqual(MESSAGES.en)
  })
})

describe('createTranslator', () => {
  test('traduit et retombe sur l’anglais puis sur la clé', () => {
    expect(createTranslator('fr')('month')).toBe('Mois')
    expect(createTranslator('fr')('absent.key')).toBe('absent.key')
    expect(createTranslator('xx')('month')).toBe('Month')
  })

  test('les surcharges gagnent, y compris pour des clés ajoutées', () => {
    const t = createTranslator('fr', {
      month: 'Période',
      'uploader.drop': 'Déposez ici'
    })

    expect(t('month')).toBe('Période')
    expect(t('week')).toBe('Semaine')
    expect(t('uploader.drop')).toBe('Déposez ici')
  })

  test('interpole les valeurs et laisse les placeholders inconnus', () => {
    const t = createTranslator('en', { 'events.count': '{count} événements' })

    expect(t('events.count', { count: 3 })).toBe('3 événements')
    expect(t('events.count')).toBe('{count} événements')
  })
})

describe('useTranslator', () => {
  test('le défaut hors provider est l’anglais', () => {
    const { result } = renderHook(() => useTranslator())

    expect(result.current('month')).toBe('Month')
  })

  test('lit le traducteur fourni par le contexte', () => {
    const { result } = renderHook(() => useTranslator(), {
      wrapper: ({ children }) =>
        React.createElement(
          TranslatorContext.Provider,
          { value: createTranslator('fr') },
          children
        )
    })

    expect(result.current('month')).toBe('Mois')
  })
})
