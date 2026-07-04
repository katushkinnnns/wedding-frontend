import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { usePublicSite } from '@/hooks/useApi';
import { useOgMeta } from '@/hooks/useOgMeta';
import { useLenis } from '@/hooks/useLenis';
import { useAudio } from '@/hooks/useAudio';
import { resolveMediaUrl } from '@/lib/api';
import { EnvelopeOverlay, wasEnvelopeOpened } from '@/sections/EnvelopeOverlay';
import { TemplateRenderer } from '@/templates';
import { AnimatePresence, motion } from 'framer-motion';

export const InvitationPage = () => {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const preview = searchParams.get('preview') === 'true';
  const { data: site, isLoading, error } = usePublicSite(slug, preview);

  const [showContent, setShowContent] = useState(() => wasEnvelopeOpened(slug));
  const [envelopeVisible, setEnvelopeVisible] = useState(!wasEnvelopeOpened(slug));

  useLenis(showContent);
  useOgMeta(site);

  const envelopeUrl = resolveMediaUrl(site?.content?.audio?.envelopeUrl) || '/audio/envelope.mp3';
  const bgUrl = resolveMediaUrl(site?.content?.audio?.backgroundUrl);
  const { isPlaying, isMuted, handleToggle, handleMuteToggle, playOnce } = useAudio(bgUrl || undefined);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <p className="font-heading text-xl text-brown animate-pulse">Загрузка...</p>
      </div>
    );
  }

  if (error || !site) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-6 text-center">
        <div>
          <h1 className="font-heading text-3xl mb-4">Приглашение не найдено</h1>
          <p className="text-charcoal/60">Проверьте ссылку или обратитесь к организаторам.</p>
        </div>
      </div>
    );
  }

  const handleEnvelopeOpen = () => {
    setEnvelopeVisible(false);
    setTimeout(() => setShowContent(true), 300);
  };

  return (
    <>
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <TemplateRenderer
              site={site}
              isPlaying={isPlaying}
              isMuted={isMuted}
              onToggleMusic={handleToggle}
              onMuteToggle={handleMuteToggle}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
