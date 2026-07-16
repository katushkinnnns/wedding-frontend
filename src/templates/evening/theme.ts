import type { SiteContent } from '@/lib/schemas';

export const EVE_HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

export const EVE_COLORS = {
  red: '#8a1a2e',
  black: '#0a0a0a',
  white: '#ffffff',
  grey: '#e8e8e8',
} as const;

export const EVE_FONT_STACKS = {
  display: '"Oswald", "Arial Narrow", sans-serif',
  body: '"Forum", Georgia, serif',
  script: '"Great Vibes", cursive',
  title: '"Marck Script", cursive',
} as const;

export const EVE_FONTS = {
  display: 'font-eve-display',
  body: 'font-eve-body',
  script: 'font-eve-script',
  title: 'font-eve-title',
} as const;

export const EVE_CONTAINER = 'mx-auto w-full max-w-[600px]';

export const defaultEveningInvitationText = [
  'Совсем скоро занавес откроется, и начнется новая глава нашей истории.',
  'Нам будет бесконечно приятно, если именно вы разделите этот день вместе с нами.',
] as const;

export const defaultEveningInvitationTitle = 'Наши дорогие';

/** Старые/общие тексты — подменяем на текст макета Crimson */
export const legacyEveningInvitationTexts = [
  [
    'Приглашаем вас на свадьбу!',
    'Один день в этом году будет для нас особенным, и мы хотим провести его в кругу самых близких людей. Будем рады видеть вас в числе гостей!',
  ],
  [
    'Есть моменты, которые хочется разделить с теми, кто дорог.',
    'Именно поэтому мы приглашаем вас на нашу свадьбу!',
  ],
  [
    'Любовь становится еще прекраснее, когда рядом те, кто дорог сердцу.',
    'Мы будем счастливы видеть вас на нашей свадьбе и разделить с вами один из самых важных дней нашей жизни',
  ],
  [
    'Любовь становится еще прекраснее, когда рядом те, кто дорог сердцу.',
    'Мы будем счастливы видеть вас на нашей свадьбе и разделить с вами один из самых важных дней нашей жизни!',
  ],
] as const;

export const defaultEveningDetails = [
  'Будем рады вместо цветов увидеть бутылочку вина на ваш вкус.',
] as const;

export const defaultEveningProgram = (): SiteContent['program'] => [
  { time: '14:00', title: 'Фуршет' },
  { time: '14:30', title: 'Свадебная церемония' },
  { time: '15:00', title: 'Начало банкета' },
  { time: '18:00', title: 'Свадебный торт' },
  { time: '21:00', title: 'Окончание торжества' },
];

export const resolveEveningLocationLabel = (label: string) =>
  !label || label === 'Локация' || label === 'LOCATION' || label === 'место проведения'
    ? 'МЕСТО ПРОВЕДЕНИЯ'
    : label.toUpperCase();

export const resolveEveningTimingLabel = (label: string) =>
  !label || label === 'Тайминг' ? 'ПРОГРАММА' : label.toUpperCase();

export const getEveningCoupleInitials = (coupleNames: string) => {
  const words = coupleNames
    .split(/[\s/&,—,-]+/)
    .map((word) => word.trim())
    .filter(Boolean);

  if (words.length >= 2) {
    return `${words[0][0].toUpperCase()} & ${words[1][0].toUpperCase()}`;
  }

  const compact = coupleNames.replace(/\s+/g, '');
  if (compact.length >= 2) {
    return `${compact[0].toUpperCase()} & ${compact[1].toUpperCase()}`;
  }

  return compact[0]?.toUpperCase() || 'K & A';
};

export const formatEveningDateRu = (isoDate: string) => {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '26 августа 2026';

  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};
