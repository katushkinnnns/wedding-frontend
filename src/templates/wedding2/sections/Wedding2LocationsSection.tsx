import type { KeyboardEvent } from 'react';
import styled from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import {
  Section,
  SectionTitle,
} from '@/templates/wedding2/components/Wedding2Ui';
import { W2_ASSETS } from '@/templates/wedding2/assets';

type Wedding2LocationsSectionProps = {
  content: SiteContent;
};

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Place = styled.article`
  display: grid;
  gap: 1rem;
  padding: 1.25rem 0;
  background: transparent;
  justify-items: center;
`;

const PlaceMedia = styled.img`
  width: min(100%, 18rem);
  max-width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  filter: saturate(0.85);
`;

const PlaceTitle = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.script};
  font-size: clamp(2rem, 7vw, 2.55rem);
  font-weight: 400;
  line-height: 1.15;
  text-align: center;
  color: ${({ theme }) => theme.colors.ink};
`;

const PlaceAddress = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.92rem;
  font-weight: 300;
  line-height: 1.6;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
`;

const MapLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 0.35rem;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  text-align: center;
  color: ${({ theme }) => theme.colors.moss};
  padding: 0.6rem 1rem;
  border: 1px solid #000000;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.75);
  transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.mossDeep};
    border-color: #000000;
    background: rgba(255, 255, 255, 0.92);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brass};
    outline-offset: 4px;
  }
`;

const handleLinkKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
  if (event.key === ' ') {
    event.preventDefault();
    event.currentTarget.click();
  }
};

export const Wedding2LocationsSection = ({ content }: Wedding2LocationsSectionProps) => {
  const layout = content.classicLayout;
  const label = layout.locationLabel || 'Место проведения';

  const allPlaces = [
    {
      title: layout.locationOneTitle || content.venue.name || 'Церемония',
      address: layout.locationOneAddress || content.venue.address,
      mapUrl: layout.locationOneMapUrl || content.venue.mapUrl || '',
      imageUrl: resolveMediaUrl(layout.locationOneImageUrl || content.venue.imageUrl),
    },
    {
      title: layout.locationTwoTitle,
      address: layout.locationTwoAddress,
      mapUrl: layout.locationTwoMapUrl,
      imageUrl: resolveMediaUrl(layout.locationTwoImageUrl),
    },
  ].filter((place) => place.title || place.address);

  const restaurantPlaces = allPlaces.filter((place) =>
    (place.title || '').toLowerCase().includes('ресторан'),
  );

  // Если дизайнер/админ явно указал "Ресторан" в title — показываем только его.
  // Иначе берём locationTwo (обычно именно он заполняется как ресторан).
  const fallbackRestaurant = allPlaces.filter((_, index) => index === 1);

  const places =
    restaurantPlaces.length > 0
      ? restaurantPlaces
      : fallbackRestaurant.length > 0
        ? fallbackRestaurant
        : allPlaces.slice(0, 1);

  const restaurantImage = W2_ASSETS.restaurant;

  return (
    <Section $tone="sand" aria-label="Место проведения">
      <SectionTitle>{label}</SectionTitle>
      <Stack>
        {places.map((place, index) => (
          <Place key={`${place.title}-${index}`}>
            {place.title ? <PlaceTitle>{place.title}</PlaceTitle> : null}
            <PlaceMedia
              src={restaurantImage}
              alt={place.title ? `Фото: ${place.title}` : 'Фото локации'}
              loading="lazy"
              decoding="async"
            />
            {place.address ? <PlaceAddress>{place.address}</PlaceAddress> : null}
            {place.mapUrl ? (
              <div>
                <MapLink
                  href={place.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={0}
                  aria-label={`Открыть карту: ${place.title || 'локация'}`}
                  onKeyDown={handleLinkKeyDown}
                >
                  Смотреть на карте
                </MapLink>
              </div>
            ) : null}
          </Place>
        ))}
      </Stack>
    </Section>
  );
};
