import { Link } from 'react-router-dom';
import { FadeIn } from '@/components/FadeIn';
import { SITE_NAME, socialLinks } from '@/config/site';
import { cn } from '@/lib/utils';

type SiteFooterProps = {
  className?: string;
};

const SocialIcon = ({ icon }: { icon: string }) => {
  if (icon === 'telegram') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
      </svg>
    );
  }
  if (icon === 'vk') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zm3.18 14.36h-1.57c-.59 0-.77-.47-1.84-1.54-1.25-1.22-1.8-1.38-2.11-1.38-.43 0-.55.12-.55.72v1.4c0 .5-.16.8-1.47.8-2.16 0-4.56-1.31-6.26-3.76-2.55-3.58-3.25-6.28-3.25-6.82 0-.3.12-.58.72-.58h1.57c.54 0 .74.25.95.84.99 2.88 2.65 5.4 3.33 5.4.26 0 .37-.12.37-.77V9.86c-.08-1.3-.76-1.41-.76-1.87 0-.15.12-.3.32-.3h2.47c.45 0 .62.23.62.74v3.93c0 .45.2.62.33.62.26 0 .47-.16.94-.63 1.45-1.62 2.49-4.12 2.49-4.12.14-.3.37-.58.91-.58h1.57c.54 0 .66.28.54.74-.22 1.03-2.35 4.05-2.35 4.05-.19.31-.26.45 0 .8.19.26.82.8 1.24 1.28.76.85 1.34 1.57 1.5 2.06.16.5-.08.76-.62.76z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
};

export const SiteFooter = ({ className }: SiteFooterProps) => {
  const year = new Date().getFullYear();

  return (
    <footer className={cn('border-t border-cosmos/15 bg-beige', className)} id="contact">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <FadeIn>
            <div>
              <Link to="/" className="font-heading text-3xl text-brown">
                {SITE_NAME}
              </Link>
              <p className="mt-3 text-base text-brown/70 leading-relaxed max-w-xs">
                Платформа для создания элегантных цифровых приглашений на свадьбу и особые события.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div>
              <h3 className="text-base font-semibold uppercase tracking-widest text-brown mb-4">Навигация</h3>
              <ul className="space-y-2 text-base text-brown/75">
                <li><a href="#templates" className="hover:text-brown transition-colors">Шаблоны</a></li>
                <li><a href="#about" className="hover:text-brown transition-colors">О сервисе</a></li>
                <li><a href="#faq" className="hover:text-brown transition-colors">Вопросы</a></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.16}>
            <div>
              <h3 className="text-base font-semibold uppercase tracking-widest text-brown mb-4">Социальные сети</h3>
              <div className="flex gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-brown/25 text-brown hover:bg-cosmos hover:text-brown transition-colors"
                    aria-label={link.label}
                  >
                    <SocialIcon icon={link.icon} />
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="mt-12 pt-8 border-t border-cosmos/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-base text-brown/60">
          <p>© {year} {SITE_NAME}. Все права защищены.</p>
          <p className="text-sm">Сайт не является публичной офертой</p>
        </FadeIn>
      </div>
    </footer>
  );
};
