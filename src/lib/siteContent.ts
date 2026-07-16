import type { RsvpQuestion, SiteContent } from '@/lib/schemas';
import {
  defaultWedding1QuoteAuthor,
  defaultWedding1QuoteText,
  legacyWedding1QuoteText,
} from '@/templates/wedding1/theme';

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
    label: 'Сможете присутствовать?',
    type: 'radio',
    required: true,
    options: ['С удовольствием!', 'К сожалению, не получится'],
  },
  {
    id: 'giftWishes',
    label: 'Пожелания по подаркам',
    type: 'textarea',
    required: false,
  },
];

const ATTENDANCE_YES = 'С удовольствием!';
const ATTENDANCE_NO = 'К сожалению, не получится';

/** Подставляет единые формулировки attendance (первая заглавная, остальные строчные) */
export const normalizeRsvpQuestions = (questions: RsvpQuestion[]): RsvpQuestion[] => {
  if (!questions.length) return defaultRsvpQuestions();

  return questions.map((question) => {
    if (question.id !== 'attendance') return question;

    return {
      ...question,
      label: 'Сможете присутствовать?',
      options: [ATTENDANCE_YES, ATTENDANCE_NO],
    };
  });
};

export const getPolaroidImages = (polaroid: SiteContent['polaroid']): string[] => {
  const images = polaroid.images?.filter(Boolean) || [];
  if (images.length > 0) return images;
  if (polaroid.imageUrl) return [polaroid.imageUrl];
  return [];
};

export const normalizeSiteContent = (content: Partial<SiteContent> & Record<string, unknown>): SiteContent => {
  const polaroid = (content.polaroid as SiteContent['polaroid']) || {
    showPhoto: true,
    showFrame: true,
    imageUrl: content.heroImageUrl as string | undefined,
    images: [],
  };

  const legacyImageUrl = polaroid.imageUrl || (content.heroImageUrl as string | undefined) || '';
  const polaroidImages =
    polaroid.images?.filter(Boolean).length
      ? polaroid.images.filter(Boolean)
      : legacyImageUrl
        ? [legacyImageUrl]
        : [];
  const weddingDate = content.weddingDate || new Date().toISOString();
  const calendarLabels = formatCalendarLabels(weddingDate);

  return {
    coupleNames: content.coupleNames || 'Имена молодожёнов',
    weddingDate,
    timezone: content.timezone || 'Europe/Moscow',
    polaroid: {
      showPhoto: polaroid.showPhoto ?? true,
      showFrame: polaroid.showFrame ?? true,
      imageUrl: polaroidImages[0] || '',
      images: polaroidImages,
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
    rsvpQuestions: normalizeRsvpQuestions(
      content.rsvpQuestions && content.rsvpQuestions.length > 0
        ? content.rsvpQuestions
        : defaultRsvpQuestions(),
    ),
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
      quoteText:
        !content.classicLayout?.quoteText ||
        content.classicLayout.quoteText === legacyWedding1QuoteText
          ? defaultWedding1QuoteText
          : content.classicLayout.quoteText,
      quoteAuthor: content.classicLayout?.quoteAuthor || defaultWedding1QuoteAuthor,
      albumBadge: content.classicLayout?.albumBadge || 'Фотоальбом',
      albumTitle: content.classicLayout?.albumTitle || 'На долгую память',
      albumText:
        content.classicLayout?.albumText ||
        'Предлагаем вступить в чат гостей, чтобы обмениваться фото и видео после торжества.',
      countdownTitle: content.classicLayout?.countdownTitle || 'До свадьбы осталось',
      locationOneTitle: content.classicLayout?.locationOneTitle || 'Первая локация',
      locationOneAddress:
        content.classicLayout?.locationOneAddress || content.venue?.address || 'Адрес первой локации',
      locationOneMapUrl:
        content.classicLayout?.locationOneMapUrl ||
        content.venue?.mapUrl ||
        `https://yandex.ru/maps/?pt=${content.venue?.lng ?? 37.6173},${content.venue?.lat ?? 55.7558}&z=16&l=map`,
      locationOneImageUrl: content.classicLayout?.locationOneImageUrl || '',
      locationTwoTitle: content.classicLayout?.locationTwoTitle || 'Вторая локация',
      locationTwoAddress: content.classicLayout?.locationTwoAddress || 'Адрес второй локации',
      locationTwoMapUrl:
        content.classicLayout?.locationTwoMapUrl ||
        `https://yandex.ru/maps/?pt=${content.venue?.lng ?? 37.6173},${content.venue?.lat ?? 55.7558}&z=16&l=map`,
      locationTwoImageUrl: content.classicLayout?.locationTwoImageUrl || '',
      blockDesign: {
        ...defaultClassicBlockDesign,
        ...(content.classicLayout?.blockDesign || {}),
      },
    },
  };
};
