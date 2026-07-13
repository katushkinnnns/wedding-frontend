export { W1_ASSETS } from '@/templates/wedding1/assets';

export const W1_COLORS = {
  sky: '#e5ebf2',
  accent: '#6e92ca',
  button: '#79a6db',
  ink: '#000000',
  white: '#ffffff',
} as const;

export const W1_FONT_STACKS = {
  heading: '"Elms Sans", system-ui, sans-serif',
  body: '"Nunito", system-ui, sans-serif',
  script: '"Emilys Candy", cursive',
} as const;

export const W1_FONTS = {
  heading: 'font-w1-heading',
  body: 'font-w1-body',
} as const;

export const W1_CONTAINER = 'mx-auto w-full max-w-[600px]';

export const defaultWedding1InvitationText = [
  'Есть моменты, которые хочется разделить с теми, кто дорог.',
  'Именно поэтому мы приглашаем вас на нашу свадьбу!',
] as const;

export const defaultWedding1QuoteText =
  '«Любовь — это не просто смотреть друг на друга, а смотреть в одном направлении.»';

export const defaultWedding1QuoteAuthor = 'Антуан де Сент-Экзюпери';

export const legacyWedding1QuoteText = 'Просто такая сильная любовь!';

export const defaultWedding1LocationLabel = 'МЕСТО ПРОВЕДЕНИЯ';
export const defaultWedding1TimingLabel = 'ПРОГРАММА ДНЯ';
export const legacyWedding1LocationLabel = 'Локация';
export const legacyWedding1TimingLabel = 'Тайминг';

export const resolveWedding1LocationLabel = (label: string) =>
  !label || label === legacyWedding1LocationLabel ? defaultWedding1LocationLabel : label;

export const resolveWedding1TimingLabel = (label: string) =>
  !label || label === legacyWedding1TimingLabel ? defaultWedding1TimingLabel : label;

export const getWedding1CoupleInitialsLabel = (coupleNames: string) => {
  const words = coupleNames
    .split(/[\s/&,-]+/)
    .map((word) => word.trim())
    .filter(Boolean);

  if (words.length >= 2) {
    return `${words[0][0]} & ${words[1][0]}`;
  }

  const compact = coupleNames.replace(/\s+/g, '');
  if (compact.length >= 2) {
    return `${compact[0]} & ${compact[1]}`;
  }

  return compact[0] || '';
};

export const defaultWedding1Faq = [
  {
    id: 'dress-code',
    question: 'Какой дресс-код на мероприятии?',
    answer:
      'Мы будем рады, если вы поддержите палитру торжества — нарядные образы в нежных и природных оттенках. Подробности указаны в блоке «Дресс-код».',
  },
  {
    id: 'children',
    question: 'Можно ли прийти с детьми?',
    answer:
      'Мы с радостью ждём взрослых гостей. Если вы планируете прийти с ребёнком, пожалуйста, сообщите нам в анкете — это поможет лучше организовать праздник.',
  },
  {
    id: 'gifts',
    question: 'Что подарить молодожёнам?',
    answer:
      'Самый ценный подарок для нас — ваше присутствие. Если хотите нас порадовать, мы будем благодарны за конверт или сертификат.',
  },
  {
    id: 'timing',
    question: 'Во сколько начинается торжество?',
    answer:
      'Подробный тайминг дня указан в соответствующем блоке приглашения. Рекомендуем приехать немного заранее.',
  },
  {
    id: 'rsvp',
    question: 'Как подтвердить участие?',
    answer:
      'Заполните анкету RSVP на этой странице. Это поможет нам подготовиться к вашему приезду.',
  },
  {
    id: 'contacts',
    question: 'К кому обращаться с вопросами?',
    answer:
      'По всем организационным вопросам вы можете связаться с нами или нашим организатором — контакты указаны в приглашении.',
  },
] as const;
