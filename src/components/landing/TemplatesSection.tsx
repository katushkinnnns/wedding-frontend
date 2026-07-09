import { useCallback, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FadeIn, fadeInTransition } from '@/components/FadeIn';
import { TemplateCard } from '@/components/landing/TemplateCard';
import { useLenisScroll } from '@/hooks/useLenis';
import {
  eventCategories,
  templatesByEvent,
  type EventReadiness,
  type EventType,
  type TemplatePreview,
} from '@/config/site';
import { cn } from '@/lib/utils';

const YellowOvalText = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <span className={cn('relative isolate inline-block px-4 py-1 md:px-5 md:py-1.5', className)}>
    <span
      className="pointer-events-none absolute inset-0 z-0 rounded-full bg-cosmos/55"
      aria-hidden
    />
    <span className="relative z-[1]">{children}</span>
  </span>
);

const CatalogReadiness = ({ readiness }: { readiness: EventReadiness }) => (
  <p className="mt-5 font-section-ui text-sm font-light tracking-[0.08em] text-brown md:text-base">
    <YellowOvalText>
      {readiness.subtitle} {readiness.duration}
    </YellowOvalText>
  </p>
);

type TemplatesSectionProps = {
  onPreview: (template: TemplatePreview) => void;
};

export const TemplatesSection = ({ onPreview }: TemplatesSectionProps) => {
  const [activeEvent, setActiveEvent] = useState<EventType>('wedding');
  const catalogRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useLenisScroll();
  const activeCategory = eventCategories.find((item) => item.id === activeEvent);
  const templates = templatesByEvent[activeEvent];

  const scrollToCatalog = useCallback(() => {
    requestAnimationFrame(() => {
      if (catalogRef.current) {
        scrollTo(catalogRef.current);
      }
    });
  }, [scrollTo]);

  const handleSelectEvent = (id: EventType) => {
    setActiveEvent(id);
    scrollToCatalog();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: EventType) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelectEvent(id);
    }
  };

  return (
    <section id="templates" className="px-6 py-24 bg-beige">
      <div className="mx-auto max-w-6xl">
        <FadeIn className="mb-12 md:mb-16">
          <div className="text-center text-brown">
            <h2 className="tracking-tight">
              <span className="block font-body text-[clamp(2.25rem,8vw,4.25rem)] font-medium leading-[0.92]">
                Формат
              </span>
              <span className="mt-1 inline-block translate-x-3 md:mt-2 md:translate-x-6">
                <YellowOvalText>
                  <span className="font-calligraphy text-[clamp(2.25rem,6vw,3.75rem)] font-normal leading-[1.05]">
                    праздника:
                  </span>
                </YellowOvalText>
              </span>
            </h2>
          </div>

          <div
            className="mx-auto mt-10 w-full max-w-4xl md:mt-14"
            role="tablist"
            aria-label="Тип мероприятия"
          >
            <div className="flex flex-nowrap items-center justify-center gap-2 overflow-x-auto px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:gap-3 [&::-webkit-scrollbar]:hidden">
              {eventCategories.map((category) => {
                const isActive = activeEvent === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    id={`tab-${category.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${category.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleSelectEvent(category.id)}
                    onKeyDown={(e) => handleKeyDown(e, category.id)}
                    className={cn(
                      'shrink-0 border-0 bg-transparent px-4 py-1 font-body text-sm not-italic transition-colors md:px-5 md:py-1.5 md:text-base',
                      'text-brown focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown/40',
                      isActive ? 'font-semibold' : 'font-medium text-brown/70 hover:text-brown'
                    )}
                  >
                    {category.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <div ref={catalogRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent}
              role="tabpanel"
              id={`panel-${activeEvent}`}
              aria-labelledby={`tab-${activeEvent}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ ...fadeInTransition, duration: 0.5 }}
            >
              <FadeIn className="mb-10 text-center">
                <p className="mb-3 font-body text-[11px] font-medium uppercase tracking-[0.38em] text-brown/55 md:text-xs">
                  каталог
                </p>
                <h3 className="font-calligraphy text-[clamp(2.75rem,9vw,4.5rem)] font-normal leading-[0.95] text-brown">
                  {activeCategory?.catalogLabel}
                </h3>
                {activeCategory && <CatalogReadiness readiness={activeCategory.readiness} />}
              </FadeIn>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {templates.map((template, index) => (
                  <FadeIn key={template.id} delay={index * 0.06}>
                    <TemplateCard template={template} onPreview={onPreview} />
                  </FadeIn>
                ))}
              </div>

              {templates.length === 0 && (
                <p className="py-12 text-center text-brown/65">
                  Шаблоны для этого мероприятия скоро появятся
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <FadeIn className="mt-12 text-center">
          <p className="text-base text-brown/55">Новые шаблоны добавляются регулярно</p>
        </FadeIn>
      </div>
    </section>
  );
};
