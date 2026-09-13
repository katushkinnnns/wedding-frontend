export const defaultMaritimeParchmentText =
  'Поднять якоря! Мы отправляемся в плавание под названием Семья.';

export const maritimeEnvelopeTitle = 'ПОСЛАНИЕ С МОРСКОГО БЕРЕГА';

export const maritimeOpenBackground = {
  sky: '#E8F4F8',
  gentle: '#F5FAFC',
  sand: '#FDF6F0',
  gold: '#C9A96E',
  envelopeLight: '#e4f2f7',
  envelopeMid: '#cce4ee',
  envelopeDeep: '#b5d6e6',
  envelopeInner: '#a8ccde',
  envelopeFold: '#d8ebf3',
  /** Два фона основной страницы */
  geoA: '#E3F0F6',
  geoB: '#ffffff',
} as const;

export const mossTheme = {
  colors: {
    ink: '#1a2f44',
    mist: '#e3eef8',
    moss: '#4a8fc4',
    mossDeep: '#2d5a7b',
    brass: '#c9a86c',
    deep: '#0f2840',
    pearl: '#f5f8fc',
    line: 'rgba(26, 47, 68, 0.14)',
    lineLight: 'rgba(245, 248, 252, 0.2)',
    muted: 'rgba(26, 47, 68, 0.62)',
  },
  fonts: {
    /** Заголовки — Neucha */
    display: '"Neucha", "Comic Sans MS", cursive',
    invite: '"Neucha", "Comic Sans MS", cursive',
    /** Скрипт — Great Vibes */
    script: '"Great Vibes", "Segoe Script", cursive',
    body: '"Sora", system-ui, sans-serif',
  },
  radii: {
    sm: '4px',
    md: '12px',
    lg: '20px',
  },
  maxWidth: '600px',
} as const;

export type MossTheme = typeof mossTheme;

export const defaultMossInvitationText = [
  'Мы готовы сделать шаг в новую жизнь и хотим разделить этот день с вами.',
  'Приглашаем вас на нашу свадьбу — пусть волны счастья накроют всех нас!',
] as const;

/** Старые дефолты — в этом макете подменяем на морской текст */
export const legacyMossInvitationTexts = [
  [
    'Есть моменты, которые хочется разделить с теми, кто дорог.',
    'Именно поэтому мы приглашаем вас на нашу свадьбу!',
  ],
  [
    'Мы хотим разделить с вами один из самых важных дней в нашей жизни. Будем рады видеть вас на нашей свадьбе и отпраздновать этот день вместе.',
  ],
  [
    'Мы хотим разделить с вами один из самых важных дней в нашей жизни.',
    'Будем рады видеть вас на нашей свадьбе и отпраздновать этот день вместе.',
  ],
  [
    'Дорогие друзья и близкие!',
    'Мы хотим разделить с вами один из самых важных дней в нашей жизни. Будем рады видеть вас на нашей свадьбе и отпраздновать этот день вместе.',
  ],
  [
    'Дорогие друзья!',
    'Мы хотим разделить с вами один из самых важных дней в нашей жизни. Будем рады видеть вас на нашей свадьбе и отпраздновать этот день вместе.',
  ],
] as const;

/** Фрагменты стоковых текстов — ловим варианты с другим приветствием / разбиением строк */
export const legacyMossInvitationSnippets = [
  'Есть моменты, которые хочется разделить с теми, кто дорог',
  'Именно поэтому мы приглашаем вас на нашу свадьбу',
  'Мы хотим разделить с вами один из самых важных дней в нашей жизни',
] as const;

export const defaultMossWishesText =
  'Самый ценный подарок для нас — ваше присутствие. Если хотите нас порадовать, будем благодарны за тёплые слова и конверт.';

export const defaultMossProgram = () =>
  [
    { time: '15:00', title: 'Фуршет' },
    { time: '16:00', title: 'Бракосочетание' },
    { time: '17:00', title: 'Банкет' },
  ] as const;

export const getCoupleInitials = (coupleNames: string) => {
  const words = coupleNames
    .split(/[\s/&,-]+/)
    .map((word) => word.trim())
    .filter(Boolean);

  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toLocaleUpperCase('ru-RU');
  }

  const compact = coupleNames.replace(/\s+/g, '');
  if (compact.length >= 2) {
    return `${compact[0]}${compact[1]}`.toLocaleUpperCase('ru-RU');
  }

  return (compact[0] || '').toLocaleUpperCase('ru-RU');
};

export const formatCoupleInitialsDisplay = (coupleNames: string) => {
  const compact = getCoupleInitials(coupleNames);
  if (compact.length >= 2) {
    return `${compact[0]} & ${compact[1]}`;
  }

  return compact;
};
