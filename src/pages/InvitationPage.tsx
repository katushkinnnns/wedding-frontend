import { useEffect, useState } from 'react';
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
import { AnimatePresence, motion } from 'framer-motion';

export const InvitationPage = () => {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const preview = searchParams.get('preview') === 'true';
  const forcedTemplate = searchParams.get('template');
  const { data: site, isLoading, error } = usePublicSite(slug, preview);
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

  const [showContent, setShowContent] = useState(() => wasEnvelopeOpened(slug));
  const [envelopeVisible, setEnvelopeVisible] = useState(!wasEnvelopeOpened(slug));

  useOgMeta(renderSite);

  useEffect(() => {
    if (!renderSite) return;
    const polaroidUrl = resolveMediaUrl(normalizeSiteContent(renderSite.content).polaroid.imageUrl);
    if (!polaroidUrl) return;

    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = polaroidUrl;
    document.head.appendChild(link);

    return () => {
      if (link.parentNode) {
        document.head.removeChild(link);
      }
    };
  }, [renderSite]);

  const envelopeUrl =
    resolveMediaUrl(renderSite?.content?.audio?.envelopeUrl) || '/audio/envelope.mp3';
  const melodyPlaybackUrl = renderSite
    ? getMelodyPlaybackUrl(normalizeSiteContent(renderSite.content).audio)
    : '';
  const { isPlaying, isMuted, handlePlay, handleToggle, handleMuteToggle, playOnce } = useAudio(
    melodyPlaybackUrl || undefined
  );

  if (isLoading) {
    return <InvitationLoader />;
  }

  if (error || !renderSite) {
    return (
      <div className="invitation-theme min-h-screen flex items-center justify-center bg-white px-6 text-center">
        <div>
          <h1 className="invite-title text-[clamp(2rem,7vw,3rem)] mb-4">Приглашение не найдено</h1>
          <p className="invite-body">Проверьте ссылку или обратитесь к организаторам.</p>
        </div>
      </div>
    );
  }

  const handleEnvelopeOpen = () => {
    setEnvelopeVisible(false);
    setTimeout(() => setShowContent(true), 300);
  };

  return (
    <LenisProvider enabled={showContent}>
      {envelopeVisible && (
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
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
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
