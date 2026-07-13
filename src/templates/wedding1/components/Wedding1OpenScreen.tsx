import { useEffect, useRef, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import type { SiteContent } from '@/lib/schemas';
import { Wedding1Bird } from '@/templates/wedding1/components/Wedding1Bird';
import { W1_ASSETS } from '@/templates/wedding1/assets';

type Wedding1OpenScreenProps = {
  content: SiteContent;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onOpen: () => void;
};

const preloadOpenScreenAssets = () => {
  [W1_ASSETS.lettersBg, W1_ASSETS.waxStamp].forEach((src) => {
    const image = new Image();
    image.src = src;
  });
};

export const Wedding1OpenScreen = ({
  content,
  canPlayMusic,
  onPlayMusic,
  onOpen,
}: Wedding1OpenScreenProps) => {
  const prompt = content.classicLayout.openScreenPrompt || 'нажмите, чтобы открыть';
  const sceneRef = useRef<HTMLDivElement>(null);
  const landingRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    preloadOpenScreenAssets();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleOpen = () => {
    if (canPlayMusic) {
      onPlayMusic?.();
    }
    onOpen();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[240] flex items-stretch justify-center"
      style={{
        backgroundImage: `url(${W1_ASSETS.lettersBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
      aria-label="Экран открытия приглашения"
    >
      <div className="relative mx-auto flex h-full w-full max-w-[600px] flex-col overflow-hidden">
        <div
          ref={sceneRef}
          className="relative isolate flex min-h-0 flex-1 items-center justify-center overflow-hidden px-5"
        >
          <Wedding1Bird landingTargetRef={landingRef} containerRef={sceneRef} />

          <div className="relative z-10 flex w-[min(100%,260px)] flex-col items-center text-center">
            <div className="font-w1-heading min-h-[86px] text-[36px] uppercase leading-[43px] text-black">
              <p ref={landingRef} className="relative mb-0">
                ПРИГЛАШЕНИЕ
              </p>
              <p>НА СВАДЬБУ</p>
            </div>

            <button
              type="button"
              onClick={handleOpen}
              onKeyDown={handleKeyDown}
              className="group mt-10 flex flex-col items-center border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-w1-accent/50"
              aria-label="Открыть приглашение"
              tabIndex={0}
            >
              <img
                src={W1_ASSETS.waxStamp}
                alt=""
                className="w1-stamp size-[118px] object-contain transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
                loading="eager"
              />
              <span className="mt-2 max-w-[120px] font-w1-body text-[15px] leading-[1.35] text-black/75">
                {prompt}
              </span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
