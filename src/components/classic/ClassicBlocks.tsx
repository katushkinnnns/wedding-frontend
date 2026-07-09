import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import type { SiteContent } from '@/lib/schemas';

type BlockPalette = {
  background: string;
  text: string;
  border: string;
};

const blockCardStyle = (palette: BlockPalette) => ({
  backgroundColor: palette.background,
  color: palette.text,
  borderColor: palette.border,
});

export const ClassicSectionLabel = ({ text }: { text: string }) => (
  <div className="px-6 pt-2 text-center">
    <p className="invite-label tracking-[0.24em] text-black/70">{text}</p>
  </div>
);

export const ClassicQuote = ({ text }: { text: string }) => (
  <div className="px-6 py-2 text-center">
    <p className="invite-title text-[clamp(2.3rem,8vw,4rem)] text-black">{text}</p>
  </div>
);

export const ClassicHeroText = ({
  title,
  paragraphs,
  palette,
}: {
  title: string;
  paragraphs: string[];
  palette: BlockPalette;
}) => (
  <section className="mx-auto max-w-2xl px-6 py-14 text-center">
    <div className="border px-6 py-8" style={blockCardStyle(palette)}>
      <h2 className="invite-title mb-8 text-[clamp(2.3rem,8vw,4rem)]" style={{ color: palette.text }}>
        {title}
      </h2>
      <div className="invite-body space-y-5 text-base md:text-lg" style={{ color: palette.text }}>
        {paragraphs.map((paragraph, index) => (
          <p key={`hero-${index}`}>{paragraph}</p>
        ))}
      </div>
    </div>
  </section>
);

export const ClassicCalendarBlock = ({
  weddingDate,
  waitingLabel,
  palette,
}: {
  weddingDate: string;
  waitingLabel: string;
  palette: BlockPalette;
}) => {
  const date = new Date(weddingDate);
  const day = format(date, 'dd');
  const month = format(date, 'MM');
  const year = format(date, 'yy');

  return (
    <section className="mx-auto max-w-2xl px-6 py-10 text-center">
      <div className="border px-6 py-8" style={blockCardStyle(palette)}>
        <p className="invite-label" style={{ color: palette.text }}>{waitingLabel}</p>
        <h3 className="invite-title mt-4 text-[clamp(2.2rem,8vw,3.8rem)]" style={{ color: palette.text }}>
          Wedding Day
        </h3>
        <div className="mt-7 inline-flex items-center gap-4 border-y px-6 py-5 invite-ui text-3xl font-medium" style={{ color: palette.text, borderColor: palette.border }}>
          <span>{day}</span>
          <span>/</span>
          <span>{month}</span>
          <span>/</span>
          <span>{year}</span>
        </div>
      </div>
    </section>
  );
};

export const ClassicVenueBlock = ({
  badge,
  title,
  address,
  mapUrl,
  palette,
}: {
  badge: string;
  title: string;
  address: string;
  mapUrl: string;
  palette: BlockPalette;
}) => (
  <section className="mx-auto max-w-3xl px-6 py-10">
    <div className="border px-6 py-8 text-center" style={blockCardStyle(palette)}>
      <p className="invite-label mb-3" style={{ color: palette.text }}>{badge}</p>
      <h3 className="invite-title text-[clamp(2rem,7vw,3.2rem)]" style={{ color: palette.text }}>{title}</h3>
      <p className="invite-body mt-4 whitespace-pre-line" style={{ color: palette.text }}>{address}</p>
      <Button variant="outline" asChild className="invite-ui mt-6 uppercase tracking-[0.2em] text-xs" style={{ borderColor: palette.border, color: palette.text }}>
        <a href={mapUrl} target="_blank" rel="noopener noreferrer">
          Посмотреть на карте
        </a>
      </Button>
    </div>
  </section>
);

export const ClassicWishesBlock = ({ text, palette }: { text: string; palette: BlockPalette }) => {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section className="mx-auto max-w-3xl px-6 py-6">
      <div className="space-y-4">
        {lines.map((line, index) => (
          <div key={`wish-${index}`} className="border px-5 py-5 text-center" style={blockCardStyle(palette)}>
            <p className="invite-body" style={{ color: palette.text }}>{line}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export const ClassicCountdownBlock = ({
  weddingDate,
  title,
  palette,
}: {
  weddingDate: string;
  title: string;
  palette: BlockPalette;
}) => {
  const target = new Date(weddingDate);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const total = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const units = [
    { label: 'секунд', value: seconds },
    { label: 'минут', value: minutes },
    { label: 'часов', value: hours },
    { label: 'дней', value: days },
  ];

  return (
    <section className="mx-auto max-w-4xl px-6 py-14 text-center">
      <p className="invite-label text-black/70">{title}</p>
      <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {units.map(({ label, value }) => (
          <div key={label} className="border px-3 py-5" style={blockCardStyle(palette)}>
            <p className="invite-ui text-4xl font-semibold tabular-nums" style={{ color: palette.text }}>
              {String(value).padStart(2, '0')}
            </p>
            <p className="invite-label mt-3" style={{ color: palette.text }}>{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export const ClassicAlbumSection = ({
  content,
  palette,
}: {
  content: SiteContent;
  palette: BlockPalette;
}) => {
  const href = content.organizer.telegram?.trim();
  if (!href) return null;
  const albumUrl = href.startsWith('http') ? href : `https://t.me/${href.replace('@', '')}`;

  return (
    <section className="px-6 py-12 mx-auto max-w-2xl text-center">
      <div className="border px-6 py-8" style={blockCardStyle(palette)}>
        <p className="invite-label mb-3" style={{ color: palette.text }}>
          {content.classicLayout.albumBadge}
        </p>
        <h3 className="invite-title text-[clamp(2rem,7vw,3.4rem)] mb-4" style={{ color: palette.text }}>
          {content.classicLayout.albumTitle}
        </h3>
        <p className="invite-body mx-auto max-w-lg mb-7" style={{ color: palette.text }}>
          {content.classicLayout.albumText}
        </p>
        <Button
          variant="outline"
          asChild
          className="invite-ui uppercase tracking-[0.2em] text-xs"
          style={{ borderColor: palette.border, color: palette.text }}
        >
          <a href={albumUrl} target="_blank" rel="noopener noreferrer">
            Вступить в группу
          </a>
        </Button>
      </div>
    </section>
  );
};

