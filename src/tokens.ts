/**
 * Tokens de design de la gamme Tailwind.
 *
 * Ils sont volontairement plats et sérialisables : la même structure alimente
 * les variables CSS (`tokensToCssVars`) et, plus tard, le thème Tailwind v4.
 * Aucune dépendance à Tailwind ici : les composants consomment
 * `var(--rt-color-primary)` et restent utilisables sans build Tailwind.
 */

export interface ThemeTokens {
  color: {
    /** Fond de page. */
    background: string
    /** Fond des cartes, popovers, cellules. */
    surface: string
    /** Fond des zones secondaires (en-têtes, lignes alternées). */
    surfaceMuted: string
    border: string
    /** Texte principal. */
    foreground: string
    /** Texte secondaire, libellés. */
    foregroundMuted: string
    primary: string
    /** Texte posé sur `primary`. */
    primaryForeground: string
    secondary: string
    secondaryForeground: string
    success: string
    /** Fond teinté d'un message de succès. */
    successMuted: string
    warning: string
    /** Fond teinté d'un avertissement. */
    warningMuted: string
    danger: string
    /** Fond teinté d'une erreur. */
    dangerMuted: string
    focus: string
  }
  radius: {
    sm: string
    md: string
    lg: string
    full: string
  }
  space: Record<'0' | '1' | '2' | '3' | '4' | '6' | '8', string>
  font: {
    sans: string
    mono: string
  }
  /** Échelle de z-index, pour éviter les valeurs magiques dans les composants. */
  zIndex: {
    dropdown: string
    overlay: string
    modal: string
    toast: string
  }
}

/** Version profonde de `Partial`, utilisée pour les surcharges de thème. */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Record<string, unknown>
    ? DeepPartial<T[K]>
    : T[K]
}

export const defaultTokens: ThemeTokens = {
  color: {
    background: '#ffffff',
    surface: '#ffffff',
    surfaceMuted: '#f8fafc',
    border: '#e2e8f0',
    foreground: '#0f172a',
    foregroundMuted: '#64748b',
    primary: '#2563eb',
    primaryForeground: '#ffffff',
    secondary: '#7c3aed',
    secondaryForeground: '#ffffff',
    success: '#16a34a',
    successMuted: '#f0fdf4',
    warning: '#d97706',
    warningMuted: '#fffbeb',
    danger: '#dc2626',
    dangerMuted: '#fef2f2',
    focus: '#93c5fd'
  },
  radius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    full: '9999px'
  },
  space: {
    '0': '0',
    '1': '0.25rem',
    '2': '0.5rem',
    '3': '0.75rem',
    '4': '1rem',
    '6': '1.5rem',
    '8': '2rem'
  },
  font: {
    sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, monospace'
  },
  zIndex: {
    dropdown: '1000',
    overlay: '1100',
    modal: '1200',
    toast: '1300'
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Fusion récursive (un niveau par groupe de tokens), sans mutation. */
export function createTokens(
  overrides: DeepPartial<ThemeTokens> = {}
): ThemeTokens {
  const result = { ...defaultTokens } as unknown as Record<string, unknown>

  for (const [group, value] of Object.entries(overrides)) {
    const base = result[group]

    if (isPlainObject(base) && isPlainObject(value)) {
      result[group] = { ...base, ...value }
    } else if (value !== undefined) {
      result[group] = value
    }
  }

  return result as unknown as ThemeTokens
}

const kebab = (value: string) =>
  value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

/**
 * Convertit les tokens en variables CSS.
 *
 * `tokensToCssVars(tokens)` → `{ '--rt-color-primary': '#2563eb', ... }`,
 * à étaler dans un `style` ou à passer à `tokensToCssText`.
 */
export function tokensToCssVars(
  tokens: ThemeTokens = defaultTokens,
  prefix = 'rt'
): Record<string, string> {
  const vars: Record<string, string> = {}

  for (const [group, values] of Object.entries(tokens)) {
    if (!isPlainObject(values)) {
      vars[`--${prefix}-${kebab(group)}`] = String(values)
      continue
    }

    for (const [key, value] of Object.entries(values)) {
      vars[`--${prefix}-${kebab(group)}-${kebab(key)}`] = String(value)
    }
  }

  return vars
}

/**
 * Génère la règle CSS des tokens, pour l'injection globale (SSR, `<style>`).
 *
 * ```ts
 * const css = tokensToCssText(createTokens({ color: { primary: '#e11d48' } }))
 * ```
 */
export function tokensToCssText(
  tokens: ThemeTokens = defaultTokens,
  selector = ':root',
  prefix = 'rt'
): string {
  const body = Object.entries(tokensToCssVars(tokens, prefix))
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n')

  return `${selector} {\n${body}\n}`
}
