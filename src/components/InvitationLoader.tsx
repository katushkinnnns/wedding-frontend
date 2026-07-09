import { motion } from 'framer-motion';

export const InvitationLoader = () => (
  <div className="invitation-theme fixed inset-0 z-[200] flex flex-col bg-white">
    <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden bg-charcoal/10">
      <motion.div
        className="h-full origin-left bg-charcoal"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: [0, 0.72, 0.94, 1] }}
        transition={{
          duration: 2.4,
          ease: [0.22, 0.61, 0.36, 1],
          times: [0, 0.55, 0.82, 1],
        }}
      />
    </div>

    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6">
      <motion.p
        className="invite-label tracking-[0.24em]"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      >
        Загрузка приглашения
      </motion.p>
    </div>
  </div>
);
