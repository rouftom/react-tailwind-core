import type { LocaleCode } from '../date/locales'

/**
 * Libellés communs aux composants de calendrier.
 *
 * Source unique de la gamme : chaque paquet lit les mêmes clés, ce qui évite
 * de dupliquer les dictionnaires. L'anglais sert de repli.
 *
 * Un composant peut toujours surcharger une clé via
 * `createTranslator(locale, overrides)`.
 */
export interface CommonMessages {
  day: string
  week: string
  month: string
  timeline: string
  agenda: string
  today: string
  next: string
  previous: string
  mon: string
  tue: string
  wed: string
  thu: string
  fri: string
  sat: string
  sun: string
  search: string
  /** Nom du bouton qui ouvre le sélecteur de date de la toolbar. */
  selectDate: string
  /** Dialogue de saisie d'un événement. */
  createEvent: string
  editEvent: string
  eventTitle: string
  start: string
  end: string
  save: string
  cancel: string
  /** Messages de validation du dialogue. */
  titleRequired: string
  endBeforeStart: string
  /** Date/heure illisible dans le dialogue. */
  invalidDate: string
  allDay: string
  noEvents: string
  /** Nom du groupe de boutons qui choisit la vue. */
  viewSwitcher: string
  /** Libellé du « +n » quand une cellule mois contient trop d'événements. */
  more: string
  /** Ligne des événements sans `groupLabel` ni `user` (timeline). */
  ungrouped: string
  /** Menu d'actions d'un événement. */
  actions: string
  /** Entrée « voir le détail » d'un menu de tâche. */
  details: string
  /** Valeur d'un champ vide (aucun participant, aucun groupe…). */
  none: string
  moreActions: string
  edit: string
  duplicate: string
  delete: string
  close: string
  attendees: string
  description: string
  group: string
  assignee: string
  color: string
  date: string
  time: string
  /** Menu d'options de la barre d'outils. */
  options: string
  exportCsv: string
  exportPdf: string
  print: string
}

