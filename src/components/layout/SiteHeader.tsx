import { Link } from 'react-router-dom';
import { SITE_NAME } from '@/config/site';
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
  const handleNavClick = (href: string) => {
    if (!href.startsWith('#')) return;
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={cn('sticky top-0 z-50 border-b border-brown/10 bg-cream/90 backdrop-blur-md', className)}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className="font-heading text-2xl font-medium text-charcoal hover:text-brown transition-colors"
          aria-label={`${SITE_NAME} — на главную`}
        >
          {SITE_NAME}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-charcoal/70 hover:text-brown transition-colors"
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
    </header>
  );
};
