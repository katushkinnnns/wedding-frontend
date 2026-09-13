import { useEffect, useLayoutEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { usePublicSite } from '@/hooks/useApi';
import { useOgMeta } from '@/hooks/useOgMeta';
import { LenisProvider } from '@/hooks/useLenis';
import { useAudio } from '@/hooks/useAudio';
import { resolveMediaUrl } from '@/lib/api';
import { getMelodyPlaybackUrl } from '@/lib/audio';
import { normalizeSiteContent } from '@/lib/siteContent';
import type { Site } from '@/lib/schemas';
import { EnvelopeOverlay, wasEnvelopeOpened } from '@/sections/EnvelopeOverlay';
import { TemplateRenderer } from '@/templates';
import { InvitationLoader } from '@/components/InvitationLoader';
import { EVE_ASSETS } from '@/templates/evening/assets';
import { AnimatePresence, motion } from 'framer-motion';

const templatesWithOwnOpenScreen = new Set(['evening', 'wedding_1', 'wedding_2']);

const preloadImage = (href: string) => {
  if (!href) return;
  const image = new Image();
  image.src = href;
};

export const InvitationPage = () => {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const preview = searchParams.get('preview') === 'true';
  const forcedTemplate = searchParams.get('template');
  const { data: site, isLoading, isFetched } = usePublicSite(slug, preview);
  const renderSite: Site | undefined =
    site && forcedTemplate
      ? {
          ...site,
          template: {
            ...site.template,
            slug: forcedTemplate,
          },
        }
      : site;

  const templateSlug = forcedTemplate || renderSite?.template?.slug || '';
  const hasOwnOpenScreen = templatesWithOwnOpenScreen.has(templateSlug);
  const envelopeAlreadyOpened = wasEnvelopeOpened(slug);

  const [envelopeDismissed, setEnvelopeDismissed] = useState(
    () => envelopeAlreadyOpened
  );

  useOgMeta(renderSite);

  useLayoutEffect(() => {
    if (hasOwnOpenScreen || envelopeAlreadyOpened) {
      setEnvelopeDismissed(true);
    }
  }, [hasOwnOpenScreen, envelopeAlreadyOpened]);

  useEffect(() => {
    if (!renderSite) return;
    const content = normalizeSiteContent(renderSite.content);
    const polaroidUrl = resolveMediaUrl(content.polaroid.imageUrl);
    preloadImage(polaroidUrl);

    if (templateSlug === 'evening') {
      preloadImage(EVE_ASSETS.curtain);
      preloadImage(EVE_ASSETS.couplePhoto);
      preloadImage(`${EVE_ASSETS.tornEdge}?v=2`);
    }
  }, [renderSite, templateSlug]);

  const envelopeUrl =
    resolveMediaUrl(renderSite?.content?.audio?.envelopeUrl) || '/audio/envelope.mp3';
  const melodyPlaybackUrl = renderSite
    ? getMelodyPlaybackUrl(normalizeSiteContent(renderSite.content).audio)
    : '';
  const { isPlaying, isMuted, handlePlay, handleToggle, handleMuteToggle, playOnce } = useAudio(
    melodyPlaybackUrl || undefined
  );

  useLayoutEffect(() => {
    if (!renderSite) return;
    const templateSlug = renderSite.template?.slug || 'editorial';
    if (
      templateSlug === 'evening' ||
      templateSlug === 'wedding_1' ||
      templateSlug === 'wedding_2'
    ) {
      return;
    }
    void import('@/styles/editorialFonts.css');
  }, [renderSite]);

  if (isLoading && !renderSite) {
    return <InvitationLoader />;
  }

  if (!renderSite && isFetched) {
    return (
      <div className="invitation-theme min-h-screen flex items-center justify-center bg-white px-6 text-center">
        <div>
          <h1 className="invite-title text-[clamp(2rem,7vw,3rem)] mb-4">Приглашение не найдено</h1>
          <p className="invite-body">Проверьте ссылку или обратитесь к организаторам.</p>
        </div>
      </div>
    );
  }

  if (!renderSite) {
    return <InvitationLoader />;
  }

  const showEnvelope = !hasOwnOpenScreen && !envelopeDismissed;
  const showContent = hasOwnOpenScreen || envelopeDismissed;

  const handleEnvelopeOpen = () => {
    setEnvelopeDismissed(true);
  };

  return (
    <LenisProvider enabled={showContent && !hasOwnOpenScreen}>
      {showEnvelope && (
        <EnvelopeOverlay
          siteSlug={slug}
          onOpen={handleEnvelopeOpen}
          onPlaySound={() => playOnce(envelopeUrl)}
        />
      )}
      <AnimatePresence>
        {showContent && (
          <motion.div
            key="invitation-content"
            initial={hasOwnOpenScreen ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              hasOwnOpenScreen
                ? { duration: 0 }
                : { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }
            }
          >
            <TemplateRenderer
              site={renderSite}
              isPlaying={isPlaying}
              isMuted={isMuted}
              canPlayMusic={Boolean(melodyPlaybackUrl)}
              onPlayMusic={handlePlay}
              onToggleMusic={handleToggle}
              onMuteToggle={handleMuteToggle}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </LenisProvider>
  );
};
