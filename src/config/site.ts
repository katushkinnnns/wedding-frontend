export const SITE_NAME = 'Invite Tale';
export const SITE_TAGLINE = 'Твоя сказка начинается с приглашения';
export const SITE_ABOUT_TITLE = 'Что такое Invite Tale?';
export const SITE_ABOUT_TEXT =
  'Современный способ пригласить близких на важное событие в вашей жизни. Вместо скучных бумажных открыток — стильный сайт-приглашение с вашей историей, атмосферой и душой.';

export type EventType = 'wedding' | 'birthday' | 'gender-party';

export type EventReadiness = {
  duration: string;
  subtitle: string;
};

export type EventCategory = {
  id: EventType;
  label: string;
  catalogLabel: string;
  tabLabel: string;
  readiness: EventReadiness;
};

export const eventCategories: EventCategory[] = [
  {
    id: 'wedding',
    label: 'Свадьба',
    catalogLabel: 'Wedding',
    tabLabel: 'Свадьба',
    readiness: {
      duration: '1–3 дня',
      subtitle: 'готовность',
    },
  },
  {
    id: 'birthday',
    label: 'День Рождения',
    catalogLabel: 'Birthday',
    tabLabel: 'День Рождения',
    readiness: {
      duration: '1–3 дня',
      subtitle: 'готовность',
    },
  },
  {
    id: 'gender-party',
    label: 'Гендер-пати',
    catalogLabel: 'Gender Party',
    tabLabel: 'Гендер-пати',
    readiness: {
      duration: '1–3 дня',
      subtitle: 'готовность',
    },
  },
];

export type TemplatePreview = {
  id: string;
  name: string;
  layoutLabel: string;
  description: string;
  priceLabel: string;
  previewUrl: string;
  demoSlug?: string;
  eventType: EventType;
  tags: string[];
  isAvailable: boolean;
};

export const templatePreviews: TemplatePreview[] = [
  {
    id: 'editorial',
    name: 'Editorial',
    layoutLabel: 'Макет 1',
    description: 'Тёплая editorial-эстетика: много воздуха, изящная типографика, мягкие нейтральные тона.',
    priceLabel: 'Включён в платформу',
    previewUrl: '/images/templates/editorial-preview.jpg',
    demoSlug: 'demo-wedding',
    eventType: 'wedding',
    tags: ['Минимализм'],
    isAvailable: true,
  },
  {
    id: 'classic',
    name: 'Classic',
    layoutLabel: 'Макет 2',
    description:
      'Нежный голубой макет с экраном открытия, романтичными декоративными анимациями и легкой воздушной композицией.',
    priceLabel: 'Включён в платформу',
    previewUrl: '/images/templates/classic-preview.jpg',
    demoSlug: 'demo-wedding',
    eventType: 'wedding',
    tags: ['Классика'],
    isAvailable: true,
  },
  {
    id: 'newspaper',
    name: 'Newspaper',
    layoutLabel: 'Макет 3 (A/B/C)',
    description: 'Эксклюзивный выпуск старинной газеты: первая полоса с интерактивным разворотом.',
    priceLabel: 'Включён в платформу',
    previewUrl: '/images/templates/classic-preview.jpg',
    demoSlug: 'demo-wedding',
    eventType: 'wedding',
    tags: ['Винтаж', 'Интерактив'],
    isAvailable: true,
  },
  {
    id: 'wedding_1',
    name: 'Wedding 1',
    layoutLabel: 'Макет 4',
    description:
      'Нежный голубой макет с экраном открытия, полароидом, календарём, локациями, таймингом, дресс-кодом, RSVP и обратным отсчётом.',
    priceLabel: 'Включён в платформу',
    previewUrl: '/uploads/6e7fc22f-64a5-4c4b-b49a-0e9e79e47237/hero-1783939692503.webp',
    demoSlug: 'vd-hv',
    eventType: 'wedding',
    tags: ['Классика', 'Голубой'],
    isAvailable: true,
  },
  {
    id: 'garden',
    name: 'Garden',
    layoutLabel: 'Макет 3',
    description: 'Лёгкое настроение загородного торжества — зелень, натуральные оттенки, воздушная композиция.',
    priceLabel: 'Скоро',
    previewUrl: '/images/templates/garden-preview.jpg',
    eventType: 'wedding',
    tags: ['Загород'],
    isAvailable: false,
  },
  {
    id: 'evening',
    name: 'Evening',
    layoutLabel: 'Макет 4',
    description: 'Вечерний формат с глубокими тонами и акцентом на атмосферу candlelight-церемонии.',
    priceLabel: 'Скоро',
    previewUrl: '/images/templates/evening-preview.jpg',
    eventType: 'wedding',
    tags: ['Вечер'],
    isAvailable: false,
  },
  {
    id: 'birthday-round',
    name: 'Круглая дата',
    layoutLabel: 'Макет 1',
    description: 'Яркий праздничный макет с акцентом на возраст и дату торжества.',
    priceLabel: 'Скоро',
    previewUrl: '/images/templates/birthday-round-preview.jpg',
    eventType: 'birthday',
    tags: ['Праздник'],
    isAvailable: false,
  },
  {
    id: 'birthday-chrome',
    name: 'Хром',
    layoutLabel: 'Макет 2',
    description: 'Современная эстетика с блестящими акцентами и чистой типографикой.',
    priceLabel: 'Скоро',
    previewUrl: '/images/templates/birthday-chrome-preview.jpg',
    eventType: 'birthday',
    tags: ['Современный'],
    isAvailable: false,
  },
  {
    id: 'birthday-confetti',
    name: 'Вжух',
    layoutLabel: 'Макет 3',
    description: 'Лёгкий и игривый дизайн с праздничным настроением и конфетти.',
    priceLabel: 'Скоро',
    previewUrl: '/images/templates/birthday-confetti-preview.jpg',
    eventType: 'birthday',
    tags: ['Яркий'],
    isAvailable: false,
  },
  {
    id: 'gender-warmth',
    name: 'Теплота',
    layoutLabel: 'Макет 1',
    description: 'Нежный макет для gender reveal с мягкими пастельными оттенками.',
    priceLabel: 'В разработке',
    previewUrl: '/images/templates/gender-warmth-preview.jpg',
    eventType: 'gender-party',
    tags: ['Пастель'],
    isAvailable: false,
  },
  {
    id: 'gender-surprise',
    name: 'Сюрприз',
    layoutLabel: 'Макет 2',
    description: 'Интерактивный формат с акцентом на интригу и раскрытие пола малыша.',
    priceLabel: 'В разработке',
    previewUrl: '/images/templates/gender-surprise-preview.jpg',
    eventType: 'gender-party',
    tags: ['Интерактив'],
    isAvailable: false,
  },
];

