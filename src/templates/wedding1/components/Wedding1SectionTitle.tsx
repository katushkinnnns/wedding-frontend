import { cn } from '@/lib/utils';

type Wedding1SectionTitleProps = {
  children: string;
  className?: string;
  accent?: boolean;
  ornament?: boolean;
};

export const Wedding1SectionTitle = ({
  children,
  className,
  accent = false,
  ornament = false,
}: Wedding1SectionTitleProps) => (
  <h2
    className={cn(
      'font-w1-heading text-center text-[clamp(2.25rem,8vw,3.75rem)] uppercase leading-[1.15] tracking-wide',
      accent ? 'text-w1-accent' : 'text-black',
      ornament && 'w1-section-title-ornament',
      className
    )}
  >
    {children}
  </h2>
);
