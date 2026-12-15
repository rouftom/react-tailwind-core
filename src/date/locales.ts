/**
 * Registre de locales de la gamme Tailwind.
 *
 * Aucun dictionnaire de libellés d'interface n'est fourni ici (chaque paquet
 * fournit les siens) : seuls les formats et le sens d'écriture, qui viennent de
 * `Intl`, sont partagés.
 */

export type LocaleCode = 'ar' | 'de' | 'en' | 'es' | 'fr' | 'ja' | 'ko' | 'zh'

export interface Locale {
  /** Code à deux lettres, clé du registre. */
  code: LocaleCode
  /** Locale BCP 47 passée à `Intl`. */
  intl: string
  dir: 'ltr' | 'rtl'
}

const LOCALES: Record<LocaleCode, Locale> = {
  ar: { code: 'ar', intl: 'ar', dir: 'rtl' },
  de: { code: 'de', intl: 'de', dir: 'ltr' },
  en: { code: 'en', intl: 'en', dir: 'ltr' },
  es: { code: 'es', intl: 'es', dir: 'ltr' },
  fr: { code: 'fr', intl: 'fr-FR', dir: 'ltr' },
  ja: { code: 'ja', intl: 'ja', dir: 'ltr' },
  ko: { code: 'ko', intl: 'ko', dir: 'ltr' },
  zh: { code: 'zh', intl: 'zh', dir: 'ltr' }
}

export const supportedLocales = Object.keys(LOCALES) as LocaleCode[]

export const defaultLocale: Locale = LOCALES.en

/**
 * Normalise un code de langue et retombe sur l'anglais.
 *
 * Accepte `fr-FR`, `fr-CA`, `zh_Hans`, `FR`… : seule la langue de base est
 * retenue, ce
 * qui évite d'embarquer un dictionnaire par variante régionale.
 */
export function resolveLocale(code?: string): Locale {
  if (!code) return defaultLocale

  const base = code.replace('_', '-').split('-')[0].toLowerCase()

  return LOCALES[base as LocaleCode] ?? defaultLocale
}

export function isRtl(code?: string): boolean {
  return resolveLocale(code).dir === 'rtl'
}

export type NameStyle = 'narrow' | 'short' | 'long'

export interface NameOptions {
  style?: NameStyle
  /** 0 = dimanche, 1 = lundi (défaut). */
  weekStartsOn?: 0 | 1
}

/**
 * Libellés des jours de la semaine, dans l'ordre demandé.
 *
 * Calculés via `Intl` sur une semaine de référence (lundi 1er janvier 2024) :
 * aucun dictionnaire à maintenir, et le format suit la locale.
 */
export function getWeekdayNames(
  code?: string,
  { style = 'short', weekStartsOn = 1 }: NameOptions = {}
): string[] {
  const locale = resolveLocale(code)
  const formatter = new Intl.DateTimeFormat(locale.intl, { weekday: style })
  const monday = new Date(2024, 0, 1)

  return Array.from({ length: 7 }, (_, index) => {
    // La référence est un lundi : on décale de -1 quand la semaine commence le
    // dimanche pour que l'index 0 soit bien dimanche.
    const date = new Date(monday)
    date.setDate(monday.getDate() + ((index + weekStartsOn - 1 + 7) % 7))

    return formatter.format(date)
  })
}

/** Libellés des douze mois, calculés via `Intl`. */
export function getMonthNames(
  code?: string,
  style: Exclude<NameStyle, 'narrow'> = 'long'
): string[] {
  const locale = resolveLocale(code)
  const formatter = new Intl.DateTimeFormat(locale.intl, { month: style })

  return Array.from({ length: 12 }, (_, month) =>
    formatter.format(new Date(2024, month, 1))
  )
}
