import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Некорректный email'),
  password: z.string().min(1, 'Пароль обязателен'),
});

export const programItemSchema = z.object({
  time: z.string(),
  title: z.string(),
  description: z.string().optional(),
});

export const rsvpQuestionSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: z.enum(['text', 'textarea', 'radio', 'select']),
  required: z.boolean().default(false),
  options: z.array(z.string()).optional(),
});

export const siteContentSchema = z.object({
  coupleNames: z.string(),
  weddingDate: z.string(),
  timezone: z.string(),
  polaroid: z.object({
    showPhoto: z.boolean(),
    showFrame: z.boolean(),
    imageUrl: z.string().optional(),
    images: z.array(z.string()),
  }),
  backgroundImageUrl: z.string().optional(),
  calendar: z.object({
    monthLabel: z.string(),
    yearLabel: z.string(),
  }),
  invitationText: z.array(z.string()),
  program: z.array(programItemSchema),
  dressCode: z.object({
    text: z.string(),
    colors: z.array(z.string()).max(6),
    images: z.array(z.string()),
  }),
  venue: z.object({
    name: z.string(),
    address: z.string(),
    lat: z.number(),
    lng: z.number(),
    imageUrl: z.string().optional(),
    mapUrl: z.string().optional(),
  }),
  wishes: z.object({
    title: z.string(),
    text: z.string(),
  }),
  giftWishesHint: z.string(),
  organizer: z.object({
    name: z.string(),
    role: z.string(),
    phone: z.string(),
    telegram: z.string().optional(),
    note: z.string().optional(),
  }),
  footerText: z.string(),
  footerBadge: z.object({
    show: z.boolean(),
    text: z.string(),
  }),
  audio: z.object({
    envelopeUrl: z.string().optional(),
    backgroundUrl: z.string().optional(),
    melodyUrl: z.string().optional(),
    melodyLabel: z.string().optional(),
    showControl: z.boolean(),
  }),
  rsvpQuestions: z.array(rsvpQuestionSchema),
  classicLayout: z.object({
    openScreenPrompt: z.string(),
    openButtonLabel: z.string(),
    invitationTitle: z.string(),
    waitingLabel: z.string(),
    locationLabel: z.string(),
    timingLabel: z.string(),
    wishesLabel: z.string(),
    contactsLabel: z.string(),
    formLabel: z.string(),
    quoteText: z.string(),
    quoteAuthor: z.string(),
    albumBadge: z.string(),
    albumTitle: z.string(),
    albumText: z.string(),
    countdownTitle: z.string(),
    locationOneTitle: z.string(),
    locationOneAddress: z.string(),
    locationOneMapUrl: z.string(),
    locationOneImageUrl: z.string().optional(),
    locationTwoTitle: z.string(),
    locationTwoAddress: z.string(),
    locationTwoMapUrl: z.string(),
    locationTwoImageUrl: z.string().optional(),
    blockDesign: z.object({
      hero: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      date: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      locationOne: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      locationTwo: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      timing: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      wishes: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      album: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      contacts: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      form: z.object({ background: z.string(), text: z.string(), border: z.string() }),
      countdown: z.object({ background: z.string(), text: z.string(), border: z.string() }),
    }),
  }),
});

export const rsvpSchema = z.object({
  answers: z.record(z.string(), z.string()),
});

export const createSiteSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug: только латиница, цифры и дефис'),
  templateId: z.string().uuid(),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type RsvpQuestion = z.infer<typeof rsvpQuestionSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RsvpInput = z.infer<typeof rsvpSchema>;
export type CreateSiteInput = z.infer<typeof createSiteSchema>;

export type Template = {
  id: string;
  slug: string;
  name: string;
  description: string;
  previewImageUrl: string | null;
  themeConfig: Record<string, string>;
};

export type Site = {
  id: string;
  slug: string;
  templateId: string;
  template: Template;
  isPublished: boolean;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImageUrl: string | null;
  content: SiteContent;
  createdAt: string;
  updatedAt: string;
};

export type RsvpResponse = {
  id: string;
  siteId: string;
  firstName: string;
  lastName: string;
  attendance: string;
  giftWishes: string | null;
  answers: Record<string, string> | null;
  createdAt: string;
};

export type User = {
  id: string;
  email: string;
  role: string;
};
