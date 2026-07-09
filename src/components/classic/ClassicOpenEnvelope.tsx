import type { KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { ClassicOpenButterflies } from '@/components/classic/ClassicOpenButterflies';

type ClassicOpenEnvelopeProps = {
  initials: string;
  onOpen: () => void;
};

export const ClassicOpenEnvelope = ({ initials, onOpen }: ClassicOpenEnvelopeProps) => {
  const primaryInitial = initials.slice(0, 1);
  const secondaryInitial = initials.slice(1, 2);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <div
      className="relative w-[min(82vw,300px)]"
      style={{ perspective: '900px' }}
    >
      <div className="pointer-events-none absolute inset-0 z-[18]">
        <ClassicOpenButterflies />
      </div>
      <div
        className="absolute -bottom-3 left-1/2 h-6 w-[92%] -translate-x-1/2 rounded-[50%] bg-[#b8c4d4]/25 blur-md"
        aria-hidden="true"
      />

      <div className="relative aspect-[4/3] w-full" style={{ transformStyle: 'preserve-3d' }}>
        <div
          className="absolute inset-0 overflow-hidden rounded-[2px] border border-[#ddd5c8]/70 shadow-[0_20px_48px_rgba(30,45,70,0.1),0_4px_12px_rgba(30,45,70,0.06)]"
          style={{
            background:
              'linear-gradient(155deg, #faf6ef 0%, #f0e9de 42%, #e8dfd2 100%)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(180,160,130,0.04) 3px, rgba(180,160,130,0.04) 4px)',
            }}
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute top-0 left-0 h-[52%] w-1/2 origin-top-right skew-y-[8deg] bg-[#e3d9cc]/80"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-0 right-0 h-[52%] w-1/2 origin-top-left -skew-y-[8deg] bg-[#ddd2c4]/80"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-[38%] w-[72%] -translate-x-1/2 bg-[#d9cfc1]/60"
            style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
            aria-hidden="true"
          />
        </div>

        <div
          className="pointer-events-none absolute left-0 bottom-0 z-20 h-[54%] w-full origin-top"
          style={{ transform: 'rotateX(-14deg)' }}
          aria-hidden="true"
        >
          <div
            className="h-full w-full border-b border-[#d5cbbd]/80 shadow-[0_10px_18px_rgba(40,55,75,0.12)]"
            style={{
              clipPath: 'polygon(0 100%, 50% 0, 100% 100%)',
              background: 'linear-gradient(180deg, #f5efe6 0%, #ebe3d6 100%)',
            }}
          />
        </div>

        <div
          className="pointer-events-none absolute left-0 top-[46%] z-[15] h-[8%] w-full bg-gradient-to-b from-[rgba(30,45,70,0.08)] to-transparent"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute left-1/2 top-[10%] z-20 w-[92%] -translate-x-1/2 text-center">
          <p className="font-invite-script text-[clamp(1.65rem,5.2vw,2.1rem)] leading-[1.05] text-[#234055] drop-shadow-[0_1px_0_rgba(255,255,255,0.55)]">
            ПРИГЛАШЕНИЕ
          </p>
          <p className="mt-1 font-invite-script text-[clamp(1.35rem,4.2vw,1.85rem)] leading-[1.05] text-[#234055] drop-shadow-[0_1px_0_rgba(255,255,255,0.55)]">
            НА СВАДЬБУ
          </p>
        </div>

        <button
          type="button"
          onClick={onOpen}
          onKeyDown={handleKeyDown}
          aria-label="Открыть приглашение"
          tabIndex={0}
          className="absolute left-1/2 top-[22%] z-30 h-[clamp(78px,20vw,96px)] w-[clamp(78px,20vw,96px)] -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9cb6d2]/80"
        >
          <motion.div
            className="relative h-full w-full"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/classic-assets/open-stamp.png"
              alt=""
              className="h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(77,110,146,0.35)]"
              draggable={false}
            />
            <span
              className="pointer-events-none absolute inset-0 flex items-center justify-center font-invite-script text-[clamp(1.1rem,4vw,1.35rem)] leading-none text-[#5a7a9a]/90"
              aria-hidden="true"
            >
              {primaryInitial}
              <span className="mx-0.5 text-[0.7em] opacity-70">&</span>
              {secondaryInitial}
            </span>
          </motion.div>
        </button>
      </div>
    </div>
  );
};
