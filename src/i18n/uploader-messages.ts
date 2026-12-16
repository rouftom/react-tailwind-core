import type { LocaleCode } from '../date/locales'

/**
 * Libellés de l'uploader, séparés des libellés de calendrier.
 *
 * `CommonMessages` reste le dictionnaire du scheduler : y ajouter une vingtaine
 * de clés d'upload aurait obligé chaque intégrateur à fournir des surcharges
 * hors sujet. L'uploader compose son traducteur (voir `useUploaderTranslator`) :
 * les surcharges de l'application gagnent, puis ce dictionnaire, puis la clé
 * brute.
 *
 * `{name}`, `{limit}`, `{count}`, `{width}`… sont interpolés par
 * `createTranslator`.
 */
export interface UploaderMessages {
  /** Nom accessible de la zone de dépôt. */
  upload: string
  /** Invite affichée dans la zone vide. */
  dropZone: string
  /** Invite pendant un survol de glisser-déposer. */
  dropActive: string
  /** Bouton qui ouvre le sélecteur de fichiers. */
  browse: string
  /** Rappel de la taille maximale (`{limit}` déjà formaté). */
  maxSize: string
  /** Rappel des formats acceptés (`{types}` déjà mis en forme). */
  acceptedFormats: string
  /** Liste vide. */
  empty: string
  remove: string
  /** Nom accessible du bouton de retrait. */
  removeFile: string
  retry: string
  cancelUpload: string
  clear: string
  /** Statuts d'un fichier. */
  queued: string
  uploading: string
  uploaded: string
  failed: string
  canceled: string
  /** Message d'un échec réseau sans texte exploitable. */
  uploadFailedMessage: string
  /** Nom accessible de la barre de progression. */
  uploadProgress: string
  /** Compteur de fichiers. */
  oneFile: string
  filesCount: string
  /** En-tête de la liste des fichiers refusés. */
  rejected: string
  /** Messages de validation. */
  fileTooLarge: string
  typeNotAllowed: string
  extensionNotAllowed: string
  tooManyFiles: string
  duplicate: string
  imageTooSmall: string
  imageTooLarge: string
}

