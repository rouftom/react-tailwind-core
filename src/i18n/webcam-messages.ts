import type { LocaleCode } from '../date/locales'

/**
 * Libellés de la webcam, séparés des libellés de calendrier et d'uploader.
 *
 * Comme pour l'uploader, le composant compose son traducteur : surcharges de
 * l'application → ce dictionnaire → clé brute (voir `useWebcamTranslator`).
 */
export interface WebcamMessages {
  /** Nom accessible de la région webcam. */
  webcam: string
  start: string
  stop: string
  capture: string
  record: string
  stopRecording: string
  switchCamera: string
  mirror: string
  /** Libellé du sélecteur de caméra. */
  camera: string
  noDevices: string
  /** États. */
  idle: string
  requesting: string
  live: string
  recording: string
  paused: string
  /** Messages d'erreur. */
  permissionDenied: string
  notFound: string
  notSupported: string
  inUse: string
  unknownError: string
  retry: string
  /** Médias capturés. */
  photo: string
  video: string
  download: string
  share: string
  remove: string
  gallery: string
  emptyGallery: string
  audioLevel: string
  recordingUnsupported: string
}

export const WEBCAM_MESSAGES: Record<LocaleCode, WebcamMessages> = {
  ar: {
    webcam: 'الكاميرا',
    start: 'تشغيل الكاميرا',
    stop: 'إيقاف الكاميرا',
    capture: 'التقاط صورة',
    record: 'تسجيل فيديو',
    stopRecording: 'إيقاف التسجيل',
    switchCamera: 'تبديل الكاميرا',
    mirror: 'انعكاس',
    camera: 'الكاميرا',
    noDevices: 'لم يتم العثور على كاميرا',
    idle: 'الكاميرا متوقفة',
    requesting: 'جارٍ طلب الإذن…',
    live: 'الكاميرا تعمل',
    recording: 'جارٍ التسجيل',
    paused: 'متوقف مؤقتًا',
    permissionDenied: 'تم رفض الوصول إلى الكاميرا.',
    notFound: 'لا توجد كاميرا متاحة.',
    notSupported: 'هذا المتصفح لا يدعم الكاميرا.',
    inUse: 'الكاميرا قيد الاستخدام من قبل تطبيق آخر.',
    unknownError: 'تعذّر تشغيل الكاميرا.',
    retry: 'إعادة المحاولة',
    photo: 'صورة',
    video: 'فيديو',
    download: 'تنزيل',
    share: 'مشاركة',
    remove: 'إزالة',
    gallery: 'المعرض',
    emptyGallery: 'لم يتم التقاط أي وسائط',
    audioLevel: 'مستوى الميكروفون',
    recordingUnsupported: 'هذا المتصفح لا يدعم التسجيل.'
  },
  de: {
    webcam: 'Kamera',
    start: 'Kamera starten',
    stop: 'Kamera stoppen',
    capture: 'Foto aufnehmen',
    record: 'Video aufnehmen',
    stopRecording: 'Aufnahme stoppen',
    switchCamera: 'Kamera wechseln',
    mirror: 'Spiegeln',
    camera: 'Kamera',
    noDevices: 'Keine Kamera gefunden',
    idle: 'Kamera gestoppt',
    requesting: 'Berechtigung wird angefragt…',
    live: 'Kamera aktiv',
    recording: 'Aufnahme läuft',
    paused: 'Pausiert',
    permissionDenied: 'Zugriff auf die Kamera verweigert.',
    notFound: 'Keine Kamera verfügbar.',
    notSupported: 'Dieser Browser unterstützt keine Kamera.',
    inUse: 'Die Kamera wird von einer anderen Anwendung verwendet.',
    unknownError: 'Die Kamera konnte nicht gestartet werden.',
    retry: 'Erneut versuchen',
    photo: 'Foto',
    video: 'Video',
    download: 'Herunterladen',
    share: 'Teilen',
    remove: 'Entfernen',
    gallery: 'Galerie',
    emptyGallery: 'Noch keine Aufnahme',
    audioLevel: 'Mikrofonpegel',
    recordingUnsupported: 'Dieser Browser unterstützt keine Aufnahme.'
  },
  en: {
    webcam: 'Camera',
    start: 'Start camera',
    stop: 'Stop camera',
    capture: 'Take a photo',
    record: 'Record video',
    stopRecording: 'Stop recording',
    switchCamera: 'Switch camera',
    mirror: 'Mirror',
    camera: 'Camera',
    noDevices: 'No camera found',
    idle: 'Camera stopped',
    requesting: 'Requesting permission…',
    live: 'Camera live',
    recording: 'Recording',
    paused: 'Paused',
    permissionDenied: 'Camera access was denied.',
    notFound: 'No camera available.',
    notSupported: 'This browser does not support the camera.',
    inUse: 'The camera is being used by another application.',
    unknownError: 'The camera could not be started.',
    retry: 'Retry',
    photo: 'Photo',
    video: 'Video',
    download: 'Download',
    share: 'Share',
    remove: 'Remove',
    gallery: 'Gallery',
    emptyGallery: 'No media captured yet',
    audioLevel: 'Microphone level',
    recordingUnsupported: 'This browser does not support recording.'
  },
  es: {
    webcam: 'Cámara',
    start: 'Iniciar la cámara',
    stop: 'Detener la cámara',
    capture: 'Tomar una foto',
    record: 'Grabar vídeo',
    stopRecording: 'Detener la grabación',
    switchCamera: 'Cambiar de cámara',
    mirror: 'Espejo',
    camera: 'Cámara',
    noDevices: 'No se ha encontrado ninguna cámara',
    idle: 'Cámara detenida',
    requesting: 'Solicitando permiso…',
    live: 'Cámara activa',
    recording: 'Grabando',
    paused: 'En pausa',
    permissionDenied: 'Se ha denegado el acceso a la cámara.',
    notFound: 'No hay ninguna cámara disponible.',
    notSupported: 'Este navegador no admite la cámara.',
    inUse: 'Otra aplicación está usando la cámara.',
    unknownError: 'No se ha podido iniciar la cámara.',
    retry: 'Reintentar',
    photo: 'Foto',
    video: 'Vídeo',
    download: 'Descargar',
    share: 'Compartir',
    remove: 'Quitar',
    gallery: 'Galería',
    emptyGallery: 'Todavía no hay medios capturados',
    audioLevel: 'Nivel del micrófono',
    recordingUnsupported: 'Este navegador no admite la grabación.'
  },
  fr: {
    webcam: 'Caméra',
    start: 'Démarrer la caméra',
    stop: 'Arrêter la caméra',
    capture: 'Prendre une photo',
    record: 'Enregistrer une vidéo',
    stopRecording: 'Arrêter l’enregistrement',
    switchCamera: 'Changer de caméra',
    mirror: 'Miroir',
    camera: 'Caméra',
    noDevices: 'Aucune caméra détectée',
    idle: 'Caméra arrêtée',
    requesting: 'Autorisation en cours…',
    live: 'Caméra active',
    recording: 'Enregistrement',
    paused: 'En pause',
    permissionDenied: 'L’accès à la caméra a été refusé.',
    notFound: 'Aucune caméra disponible.',
    notSupported: 'Ce navigateur ne prend pas en charge la caméra.',
    inUse: 'La caméra est utilisée par une autre application.',
    unknownError: 'La caméra n’a pas pu démarrer.',
    retry: 'Réessayer',
    photo: 'Photo',
    video: 'Vidéo',
    download: 'Télécharger',
    share: 'Partager',
    remove: 'Retirer',
    gallery: 'Galerie',
    emptyGallery: 'Aucun média capturé',
    audioLevel: 'Niveau du micro',
    recordingUnsupported:
      'Ce navigateur ne prend pas en charge l’enregistrement.'
  },
  ja: {
    webcam: 'カメラ',
    start: 'カメラを起動',
    stop: 'カメラを停止',
    capture: '写真を撮る',
    record: '動画を録画',
    stopRecording: '録画を停止',
    switchCamera: 'カメラを切り替え',
    mirror: 'ミラー',
    camera: 'カメラ',
    noDevices: 'カメラが見つかりません',
    idle: 'カメラ停止中',
    requesting: '権限を要求中…',
    live: 'カメラ動作中',
    recording: '録画中',
    paused: '一時停止中',
    permissionDenied: 'カメラへのアクセスが拒否されました。',
    notFound: '利用できるカメラがありません。',
    notSupported: 'このブラウザはカメラに対応していません。',
    inUse: '別のアプリがカメラを使用しています。',
    unknownError: 'カメラを起動できませんでした。',
    retry: '再試行',
    photo: '写真',
    video: '動画',
    download: 'ダウンロード',
    share: '共有',
    remove: '削除',
    gallery: 'ギャラリー',
    emptyGallery: 'まだ撮影していません',
    audioLevel: 'マイクのレベル',
    recordingUnsupported: 'このブラウザは録画に対応していません。'
  },
  ko: {
    webcam: '카메라',
    start: '카메라 시작',
    stop: '카메라 중지',
    capture: '사진 찍기',
    record: '동영상 녹화',
    stopRecording: '녹화 중지',
    switchCamera: '카메라 전환',
    mirror: '거울',
    camera: '카메라',
    noDevices: '카메라를 찾을 수 없습니다',
    idle: '카메라 중지됨',
    requesting: '권한 요청 중…',
    live: '카메라 작동 중',
    recording: '녹화 중',
    paused: '일시 정지',
    permissionDenied: '카메라 접근이 거부되었습니다.',
    notFound: '사용할 수 있는 카메라가 없습니다.',
    notSupported: '이 브라우저는 카메라를 지원하지 않습니다.',
    inUse: '다른 앱이 카메라를 사용 중입니다.',
    unknownError: '카메라를 시작하지 못했습니다.',
    retry: '다시 시도',
    photo: '사진',
    video: '동영상',
    download: '다운로드',
    share: '공유',
    remove: '삭제',
    gallery: '갤러리',
    emptyGallery: '아직 캡처한 미디어가 없습니다',
    audioLevel: '마이크 레벨',
    recordingUnsupported: '이 브라우저는 녹화를 지원하지 않습니다.'
  },
  zh: {
    webcam: '摄像头',
    start: '启动摄像头',
    stop: '停止摄像头',
    capture: '拍照',
    record: '录制视频',
    stopRecording: '停止录制',
    switchCamera: '切换摄像头',
    mirror: '镜像',
    camera: '摄像头',
    noDevices: '未找到摄像头',
    idle: '摄像头已停止',
    requesting: '正在请求权限…',
    live: '摄像头运行中',
    recording: '录制中',
    paused: '已暂停',
    permissionDenied: '摄像头访问被拒绝。',
    notFound: '没有可用的摄像头。',
    notSupported: '此浏览器不支持摄像头。',
    inUse: '摄像头正被其他应用使用。',
    unknownError: '摄像头无法启动。',
    retry: '重试',
    photo: '照片',
    video: '视频',
    download: '下载',
    share: '分享',
    remove: '移除',
    gallery: '图库',
    emptyGallery: '尚未拍摄任何内容',
    audioLevel: '麦克风音量',
    recordingUnsupported: '此浏览器不支持录制。'
  }
}

/** Dictionnaire de la webcam pour une locale, avec repli sur l'anglais. */
export function getWebcamMessages(locale?: string): WebcamMessages {
  const code = (locale ?? 'en').replace('_', '-').split('-')[0].toLowerCase()

  return WEBCAM_MESSAGES[code as LocaleCode] ?? WEBCAM_MESSAGES.en
}
