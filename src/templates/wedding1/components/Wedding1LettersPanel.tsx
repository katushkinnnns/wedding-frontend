import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { W1_ASSETS } from '@/templates/wedding1/assets';

type Wedding1LettersPanelProps = {
  children: ReactNode;
  className?: string;
};

export const Wedding1LettersPanel = ({ children, className }: Wedding1LettersPanelProps) => (
  <div
    className={cn(
      'w1-letters-panel relative overflow-hidden rounded-sm bg-cover bg-center bg-no-repeat px-6 py-8',
      className
    )}
    style={{ backgroundImage: `url(${W1_ASSETS.lettersBg})` }}
  >
    <div className="relative z-10">{children}</div>
  </div>
);