export const UPLOADER_MESSAGES: Record<LocaleCode, UploaderMessages> = {
  ar: {
    upload: 'رفع الملفات',
    dropZone: 'اسحب الملفات وأفلتها هنا',
    dropActive: 'أفلت الملفات',
    browse: 'استعراض',
    maxSize: 'الحجم الأقصى: {limit}',
    acceptedFormats: 'الصيغ المقبولة: {types}',
    empty: 'لا توجد ملفات',
    remove: 'إزالة',
    removeFile: 'إزالة {name}',
    retry: 'إعادة المحاولة',
    cancelUpload: 'إلغاء الرفع',
    clear: 'إزالة الكل',
    queued: 'في الانتظار',
    uploading: 'جارٍ الرفع…',
    uploaded: 'تم الرفع',
    failed: 'فشل',
    canceled: 'أُلغي',
    uploadFailedMessage: 'فشل الرفع.',
    uploadProgress: 'تقدم رفع {name}',
    oneFile: 'ملف واحد',
    filesCount: '{count} ملفات',
    rejected: 'ملفات مرفوضة',
    fileTooLarge: '«{name}» يتجاوز الحد {limit}.',
    typeNotAllowed: '«{name}»: نوع الملف غير مقبول.',
    extensionNotAllowed: '«{name}»: الامتداد غير مقبول.',
    tooManyFiles: '«{name}»: {limit} ملفات كحد أقصى.',
    duplicate: '«{name}» موجود في القائمة بالفعل.',
    imageTooSmall:
      '«{name}»: {width}×{height} بكسل، الحد الأدنى {minWidth}×{minHeight} بكسل.',
    imageTooLarge:
      '«{name}»: {width}×{height} بكسل، الحد الأقصى {maxWidth}×{maxHeight} بكسل.'
  },
  de: {
    upload: 'Dateien hochladen',
    dropZone: 'Dateien hierher ziehen',
    dropActive: 'Dateien ablegen',
    browse: 'Durchsuchen',
    maxSize: 'Maximale Größe: {limit}',
    acceptedFormats: 'Akzeptierte Formate: {types}',
    empty: 'Keine Dateien',
    remove: 'Entfernen',
    removeFile: '{name} entfernen',
    retry: 'Erneut versuchen',
    cancelUpload: 'Hochladen abbrechen',
    clear: 'Alle entfernen',
    queued: 'Wartet',
    uploading: 'Wird hochgeladen…',
    uploaded: 'Hochgeladen',
    failed: 'Fehlgeschlagen',
    canceled: 'Abgebrochen',
    uploadFailedMessage: 'Das Hochladen ist fehlgeschlagen.',
    uploadProgress: 'Fortschritt für {name}',
    oneFile: '1 Datei',
    filesCount: '{count} Dateien',
    rejected: 'Abgelehnte Dateien',
    fileTooLarge: '„{name}“ überschreitet das Limit von {limit}.',
    typeNotAllowed: '„{name}“: Dateityp nicht zulässig.',
    extensionNotAllowed: '„{name}“: Dateiendung nicht zulässig.',
    tooManyFiles: '„{name}“: höchstens {limit} Dateien.',
    duplicate: '„{name}“ ist bereits in der Liste.',
    imageTooSmall:
      '„{name}“: {width}×{height} px, mindestens {minWidth}×{minHeight} px.',
    imageTooLarge:
      '„{name}“: {width}×{height} px, höchstens {maxWidth}×{maxHeight} px.'
  },
  en: {
    upload: 'Upload files',
    dropZone: 'Drag and drop your files here',
    dropActive: 'Drop the files',
    browse: 'Browse',
    maxSize: 'Maximum size: {limit}',
    acceptedFormats: 'Accepted formats: {types}',
    empty: 'No files',
    remove: 'Remove',
    removeFile: 'Remove {name}',
    retry: 'Retry',
    cancelUpload: 'Cancel the upload',
    clear: 'Remove all',
    queued: 'Queued',
    uploading: 'Uploading…',
    uploaded: 'Uploaded',
    failed: 'Failed',
    canceled: 'Canceled',
    uploadFailedMessage: 'The upload failed.',
    uploadProgress: 'Upload progress for {name}',
    oneFile: '1 file',
    filesCount: '{count} files',
    rejected: 'Rejected files',
    fileTooLarge: '"{name}" exceeds the {limit} limit.',
    typeNotAllowed: '"{name}": file type not accepted.',
    extensionNotAllowed: '"{name}": extension not accepted.',
    tooManyFiles: '"{name}": {limit} files maximum.',
    duplicate: '"{name}" is already in the list.',
    imageTooSmall:
      '"{name}": {width}×{height} px, minimum {minWidth}×{minHeight} px.',
    imageTooLarge:
      '"{name}": {width}×{height} px, maximum {maxWidth}×{maxHeight} px.'
  },
  es: {
    upload: 'Subir archivos',
    dropZone: 'Arrastra tus archivos aquí',
    dropActive: 'Suelta los archivos',
    browse: 'Examinar',
    maxSize: 'Tamaño máximo: {limit}',
    acceptedFormats: 'Formatos aceptados: {types}',
    empty: 'Sin archivos',
    remove: 'Quitar',
    removeFile: 'Quitar {name}',
    retry: 'Reintentar',
    cancelUpload: 'Cancelar la subida',
    clear: 'Quitar todo',
    queued: 'En cola',
    uploading: 'Subiendo…',
    uploaded: 'Subido',
    failed: 'Error',
    canceled: 'Cancelado',
    uploadFailedMessage: 'La subida ha fallado.',
    uploadProgress: 'Progreso de subida de {name}',
    oneFile: '1 archivo',
    filesCount: '{count} archivos',
    rejected: 'Archivos rechazados',
    fileTooLarge: '«{name}» supera el límite de {limit}.',
    typeNotAllowed: '«{name}»: tipo de archivo no aceptado.',
    extensionNotAllowed: '«{name}»: extensión no aceptada.',
    tooManyFiles: '«{name}»: máximo {limit} archivos.',
    duplicate: '«{name}» ya está en la lista.',
    imageTooSmall:
      '«{name}»: {width}×{height} px, mínimo {minWidth}×{minHeight} px.',
    imageTooLarge:
      '«{name}»: {width}×{height} px, máximo {maxWidth}×{maxHeight} px.'
  },
  fr: {
    upload: 'Téléverser des fichiers',
    dropZone: 'Glissez-déposez vos fichiers ici',
    dropActive: 'Déposez les fichiers',
    browse: 'Parcourir',
    maxSize: 'Taille maximale : {limit}',
    acceptedFormats: 'Formats acceptés : {types}',
    empty: 'Aucun fichier',
    remove: 'Retirer',
    removeFile: 'Retirer {name}',
    retry: 'Réessayer',
    cancelUpload: 'Annuler le téléversement',
    clear: 'Tout retirer',
    queued: 'En attente',
    uploading: 'Téléversement…',
    uploaded: 'Téléversé',
    failed: 'Échec',
    canceled: 'Annulé',
    uploadFailedMessage: 'Le téléversement a échoué.',
    uploadProgress: 'Progression du téléversement de {name}',
    oneFile: '1 fichier',
    filesCount: '{count} fichiers',
    rejected: 'Fichiers refusés',
    fileTooLarge: '« {name} » dépasse la limite de {limit}.',
    typeNotAllowed: '« {name} » : type de fichier non accepté.',
    extensionNotAllowed: '« {name} » : extension non acceptée.',
    tooManyFiles: '« {name} » : {limit} fichiers au maximum.',
    duplicate: '« {name} » est déjà dans la liste.',
    imageTooSmall:
      '« {name} » : {width}×{height} px, minimum {minWidth}×{minHeight} px.',
    imageTooLarge:
      '« {name} » : {width}×{height} px, maximum {maxWidth}×{maxHeight} px.'
  },
  ja: {
    upload: 'ファイルをアップロード',
    dropZone: 'ここにファイルをドラッグ＆ドロップ',
    dropActive: 'ファイルをドロップ',
    browse: '参照',
    maxSize: '最大サイズ: {limit}',
    acceptedFormats: '対応形式: {types}',
    empty: 'ファイルなし',
    remove: '削除',
    removeFile: '{name} を削除',
    retry: '再試行',
    cancelUpload: 'アップロードを中止',
    clear: 'すべて削除',
    queued: '待機中',
    uploading: 'アップロード中…',
    uploaded: 'アップロード済み',
    failed: '失敗',
    canceled: '中止しました',
    uploadFailedMessage: 'アップロードに失敗しました。',
    uploadProgress: '{name} のアップロード進捗',
    oneFile: '1 ファイル',
    filesCount: '{count} ファイル',
    rejected: '拒否されたファイル',
    fileTooLarge: '「{name}」は上限 {limit} を超えています。',
    typeNotAllowed: '「{name}」: このファイル形式は使用できません。',
    extensionNotAllowed: '「{name}」: この拡張子は使用できません。',
    tooManyFiles: '「{name}」: 最大 {limit} ファイルです。',
    duplicate: '「{name}」はすでに一覧にあります。',
    imageTooSmall:
      '「{name}」: {width}×{height} px、最小 {minWidth}×{minHeight} px。',
    imageTooLarge:
      '「{name}」: {width}×{height} px、最大 {maxWidth}×{maxHeight} px。'
  },
  ko: {
    upload: '파일 업로드',
    dropZone: '여기에 파일을 끌어다 놓으세요',
    dropActive: '파일을 놓으세요',
    browse: '찾아보기',
    maxSize: '최대 크기: {limit}',
    acceptedFormats: '허용 형식: {types}',
    empty: '파일 없음',
    remove: '삭제',
    removeFile: '{name} 삭제',
    retry: '다시 시도',
    cancelUpload: '업로드 취소',
    clear: '모두 삭제',
    queued: '대기 중',
    uploading: '업로드 중…',
    uploaded: '업로드됨',
    failed: '실패',
    canceled: '취소됨',
    uploadFailedMessage: '업로드에 실패했습니다.',
    uploadProgress: '{name} 업로드 진행률',
    oneFile: '파일 1개',
    filesCount: '파일 {count}개',
    rejected: '거부된 파일',
    fileTooLarge: '“{name}” 파일이 최대 {limit}를 초과합니다.',
    typeNotAllowed: '“{name}”: 허용되지 않는 파일 형식입니다.',
    extensionNotAllowed: '“{name}”: 허용되지 않는 확장자입니다.',
    tooManyFiles: '“{name}”: 최대 {limit}개까지 가능합니다.',
    duplicate: '“{name}” 파일이 이미 목록에 있습니다.',
    imageTooSmall:
      '“{name}”: {width}×{height} px, 최소 {minWidth}×{minHeight} px.',
    imageTooLarge:
      '“{name}”: {width}×{height} px, 최대 {maxWidth}×{maxHeight} px.'
  },
  zh: {
    upload: '上传文件',
    dropZone: '将文件拖放到此处',
    dropActive: '松开以放置文件',
    browse: '浏览',
    maxSize: '最大大小：{limit}',
    acceptedFormats: '支持的格式：{types}',
    empty: '暂无文件',
    remove: '移除',
    removeFile: '移除 {name}',
    retry: '重试',
    cancelUpload: '取消上传',
    clear: '全部移除',
    queued: '等待中',
    uploading: '上传中…',
    uploaded: '已上传',
    failed: '失败',
    canceled: '已取消',
    uploadFailedMessage: '上传失败。',
    uploadProgress: '{name} 的上传进度',
    oneFile: '1 个文件',
    filesCount: '{count} 个文件',
    rejected: '被拒绝的文件',
    fileTooLarge: '“{name}”超过 {limit} 的限制。',
    typeNotAllowed: '“{name}”：不支持该文件类型。',
    extensionNotAllowed: '“{name}”：不支持该扩展名。',
    tooManyFiles: '“{name}”：最多 {limit} 个文件。',
    duplicate: '“{name}”已在列表中。',
    imageTooSmall:
      '“{name}”：{width}×{height} px，最小 {minWidth}×{minHeight} px。',
    imageTooLarge:
      '“{name}”：{width}×{height} px，最大 {maxWidth}×{maxHeight} px。'
  }
}

/** Dictionnaire de l'uploader pour une locale, avec repli sur l'anglais. */
export function getUploaderMessages(locale?: string): UploaderMessages {
  const code = (locale ?? 'en').replace('_', '-').split('-')[0].toLowerCase()

  return UPLOADER_MESSAGES[code as LocaleCode] ?? UPLOADER_MESSAGES.en
}
