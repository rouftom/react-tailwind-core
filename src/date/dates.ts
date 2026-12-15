/**
 * Helpers de dates de la gamme Tailwind.
 *
 * Règle : tout est calculé en heure locale, sur des `Date` natifs. Pas de
 * `date-fns`, pas de fuseau implicite, pas de dépendance — les opérations sont
 * pures et testables.
 */

export type WeekStartsOn = 0 | 1

const MS_PER_DAY = 24 * 60 * 60 * 1000

export function startOfDay(date: Date): Date {
  const result = new Date(date)

  result.setHours(0, 0, 0, 0)

  return result
}

/** Début de semaine, `weekStartsOn` = 1 (lundi) par défaut. */
export function startOfWeek(date: Date, weekStartsOn: WeekStartsOn = 1): Date {
  const result = startOfDay(date)
  const day = result.getDay()
  const diff = (day - weekStartsOn + 7) % 7

  result.setDate(result.getDate() - diff)

  return result
}

export function endOfWeek(date: Date, weekStartsOn: WeekStartsOn = 1): Date {
  const result = startOfWeek(date, weekStartsOn)

  result.setDate(result.getDate() + 7)

  return new Date(result.getTime() - 1)
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999)
}

export function getDaysInMonth(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}

export function addDays(date: Date, amount: number): Date {
  const result = new Date(date)

  result.setDate(result.getDate() + amount)

  return result
}

/** Ajoute des mois en bornant le jour (31 janvier + 1 mois → 28/29 février). */
export function addMonths(date: Date, amount: number): Date {
  const result = new Date(date)
  const day = result.getDate()

  result.setDate(1)
  result.setMonth(result.getMonth() + amount)

  const lastDay = getDaysInMonth(result)
  result.setDate(Math.min(day, lastDay))

  return result
}

export function addMinutes(date: Date, amount: number): Date {
  return new Date(date.getTime() + amount * 60 * 1000)
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function isSameMonth(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

export function isToday(date: Date, reference: Date = new Date()): boolean {
  return isSameDay(date, reference)
}

/** Nombre de jours entiers entre deux dates (ignorant l'heure). */
export function differenceInDays(a: Date, b: Date): number {
  const start = startOfDay(a).getTime()
  const end = startOfDay(b).getTime()

  return Math.round((end - start) / MS_PER_DAY)
}

/**
 * Grille du mois : 6 semaines × 7 jours couvrant `date`, bords inclus.
 *
 * Toujours 42 cases pour que la hauteur du calendrier ne saute pas d'un mois à
 * l'autre — le comportement attendu par les vues « mois ».
 */
export function getMonthMatrix(
  date: Date,
  weekStartsOn: WeekStartsOn = 1
): Date[][] {
  const first = startOfWeek(startOfMonth(date), weekStartsOn)

  return Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => addDays(first, week * 7 + day))
  )
}

/** `yyyy-MM-dd` en heure locale (pas de décalage UTC). */
export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

/** Inverse de `toDateKey` : minuit local, pas d'UTC. */
export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)

  return new Date(year, (month ?? 1) - 1, day ?? 1)
}

/** `HH:mm` en 24 h, en heure locale. */
export function toTimeKey(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${hours}:${minutes}`
}

/**
 * Combine une date et une heure (`HH:mm`) en un `Date` local.
 *
 * Une heure invalide retombe sur minuit plutôt que sur `Invalid Date`.
 */
export function combineDateTime(date: Date, time: string): Date {
  const [hours, minutes] = time.split(':').map(Number)
  const result = startOfDay(date)

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return result
  }

  result.setHours(hours, minutes, 0, 0)

  return result
}
