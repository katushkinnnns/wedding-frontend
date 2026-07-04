import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

const ENVELOPE_KEY = 'curwedding_envelope_opened';

type EnvelopeOverlayProps = {
  siteSlug: string;
  onOpen: () => void;
  onPlaySound?: () => void;
};

export const EnvelopeOverlay = ({ siteSlug, onOpen, onPlaySound }: EnvelopeOverlayProps) => {
  const storageKey = `${ENVELOPE_KEY}_${siteSlug}`;
  const isOpened = localStorage.getItem(storageKey) === 'true';

  if (isOpened) return null;

  const handleOpen = () => {
    onPlaySound?.();
    localStorage.setItem(storageKey, 'true');
    onOpen();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-cream"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-center px-6">
          <motion.div
            className="mx-auto mb-10 w-48 h-32 relative"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-sand/40 rounded-sm border border-brown/20" />
            <div className="absolute top-0 left-0 right-0 h-16 bg-sand/60 origin-top border-b border-brown/15"
              style={{ clipPath: 'polygon(0 0, 50% 70%, 100% 0)' }}
            />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="font-heading text-lg text-brown">Приглашение</span>
            </div>
          </motion.div>
          <p className="font-heading text-2xl mb-8 text-charcoal">Вам письмо</p>
          <Button
            size="lg"
            onClick={handleOpen}
            aria-label="Открыть приглашение"
          >
            Открыть приглашение
          </Button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export const wasEnvelopeOpened = (siteSlug: string) =>
  localStorage.getItem(`${ENVELOPE_KEY}_${siteSlug}`) === 'true';
