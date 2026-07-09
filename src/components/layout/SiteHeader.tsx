import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInTransition } from '@/components/FadeIn';
import { SITE_NAME } from '@/config/site';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '#templates', label: 'Шаблоны' },
  { href: '#about', label: 'О сервисе' },
  { href: '#faq', label: 'Вопросы' },
  { href: '#contact', label: 'Контакты' },
];

type SiteHeaderProps = {
  className?: string;
};

export const SiteHeader = ({ className }: SiteHeaderProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleNavClick = (href: string) => {
    if (!href.startsWith('#')) return;
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      className={cn('sticky top-0 z-50 border-b border-cosmos/10 bg-buttermilk/95 backdrop-blur-md', className)}
      initial={prefersReducedMotion ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...fadeInTransition, duration: 0.6 }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className="font-heading text-3xl font-medium text-brown hover:text-brown/80 transition-colors"
          aria-label={`${SITE_NAME} — на главную`}
        >
          IT
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-base text-brown/75 hover:text-brown transition-colors"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
};
