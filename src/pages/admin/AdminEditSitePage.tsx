import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useSite, useTemplates, useUpdateSite, usePublishSite, useUploadFile } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { RsvpQuestion, SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { defaultRsvpQuestions, normalizeSiteContent } from '@/lib/siteContent';

const DRESS_COLOR_PRESETS = [
  { label: 'Коричневый', hex: '#7A5C45' },
  { label: 'Синий', hex: '#5A7FA8' },
  { label: 'Зелёный', hex: '#6B916F' },
  { label: 'Жёлтый', hex: '#D9B84A' },
  { label: 'Пудровый', hex: '#E5B8B0' },
  { label: 'Бургунди', hex: '#6E2A3A' },
] as const;

const formatCalendarLabels = (isoDate: string) => {
  const date = new Date(isoDate);
  const monthLabel = date.toLocaleDateString('ru-RU', { month: 'long' });
  return {
    monthLabel: monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1),
    yearLabel: String(date.getFullYear()),
  };
};

const Toggle = ({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) => (
  <label className="flex items-center gap-3 cursor-pointer">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="accent-brown h-4 w-4"
    />
    <span className="text-sm">{label}</span>
  </label>
);

export const AdminEditSitePage = () => {
  const { id = '' } = useParams();
  const { data: site, isLoading } = useSite(id);
  const { data: templates } = useTemplates();
  const updateSite = useUpdateSite(id);
  const publishSite = usePublishSite(id);
  const uploadFile = useUploadFile(id);

  const [content, setContent] = useState<SiteContent | null>(null);
  const [slug, setSlug] = useState('');
  const [templateId, setTemplateId] = useState('');
  const [ogTitle, setOgTitle] = useState('');
  const [ogDescription, setOgDescription] = useState('');
  const [saved, setSaved] = useState(false);
  const [polaroidPreview, setPolaroidPreview] = useState<string | null>(null);
  const [venuePreview, setVenuePreview] = useState<string | null>(null);
  const [locationOnePreview, setLocationOnePreview] = useState<string | null>(null);
  const [locationTwoPreview, setLocationTwoPreview] = useState<string | null>(null);
  const loadedSiteIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!site) return;
    if (loadedSiteIdRef.current === site.id) return;

    loadedSiteIdRef.current = site.id;
    setContent(normalizeSiteContent(site.content));
    setSlug(site.slug);
    setTemplateId(site.templateId);
    setOgTitle(site.ogTitle || '');
    setOgDescription(site.ogDescription || '');
  }, [site]);

  if (isLoading || !site || !content) {
    return <div className="min-h-screen flex items-center justify-center bg-cream">Загрузка...</div>;
  }

  const handleSave = async () => {
    const polaroidImages =
      content.polaroid.images?.filter(Boolean).length
        ? content.polaroid.images.filter(Boolean)
        : content.polaroid.imageUrl
          ? [content.polaroid.imageUrl]
          : [];

    const payload: SiteContent = {
      ...content,
      polaroid: {
        ...content.polaroid,
        images: polaroidImages,
        imageUrl: polaroidImages[0] || '',
      },
      dressCode: {
        ...content.dressCode,
        colors: dressColors,
        images: content.dressCode.images || [],
      },
    };
    const savedSite = await updateSite.mutateAsync({
      slug,
      templateId,
      ogTitle,
      ogDescription,
      content: payload,
    });
    setContent(normalizeSiteContent(savedSite.content));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const localPreview = URL.createObjectURL(file);
    if (type === 'polaroid') setPolaroidPreview(localPreview);
    if (type === 'venue') setVenuePreview(localPreview);
    if (type === 'locationOne') setLocationOnePreview(localPreview);
    if (type === 'locationTwo') setLocationTwoPreview(localPreview);

    try {
      const result = await uploadFile.mutateAsync({ file, type });

      setContent((prev) => {
        if (!prev) return prev;

        if (type === 'polaroid' && result.url) {
          const existingImages = prev.polaroid.images?.length
            ? prev.polaroid.images
            : prev.polaroid.imageUrl
              ? [prev.polaroid.imageUrl]
              : [];
          const images = [...existingImages, result.url];
          return {
            ...prev,
            polaroid: {
              ...prev.polaroid,
              images,
              imageUrl: images[0],
              showPhoto: true,
            },
          };
        }
        if (type === 'venue' && result.url) {
          return {
            ...prev,
            venue: { ...prev.venue, imageUrl: result.url },
          };
        }
        if (type === 'locationOne' && result.url) {
          return {
            ...prev,
            classicLayout: { ...prev.classicLayout, locationOneImageUrl: result.url },
          };
        }
        if (type === 'locationTwo' && result.url) {
          return {
            ...prev,
            classicLayout: { ...prev.classicLayout, locationTwoImageUrl: result.url },
          };
        }
        if (type === 'backgroundImage' && result.url) {
          return { ...prev, backgroundImageUrl: result.url };
        }
        if (type === 'dressCode' && result.url) {
          return {
            ...prev,
            dressCode: {
              ...prev.dressCode,
              images: [...(prev.dressCode.images || []), result.url],
            },
          };
        }
        if (type === 'background' && result.url) {
          return {
            ...prev,
            audio: {
              ...prev.audio,
              backgroundUrl: result.url,
              melodyUrl: prev.audio.melodyUrl || result.url,
            },
          };
        }
        return prev;
      });
    } finally {
      if (type === 'polaroid') {
        URL.revokeObjectURL(localPreview);
        setPolaroidPreview(null);
      }
      if (type === 'venue') {
        URL.revokeObjectURL(localPreview);
        setVenuePreview(null);
      }
      if (type === 'locationOne') {
        URL.revokeObjectURL(localPreview);
        setLocationOnePreview(null);
      }
      if (type === 'locationTwo') {
        URL.revokeObjectURL(localPreview);
        setLocationTwoPreview(null);
      }
      e.target.value = '';
    }
  };

  const updateProgram = (index: number, field: string, value: string) => {
    const program = [...content.program];
    program[index] = { ...program[index], [field]: value };
    setContent({ ...content, program });
  };

  const addProgramItem = () => {
    setContent({
      ...content,
      program: [...content.program, { time: '00:00', title: 'Новое событие', description: '' }],
    });
  };

  const removeProgramItem = (index: number) => {
    setContent({ ...content, program: content.program.filter((_, i) => i !== index) });
  };

  const updateQuestion = (index: number, patch: Partial<RsvpQuestion>) => {
    const rsvpQuestions = content.rsvpQuestions.map((item, i) =>
      i === index ? { ...item, ...patch } : item
    );
    setContent({ ...content, rsvpQuestions });
  };

  const addQuestion = () => {
    setContent({
      ...content,
      rsvpQuestions: [
        ...content.rsvpQuestions,
        {
          id: `question_${Date.now()}`,
          label: 'Новый вопрос',
          type: 'text',
          required: false,
        },
      ],
    });
  };

  const removeQuestion = (index: number) => {
    setContent({ ...content, rsvpQuestions: content.rsvpQuestions.filter((_, i) => i !== index) });
  };

  const resetQuestions = () => {
    setContent({ ...content, rsvpQuestions: defaultRsvpQuestions() });
  };

  const removeDressImage = (index: number) => {
    setContent({
      ...content,
      dressCode: {
        ...content.dressCode,
        images: (content.dressCode.images || []).filter((_, i) => i !== index),
      },
    });
  };

  const removePolaroidImage = (index: number) => {
    const images = (content.polaroid.images || []).filter((_, i) => i !== index);
    setContent({
      ...content,
      polaroid: {
        ...content.polaroid,
        images,
        imageUrl: images[0] || '',
        showPhoto: images.length > 0,
      },
    });
  };

  const dressColors = DRESS_COLOR_PRESETS.map(
    (preset, index) => content.dressCode.colors[index] || preset.hex
  );
  const selectedTemplateSlug = templates?.find((template) => template.id === templateId)?.slug;

  const handleApplyDressPalette = () => {
    setContent({
      ...content,
      dressCode: {
        ...content.dressCode,
        colors: DRESS_COLOR_PRESETS.map((preset) => preset.hex),
      },
    });
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-brown/10 bg-white/50 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <Button variant="ghost" asChild>
          <Link to="/admin">← Сайты</Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/${slug}?preview=true`} target="_blank">
              Preview
            </Link>
          </Button>
          <Button variant="outline" size="sm" onClick={() => publishSite.mutate(!site.isPublished)}>
            {site.isPublished ? 'Снять' : 'Опубликовать'}
          </Button>
          <Button size="sm" onClick={handleSave} disabled={updateSite.isPending}>
            {saved ? 'Сохранено ✓' : 'Сохранить'}
          </Button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Основное</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Slug</Label>
              <Input value={slug} onChange={(e) => setSlug(e.target.value)} />
            </div>
            <div>
              <Label>Шаблон</Label>
              <select
                className="flex h-11 w-full rounded-sm border border-brown/20 bg-white px-4 text-sm"
                value={templateId}
                onChange={(e) => setTemplateId(e.target.value)}
              >
                {templates?.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label>Имена молодожёнов</Label>
              <Input
                value={content.coupleNames}
                onChange={(e) => setContent({ ...content, coupleNames: e.target.value })}
              />
            </div>
            <div>
              <Label>Дата свадьбы</Label>
              <Input
                type="datetime-local"
                value={content.weddingDate.slice(0, 16)}
                onChange={(e) => {
                  const weddingDate = new Date(e.target.value).toISOString();
                  setContent({
                    ...content,
                    weddingDate,
                    calendar: formatCalendarLabels(weddingDate),
                  });
                }}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Месяц в календаре</Label>
                <Input
                  value={content.calendar.monthLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      calendar: { ...content.calendar, monthLabel: e.target.value },
                    })
                  }
                  placeholder="Октябрь"
                />
              </div>
              <div>
                <Label>Год в календаре</Label>
                <Input
                  value={content.calendar.yearLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      calendar: { ...content.calendar, yearLabel: e.target.value },
                    })
                  }
                  placeholder="2026"
                />
              </div>
            </div>
            <div>
              <Label>Текст в подвале</Label>
              <Input
                value={content.footerText}
                onChange={(e) => setContent({ ...content, footerText: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Фон сайта</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {content.backgroundImageUrl && (
              <img
                src={resolveMediaUrl(content.backgroundImageUrl)}
                alt="Фон"
                className="w-full max-h-48 object-cover rounded-sm"
              />
            )}
            <div>
              <Label>Текстура / фон приглашения</Label>
              <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'backgroundImage')} />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setContent({ ...content, backgroundImageUrl: '' })}
            >
              Белый фон по умолчанию
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Фото в рамке (полароид)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Toggle
              label="Показывать фото"
              checked={content.polaroid.showPhoto}
              onChange={(showPhoto) =>
                setContent({ ...content, polaroid: { ...content.polaroid, showPhoto } })
              }
            />
            <Toggle
              label="Показывать рамку полароида"
              checked={content.polaroid.showFrame}
              onChange={(showFrame) =>
                setContent({ ...content, polaroid: { ...content.polaroid, showFrame } })
              }
            />
            <p className="text-xs text-charcoal/60">
              Фото 1 показывается первым. Если загружено несколько фото, они плавно сменяют друг
              друга по центру каждые 3 секунды.
            </p>
            {(content.polaroid.images || []).length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(content.polaroid.images || []).map((image, index) => (
                  <div key={`${image}-${index}`} className="space-y-2 rounded-sm border border-brown/15 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-charcoal">
                        Фото {index + 1}
                        {index === 0 ? ' — показывается первым' : ' — в карусели'}
                      </span>
                      <span className="rounded-full bg-brown/10 px-2 py-0.5 text-xs text-charcoal/70">
                        №{index + 1}
                      </span>
                    </div>
                    <img
                      src={
                        polaroidPreview && index === (content.polaroid.images || []).length - 1
                          ? polaroidPreview
                          : resolveMediaUrl(image)
                      }
                      alt={`Фото пары ${index + 1}`}
                      className="h-40 w-full rounded-sm bg-charcoal/5 object-contain"
                    />
                    <Button variant="outline" size="sm" onClick={() => removePolaroidImage(index)}>
                      Удалить фото {index + 1}
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              (polaroidPreview || content.polaroid.imageUrl) && (
                <img
                  src={polaroidPreview || resolveMediaUrl(content.polaroid.imageUrl)}
                  alt="Polaroid"
                  className="max-h-64 w-full rounded-sm object-contain bg-charcoal/5"
                />
              )
            )}
            <div>
              <Label>Загрузить фото</Label>
              <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'polaroid')} />
              <p className="mt-2 text-xs text-charcoal/60">Можно загрузить несколько фотографий</p>
            </div>
            {(content.polaroid.images || []).length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setContent({
                    ...content,
                    polaroid: { ...content.polaroid, images: [], imageUrl: '', showPhoto: false },
                  })
                }
              >
                Удалить все фото
              </Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Музыка</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Toggle
              label="Показывать блок «Мелодия нашей пары»"
              checked={content.audio.showControl}
              onChange={(showControl) =>
                setContent({ ...content, audio: { ...content.audio, showControl } })
              }
            />
            <div>
              <Label>Ссылка на мелодию</Label>
              <Input
                value={content.audio.melodyUrl || ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    audio: { ...content.audio, melodyUrl: e.target.value },
                  })
                }
                placeholder="Ссылка на .mp3 или загрузите файл ниже"
              />
            </div>
            <div>
              <Label>Подпись под иконкой</Label>
              <Input
                value={content.audio.melodyLabel || 'Мелодия нашей пары'}
                onChange={(e) =>
                  setContent({
                    ...content,
                    audio: { ...content.audio, melodyLabel: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <Label>Звук конверта</Label>
              <Input type="file" accept="audio/*" onChange={(e) => handleUpload(e, 'envelope')} />
            </div>
            <div>
              <Label>Фоновая музыка (файл)</Label>
              <Input type="file" accept="audio/*" onChange={(e) => handleUpload(e, 'background')} />
              <p className="mt-2 text-xs text-charcoal/60">
                Для кнопки воспроизведения нужен аудиофайл (mp3/m4a/ogg). Ссылки Spotify/YouTube не
                воспроизводятся напрямую.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Обращение к гостям</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              rows={6}
              value={content.invitationText.join('\n\n')}
              onChange={(e) =>
                setContent({
                  ...content,
                  invitationText: e.target.value.split('\n\n').filter(Boolean),
                })
              }
            />
            <p className="text-xs text-charcoal/40 mt-2">Абзацы разделяйте пустой строкой</p>
          </CardContent>
        </Card>

        {selectedTemplateSlug === 'classic' && (
          <Card>
            <CardHeader>
              <CardTitle>Макет 2: отдельные тексты и структура</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label>Экран открытия — подсказка</Label>
                  <Input
                    value={content.classicLayout.openScreenPrompt}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        classicLayout: { ...content.classicLayout, openScreenPrompt: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Экран открытия — кнопка</Label>
                  <Input
                    value={content.classicLayout.openButtonLabel}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        classicLayout: { ...content.classicLayout, openButtonLabel: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <Label>Заголовок вступительного блока</Label>
                <Input
                  value={content.classicLayout.invitationTitle}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, invitationTitle: e.target.value },
                    })
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  value={content.classicLayout.waitingLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, waitingLabel: e.target.value },
                    })
                  }
                  placeholder="Лейбл даты (Мы ждём вас)"
                />
                <Input
                  value={content.classicLayout.locationLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationLabel: e.target.value },
                    })
                  }
                  placeholder="Лейбл локации"
                />
                <Input
                  value={content.classicLayout.timingLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, timingLabel: e.target.value },
                    })
                  }
                  placeholder="Лейбл тайминга"
                />
                <Input
                  value={content.classicLayout.wishesLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, wishesLabel: e.target.value },
                    })
                  }
                  placeholder="Лейбл пожеланий"
                />
                <Input
                  value={content.classicLayout.contactsLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, contactsLabel: e.target.value },
                    })
                  }
                  placeholder="Лейбл контактов"
                />
                <Input
                  value={content.classicLayout.formLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, formLabel: e.target.value },
                    })
                  }
                  placeholder="Лейбл анкеты"
                />
              </div>

              <div>
                <Label>Цитата в центре страницы</Label>
                <Input
                  value={content.classicLayout.quoteText}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, quoteText: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <Label>Автор цитаты</Label>
                <Input
                  value={content.classicLayout.quoteAuthor}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, quoteAuthor: e.target.value },
                    })
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  value={content.classicLayout.albumBadge}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, albumBadge: e.target.value },
                    })
                  }
                  placeholder="Бейдж блока альбома"
                />
                <Input
                  value={content.classicLayout.albumTitle}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, albumTitle: e.target.value },
                    })
                  }
                  placeholder="Заголовок блока альбома"
                />
              </div>
              <div>
                <Label>Описание фотоальбома</Label>
                <Textarea
                  value={content.classicLayout.albumText}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, albumText: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-3 rounded-sm border border-brown/15 p-4">
                <p className="text-sm font-medium text-charcoal/80">Первая локация</p>
                <Textarea
                  value={content.classicLayout.locationOneAddress}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationOneAddress: e.target.value },
                    })
                  }
                  placeholder="Адрес первой локации"
                />
                <Input
                  value={content.classicLayout.locationOneMapUrl}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationOneMapUrl: e.target.value },
                    })
                  }
                  placeholder="Ссылка на карту локации 1"
                />
              </div>
              <div className="space-y-3 rounded-sm border border-brown/15 p-4">
                <p className="text-sm font-medium text-charcoal/80">Вторая локация</p>
                <Textarea
                  value={content.classicLayout.locationTwoAddress}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationTwoAddress: e.target.value },
                    })
                  }
                  placeholder="Адрес второй локации"
                />
                <Input
                  value={content.classicLayout.locationTwoMapUrl}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationTwoMapUrl: e.target.value },
                    })
                  }
                  placeholder="Ссылка на карту локации 2"
                />
              </div>
              <div className="space-y-3 rounded-sm border border-brown/15 p-4">
                <p className="text-sm font-medium text-charcoal/80">Дизайн блоков макета 2</p>
                {(
                  [
                    ['hero', 'Вступление'],
                    ['date', 'Дата'],
                    ['locationOne', 'Локация 1'],
                    ['locationTwo', 'Локация 2'],
                    ['timing', 'Тайминг'],
                    ['wishes', 'Пожелания'],
                    ['album', 'Фотоальбом'],
                    ['contacts', 'Контакты'],
                    ['form', 'Анкета'],
                    ['countdown', 'Таймер'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-2 rounded-sm border border-brown/10 p-3">
                    <p className="text-xs font-medium text-charcoal/70">{label}</p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      <div>
                        <Label className="text-xs">Фон</Label>
                        <Input
                          value={content.classicLayout.blockDesign[key].background}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              classicLayout: {
                                ...content.classicLayout,
                                blockDesign: {
                                  ...content.classicLayout.blockDesign,
                                  [key]: {
                                    ...content.classicLayout.blockDesign[key],
                                    background: e.target.value,
                                  },
                                },
                              },
                            })
                          }
                          placeholder="#FFFFFF"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Текст</Label>
                        <Input
                          value={content.classicLayout.blockDesign[key].text}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              classicLayout: {
                                ...content.classicLayout,
                                blockDesign: {
                                  ...content.classicLayout.blockDesign,
                                  [key]: {
                                    ...content.classicLayout.blockDesign[key],
                                    text: e.target.value,
                                  },
                                },
                              },
                            })
                          }
                          placeholder="#111111"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Рамка</Label>
                        <Input
                          value={content.classicLayout.blockDesign[key].border}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              classicLayout: {
                                ...content.classicLayout,
                                blockDesign: {
                                  ...content.classicLayout.blockDesign,
                                  [key]: {
                                    ...content.classicLayout.blockDesign[key],
                                    border: e.target.value,
                                  },
                                },
                              },
                            })
                          }
                          placeholder="#E2E2E2"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <Label>Заголовок таймера</Label>
                <Input
                  value={content.classicLayout.countdownTitle}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, countdownTitle: e.target.value },
                    })
                  }
                />
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Программа дня</CardTitle>
            <Button variant="outline" size="sm" onClick={addProgramItem}>
              <Plus className="h-4 w-4 mr-1" /> Добавить
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {content.program.map((item, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 items-start">
                <Input
                  placeholder="Время"
                  value={item.time}
                  onChange={(e) => updateProgram(i, 'time', e.target.value)}
                />
                <Input
                  placeholder="Название"
                  value={item.title}
                  onChange={(e) => updateProgram(i, 'title', e.target.value)}
                />
                <Input
                  placeholder="Описание"
                  value={item.description || ''}
                  onChange={(e) => updateProgram(i, 'description', e.target.value)}
                />
                <Button variant="ghost" size="sm" onClick={() => removeProgramItem(i)} aria-label="Удалить">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Дресс-код (6 цветов)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={content.dressCode.text}
              onChange={(e) =>
                setContent({ ...content, dressCode: { ...content.dressCode, text: e.target.value } })
              }
            />
            <div className="flex items-center justify-between gap-3">
              <Label>Палитра дресс-кода</Label>
              <Button variant="outline" size="sm" type="button" onClick={handleApplyDressPalette}>
                Стандартная палитра
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {DRESS_COLOR_PRESETS.map((preset, index) => (
                <div key={preset.label} className="space-y-1.5">
                  <Label className="text-xs text-charcoal/70">{preset.label}</Label>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-10 w-10 shrink-0 border border-charcoal/15"
                      style={{ backgroundColor: dressColors[index] || preset.hex }}
                      aria-hidden
                    />
                    <Input
                      placeholder={preset.hex}
                      value={dressColors[index]}
                      onChange={(e) => {
                        const colors = DRESS_COLOR_PRESETS.map(
                          (_, colorIndex) =>
                            colorIndex === index ? e.target.value : dressColors[colorIndex]
                        );
                        setContent({
                          ...content,
                          dressCode: { ...content.dressCode, colors },
                        });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div>
              <Label>Картинки для дресс-кода</Label>
              <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'dressCode')} />
            </div>
            {(content.dressCode.images || []).length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {(content.dressCode.images || []).map((image, index) => (
                  <div key={`${image}-${index}`} className="rounded-sm border border-brown/15 p-2 space-y-2">
                    <img
                      src={resolveMediaUrl(image)}
                      alt={`Dress code ${index + 1}`}
                      className="h-28 w-full object-cover rounded-sm"
                    />
                    <Button variant="outline" size="sm" onClick={() => removeDressImage(index)}>
                      Удалить
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {selectedTemplateSlug === 'wedding_1' && (
          <Card>
            <CardHeader>
              <CardTitle>Локации</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Заголовок секции</Label>
                <Input
                  value={content.classicLayout.locationLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationLabel: e.target.value },
                    })
                  }
                  placeholder="Место проведения"
                />
              </div>

              <div className="space-y-3 rounded-sm border border-brown/15 p-4">
                <p className="text-sm font-medium text-charcoal/80">Первая локация</p>
                <Input
                  value={content.classicLayout.locationOneTitle}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationOneTitle: e.target.value },
                    })
                  }
                  placeholder="Название первой локации"
                />
                <Textarea
                  value={content.classicLayout.locationOneAddress}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationOneAddress: e.target.value },
                    })
                  }
                  placeholder="Адрес первой локации"
                />
                <Input
                  value={content.classicLayout.locationOneMapUrl}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationOneMapUrl: e.target.value },
                    })
                  }
                  placeholder="Ссылка на карту"
                />
                {(locationOnePreview || content.classicLayout.locationOneImageUrl) && (
                  <img
                    src={
                      locationOnePreview ||
                      resolveMediaUrl(content.classicLayout.locationOneImageUrl)
                    }
                    alt=""
                    className="mx-auto size-[120px] rounded-[22px] object-cover"
                  />
                )}
                <div>
                  <Label>Декоративная картинка</Label>
                  <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'locationOne')} />
                </div>
              </div>

              <div className="space-y-3 rounded-sm border border-brown/15 p-4">
                <p className="text-sm font-medium text-charcoal/80">Вторая локация</p>
                <Input
                  value={content.classicLayout.locationTwoTitle}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationTwoTitle: e.target.value },
                    })
                  }
                  placeholder="Название второй локации"
                />
                <Textarea
                  value={content.classicLayout.locationTwoAddress}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationTwoAddress: e.target.value },
                    })
                  }
                  placeholder="Адрес второй локации"
                />
                <Input
                  value={content.classicLayout.locationTwoMapUrl}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      classicLayout: { ...content.classicLayout, locationTwoMapUrl: e.target.value },
                    })
                  }
                  placeholder="Ссылка на карту"
                />
                {(locationTwoPreview || content.classicLayout.locationTwoImageUrl) && (
                  <img
                    src={
                      locationTwoPreview ||
                      resolveMediaUrl(content.classicLayout.locationTwoImageUrl)
                    }
                    alt=""
                    className="mx-auto size-[120px] rounded-[22px] object-cover"
                  />
                )}
                <div>
                  <Label>Декоративная картинка</Label>
                  <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'locationTwo')} />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedTemplateSlug !== 'wedding_1' && selectedTemplateSlug !== 'classic' && (
        <Card>
          <CardHeader>
            <CardTitle>Место проведения</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Название места"
              value={content.venue.name}
              onChange={(e) =>
                setContent({ ...content, venue: { ...content.venue, name: e.target.value } })
              }
            />
            <Input
              placeholder="Адрес"
              value={content.venue.address}
              onChange={(e) =>
                setContent({ ...content, venue: { ...content.venue, address: e.target.value } })
              }
            />
            <Input
              placeholder="Ссылка Яндекс.Карт"
              value={content.venue.mapUrl || ''}
              onChange={(e) =>
                setContent({ ...content, venue: { ...content.venue, mapUrl: e.target.value } })
              }
            />
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Широта"
                type="number"
                step="any"
                value={content.venue.lat}
                onChange={(e) =>
                  setContent({
                    ...content,
                    venue: { ...content.venue, lat: parseFloat(e.target.value) },
                  })
                }
              />
              <Input
                placeholder="Долгота"
                type="number"
                step="any"
                value={content.venue.lng}
                onChange={(e) =>
                  setContent({
                    ...content,
                    venue: { ...content.venue, lng: parseFloat(e.target.value) },
                  })
                }
              />
            </div>
            {(venuePreview || content.venue.imageUrl) && (
              <img
                src={venuePreview || resolveMediaUrl(content.venue.imageUrl)}
                alt={content.venue.name}
                className="w-full max-h-48 object-cover rounded-sm"
              />
            )}
            <div>
              <Label>Фото места</Label>
              <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'venue')} />
            </div>
          </CardContent>
        </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Пожелания</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              value={content.wishes.title}
              onChange={(e) =>
                setContent({ ...content, wishes: { ...content.wishes, title: e.target.value } })
              }
              placeholder="Заголовок"
            />
            <Textarea
              value={content.wishes.text}
              onChange={(e) => {
                const text = e.target.value;
                setContent({
                  ...content,
                  wishes: { ...content.wishes, text },
                  giftWishesHint: text,
                });
              }}
              placeholder="Текст пожеланий"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <CardTitle>Анкета гостя</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={resetQuestions}>
                Сбросить
              </Button>
              <Button variant="outline" size="sm" onClick={addQuestion}>
                <Plus className="h-4 w-4 mr-1" /> Вопрос
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {content.rsvpQuestions.map((question, index) => (
              <div key={question.id} className="rounded-sm border border-brown/15 p-4 space-y-3">
                <div className="flex justify-between gap-2">
                  <Input
                    value={question.label}
                    onChange={(e) => updateQuestion(index, { label: e.target.value })}
                    placeholder="Текст вопроса"
                  />
                  <Button variant="ghost" size="sm" onClick={() => removeQuestion(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    className="flex h-11 rounded-sm border border-brown/20 bg-white px-4 text-sm"
                    value={question.type}
                    onChange={(e) =>
                      updateQuestion(index, {
                        type: e.target.value as RsvpQuestion['type'],
                      })
                    }
                  >
                    <option value="text">Текст</option>
                    <option value="textarea">Длинный текст</option>
                    <option value="radio">Варианты (radio)</option>
                    <option value="select">Варианты (select)</option>
                  </select>
                  <label className="flex items-center gap-2 text-sm px-2">
                    <input
                      type="checkbox"
                      checked={question.required}
                      onChange={(e) => updateQuestion(index, { required: e.target.checked })}
                      className="accent-brown"
                    />
                    Обязательный
                  </label>
                </div>
                {(question.type === 'radio' || question.type === 'select') && (
                  <Textarea
                    rows={2}
                    value={(question.options || []).join('\n')}
                    onChange={(e) =>
                      updateQuestion(index, {
                        options: e.target.value.split('\n').map((line) => line.trim()).filter(Boolean),
                      })
                    }
                    placeholder="Варианты ответа — каждый с новой строки"
                  />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Организатор</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Имя"
              value={content.organizer.name}
              onChange={(e) =>
                setContent({ ...content, organizer: { ...content.organizer, name: e.target.value } })
              }
            />
            <Input
              placeholder="Роль"
              value={content.organizer.role}
              onChange={(e) =>
                setContent({ ...content, organizer: { ...content.organizer, role: e.target.value } })
              }
            />
            <Input
              placeholder="Телефон"
              value={content.organizer.phone}
              onChange={(e) =>
                setContent({ ...content, organizer: { ...content.organizer, phone: e.target.value } })
              }
            />
            <Input
              placeholder="Telegram (@username или ссылка)"
              value={content.organizer.telegram || ''}
              onChange={(e) =>
                setContent({ ...content, organizer: { ...content.organizer, telegram: e.target.value } })
              }
            />
            <Textarea
              placeholder="Примечание"
              value={content.organizer.note || ''}
              onChange={(e) =>
                setContent({ ...content, organizer: { ...content.organizer, note: e.target.value } })
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Бейдж Invite Tale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Toggle
              label="Показывать бейдж"
              checked={content.footerBadge.show}
              onChange={(show) =>
                setContent({ ...content, footerBadge: { ...content.footerBadge, show } })
              }
            />
            <Input
              value={content.footerBadge.text}
              onChange={(e) =>
                setContent({ ...content, footerBadge: { ...content.footerBadge, text: e.target.value } })
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>OG и превью</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'og')} />
            <Input value={ogTitle} onChange={(e) => setOgTitle(e.target.value)} placeholder="OG Title" />
            <Input
              value={ogDescription}
              onChange={(e) => setOgDescription(e.target.value)}
              placeholder="OG Description"
            />
          </CardContent>
        </Card>
      </main>
    </div>
  );
};
