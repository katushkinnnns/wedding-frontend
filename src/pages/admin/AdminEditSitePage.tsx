import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSite, useTemplates, useUpdateSite, usePublishSite, useUploadFile } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';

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

  useEffect(() => {
    if (!site) return;
    setContent(site.content);
    setSlug(site.slug);
    setTemplateId(site.templateId);
    setOgTitle(site.ogTitle || '');
    setOgDescription(site.ogDescription || '');
  }, [site]);

  if (isLoading || !site || !content) {
    return <div className="min-h-screen flex items-center justify-center bg-cream">Загрузка...</div>;
  }

  const handleSave = async () => {
    await updateSite.mutateAsync({ slug, templateId, ogTitle, ogDescription, content });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile.mutateAsync({ file, type });
    if (type === 'hero' && uploadFile.data?.url) {
      setContent({ ...content, heroImageUrl: uploadFile.data.url });
    }
  };

  const updateProgram = (index: number, field: string, value: string) => {
    const program = [...content.program];
    program[index] = { ...program[index], [field]: value };
    setContent({ ...content, program });
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-brown/10 bg-white/50 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <Button variant="ghost" asChild><Link to="/admin">← Сайты</Link></Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/${slug}?preview=true`} target="_blank">Preview</Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => publishSite.mutate(!site.isPublished)}
          >
            {site.isPublished ? 'Снять' : 'Опубликовать'}
          </Button>
          <Button size="sm" onClick={handleSave} disabled={updateSite.isPending}>
            {saved ? 'Сохранено ✓' : 'Сохранить'}
          </Button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        <Card>
          <CardHeader><CardTitle>Основное</CardTitle></CardHeader>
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
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <Label>Имена пары</Label>
              <Input value={content.coupleNames} onChange={(e) => setContent({ ...content, coupleNames: e.target.value })} />
            </div>
            <div>
              <Label>Заголовок</Label>
              <Input value={content.heroTitle} onChange={(e) => setContent({ ...content, heroTitle: e.target.value })} />
            </div>
            <div>
              <Label>Дата свадьбы</Label>
              <Input type="datetime-local" value={content.weddingDate.slice(0, 16)} onChange={(e) => setContent({ ...content, weddingDate: new Date(e.target.value).toISOString() })} />
            </div>
            <div>
              <Label>Футер</Label>
              <Input value={content.footerText} onChange={(e) => setContent({ ...content, footerText: e.target.value })} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Фото и медиа</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {content.heroImageUrl && (
              <img src={resolveMediaUrl(content.heroImageUrl)} alt="Hero" className="w-full max-h-48 object-cover rounded-sm" />
            )}
            <div>
              <Label>Hero фото</Label>
              <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'hero')} />
            </div>
            <div>
              <Label>OG изображение (1200×630)</Label>
              <Input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'og')} />
            </div>
            <div>
              <Label>Звук конверта</Label>
              <Input type="file" accept="audio/*" onChange={(e) => handleUpload(e, 'envelope')} />
            </div>
            <div>
              <Label>Фоновая музыка</Label>
              <Input type="file" accept="audio/*" onChange={(e) => handleUpload(e, 'background')} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Обращение к гостям</CardTitle></CardHeader>
          <CardContent>
            <Textarea
              rows={6}
              value={content.invitationText.join('\n\n')}
              onChange={(e) => setContent({ ...content, invitationText: e.target.value.split('\n\n').filter(Boolean) })}
            />
            <p className="text-xs text-charcoal/40 mt-2">Абзацы разделяйте пустой строкой</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Программа дня</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {content.program.map((item, i) => (
              <div key={i} className="grid grid-cols-3 gap-2">
                <Input placeholder="Время" value={item.time} onChange={(e) => updateProgram(i, 'time', e.target.value)} />
                <Input placeholder="Название" value={item.title} onChange={(e) => updateProgram(i, 'title', e.target.value)} />
                <Input placeholder="Описание" value={item.description || ''} onChange={(e) => updateProgram(i, 'description', e.target.value)} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Дресс-код и место</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Textarea value={content.dressCode.text} onChange={(e) => setContent({ ...content, dressCode: { ...content.dressCode, text: e.target.value } })} />
            <Input placeholder="Цвета через запятую (#hex)" value={content.dressCode.colors.join(', ')} onChange={(e) => setContent({ ...content, dressCode: { ...content.dressCode, colors: e.target.value.split(',').map((c) => c.trim()).filter(Boolean) } })} />
            <Input placeholder="Название места" value={content.venue.name} onChange={(e) => setContent({ ...content, venue: { ...content.venue, name: e.target.value } })} />
            <Input placeholder="Адрес" value={content.venue.address} onChange={(e) => setContent({ ...content, venue: { ...content.venue, address: e.target.value } })} />
            <div className="grid grid-cols-2 gap-2">
              <Input placeholder="Широта" type="number" step="any" value={content.venue.lat} onChange={(e) => setContent({ ...content, venue: { ...content.venue, lat: parseFloat(e.target.value) } })} />
              <Input placeholder="Долгота" type="number" step="any" value={content.venue.lng} onChange={(e) => setContent({ ...content, venue: { ...content.venue, lng: parseFloat(e.target.value) } })} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>RSVP и OG</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Textarea value={content.giftWishesHint} onChange={(e) => setContent({ ...content, giftWishesHint: e.target.value })} placeholder="Подсказка по подаркам" />
            <Input value={ogTitle} onChange={(e) => setOgTitle(e.target.value)} placeholder="OG Title" />
            <Input value={ogDescription} onChange={(e) => setOgDescription(e.target.value)} placeholder="OG Description" />
          </CardContent>
        </Card>
      </main>
    </div>
  );
};
