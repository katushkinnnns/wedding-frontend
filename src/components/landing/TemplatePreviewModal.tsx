import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { TemplatePreview } from '@/config/site';
import { Button } from '@/components/ui/button';

type TemplatePreviewModalProps = {
  template: TemplatePreview | null;
  onClose: () => void;
};

export const TemplatePreviewModal = ({ template, onClose }: TemplatePreviewModalProps) => {
  useEffect(() => {
    if (!template) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [template, onClose]);

  if (!template?.demoSlug) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-charcoal/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="template-preview-title"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-cream px-4 py-3 md:px-6">
        <div>
          <p id="template-preview-title" className="font-heading text-lg text-charcoal">
            {template.name}
          </p>
          <p className="text-xs text-charcoal/60">Предпросмотр шаблона</p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onClose}
          aria-label="Закрыть предпросмотр"
        >
          <X className="h-4 w-4" aria-hidden />
          Закрыть
        </Button>
      </div>

      <div className="flex-1 bg-cream p-2 md:p-4">
        <iframe
          title={`Предпросмотр шаблона ${template.name}`}
          src={`/${template.demoSlug}?preview=true`}
          className="h-full w-full rounded-sm border border-brown/15 bg-white"
        />
      </div>
    </div>
  );
};
