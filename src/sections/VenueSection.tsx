import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';

export const VenueSection = ({ content }: { content: SiteContent }) => {
  const { venue } = content;
  const mapSrc = `https://yandex.ru/map-widget/v1/?ll=${venue.lng}%2C${venue.lat}&z=15&pt=${venue.lng}%2C${venue.lat}%2Cpm2rdm`;
  const routeUrl = `https://yandex.ru/maps/?rtext=~${venue.lat},${venue.lng}&rtt=auto`;

  return (
    <section className="px-6 py-20 max-w-3xl mx-auto">
      <FadeIn>
        <h2 className="font-heading text-3xl text-center mb-8">Место проведения</h2>
        <div className="text-center mb-8">
          <h3 className="font-heading text-xl mb-2">{venue.name}</h3>
          <p className="text-charcoal/70">{venue.address}</p>
        </div>
        <div className="rounded-sm overflow-hidden border border-brown/15 mb-6 aspect-video">
          <iframe
            src={mapSrc}
            title="Карта места проведения"
            className="h-full w-full border-0"
            allowFullScreen
          />
        </div>
        <div className="text-center">
          <Button variant="outline" asChild>
            <a href={routeUrl} target="_blank" rel="noopener noreferrer">
              Построить маршрут
            </a>
          </Button>
        </div>
      </FadeIn>
    </section>
  );
};
