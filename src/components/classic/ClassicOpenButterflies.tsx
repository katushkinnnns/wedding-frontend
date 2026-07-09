import { motion } from 'framer-motion';

type ButterflyWingProps = {
  side: 'left' | 'right';
  flapIntensity?: number;
};

const ButterflyWing = ({ side, flapIntensity = 15 }: ButterflyWingProps) => (
  <motion.div
    className="absolute inset-0"
    style={{
      clipPath:
        side === 'left'
          ? 'polygon(0 0, 54% 0, 54% 100%, 0 100%)'
          : 'polygon(46% 0, 100% 0, 100% 100%, 46% 100%)',
      transformOrigin: side === 'left' ? 'right center' : 'left center',
    }}
    animate={{
      rotateZ:
        side === 'left'
          ? [0, flapIntensity, flapIntensity * 0.55, flapIntensity * 1.05, 0]
          : [0, -flapIntensity, -flapIntensity * 0.55, -flapIntensity * 1.05, 0],
      scaleY: [1, 0.9, 1, 0.86, 1],
    }}
    transition={{
      duration: 0.24,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  >
    <img
      src="/classic-assets/butterfly.png"
      alt=""
      className="h-full w-full object-contain"
      style={{
        filter: 'drop-shadow(0 0 7px rgba(140,190,230,0.45))',
      }}
      draggable={false}
    />
  </motion.div>
);

type SparkleTrailProps = {
  direction: 'left' | 'right';
  count?: number;
};

const SparkleTrail = ({ direction, count = 18 }: SparkleTrailProps) => (
  <>
    {Array.from({ length: count }).map((_, index) => (
      <motion.span
        key={index}
        className="absolute h-[3px] w-[3px] rounded-full bg-[#c8dff5]"
        style={{
          left: direction === 'left' ? `${-10 - index * 2}%` : `${110 + index * 2}%`,
          top: `${36 + (index % 4) * 10}%`,
          boxShadow: '0 0 5px rgba(180,215,245,0.9)',
        }}
        animate={{
          opacity: [0, 0.9, 0],
          scale: [0.35, 1, 0.2],
          y: [0, -6, -12],
        }}
        transition={{
          duration: 1.8,
          delay: index * 0.08,
          repeat: Infinity,
          ease: 'easeOut',
        }}
        aria-hidden="true"
      />
    ))}
  </>
);

type ArcButterflyProps = {
  side: 'left' | 'right';
  sizeClass: string;
  delay?: number;
  flapIntensity?: number;
  trailDirection: 'left' | 'right';
  landingTopPercent?: number;
};

const ArcButterfly = ({
  side,
  sizeClass,
  delay = 0,
  flapIntensity = 16,
  trailDirection,
  landingTopPercent = 22,
}: ArcButterflyProps) => {
  const startX = side === 'left' ? '-170%' : '170%';
  const midX = side === 'left' ? '-70%' : '70%';
  const rotStart = side === 'left' ? 18 : -18;
  const rotMid = side === 'left' ? 6 : -6;

  return (
    <motion.div
      className={`pointer-events-none absolute z-[25] opacity-80 -translate-x-1/2 -translate-y-1/2 ${sizeClass}`}
      style={{
        left: '50%',
        top: `${landingTopPercent}%`,
      }}
      aria-hidden="true"
      animate={{
        x: [startX, midX, '0%', '0%', side === 'left' ? '-1%' : '1%', '0%'],
        y: ['-32%', '-14%', '0%', '0%', '3%', '0%'],
        rotate: [rotStart, rotMid, 0, 0, side === 'left' ? -2 : 2, 0],
        scale: [0.78, 0.9, 1, 1, 0.98, 1],
      }}
      transition={{
        duration: 11.5,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <div className="relative h-full w-full">
        <SparkleTrail direction={trailDirection} />
        <ButterflyWing side="left" flapIntensity={flapIntensity} />
        <ButterflyWing side="right" flapIntensity={flapIntensity} />
        <div className="absolute -bottom-4 left-1/2 h-4 w-7 -translate-x-1/2 rounded-full bg-[#a8c8e8]/25 blur-[6px]" />
      </div>
    </motion.div>
  );
};

export const ClassicOpenButterflies = () => (
  <>
    <ArcButterfly
      side="left"
      sizeClass="h-[clamp(92px,22vw,120px)] w-[clamp(92px,22vw,120px)]"
      flapIntensity={18}
      trailDirection="left"
      delay={0}
      landingTopPercent={22}
    />
    <ArcButterfly
      side="right"
      sizeClass="h-[clamp(68px,16vw,92px)] w-[clamp(68px,16vw,92px)]"
      flapIntensity={12}
      trailDirection="right"
      delay={1.6}
      landingTopPercent={24}
    />
  </>
);