export const MESSAGES: Record<LocaleCode, CommonMessages> = {
  ar: {
    day: 'يوم',
    week: 'أسبوع',
    month: 'شهر',
    timeline: 'الجدول الزمني',
    agenda: 'جدول الأعمال',
    today: 'اليوم',
    next: 'التالي',
    previous: 'السابق',
    mon: 'الإثنين',
    tue: 'الثلاثاء',
    wed: 'الأربعاء',
    thu: 'الخميس',
    fri: 'الجمعة',
    sat: 'السبت',
    sun: 'الأحد',
    search: 'بحث',
    selectDate: 'اختر تاريخًا',
    createEvent: 'حدث جديد',
    editEvent: 'تعديل الحدث',
    eventTitle: 'العنوان',
    start: 'البداية',
    end: 'النهاية',
    save: 'حفظ',
    cancel: 'إلغاء',
    titleRequired: 'العنوان مطلوب.',
    endBeforeStart: 'يجب أن تكون النهاية بعد البداية.',
    invalidDate: 'التاريخ غير صالح.',
    allDay: 'طوال اليوم',
    noEvents: 'لا توجد أحداث',
    viewSwitcher: 'تبديل العرض',
    more: 'المزيد',
    ungrouped: 'غير معيّن',
    actions: 'إجراءات',
    details: 'التفاصيل',
    none: 'لا شيء',
    moreActions: 'المزيد من الإجراءات',
    edit: 'تعديل',
    duplicate: 'تكرار',
    delete: 'حذف',
    close: 'إغلاق',
    attendees: 'المشاركون',
    description: 'الوصف',
    group: 'المجموعة',
    assignee: 'المسؤول',
    color: 'اللون',
    date: 'التاريخ',
    time: 'الوقت',
    options: 'خيارات',
    exportCsv: 'تصدير CSV',
    exportPdf: 'تصدير PDF',
    print: 'طباعة'
  },
  de: {
    day: 'Tag',
    week: 'Woche',
    month: 'Monat',
    timeline: 'Zeitleiste',
    agenda: 'Agenda',
    today: 'Heute',
    next: 'Weiter',
    previous: 'Zurück',
    mon: 'Mo',
    tue: 'Di',
    wed: 'Mi',
    thu: 'Do',
    fri: 'Fr',
    sat: 'Sa',
    sun: 'So',
    search: 'Suchen…',
    selectDate: 'Datum wählen',
    createEvent: 'Neuer Termin',
    editEvent: 'Termin bearbeiten',
    eventTitle: 'Titel',
    start: 'Beginn',
    end: 'Ende',
    save: 'Speichern',
    cancel: 'Abbrechen',
    titleRequired: 'Ein Titel ist erforderlich.',
    endBeforeStart: 'Das Ende muss nach dem Beginn liegen.',
    invalidDate: 'Das Datum ist ungültig.',
    allDay: 'Ganztägig',
    noEvents: 'Keine Termine',
    viewSwitcher: 'Ansicht wechseln',
    more: 'Mehr',
    details: 'Details',
    none: 'Keine',
    ungrouped: 'Nicht zugewiesen',
    actions: 'Aktionen',
    moreActions: 'Weitere Aktionen',
    edit: 'Bearbeiten',
    duplicate: 'Duplizieren',
    delete: 'Löschen',
    close: 'Schließen',
    attendees: 'Teilnehmende',
    description: 'Beschreibung',
    group: 'Gruppe',
    assignee: 'Zuständig',
    color: 'Farbe',
    date: 'Datum',
    time: 'Uhrzeit',
    options: 'Optionen',
    exportCsv: 'CSV exportieren',
    exportPdf: 'PDF exportieren',
    print: 'Drucken'
  },
  en: {
    day: 'Day',
    week: 'Week',
    month: 'Month',
    timeline: 'Timeline',
    agenda: 'Agenda',
    today: 'Today',
    next: 'Next',
    previous: 'Previous',
    mon: 'Mon',
    tue: 'Tue',
    wed: 'Wed',
    thu: 'Thu',
    fri: 'Fri',
    sat: 'Sat',
    sun: 'Sun',
    search: 'Search…',
    selectDate: 'Choose a date',
    createEvent: 'New event',
    editEvent: 'Edit event',
    eventTitle: 'Title',
    start: 'Start',
    end: 'End',
    save: 'Save',
    cancel: 'Cancel',
    titleRequired: 'A title is required.',
    endBeforeStart: 'The end must be after the start.',
    invalidDate: 'Enter a valid date.',
    allDay: 'All day',
    noEvents: 'No events',
    viewSwitcher: 'Switch view',
    details: 'Details',
    none: 'None',
    more: 'More',
    ungrouped: 'Unassigned',
    actions: 'Actions',
    moreActions: 'More actions',
    edit: 'Edit',
    duplicate: 'Duplicate',
    delete: 'Delete',
    close: 'Close',
    attendees: 'Attendees',
    description: 'Description',
    group: 'Group',
    assignee: 'Assignee',
    color: 'Color',
    date: 'Date',
    time: 'Time',
    options: 'Options',
    exportCsv: 'Export CSV',
    exportPdf: 'Export PDF',
    print: 'Print'
  },
  es: {
    day: 'Día',
    week: 'Semana',
    month: 'Mes',
    timeline: 'Cronología',
    agenda: 'Agenda',
    today: 'Hoy',
    next: 'Siguiente',
    previous: 'Anterior',
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mié',
    thu: 'Jue',
    fri: 'Vie',
    sat: 'Sáb',
    sun: 'Dom',
    search: 'Buscar…',
    selectDate: 'Elegir una fecha',
    createEvent: 'Nuevo evento',
    editEvent: 'Editar evento',
    eventTitle: 'Título',
    start: 'Inicio',
    end: 'Fin',
    save: 'Guardar',
    cancel: 'Cancelar',
    titleRequired: 'Se requiere un título.',
    endBeforeStart: 'El fin debe ser posterior al inicio.',
    invalidDate: 'Introduce una fecha válida.',
    details: 'Detalles',
    none: 'Ninguno',
    allDay: 'Todo el día',
    noEvents: 'Sin eventos',
    viewSwitcher: 'Cambiar vista',
    more: 'Más',
    ungrouped: 'Sin asignar',
    actions: 'Acciones',
    moreActions: 'Más acciones',
    edit: 'Editar',
    duplicate: 'Duplicar',
    delete: 'Eliminar',
    close: 'Cerrar',
    attendees: 'Participantes',
    description: 'Descripción',
    group: 'Grupo',
    assignee: 'Responsable',
    color: 'Color',
    date: 'Fecha',
    time: 'Hora',
    options: 'Opciones',
    exportCsv: 'Exportar CSV',
    exportPdf: 'Exportar PDF',
    print: 'Imprimir'
  },
  fr: {
    day: 'Jour',
    week: 'Semaine',
    month: 'Mois',
    timeline: 'Chronologie',
    agenda: 'Agenda',
    today: "Aujourd'hui",
    next: 'Suivant',
    previous: 'Précédent',
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mer',
    thu: 'Jeu',
    fri: 'Ven',
    sat: 'Sam',
    sun: 'Dim',
    search: 'Chercher…',
    selectDate: 'Choisir une date',
    createEvent: 'Nouvel événement',
    editEvent: 'Modifier l’événement',
    eventTitle: 'Titre',
    start: 'Début',
    end: 'Fin',
    save: 'Enregistrer',
    cancel: 'Annuler',
    titleRequired: 'Un titre est requis.',
    endBeforeStart: 'La fin doit suivre le début.',
    invalidDate: 'Choisis une date valide.',
    allDay: 'Journée entière',
    noEvents: 'Aucun événement',
    viewSwitcher: 'Changer de vue',
    details: 'Détail',
    none: 'Aucun',
    more: 'Plus',
    ungrouped: 'Non assigné',
    actions: 'Actions',
    moreActions: 'Plus d’actions',
    edit: 'Modifier',
    duplicate: 'Dupliquer',
    delete: 'Supprimer',
    close: 'Fermer',
    attendees: 'Participants',
    description: 'Description',
    group: 'Groupe',
    assignee: 'Responsable',
    color: 'Couleur',
    date: 'Date',
    time: 'Heure',
    options: 'Options',
    exportCsv: 'Exporter en CSV',
    exportPdf: 'Exporter en PDF',
    print: 'Imprimer'
  },
  ja: {
    day: '日',
    week: '週',
    month: '月',
    timeline: 'タイムライン',
    agenda: '予定一覧',
    today: '今日',
    next: '次へ',
    previous: '前へ',
    mon: '月',
    tue: '火',
    wed: '水',
    thu: '木',
    fri: '金',
    sat: '土',
    sun: '日',
    search: '検索…',
    selectDate: '日付を選択',
    createEvent: '新しい予定',
    editEvent: '予定を編集',
    eventTitle: 'タイトル',
    start: '開始',
    end: '終了',
    save: '保存',
    details: '詳細',
    none: 'なし',
    cancel: 'キャンセル',
    titleRequired: 'タイトルは必須です。',
    endBeforeStart: '終了は開始より後にしてください。',
    invalidDate: '有効な日付を入力してください。',
    allDay: '終日',
    noEvents: '予定なし',
    viewSwitcher: '表示の切り替え',
    more: 'もっと見る',
    ungrouped: '未割り当て',
    actions: '操作',
    moreActions: 'その他の操作',
    edit: '編集',
    duplicate: '複製',
    delete: '削除',
    close: '閉じる',
    attendees: '参加者',
    description: '説明',
    group: 'グループ',
    assignee: '担当者',
    color: '色',
    date: '日付',
    time: '時刻',
    options: 'オプション',
    exportCsv: 'CSV を書き出す',
    exportPdf: 'PDF を書き出す',
    print: '印刷'
  },
  ko: {
    day: '일',
    week: '주',
    month: '월',
    timeline: '타임라인',
    agenda: '일정 목록',
    today: '오늘',
    next: '다음',
    previous: '이전',
    mon: '월',
    tue: '화',
    wed: '수',
    thu: '목',
    fri: '금',
    sat: '토',
    sun: '일',
    search: '검색…',
    selectDate: '날짜 선택',
    createEvent: '새 일정',
    editEvent: '일정 편집',
    eventTitle: '제목',
    details: '상세',
    none: '없음',
    start: '시작',
    end: '종료',
    save: '저장',
    cancel: '취소',
    titleRequired: '제목이 필요합니다.',
    endBeforeStart: '종료는 시작 이후여야 합니다.',
    invalidDate: '유효한 날짜를 입력하세요.',
    allDay: '종일',
    noEvents: '일정 없음',
    viewSwitcher: '보기 전환',
    more: '더 보기',
    ungrouped: '미지정',
    actions: '작업',
    moreActions: '추가 작업',
    edit: '편집',
    duplicate: '복제',
    delete: '삭제',
    close: '닫기',
    attendees: '참석자',
    description: '설명',
    group: '그룹',
    assignee: '담당자',
    color: '색상',
    date: '날짜',
    time: '시간',
    options: '옵션',
    exportCsv: 'CSV 내보내기',
    exportPdf: 'PDF 내보내기',
    print: '인쇄'
  },
  zh: {
    day: '日',
    week: '周',
    month: '月',
    timeline: '时间轴',
    agenda: '议程',
    today: '今天',
    next: '下一个',
    previous: '上一个',
    mon: '一',
    tue: '二',
    wed: '三',
    thu: '四',
    fri: '五',
    sat: '六',
    sun: '日',
    search: '搜索…',
    selectDate: '选择日期',
    createEvent: '新建事件',
    editEvent: '编辑事件',
    eventTitle: '标题',
    start: '开始',
    end: '结束',
    save: '保存',
    details: '详情',
    none: '无',
    cancel: '取消',
    titleRequired: '需要标题。',
    endBeforeStart: '结束时间必须晚于开始时间。',
    invalidDate: '请输入有效日期。',
    allDay: '全天',
    noEvents: '无事件',
    viewSwitcher: '切换视图',
    more: '更多',
    ungrouped: '未分配',
    actions: '操作',
    moreActions: '更多操作',
    edit: '编辑',
    duplicate: '复制',
    delete: '删除',
    close: '关闭',
    attendees: '参与者',
    description: '描述',
    group: '分组',
    assignee: '负责人',
    color: '颜色',
    date: '日期',
    time: '时间',
    options: '选项',
    exportCsv: '导出 CSV',
    exportPdf: '导出 PDF',
    print: '打印'
  }
}

/** Dictionnaire d'une locale, avec repli sur l'anglais. */
export function getMessages(locale?: string): CommonMessages {
  const code = (locale ?? 'en').replace('_', '-').split('-')[0].toLowerCase()

  return MESSAGES[code as LocaleCode] ?? MESSAGES.en
}

export const messageKeys = Object.keys(MESSAGES.en) as (keyof CommonMessages)[]
