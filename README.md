# @rouftomb/core

Socle de la gamme Tailwind Djotta. Zéro dépendance runtime (hors React en peer),
zéro CSS imposé : les composants consomment des variables CSS et se contentent de
classes utilitaires.

```bash
bun add @rouftomb/core
```

## `cn()`

Assemble des classes conditionnelles. Équivalent minimal de `clsx` :

```ts
import { cn } from '@rouftomb/core'

cn('px-2', isActive && 'bg-blue-600', ['rounded', { 'opacity-50': disabled }])
// → 'px-2 bg-blue-600 rounded opacity-50'
```

Pas de dédoublonnage (contrairement à `tailwind-merge`) : les conflits Tailwind
restent explicites dans le code.

## Tokens

```ts
import { createTokens, defaultTokens, tokensToCssText } from '@rouftomb/core'

const tokens = createTokens({ color: { primary: '#e11d48' } })
const css = tokensToCssText(tokens) // ":root { --rt-color-primary: #e11d48; … }"
```

`tokensToCssVars(tokens)` renvoie l'objet `{ '--rt-color-primary': … }` si tu
préfères l'étaler dans un `style`. Les noms suivent `--<préfixe>-<groupe>-<clé>`
en kebab-case (`--rt-z-index-modal`, `--rt-space-1`).

Groupes : `color`, `radius`, `space`, `font`, `zIndex`.

## `ThemeProvider`

Pose le thème d'un projet pour toute la gamme Tailwind : les composants ne
lisent que les variables `--rt-*`, un seul provider suffit donc à uniformiser
scheduler, uploader et webcam.

```tsx
import { createTokens, ThemeProvider } from '@rouftomb/core'

;<ThemeProvider
  global
  colorScheme={mode} // 'light' | 'dark' : contrôles natifs (champs date/heure)
  theme={createTokens({ color: { primary: '#16a34a' } })}
>
  <App />
</ThemeProvider>
```

`global` écrit un `<style>` sur `:root` (les portails héritent aussi du thème) ;
sans `global`, les variables sont posées sur le conteneur rendu (`as`, `div` par
défaut). `tokens` accepte des surcharges partielles quand on n'a pas déjà
résolu un thème complet.

## Hooks

| Hook                                                      | Rôle                                                                        |
| --------------------------------------------------------- | --------------------------------------------------------------------------- |
| `useControllableState({ value, defaultValue, onChange })` | composant contrôlé **ou** non contrôlé, sans bifurcation côté appelant      |
| `useMediaQuery(query, { defaultValue })`                  | `matchMedia` réactif via `useSyncExternalStore`, compatible SSR/hydratation |
| `useIsomorphicLayoutEffect`                               | `useLayoutEffect` côté client, `useEffect` côté serveur                     |

## Dates et locales

Tout est en heure locale, sur des `Date` natifs — pas de `date-fns`, pas de
dépendance de fuseau.

```ts
import {
  getMonthMatrix,
  toDateKey,
  parseDateKey,
  combineDateTime,
  getWeekdayNames,
  formatMonthYear,
  isRtl
} from '@rouftomb/core'

getMonthMatrix(new Date(2026, 11, 15)) // 6 semaines × 7 jours
toDateKey(new Date(2026, 11, 15)) // '2026-12-15' (pas de décalage UTC)
combineDateTime(date, '08:15') // Date locale
getWeekdayNames('fr', { style: 'short' }) // ['lun.', 'mar.', …]
isRtl('ar') // true
```

Locales embarquées : `ar`, `de`, `en`, `es`, `fr`, `ja`, `ko`, `zh`.
`resolveLocale('fr-FR')` retombe sur `fr`, une locale inconnue sur `en`.
Les libellés viennent d'`Intl` : aucun dictionnaire de jours/mois à maintenir.

## i18n

Dictionnaires embarqués pour 8 langues (`ar`, `de`, `en`, `es`, `fr`, `ja`,
`ko`, `zh`) et un traducteur minimal, sans dépendance :

```tsx
import { createTranslator, TranslatorContext, useTranslator } from '@rouftomb/core'

const t = createTranslator('fr', { today: 'Maintenant' })

t('month')            // 'Mois'
t('absent.key')       // 'absent.key' (repli sur la clé brute)

<TranslatorContext.Provider value={t}>…</TranslatorContext.Provider>

// Dans un composant :
const t = useTranslator() // anglais hors provider
```

Ordre de résolution : surcharges → dictionnaire de la locale → anglais → clé.
`getMessages('fr-FR')` retombe sur `fr`, une locale inconnue sur `en`.
`messageKeys` liste les clés communes (`day`, `week`, `month`, `timeline`,
`agenda`, `today`, `next`, `previous`, jours de la semaine, `search`, `allDay`,
`noEvents`, `more`, `invalidDate`, `time`).

Les libellés de jours et de mois ne sont **pas** dans les dictionnaires : ils
viennent d'`Intl` (`getWeekdayNames`, `getMonthNames`) et suivent la locale
gratuitement.
