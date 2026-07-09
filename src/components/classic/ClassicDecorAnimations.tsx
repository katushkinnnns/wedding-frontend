import { motion } from 'framer-motion';

const FloatingFlower = ({ className, delay = 0 }: { className: string; delay?: number }) => (
  <motion.div
    className={className}
    aria-hidden
    animate={{ y: [0, -12, 0], rotate: [0, 4, 0], opacity: [0.45, 0.75, 0.45] }}
    transition={{
      duration: 6.5,
      delay,
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'easeInOut',
    }}
  >
    ❀
  </motion.div>
);

const FloatingButterfly = ({ className, delay = 0 }: { className: string; delay?: number }) => (
  <motion.div
    className={className}
    aria-hidden
    animate={{ x: [0, 7, 0], y: [0, -8, 0], rotate: [0, -6, 0], opacity: [0.3, 0.7, 0.3] }}
    transition={{
      duration: 8.2,
      delay,
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'easeInOut',
    }}
  >
    🦋
  </motion.div>
);

export const ClassicDecorAnimations = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden text-[#8bb5df]">
    <FloatingFlower className="absolute left-[7%] top-20 text-4xl md:text-5xl" />
    <FloatingFlower className="absolute right-[10%] top-[22%] text-3xl md:text-4xl" delay={0.4} />
    <FloatingFlower className="absolute left-[14%] bottom-[18%] text-2xl md:text-3xl" delay={0.8} />
    <FloatingButterfly className="absolute right-[8%] bottom-[24%] text-3xl md:text-4xl" delay={0.3} />
    <FloatingButterfly className="absolute left-[48%] top-[10%] hidden text-3xl md:block" delay={0.7} />
  </div>
);
