import type { RsvpQuestion, SiteContent } from '@/lib/schemas';

const defaultClassicBlockDesign = {
  hero: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  date: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  locationOne: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  locationTwo: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  timing: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  wishes: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  album: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  contacts: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  form: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
  countdown: { background: '#FFFFFF', text: '#111111', border: '#E2E2E2' },
} as const;

const formatCalendarLabels = (isoDate: string) => {
  const date = new Date(isoDate);
  const monthLabel = date.toLocaleDateString('ru-RU', { month: 'long' });
  return {
    monthLabel: monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1),
    yearLabel: String(date.getFullYear()),
  };
};

export const defaultRsvpQuestions = (): RsvpQuestion[] => [
  {
    id: 'firstName',
    label: 'Имя',
    type: 'text',
    required: true,
  },
  {
    id: 'lastName',
    label: 'Фамилия',
    type: 'text',
    required: true,
  },
  {
    id: 'attendance',
    label: 'Вы придёте?',
    type: 'radio',
    required: true,
    options: ['Приду', 'Не приду'],
  },
  {
    id: 'giftWishes',
    label: 'Пожелания по подаркам',
    type: 'textarea',
    required: false,
  },
];

export const normalizeSiteContent = (content: Partial<SiteContent> & Record<string, unknown>): SiteContent => {
  const polaroid = (content.polaroid as SiteContent['polaroid']) || {
    showPhoto: true,
    showFrame: true,
    imageUrl: content.heroImageUrl as string | undefined,
  };

  const imageUrl = polaroid.imageUrl || (content.heroImageUrl as string | undefined) || '';
  const weddingDate = content.weddingDate || new Date().toISOString();
  const calendarLabels = formatCalendarLabels(weddingDate);

  return {
    coupleNames: content.coupleNames || 'Имена молодожёнов',
    weddingDate,
    timezone: content.timezone || 'Europe/Moscow',
    polaroid: {
      showPhoto: polaroid.showPhoto ?? true,
      showFrame: polaroid.showFrame ?? true,
      imageUrl,
    },
    backgroundImageUrl:
      (content.backgroundImageUrl as string | undefined) || '',
    calendar: {
      monthLabel: content.calendar?.monthLabel || calendarLabels.monthLabel,
      yearLabel: content.calendar?.yearLabel || calendarLabels.yearLabel,
    },
    invitationText: content.invitationText || [],
    program: content.program || [],
    dressCode: {
      text: content.dressCode?.text || '',
      colors: content.dressCode?.colors?.length
        ? content.dressCode.colors.slice(0, 6)
        : ['#7A5C45', '#5A7FA8', '#6B916F', '#D9B84A', '#E5B8B0', '#6E2A3A'],
      images: content.dressCode?.images?.filter(Boolean) || [],
    },
    venue: {
      name: content.venue?.name || '',
      address: content.venue?.address || '',
      lat: content.venue?.lat ?? 55.7558,
      lng: content.venue?.lng ?? 37.6173,
      imageUrl: content.venue?.imageUrl || '',
      mapUrl: content.venue?.mapUrl || '',
    },
    wishes: {
      title: content.wishes?.title || 'Пожелания',
      text: content.wishes?.text || content.giftWishesHint || '',
    },
    giftWishesHint: content.giftWishesHint || content.wishes?.text || '',
    organizer: {
      name: content.organizer?.name || '',
      role: content.organizer?.role || 'Организатор',
      phone: content.organizer?.phone || '',
      telegram: content.organizer?.telegram || '',
      note: content.organizer?.note || '',
    },
    footerText: content.footerText || '',
    footerBadge: {
      show: content.footerBadge?.show ?? true,
      text: content.footerBadge?.text || 'сделали с любовью Invite Tale',
    },
    audio: {
      envelopeUrl: content.audio?.envelopeUrl,
      backgroundUrl: content.audio?.backgroundUrl,
      melodyUrl: content.audio?.melodyUrl || content.audio?.backgroundUrl || '',
      melodyLabel: content.audio?.melodyLabel || 'Мелодия нашей пары',
      showControl: content.audio?.showControl ?? true,
    },
    rsvpQuestions:
      content.rsvpQuestions && content.rsvpQuestions.length > 0
        ? content.rsvpQuestions
        : defaultRsvpQuestions(),
    classicLayout: {
      openScreenPrompt: content.classicLayout?.openScreenPrompt || 'Нажмите, чтобы открыть',
      openButtonLabel: content.classicLayout?.openButtonLabel || 'Открыть',
      invitationTitle: content.classicLayout?.invitationTitle || 'Дорогие родные и друзья!',
      waitingLabel: content.classicLayout?.waitingLabel || 'Мы ждём вас',
      locationLabel: content.classicLayout?.locationLabel || 'Локация',
      timingLabel: content.classicLayout?.timingLabel || 'Тайминг',
      wishesLabel: content.classicLayout?.wishesLabel || 'Пожелания',
      contactsLabel: content.classicLayout?.contactsLabel || 'Контакты',
      formLabel: content.classicLayout?.formLabel || 'Анкета',
      quoteText: content.classicLayout?.quoteText || 'Просто такая сильная любовь!',
      albumBadge: content.classicLayout?.albumBadge || 'Фотоальбом',
      albumTitle: content.classicLayout?.albumTitle || 'На долгую память',
      albumText:
        content.classicLayout?.albumText ||
        'Предлагаем вступить в чат гостей, чтобы обмениваться фото и видео после торжества.',
      countdownTitle: content.classicLayout?.countdownTitle || 'До свадьбы осталось',
      locationOneTitle: content.classicLayout?.locationOneTitle || content.venue?.name || 'ЗАГС',
      locationOneAddress:
        content.classicLayout?.locationOneAddress || content.venue?.address || 'Адрес первой локации',
      locationOneMapUrl:
        content.classicLayout?.locationOneMapUrl ||
        content.venue?.mapUrl ||
        `https://yandex.ru/maps/?pt=${content.venue?.lng ?? 37.6173},${content.venue?.lat ?? 55.7558}&z=16&l=map`,
      locationTwoTitle: content.classicLayout?.locationTwoTitle || 'Ресторан',
      locationTwoAddress: content.classicLayout?.locationTwoAddress || 'Адрес второй локации',
      locationTwoMapUrl:
        content.classicLayout?.locationTwoMapUrl ||
        `https://yandex.ru/maps/?pt=${content.venue?.lng ?? 37.6173},${content.venue?.lat ?? 55.7558}&z=16&l=map`,
      blockDesign: {
        ...defaultClassicBlockDesign,
        ...(content.classicLayout?.blockDesign || {}),
      },
    },
  };
};
