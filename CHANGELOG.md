# @rouftomb/core

## 0.3.0

### Minor Changes

- b5319c9: Ajoute un menu d'options à la barre d'outils du scheduler Tailwind (export CSV,
  export PDF et impression) et les aides d'export associées : `eventsToCsv`,
  `eventsToPdf`, `downloadEventsCsv`, `downloadEventsPdf` et le composant
  `OptionsMenu`. Les libellés `options`, `exportCsv`, `exportPdf` et `print`
  rejoignent les huit dictionnaires de `@rouftomb/core`.

## 0.2.1

### Patch Changes

- `formatTimeRange` sépare les deux heures par un trait d'union simple.

## 0.2.0

### Minor Changes

- fa2d4e0: Ajoute `ThemeProvider` : un seul provider pose les jetons `--rt-*` pour toute la
  gamme Tailwind, en mode `global` (`<style>` sur `:root`, portails compris) ou sur
  un conteneur. `colorScheme` aligne les contrôles natifs (champs date/heure,
  barres de défilement) sur le mode clair ou sombre.

### Patch Changes

- 22657e8: Ajoute `invalidDate` et `time` aux messages communs des 8 locales : les
  dialogues de formulaire peuvent signaler une date impossible et nommer le
  champ horaire sans libellé codé en dur.
- 308732d: Ajoute `successMuted`, `warningMuted` et `dangerMuted` aux tokens de couleur :
  les composants Tailwind utilisaient déjà `--rt-color-danger-muted` en secours,
  la variable n'existait pas et un thème sombre héritait d'un fond rose clair.
  Chaque état a maintenant son fond teinté par défaut, surchargeable comme les
  autres.
- 4952d61: Ajoute les libellés de l'uploader (`UPLOADER_MESSAGES`,
  `getUploaderMessages`) pour les 8 locales, dans un dictionnaire séparé de
  celui du calendrier.
- 6755e9b: Ajoute les libellés de la webcam (`WEBCAM_MESSAGES`, `getWebcamMessages`) pour
  les 8 locales, dans leur propre dictionnaire.
- deced98: Ajoute les participants aux événements (`EventAttendee`, champ `attendees`) et
  les affiche en pile d'initiales via `AvatarStack` dans les vues semaine, mois,
  agenda et timeline ; `data-event="<id>"` est posé sur chaque bouton
  d'événement pour brancher un menu contextuel externe.
  
  Corrige aussi la timeline : une barre qui commence ou finit hors de la période
  a désormais un angle droit (`continuesBefore` / `continuesAfter`) et une
  largeur minimale, au lieu de disparaître sous le pixel sur une échelle
  hebdomadaire. Les ombres par défaut sont retirées (timeline, cartes, sélecteur
  de date) et le glisser affiche un aperçu flottant qui suit le pointeur.
  
  Côté `@rouftomb/core`, le vocabulaire commun gagne les clés d'un menu de tâche
  (`actions`, `details`, `none`, `moreActions`, `edit`, `duplicate`, `delete`,
  `close`, `attendees`, `description`, `group`, `assignee`, `color`, `date`) dans
  les 8 locales.

## 0.1.0

### Minor Changes

- 89bf743: Première version du socle Tailwind :
  
  - `cn()` - classes conditionnelles, sans `clsx` ni `tailwind-merge` ;
  - tokens CSS (`createTokens`, `tokensToCssVars`, `tokensToCssText`) ;
  - hooks `useControllableState`, `useMediaQuery` (SSR), `useIsomorphicLayoutEffect` ;
  - helpers de dates en heure locale et registre de 8 locales (`ar`, `de`, `en`,
    `es`, `fr`, `ja`, `ko`, `zh`) ;
  - i18n interne : dictionnaires des 8 langues, `createTranslator` (surcharges,
    interpolation), `TranslatorContext`/`useTranslator` - sans `i18next`.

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
  couvre la période (`15 - 21 déc. 2026`) et la navigation avance de la fenêtre.
  `view`/`defaultView` acceptent `agenda` ; la vue rejoint les vues par défaut.
  Nouvelle clé i18n `viewSwitcher` dans les huit langues (nom accessible du groupe
  de boutons de vue).
- 7f3ddaf: Sélecteur de date dans la toolbar : `DatePickerPopover` (bouton calendrier +
  panneau mois), monté par `SchedulerToolbar` dès que `onDateChange` est fourni et
  câblé par `Scheduler` sur sa date courante. La grille réutilise `getMonthMatrix`
  de `@rouftomb/core` - pas de `react-day-picker` ni de feuille de style externe.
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
  exporté - titre, `groupLabel` et `user`, accents et casse ignorés, requête vide
  renvoyant le même tableau pour ne pas recalculer les layouts. Nouveau hook
  `useDebouncedValue` dans `@rouftomb/core`.
