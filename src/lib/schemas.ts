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

export const siteContentSchema = z.object({
  coupleNames: z.string(),
  heroTitle: z.string(),
  weddingDate: z.string(),
  timezone: z.string(),
  heroImageUrl: z.string().optional(),
  invitationText: z.array(z.string()),
  program: z.array(programItemSchema),
  dressCode: z.object({
    text: z.string(),
    colors: z.array(z.string()),
  }),
  venue: z.object({
    name: z.string(),
    address: z.string(),
    lat: z.number(),
    lng: z.number(),
  }),
  giftWishesHint: z.string(),
  footerText: z.string(),
  audio: z.object({
    envelopeUrl: z.string().optional(),
    backgroundUrl: z.string().optional(),
  }),
});

export const rsvpSchema = z.object({
  firstName: z.string().min(1, 'Имя обязательно'),
  lastName: z.string().min(1, 'Фамилия обязательна'),
  attendance: z.enum(['yes', 'no']),
  giftWishes: z.string().optional(),
});

export const createSiteSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug: только латиница, цифры и дефис'),
  templateId: z.string().uuid(),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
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
  createdAt: string;
};

export type User = {
  id: string;
  email: string;
  role: string;
};