export const templatesByEvent = eventCategories.reduce(
  (acc, category) => {
    acc[category.id] = templatePreviews.filter((template) => template.eventType === category.id);
    return acc;
  },
  {} as Record<EventType, TemplatePreview[]>
);

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: 'free-changes',
    question: 'Какие изменения можно вносить в готовый шаблон бесплатно?',
    answer:
      'В готовых макетах входят в стоимость изменения:\n• Текстовая информация\n• Фото\n• Дресс-код\n• Вопросы в анкете\n• Замена музыки (где она присутствует)\n• Обрезка музыки с определённого момента и её зацикливание при желании\n• Информация в Яндекс-картах\n• Ваши контакты или организатора',
  },
  {
    id: 'paid-changes',
    question: 'Дополнительные изменения',
    answer:
      '• Добавить блок с другого макета — 500 ₽\n• Добавить ещё одно фото — 500 ₽\n• Изменить цвет фона — 1 000 ₽\n• Заменить шрифт в заголовках — 500 ₽\n• Заменить основной шрифт — 500 ₽ (в анкете шрифт не меняется)',
  },
  {
    id: 'urgent',
    question: 'Срочный заказ',
    answer: 'Стоимость 1 500 ₽ к основной цене шаблона, срок изготовления 1 день.',
  },
  {
    id: 'personal',
    question: 'Можно ли сделать персональное обращение к гостю?',
    answer:
      'Можно. Стоимость 200 ₽ за каждое обращение. Например: у вас 30 персональных обращений — мы предоставляем 30 ссылок на сайт.',
  },
  {
    id: 'rsvp',
    question: 'Куда приходят ответы из анкеты?',
    answer: 'Telegram',
  },
  {
    id: 'payment',
    question: 'Как производится оплата?',
    answer: 'Работаем по 50% предоплате, которая вносится после всех обсуждений.',
  },
  {
    id: 'duration',
    question: 'Сколько будет работать сайт-приглашение?',
    answer:
      'Ссылка на приглашение активна с момента создания — до вашего торжества и месяц после. Возможно продление — 350 ₽ в месяц.',
  },
  {
    id: 'after-approval',
    question: 'Можно ли внести изменения после согласования приглашения?',
    answer:
      'Можно. Мы вносим необходимые изменения, если у вас изменилось время, место проведения или тайминг.',
  },
  {
    id: 'no-photo',
    question: 'Что делать, если у нас нет подходящих фото?',
    answer:
      'Мы подберём стильное изображение, которое идеально впишется в атмосферу вашего приглашения.',
  },
  {
    id: 'more-questions',
    question: 'Остались вопросы?',
    answer: 'Свяжитесь с нами удобным для вас способом.',
  },
  {
    id: 'cooperation',
    question: 'Возможно ли сотрудничество?',
    answer: 'Мы открыты к предложениям. Свяжитесь с нами удобным для вас способом.',
  },
];

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon: 'telegram' | 'vk' | 'instagram';
};

export const socialLinks: SocialLink[] = [
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/invitetale', icon: 'telegram' },
  { id: 'vk', label: 'ВКонтакте', href: 'https://vk.com/invitetale', icon: 'vk' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/invitetale', icon: 'instagram' },
];

