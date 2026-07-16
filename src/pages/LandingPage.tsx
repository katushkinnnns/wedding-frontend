import { useState } from 'react';
import '@/styles/siteFonts.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { LandingHero } from '@/components/landing/LandingHero';
import { TemplatesSection } from '@/components/landing/TemplatesSection';
import { TemplatePreviewModal } from '@/components/landing/TemplatePreviewModal';
import { Accordion } from '@/components/ui/accordion';
import { FadeIn } from '@/components/FadeIn';
import { LenisProvider } from '@/hooks/useLenis';
import {
  faqItems,
  SITE_ABOUT_TEXT,
  SITE_ABOUT_TITLE,
  type TemplatePreview,
} from '@/config/site';

export const LandingPage = () => {
  const [previewTemplate, setPreviewTemplate] = useState<TemplatePreview | null>(null);

  const handleClosePreview = () => setPreviewTemplate(null);

  return (
    <LenisProvider>
      <div className="min-h-screen bg-buttermilk text-brown text-lg">
        <SiteHeader />

        <main>
          <LandingHero />

          <TemplatesSection onPreview={setPreviewTemplate} />

          <section id="about" className="px-6 py-24 bg-beige">
            <div className="mx-auto max-w-6xl">
              <FadeIn className="text-center">
                <h2 className="font-heading text-4xl md:text-5xl mb-6 text-brown">
                  {SITE_ABOUT_TITLE}
                </h2>
                <p className="text-brown/80 max-w-2xl mx-auto leading-relaxed text-xl">
                  {SITE_ABOUT_TEXT}
                </p>
              </FadeIn>
            </div>
          </section>

          <section id="faq" className="px-6 py-24 bg-beige">
            <div className="mx-auto max-w-3xl">
              <FadeIn className="text-center mb-12 md:mb-16">
                <h2 className="font-heading text-[clamp(2rem,5vw,3.5rem)] font-medium italic leading-tight text-brown md:text-5xl">
                  Популярные вопросы
                </h2>
              </FadeIn>

              <FadeIn>
                <Accordion items={faqItems} stagger variant="plain" />
              </FadeIn>
            </div>
          </section>
        </main>

        <TemplatePreviewModal template={previewTemplate} onClose={handleClosePreview} />

        <SiteFooter />
      </div>
    </LenisProvider>
  );
};
