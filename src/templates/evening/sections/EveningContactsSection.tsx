import type { SiteContent } from '@/lib/schemas';
import { EveningBlackSection } from '@/templates/evening/components/EveningBlackSection';
import { EVE_CONTAINER } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

type EveningContactsSectionProps = {
  content: SiteContent;
};

const formatPhoneDisplay = (phone: string) => {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    const local = digits.slice(1);
    return `+7 ${local.slice(0, 3)} ${local.slice(3, 6)}-${local.slice(6, 8)}-${local.slice(8, 10)}`;
  }
  return phone.trim();
};

export const EveningContactsSection = ({ content }: EveningContactsSectionProps) => {
  const organizer = content.organizer;
  const organizerName = organizer.name?.trim() || 'Анна';
  const phoneRaw = organizer.phone?.trim();
  const phoneDisplay = phoneRaw ? formatPhoneDisplay(phoneRaw) : '+7 999 999-99-99';
  const phoneHref = phoneRaw ? `tel:${phoneRaw.replace(/\s/g, '')}` : undefined;

  return (
    <EveningBlackSection tornTop tornBottom="concave">
      <div className={cn(EVE_CONTAINER, 'px-5 py-12 text-center sm:px-6 sm:py-16')}>
        <div className="mx-auto max-w-[420px] space-y-1 font-eve-body text-[clamp(1.1rem,3.6vw,1.5rem)] leading-[1.55] text-white/95">
          <p>Если у Вас появятся вопросы,</p>
          <p>Вы можете адресовать их</p>
          <p>организатору свадьбы:</p>
        </div>

        <p className="mt-8 break-words font-eve-body text-[clamp(1.25rem,4.5vw,1.75rem)] text-white sm:mt-10">
          {organizerName}
        </p>

        <div className="mt-3 flex min-h-11 items-center justify-center gap-2.5 py-2">
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="size-5 shrink-0 text-white/90"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          {phoneHref ? (
            <a
              href={phoneHref}
              tabIndex={0}
              aria-label={`Позвонить организатору ${organizerName}`}
              className="min-h-11 py-2 font-eve-body text-[clamp(1.1rem,3.8vw,1.55rem)] tracking-wide text-white/95 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {phoneDisplay}
            </a>
          ) : (
            <p className="font-eve-body text-[clamp(1.1rem,3.8vw,1.55rem)] tracking-wide text-white/95">
              {phoneDisplay}
            </p>
          )}
        </div>
      </div>
    </EveningBlackSection>
  );
};
