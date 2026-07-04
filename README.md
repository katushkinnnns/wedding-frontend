# CurWEdding Frontend

SPA для платформы свадебных приглашений: публичные сайты + админ-панель.

**Стек:** Vite, React 18, TypeScript, Tailwind CSS v4, shadcn/ui, TanStack Query, Framer Motion, Lenis, Howler.js.

**Backend:** [CurWEdding-backend](../CurWEdding-backend)

---

## Требования

- Node.js 20+
- Запущенный backend API

---

## Быстрый старт

```bash
git clone <repo-url>
cd CurWEdding-frontend
cp .env.example .env
npm install
npm run dev
```

- Приложение: http://localhost:5173
- Demo-сайт: http://localhost:5173/demo-wedding
- Админка: http://localhost:5173/admin/login

---

## Переменные окружения

| Переменная | Обязательно | Описание | Пример |
|------------|-------------|----------|--------|
| `VITE_API_URL` | да | URL backend API | `http://localhost:3001` |

---

## Структура проекта

```
src/
├── pages/
│   ├── InvitationPage.tsx      # Публичное приглашение /:slug
│   └── admin/                  # Админ-панель
├── sections/                   # Секции приглашения
│   ├── EnvelopeOverlay.tsx     # Конверт
│   ├── HeroSection.tsx
│   ├── CalendarSection.tsx
│   ├── CountdownSection.tsx
│   ├── RsvpSection.tsx
│   └── ...
├── templates/                  # editorial, classic
├── components/
│   ├── ui/                     # shadcn-компоненты
│   └── FadeIn.tsx
├── hooks/                      # useApi, useLenis, useAudio, useOgMeta
├── contexts/AuthContext.tsx
└── lib/
    ├── api.ts                  # HTTP client + JWT
    ├── schemas.ts              # Zod (синхрон с backend)
    └── auth.ts
```

---

## Роутинг

| Маршрут | Доступ | Описание |
|---------|--------|----------|
| `/:slug` | публичный | Сайт-приглашение |
| `/admin/login` | публичный | Вход |
| `/admin` | JWT | Список сайтов |
| `/admin/sites/new` | JWT | Создание сайта |
| `/admin/sites/:id/edit` | JWT | Редактор контента |
| `/admin/sites/:id/rsvp` | JWT | Анкеты гостей |

---

## Публичный сайт — секции

1. **Конверт** — оверлей, звук открытия, localStorage
2. **Hero** — «Новая глава», имена, дата, фото, музыка
3. **Обращение** к гостям
4. **Календарь** — выделенная дата + скачать `.ics`
5. **Таймер** — дни / часы / минуты / секунды
6. **Программа дня** — timeline
7. **Дресс-код** — текст + палитра
8. **Место** — Yandex Maps + маршрут
9. **RSVP** — анкета гостя
10. **Футер** — «С любовью, [имена]»

---

## Админ-панель

- Вход: email + пароль → JWT в localStorage
- Создание сайта: slug + шаблон
- Редактор: все поля контента, upload фото/аудио
- Publish / unpublish
- Просмотр и экспорт RSVP (CSV)

---

## Работа с API

- Base URL: `VITE_API_URL`
- Публичные запросы — без auth
- Admin: `Authorization: Bearer <token>`
- Swagger backend: `{VITE_API_URL}/api/docs`

### TanStack Query hooks

- `usePublicSite(slug)` — публичный сайт
- `useSites()`, `useSite(id)` — админ CRUD
- `useRsvpSubmit(slug)` — отправка анкеты
- `useUploadFile(siteId)` — загрузка медиа

---

## Шаблоны

| slug | Стиль |
|------|-------|
| `editorial` | Тёплый крем, editorial-типографика |
| `classic` | Строже, тонкие разделители |

Новый шаблон: компонент в `src/templates/` + запись в БД backend.

---

## Стили и UI

- Tailwind CSS v4
- Шрифты: Cormorant Garamond + Manrope (Google Fonts)
- `prefers-reduced-motion` — отключает Lenis и тяжёлые анимации

---

## Медиа и звук

- Фото загружаются через админку → URL из API/S3
- Howler.js: звук конверта + фоновая музыка (только после клика пользователя)
- Placeholder: положите `envelope.mp3` в `public/audio/`

---

## OG meta (WhatsApp / Telegram)

Поля из API: `ogTitle`, `ogDescription`, `ogImageUrl`.  
Runtime update через `useOgMeta`. Рекомендуемый размер OG: **1200×630**.

> Для идеального превью в мессенджерах может понадобиться server-side prerender.

---

## Скрипты npm

| Скрипт | Описание |
|--------|----------|
| `npm run dev` | Dev-сервер :5173 |
| `npm run build` | Production build |
| `npm run preview` | Превью build |
| `npm run lint` | ESLint |

---

## Локальная разработка (full stack)

1. Backend: `docker compose up -d` → `npm run dev` (в CurWEdding-backend)
2. Frontend: `npm run dev` (в CurWEdding-frontend)
3. Откройте http://localhost:5173/demo-wedding
4. Админка: http://localhost:5173/admin/login (`admin@example.com` / `admin123`)

---

## Деплой

- **Vercel / Netlify**
- Env: `VITE_API_URL=https://api.your-domain.com`
- SPA fallback: все роуты → `index.html`
- Добавьте URL frontend в `CORS_ORIGIN` на backend

---

## Troubleshooting

| Проблема | Решение |
|----------|---------|
| Network Error | Backend не запущен или неверный `VITE_API_URL` |
| CORS | Проверьте `CORS_ORIGIN` на backend |
| 401 в админке | Перелогиньтесь |
| Пустой сайт | Проверьте `isPublished` и slug |
| Музыка не играет | Нужен клик пользователя (политика браузера) |
