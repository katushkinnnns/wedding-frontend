import { useNavigate, Link } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createSiteSchema, type CreateSiteInput } from '@/lib/schemas';
import { useCreateSite, useTemplates } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getTemplateCatalogLabel, templatePreviews } from '@/config/site';

export const AdminCreateSitePage = () => {
  const navigate = useNavigate();
  const { data: templates } = useTemplates();
  const createSite = useCreateSite();

  const catalogOrderedTemplates = useMemo(
    () =>
      [...(templates || [])].sort((a, b) => {
        const orderA = templatePreviews.findIndex((preview) => preview.id === a.slug);
        const orderB = templatePreviews.findIndex((preview) => preview.id === b.slug);
        const safeA = orderA === -1 ? Number.MAX_SAFE_INTEGER : orderA;
        const safeB = orderB === -1 ? Number.MAX_SAFE_INTEGER : orderB;
        return safeA - safeB;
      }),
    [templates]
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateSiteInput>({
    resolver: zodResolver(createSiteSchema),
  });

  const selectedTemplateId = watch('templateId');
  const selectedSlug = catalogOrderedTemplates.find((t) => t.id === selectedTemplateId)?.slug;

  useEffect(() => {
    if (catalogOrderedTemplates[0]?.id) {
      setValue('templateId', catalogOrderedTemplates[0].id);
    }
  }, [catalogOrderedTemplates, setValue]);

  const onSubmit = async (data: CreateSiteInput) => {
    const site = await createSite.mutateAsync(data);
    navigate(`/admin/sites/${site.id}/edit`);
  };

  return (
    <div className="min-h-screen bg-cream px-6 py-10">
      <div className="max-w-lg mx-auto">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/admin">← Назад</Link>
        </Button>
        <Card>
          <CardHeader>
            <CardTitle>Новый сайт</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="slug">Slug (URL)</Label>
                <Input id="slug" placeholder="ivan-maria" {...register('slug')} />
                {errors.slug && <p className="text-red-600 text-sm mt-1">{errors.slug.message}</p>}
              </div>
              <div>
                <Label htmlFor="templateId">Шаблон</Label>
                <select
                  id="templateId"
                  className="flex h-11 w-full rounded-sm border border-brown/20 bg-white px-4 text-sm"
                  {...register('templateId')}
                >
                  {catalogOrderedTemplates.map((t) => (
                    <option key={t.id} value={t.id}>
                      {getTemplateCatalogLabel(t.slug, t.name)}
                    </option>
                  ))}
                </select>
                {selectedSlug && (
                  <p className="mt-2 text-xs text-charcoal/60">
                    {templatePreviews.find((preview) => preview.id === selectedSlug)?.description ||
                      ''}
                  </p>
                )}
              </div>
              {createSite.isError && (
                <p className="text-red-600 text-sm">{(createSite.error as Error).message}</p>
              )}
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                Создать
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
