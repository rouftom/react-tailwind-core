# @rouftomb/core

Foundation for the Tailwind components: `cn()`, CSS tokens, React hooks and
date/locale helpers. Zero runtime dependency (apart from React as a peer), zero
imposed CSS: the components consume CSS variables and make do with utility
classes.

```bash
bun add @rouftomb/core
```

## `cn()`

Assembles conditional classes. Minimal equivalent of `clsx`:

```ts
import { cn } from '@rouftomb/core'

cn('px-2', isActive && 'bg-blue-600', ['rounded', { 'opacity-50': disabled }])
// → 'px-2 bg-blue-600 rounded opacity-50'
```

No deduplication (unlike `tailwind-merge`): Tailwind conflicts stay explicit in
the code.

## Tokens

```ts
import { createTokens, defaultTokens, tokensToCssText } from '@rouftomb/core'

const tokens = createTokens({ color: { primary: '#e11d48' } })
const css = tokensToCssText(tokens) // ":root { --rt-color-primary: #e11d48; … }"
```

`tokensToCssVars(tokens)` returns the `{ '--rt-color-primary': … }` object if you
prefer to spread it in a `style`. Names follow `--<prefix>-<group>-<key>` in
kebab-case (`--rt-z-index-modal`, `--rt-space-1`).

Groups: `color`, `radius`, `space`, `font`, `zIndex`.

## `ThemeProvider`

Sets the theme of a project for the whole Tailwind line: the components only read
the `--rt-*` variables, so a single provider is enough to make scheduler, uploader
and webcam consistent.

```tsx
import { createTokens, ThemeProvider } from '@rouftomb/core'

;<ThemeProvider
  global
  colorScheme={mode} // 'light' | 'dark': native controls (date/time fields)
  theme={createTokens({ color: { primary: '#16a34a' } })}
>
  <App />
</ThemeProvider>
```

`global` writes a `<style>` on `:root` (portals inherit the theme too); without
`global`, the variables are set on the rendered container (`as`, `div` by
default). `tokens` accepts partial overrides when a complete theme has not been
resolved yet.

## Hooks

| Hook                                                      | Role                                                                        |
| --------------------------------------------------------- | --------------------------------------------------------------------------- |
| `useControllableState({ value, defaultValue, onChange })` | controlled **or** uncontrolled component, with no branch on the caller side |
| `useMediaQuery(query, { defaultValue })`                  | reactive `matchMedia` through `useSyncExternalStore`, SSR/hydration friendly |
| `useIsomorphicLayoutEffect`                               | `useLayoutEffect` on the client, `useEffect` on the server                  |

## Dates and locales

Everything is in local time, on native `Date` values - no `date-fns`, no time
zone dependency.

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

getMonthMatrix(new Date(2026, 11, 15)) // 6 weeks × 7 days
toDateKey(new Date(2026, 11, 15)) // '2026-12-15' (no UTC shift)
combineDateTime(date, '08:15') // local Date
getWeekdayNames('fr', { style: 'short' }) // ['lun.', 'mar.', …]
isRtl('ar') // true
```

Bundled locales: `ar`, `de`, `en`, `es`, `fr`, `ja`, `ko`, `zh`.
`resolveLocale('fr-FR')` falls back to `fr`, an unknown locale to `en`. Labels
come from `Intl`: no day/month dictionary to maintain.

## i18n

Bundled dictionaries for 8 languages (`ar`, `de`, `en`, `es`, `fr`, `ja`, `ko`,
`zh`) and a minimal translator, with no dependency:

```tsx
import { createTranslator, TranslatorContext, useTranslator } from '@rouftomb/core'

const t = createTranslator('fr', { today: 'Maintenant' })

t('month')            // 'Mois'
t('absent.key')       // 'absent.key' (falls back to the raw key)

<TranslatorContext.Provider value={t}>…</TranslatorContext.Provider>

// In a component:
const t = useTranslator() // English outside a provider
```

Resolution order: overrides → locale dictionary → English → key.
`getMessages('fr-FR')` falls back to `fr`, an unknown locale to `en`.
`messageKeys` lists the common keys (`day`, `week`, `month`, `timeline`,
`agenda`, `today`, `next`, `previous`, week days, `search`, `allDay`,
`noEvents`, `more`, `invalidDate`, `time`).

Day and month labels are **not** in the dictionaries: they come from `Intl`
(`getWeekdayNames`, `getMonthNames`) and follow the locale for free.

## License

MIT (c) rouftom
