import { useState, type KeyboardEvent } from 'react';
import { ChevronDown, CircleHelp } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';

export type AccordionItem = {
  id: string;
  question: string;
  answer: string;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
  variant?: 'light' | 'dark' | 'plain';
  stagger?: boolean;
};

export const Accordion = ({ items, className, variant = 'light', stagger = false }: AccordionProps) => {
  const isDark = variant === 'dark';
  const isPlain = variant === 'plain';
  const plainFontClass =
    'font-body text-sm font-light tracking-[0.14em] text-brown md:text-[15px] md:tracking-[0.16em]';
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
    <div
      className={cn(
        isPlain
          ? 'divide-y divide-brown/10'
          : 'divide-y rounded-sm border',
        !isPlain && isDark
          ? 'divide-pastel-blue/20 border-pastel-blue/25 bg-cosmos'
          : !isPlain && 'divide-cosmos/15 border-cosmos/15 bg-buttermilk/60',
        className
      )}
    >
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-button-${item.id}`;

        const row = (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              className={cn(
                'flex w-full items-center justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2',
                isPlain ? 'px-0 hover:text-brown' : 'px-6',
                isDark
                  ? 'hover:bg-pastel-blue/10 focus-visible:ring-pastel-blue/30'
                  : !isPlain && 'hover:bg-cosmos/5 focus-visible:ring-cosmos/30',
                isPlain && 'focus-visible:ring-cosmos/30'
              )}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => handleToggle(item.id)}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
            >
              <span
                className={cn(
                  isPlain ? cn(plainFontClass, 'uppercase leading-snug') : 'text-lg font-medium text-brown'
                )}
              >
                {item.question}
              </span>
              {isOpen ? (
                <CircleHelp className="h-6 w-6 shrink-0 text-brown" aria-hidden />
              ) : (
                <ChevronDown className="h-6 w-6 shrink-0 text-brown" aria-hidden />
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
                <p
                  className={cn(
                    'leading-relaxed whitespace-pre-line',
                    isPlain
                      ? cn(plainFontClass, 'pb-6 pr-4 text-brown/75')
                      : 'px-6 pb-5 text-base text-brown/80'
                  )}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );

        if (!stagger) return row;

        return (
          <FadeIn key={item.id} delay={index * 0.05} y={16}>
            {row}
          </FadeIn>
        );
      })}
    </div>
  );
};
