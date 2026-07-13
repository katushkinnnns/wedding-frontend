import { cn } from '@/lib/utils';

type Wedding1MapButtonProps = {
  href: string;
  label?: string;
  className?: string;
};

export const Wedding1MapButton = ({
  href,
  label = 'посмотреть на карте',
  className,
}: Wedding1MapButtonProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      'w1-luxury-button inline-flex h-[55px] min-w-[285px] items-center justify-center rounded-[30px] bg-w1-button px-8 font-w1-heading text-2xl text-white transition-[opacity,transform] hover:scale-[1.01] hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-w1-accent/50',
      className
    )}
    aria-label={label}
  >
    {label}
  </a>
);
