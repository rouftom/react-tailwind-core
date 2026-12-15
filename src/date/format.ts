import { resolveLocale } from './locales'

/**
 * Formats `Intl` de la gamme Tailwind.
 *
 * Une date invalide renvoie une chaîne vide : les vues n'ont pas à tester
 * `Number.isNaN(date.getTime())` avant chaque libellé.
 */

function isValid(date: Date): boolean {
  return !Number.isNaN(date.getTime())
}

export function formatDate(
  date: Date,
  locale?: string,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }
): string {
  if (!isValid(date)) return ''

  return new Intl.DateTimeFormat(resolveLocale(locale).intl, options).format(
    date
  )
}

export function formatTime(
  date: Date,
  locale?: string,
  options: Intl.DateTimeFormatOptions = { timeStyle: 'short' }
): string {
  if (!isValid(date)) return ''

  return new Intl.DateTimeFormat(resolveLocale(locale).intl, options).format(
    date
  )
}

/** « décembre 2026 » — en-tête de la vue mois. */
export function formatMonthYear(date: Date, locale?: string): string {
  return formatDate(date, locale, { month: 'long', year: 'numeric' })
}

/** Nom du jour, par défaut en forme longue (« lundi »). */
export function formatWeekday(
  date: Date,
  locale?: string,
  style: 'narrow' | 'short' | 'long' = 'long'
): string {
  return formatDate(date, locale, { weekday: style })
}

/** Intervalle horaire lisible, ex. `14:00 – 15:30`. */
export function formatTimeRange(
  start: Date,
  end: Date,
  locale?: string
): string {
  const from = formatTime(start, locale)
  const to = formatTime(end, locale)

  return to ? `${from} – ${to}` : from
}
