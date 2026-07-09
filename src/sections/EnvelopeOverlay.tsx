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
        className="invitation-theme fixed inset-0 z-[100] flex items-center justify-center bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.7 }}
      >
        <motion.div
          className="text-center px-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <motion.div
            className="mx-auto mb-10 w-48 h-32 relative"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            whileHover={{ scale: 1.03 }}
          >
            <div className="absolute inset-0 bg-charcoal/5 rounded-sm border border-charcoal/15" />
            <div
              className="absolute top-0 left-0 right-0 h-16 bg-charcoal/10 origin-top border-b border-charcoal/10"
              style={{ clipPath: 'polygon(0 0, 50% 70%, 100% 0)' }}
            />
          </motion.div>
          <motion.p
            className="invite-title text-[clamp(2rem,8vw,3rem)] mb-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            Вам письмо
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button
              size="lg"
              onClick={handleOpen}
              aria-label="Открыть приглашение"
              className="invite-ui uppercase tracking-[0.15em] text-xs"
            >
              Открыть приглашение
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export const wasEnvelopeOpened = (siteSlug: string) =>
  localStorage.getItem(`${ENVELOPE_KEY}_${siteSlug}`) === 'true';
