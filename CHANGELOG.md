# @rouftomb/core

## 0.1.0

### Minor Changes

- 89bf743: Première version du socle Tailwind :
  
  - `cn()` — classes conditionnelles, sans `clsx` ni `tailwind-merge` ;
  - tokens CSS (`createTokens`, `tokensToCssVars`, `tokensToCssText`) ;
  - hooks `useControllableState`, `useMediaQuery` (SSR), `useIsomorphicLayoutEffect` ;
  - helpers de dates en heure locale et registre de 8 locales (`ar`, `de`, `en`,
    `es`, `fr`, `ja`, `ko`, `zh`) ;
  - i18n interne : dictionnaires des 8 langues, `createTranslator` (surcharges,
    interpolation), `TranslatorContext`/`useTranslator` — sans `i18next`.

### Patch Changes

- 0ed5ce0: `TranslatorContext` vaut `null` par défaut au lieu d'un traducteur anglais : un
  composant peut ainsi distinguer « aucun provider » de « traducteur fourni » et
  déduire le sien de sa prop `locale`. `useTranslator()` continue de renvoyer
  l'anglais hors provider.
- adc691d: Nouvelle vue **agenda** : liste chronologique groupée par jour, sans grille
  horizontale (`AgendaView`, `buildAgenda(events, date, options)` exporté).
  `agendaDays` règle le nombre de jours listés (7 par défaut), `includeEmptyDays`
  garde les journées vides, un événement multi-jours n'apparaît que sur son jour de
  début et la journée entière passe avant les événements horaires. La toolbar
  couvre la période (`15 – 21 déc. 2026`) et la navigation avance de la fenêtre.
  `view`/`defaultView` acceptent `agenda` ; la vue rejoint les vues par défaut.
  Nouvelle clé i18n `viewSwitcher` dans les huit langues (nom accessible du groupe
  de boutons de vue).
- 7f3ddaf: Sélecteur de date dans la toolbar : `DatePickerPopover` (bouton calendrier +
  panneau mois), monté par `SchedulerToolbar` dès que `onDateChange` est fourni et
  câblé par `Scheduler` sur sa date courante. La grille réutilise `getMonthMatrix`
  de `@rouftomb/core` — pas de `react-day-picker` ni de feuille de style externe.
  Panneau non modal : `Échap` et clic extérieur le referment avec retour du focus,
  *roving tabindex*, flèches (inversées en RTL), `Home`/`End`,
  `PageUp`/`PageDown`, `Entrée`/`Espace`. Nouvelle clé i18n `selectDate` dans les
  huit langues.
- e8fb246: `EventEditorDialog` : création et édition d'un événement dans un `<dialog>`
  natif (`showModal()`, piège de focus et `Échap` fournis par le navigateur, repli
  sur l'attribut `open` sans `showModal`). Champs titre, début, fin, journée
  entière ; validation (titre requis, fin ≥ début) avec messages traduits en
  `role="alert"` ; `onSubmit` reçoit `{ title, start, end, allDay }` et ne ferme
  pas le dialogue. `toDateTimeInputValue` est exporté. Nouvelles clés i18n pour le
  dialogue dans les huit langues, plus un test `axe` du dialogue ouvert.
- bcf9004: Recherche dans la toolbar : prop `searchable` (champ contrôlé, filtre appliqué
  après `searchDebounceMs`, 200 ms par défaut) et `filterEvents(events, query)`
  exporté — titre, `groupLabel` et `user`, accents et casse ignorés, requête vide
  renvoyant le même tableau pour ne pas recalculer les layouts. Nouveau hook
  `useDebouncedValue` dans `@rouftomb/core`.
