import { Eye } from 'lucide-react';
import type { TemplatePreview } from '@/config/site';
import { resolveMediaUrl } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const templateGradients: Record<string, string> = {
  editorial: 'from-[#F5F0EB] via-[#E8DFD6] to-[#C4A484]',
  classic: 'from-[#FAFAFA] via-[#E8E8E8] to-[#B8860B]/30',
  newspaper: 'from-[#F6F2E8] via-[#E9DFC9] to-[#A89B86]/35',
  wedding_1: 'from-[#E5EBF2] via-[#C5D9F2] to-[#6E92CA]/35',
  garden: 'from-[#EEF4EA] via-[#D4E4C8] to-[#8B9A6B]',
  evening: 'from-[#2C2C2C] via-[#4A4035] to-[#591427]',
  'birthday-round': 'from-[#FFF1B5] via-[#FFD6E0] to-[#C1DBE8]',
  'birthday-chrome': 'from-[#E8E8E8] via-[#C1DBE8] to-[#591427]/20',
  'birthday-confetti': 'from-[#C1DBE8] via-[#FFF1B5] to-[#FFD6E0]',
  'gender-warmth': 'from-[#FFE4EC] via-[#FFF1B5] to-[#C1DBE8]',
  'gender-surprise': 'from-[#C1DBE8] via-[#E8F4FC] to-[#FFD6E0]',
};

type TemplateCardProps = {
  template: TemplatePreview;
  onPreview?: (template: TemplatePreview) => void;
};

export const TemplateCard = ({ template, onPreview }: TemplateCardProps) => {
  const gradient = templateGradients[template.id] ?? 'from-cream to-sand';
  const previewImage = resolveMediaUrl(template.previewUrl);

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
      <div
        className={cn(
          'relative aspect-[4/5] flex items-end p-6',
          previewImage ? 'bg-brown/10' : cn('bg-gradient-to-br', gradient)
        )}
        style={
          previewImage
            ? {
                backgroundImage: `linear-gradient(to top, rgba(44,44,44,0.55), rgba(44,44,44,0.08)), url(${previewImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : undefined
        }
        role="img"
        aria-label={`Превью шаблона ${template.name}`}
      >
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/5 transition-colors" />
        <div className="relative z-10 w-full">
          <p className="text-sm uppercase tracking-widest text-brown/60 mb-1">{template.layoutLabel}</p>
          <p className={cn('font-heading text-3xl', previewImage ? 'text-white' : 'text-brown/90')}>
            {template.name}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {template.tags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  'text-sm px-2 py-0.5 rounded-full',
                  previewImage ? 'bg-white/85 text-brown/80' : 'bg-buttermilk/80 text-brown/70'
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <CardContent className="p-6">
        <p className="text-base text-brown/70 leading-relaxed mb-4 min-h-[4.5rem]">
          {template.description}
        </p>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm uppercase tracking-wider text-brown font-medium">
            {template.priceLabel}
          </span>
          {template.isAvailable && template.demoSlug ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onPreview?.(template)}
            >
              Смотреть
              <Eye className="h-3.5 w-3.5 ml-1" aria-hidden />
            </Button>
          ) : (
            <Button variant="ghost" size="sm" disabled>
              Скоро
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
