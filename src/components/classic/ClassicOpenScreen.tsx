import { motion } from 'framer-motion';
import { ClassicOpenEnvelope } from '@/components/classic/ClassicOpenEnvelope';

type ClassicOpenScreenProps = {
  isOpen: boolean;
  initials: string;
  onOpen: () => void;
};

export const ClassicOpenScreen = ({ isOpen, initials, onOpen }: ClassicOpenScreenProps) => {
  if (isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[240] flex items-center justify-center overflow-hidden bg-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      aria-label="Экран открытия приглашения"
    >
      <div className="relative flex h-full w-full max-w-[min(100vw,calc(100vh*9/16))] items-center justify-center bg-white">
        <motion.div
          className="relative flex aspect-[9/16] h-full max-h-screen w-full items-center justify-center px-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <ClassicOpenEnvelope initials={initials} onOpen={onOpen} />
        </motion.div>
      </div>
    </motion.div>
  );
};
