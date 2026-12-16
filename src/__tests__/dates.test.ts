import { describe, expect, test } from 'bun:test'

import {
  addDays,
  addMonths,
  combineDateTime,
  differenceInDays,
  endOfWeek,
  getMonthMatrix,
  isSameDay,
  isSameMonth,
  parseDateKey,
  startOfWeek,
  toDateKey,
  toTimeKey
} from '../date/dates'
import { formatDate, formatTimeRange, formatWeekday } from '../date/format'
import { getMonthNames, getWeekdayNames, isRtl, resolveLocale } from '../date/locales'

describe('clés de date', () => {
  test('toDateKey / parseDateKey font un aller-retour en heure locale', () => {
    const date = new Date(2026, 11, 15, 14, 30)

    expect(toDateKey(date)).toBe('2026-12-15')
    expect(isSameDay(parseDateKey('2026-12-15'), date)).toBe(true)
  })

  test('toTimeKey formate en 24 h', () => {
    expect(toTimeKey(new Date(2026, 0, 1, 9, 5))).toBe('09:05')
  })

  test('combineDateTime pose l’heure sur le jour', () => {
    const combined = combineDateTime(new Date(2026, 4, 3, 22, 0), '08:15')

    expect(combined.getFullYear()).toBe(2026)
    expect(combined.getHours()).toBe(8)
    expect(combined.getMinutes()).toBe(15)
  })

  test('une heure invalide retombe sur minuit', () => {
    const combined = combineDateTime(new Date(2026, 4, 3, 22, 0), 'nope')

    expect(combined.getHours()).toBe(0)
    expect(combined.getMinutes()).toBe(0)
  })
})

describe('arithmétique', () => {
  test('addMonths borne le jour au dernier du mois cible', () => {
    expect(toDateKey(addMonths(new Date(2026, 0, 31), 1))).toBe('2026-02-28')
    expect(toDateKey(addMonths(new Date(2028, 0, 31), 1))).toBe('2028-02-29')
  })

  test('differenceInDays ignore l’heure', () => {
    const a = new Date(2026, 2, 1, 23, 59)
    const b = new Date(2026, 2, 3, 0, 1)

    expect(differenceInDays(a, b)).toBe(2)
  })
})

describe('semaines et grille du mois', () => {
  test('startOfWeek / endOfWeek avec lundi par défaut', () => {
    const wednesday = new Date(2026, 11, 16)

    expect(toDateKey(startOfWeek(wednesday))).toBe('2026-12-14')
    expect(endOfWeek(wednesday).getDay()).toBe(0)
    expect(toDateKey(endOfWeek(wednesday))).toBe('2026-12-20')
  })

  test('startOfWeek peut démarrer le dimanche', () => {
    expect(toDateKey(startOfWeek(new Date(2026, 11, 16), 0))).toBe(
      '2026-12-13'
    )
  })

  test('getMonthMatrix renvoie 6 × 7 jours couvrant le mois', () => {
    const matrix = getMonthMatrix(new Date(2026, 11, 15))

    expect(matrix).toHaveLength(6)
    expect(matrix.every(week => week.length === 7)).toBe(true)
    expect(toDateKey(matrix[0][0])).toBe('2026-11-30')

    const flat = matrix.flat()

    expect(flat.some(day => isSameDay(day, new Date(2026, 11, 31)))).toBe(true)
    expect(flat.every((day, index) => index === 0 || day > flat[index - 1])).toBe(
      true
    )
  })

  test('isSameMonth et addDays', () => {
    expect(isSameMonth(new Date(2026, 11, 1), new Date(2026, 11, 31))).toBe(
      true
    )
    expect(isSameMonth(new Date(2026, 11, 31), new Date(2027, 0, 1))).toBe(false)
    expect(toDateKey(addDays(new Date(2026, 11, 31), 1))).toBe('2027-01-01')
  })
})

describe('locales', () => {
  test('résout les variantes régionales et retombe sur l’anglais', () => {
    expect(resolveLocale('fr-FR').code).toBe('fr')
    expect(resolveLocale('ZH_hans').code).toBe('zh')
    expect(resolveLocale('xx').code).toBe('en')
    expect(resolveLocale().code).toBe('en')
    // Le français est formaté en fr-FR (pas en fr générique).
    expect(resolveLocale('fr').intl).toBe('fr-FR')
  })

  test('détecte le sens d’écriture', () => {
    expect(isRtl('ar')).toBe(true)
    expect(isRtl('fr')).toBe(false)
  })

  test('getWeekdayNames renvoie 7 jours, lundi en premier', () => {
    const days = getWeekdayNames('en', { style: 'long' })

    expect(days).toHaveLength(7)
    expect(days[0].toLowerCase()).toBe('monday')
    expect(
      getWeekdayNames('en', { style: 'long', weekStartsOn: 0 })[0].toLowerCase()
    ).toBe('sunday')
  })

  test('getMonthNames suit la locale', () => {
    expect(getMonthNames('en')[0]).toBe('January')
    expect(getMonthNames('fr')[0]).toBe('janvier')
    expect(getMonthNames('en', 'short')).toHaveLength(12)
  })
})

describe('formats', () => {
  test('formatDate / formatWeekday', () => {
    const date = new Date(2026, 11, 15)

    expect(formatDate(date, 'fr', { day: 'numeric', month: 'long' })).toBe(
      '15 décembre'
    )
    expect(formatWeekday(date, 'fr')).toBe('mardi')
  })

  test('formatTimeRange produit un intervalle', () => {
    const start = new Date(2026, 11, 15, 14, 0)
    const end = new Date(2026, 11, 15, 15, 30)

    expect(formatTimeRange(start, end, 'fr')).toBe('14:00 - 15:30')
  })

  test('une date invalide ne lève pas', () => {
    expect(formatDate(new Date('nope'), 'fr')).toBe('')
  })
})
