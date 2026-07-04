import { useState } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { TemplateCard } from '@/components/landing/TemplateCard';
import { TemplatePreviewModal } from '@/components/landing/TemplatePreviewModal';
import { Accordion } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/FadeIn';
import { useLenis } from '@/hooks/useLenis';
import { benefits, faqItems, SITE_NAME, templatePreviews, type TemplatePreview } from '@/config/site';

export const LandingPage = () => {
  useLenis(true);
  const [previewTemplate, setPreviewTemplate] = useState<TemplatePreview | null>(null);

  const handleClosePreview = () => setPreviewTemplate(null);

  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-20 pb-28 md:pt-28 md:pb-36">
          <div className="absolute inset-0 bg-gradient-to-b from-sand/20 via-transparent to-cream pointer-events-none" />
          <div className="absolute top-20 right-10 h-64 w-64 rounded-full bg-sand/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 left-10 h-48 w-48 rounded-full bg-brown/10 blur-3xl pointer-events-none" />

          <div className="relative mx-auto max-w-4xl text-center">
            <FadeIn>
              <p className="mb-4 inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-brown/80">
                <Sparkles className="h-4 w-4" aria-hidden />
                Цифровые приглашения
              </p>
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-medium leading-tight text-charcoal mb-6">
                Создайте приглашение, которое запомнят
              </h1>
              <p className="text-lg md:text-xl text-charcoal/70 leading-relaxed max-w-2xl mx-auto mb-10">
                {SITE_NAME} — платформа для элегантных сайтов-приглашений на свадьбу.
                Поделитесь ссылкой с гостями — они увидят всё необходимое и смогут ответить онлайн.
              </p>
              <div className="flex justify-center">
                <Button size="lg" asChild>
                  <a href="#templates">
                    Выбрать шаблон
                    <ArrowRight className="h-4 w-4 ml-2" aria-hidden />
                  </a>
                </Button>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* About / Benefits */}
        <section id="about" className="px-6 py-24 bg-white/40">
          <div className="mx-auto max-w-6xl">
            <FadeIn className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl mb-4">Зачем сайт-приглашение</h2>
              <p className="text-charcoal/70 max-w-2xl mx-auto leading-relaxed">
                Современный способ пригласить близких — без длинных переписок и распечаток.
                Красиво, удобно и всегда под рукой у гостя.
              </p>
            </FadeIn>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((item, index) => (
                <FadeIn key={item.title} delay={index * 0.08}>
                  <article className="h-full rounded-sm border border-brown/10 bg-cream/80 p-6 hover:border-brown/25 transition-colors">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-brown/10 text-brown">
                      <Heart className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="font-heading text-xl mb-2">{item.title}</h3>
                    <p className="text-sm text-charcoal/65 leading-relaxed">{item.description}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Templates */}
        <section id="templates" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <FadeIn className="text-center mb-14">
              <h2 className="font-heading text-3xl md:text-4xl mb-4">Шаблоны</h2>
              <p className="text-charcoal/70 max-w-xl mx-auto">
                Готовые дизайны, которые можно настроить под ваше торжество — тексты, фото, программа и анкета.
              </p>
            </FadeIn>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {templatePreviews.map((template, index) => (
                <FadeIn key={template.id} delay={index * 0.06}>
                  <TemplateCard template={template} onPreview={setPreviewTemplate} />
                </FadeIn>
              ))}
            </div>

            <FadeIn className="mt-12 text-center">
              <p className="text-sm text-charcoal/50">
                Новые шаблоны добавляются регулярно
              </p>
            </FadeIn>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-6 py-24 bg-white/40">
          <div className="mx-auto max-w-3xl">
            <FadeIn className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl mb-4">Частые вопросы</h2>
              <p className="text-charcoal/70">
                Ответы на популярные вопросы о платформе и процессе создания приглашения.
              </p>
            </FadeIn>

            <FadeIn>
              <Accordion items={faqItems} />
            </FadeIn>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-24">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center rounded-sm border border-brown/15 bg-gradient-to-br from-sand/30 to-cream p-12 md:p-16">
              <h2 className="font-heading text-3xl md:text-4xl mb-4">Выберите свой стиль</h2>
              <p className="text-charcoal/70 mb-8 leading-relaxed">
                Посмотрите шаблоны выше и выберите оформление, которое лучше всего подойдёт вашему торжеству.
              </p>
              <Button size="lg" asChild>
                <a href="#templates">
                  К шаблонам
                  <ArrowRight className="h-4 w-4 ml-2" aria-hidden />
                </a>
              </Button>
            </div>
          </FadeIn>
        </section>
      </main>

      <TemplatePreviewModal template={previewTemplate} onClose={handleClosePreview} />

      <SiteFooter />
    </div>
  );
};
