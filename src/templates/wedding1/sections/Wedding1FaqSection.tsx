import { useState, type KeyboardEvent } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Wedding1StaggerIn } from '@/templates/wedding1/components/Wedding1StaggerIn';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { defaultWedding1Faq } from '@/templates/wedding1/theme';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

type Wedding1FaqSectionProps = {
  items?: FaqItem[];
};

export const Wedding1FaqSection = ({ items = [...defaultWedding1Faq] }: Wedding1FaqSectionProps) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle(id);
    }
  };

  return (
    <section className="bg-white py-16">
      <div className={cn(W1_CONTAINER, 'px-6')}>
        <Wedding1SectionTitle className="mb-10">вопрос/ответ</Wedding1SectionTitle>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {items.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `w1-faq-panel-${item.id}`;
            const buttonId = `w1-faq-button-${item.id}`;

            return (
              <Wedding1StaggerIn key={item.id} delay={index * 0.04}>
                <div>
                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:bg-w1-sky/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-w1-accent/40"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    onKeyDown={(event) => handleKeyDown(event, item.id)}
                    tabIndex={0}
                  >
                    <span className="font-w1-heading text-xl leading-snug text-black md:text-2xl">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <Minus className="size-8 shrink-0 text-black" aria-hidden />
                    ) : (
                      <Plus className="size-8 shrink-0 text-black" aria-hidden />
                    )}
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-300 ease-out',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 font-w1-body text-base leading-relaxed text-black/75 whitespace-pre-line">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Wedding1StaggerIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};
