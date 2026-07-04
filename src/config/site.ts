export const SITE_NAME = 'CurWEdding';

export type TemplatePreview = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  previewUrl: string;
  demoSlug?: string;
  tags: string[];
  isAvailable: boolean;
};

export const templatePreviews: TemplatePreview[] = [
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Тёплая editorial-эстетика: много воздуха, изящная типографика, мягкие нейтральные тона.',
    priceLabel: 'Включён в платформу',
    previewUrl: '/images/templates/editorial-preview.jpg',
    demoSlug: 'demo-wedding',
    tags: ['Свадьба', 'Минимализм'],
    isAvailable: true,
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Сдержанная классика с тонкими разделителями и акцентом на читаемость текста.',
    priceLabel: 'Включён в платформу',
    previewUrl: '/images/templates/classic-preview.jpg',
    tags: ['Свадьба', 'Классика'],
    isAvailable: true,
  },
  {
    id: 'garden',
    name: 'Garden',
    description: 'Лёгкое настроение загородного торжества — зелень, натуральные оттенки, воздушная композиция.',
    priceLabel: 'Скоро',
    previewUrl: '/images/templates/garden-preview.jpg',
    tags: ['Свадьба', 'Загород'],
    isAvailable: false,
  },
  {
    id: 'evening',
    name: 'Evening',
    description: 'Вечерний формат с глубокими тонами и акцентом на атмосферу candlelight-церемонии.',
    priceLabel: 'Скоро',
    previewUrl: '/images/templates/evening-preview.jpg',
    tags: ['Свадьба', 'Вечер'],
    isAvailable: false,
  },
];

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: 'what-is',
    question: 'Что такое сайт-приглашение?',
    answer:
      'Это персональная веб-страница для вашего торжества: гости открывают ссылку на телефоне и видят дату, место, программу, дресс-код и могут ответить на приглашение онлайн.',
  },
  {
    id: 'why',
    question: 'Зачем это нужно?',
    answer:
      'Вся информация собрана в одном месте — не нужно рассылать длинные сообщения. Это удобно для гостей и экономит время при подготовке к событию.',
  },
  {
    id: 'customize',
    question: 'Можно ли изменить тексты и фотографии?',
    answer:
      'Да. Через админ-панель вы редактируете имена, дату, обращение, программу дня, палитру дресс-кода, загружаете фото и настраиваете анкету для гостей.',
  },
  {
    id: 'rsvp',
    question: 'Как работает анкета для гостей?',
    answer:
      'Гость указывает имя, фамилию, придёт ли на торжество, и может оставить пожелания. Ответы сохраняются в системе — вы видите их в админ-панели.',
  },
  {
    id: 'link',
    question: 'Как долго работает ссылка?',
    answer:
      'Сайт доступен с момента публикации и остаётся открытым на весь период подготовки и проведения торжества. Срок можно продлить при необходимости.',
  },
  {
    id: 'admin',
    question: 'Нужны ли технические навыки?',
    answer:
      'Нет. Вы заполняете поля в понятном редакторе — как в простой форме. Примеры шаблонов можно посмотреть в разделе «Шаблоны» на этой странице.',
  },
];

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon: 'telegram' | 'vk' | 'instagram';
};

export const socialLinks: SocialLink[] = [
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/curwedding', icon: 'telegram' },
  { id: 'vk', label: 'ВКонтакте', href: 'https://vk.com/curwedding', icon: 'vk' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/curwedding', icon: 'instagram' },
];

export const benefits = [
  {
    title: 'Всё в одной ссылке',
    description: 'Дата, карта, программа, дресс-код и RSVP — гостю не нужно искать информацию в чатах.',
  },
  {
    title: 'Современный формат',
    description: 'Аккуратный цифровой опыт, который приятно открыть с телефона и отправить близким.',
  },
  {
    title: 'Удобное управление',
    description: 'Меняйте контент в админке без правок кода и пересборки сайта.',
  },
  {
    title: 'Ответы гостей',
    description: 'Собирайте подтверждения и пожелания в одном месте.',
  },
];
