import { motion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { AnimatedFlorals } from './AnimatedFlorals';
import { BotanicalAccent } from './BotanicalAccent';
import { OrnamentDivider } from './OrnamentDivider';

const fadeUp = (delay: number, reduced: boolean) =>
  reduced
    ? { initial: false as const, animate: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

export function HeroSection() {
  const reduced = usePrefersReducedMotion();
  const { bride, groom, event } = weddingConfig;

  return (
    <header className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ivory px-5 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,#FFFFFF_0%,#F7F4EC_55%,#EEE9DE_100%)]" />
      <AnimatedFlorals variant="hero" />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <BotanicalAccent position="left" />
        <BotanicalAccent position="right" />

        <div className="relative px-2 py-6 sm:px-8 sm:py-10">
          <motion.p
            className="label-caps text-muted-gold"
            {...fadeUp(0.05, reduced)}
          >
            Together with their families
          </motion.p>

          <OrnamentDivider className="my-8 sm:my-10" />

          <motion.h1
            className="mx-auto max-w-3xl text-balance font-serif text-[clamp(1.35rem,4.6vw,2.85rem)] font-medium leading-[1.25] tracking-[0.04em] text-emerald"
            {...fadeUp(0.18, reduced)}
          >
            {bride.fullName.toUpperCase()}
          </motion.h1>

          <motion.p
            className="my-4 font-script text-4xl text-gold sm:my-5 sm:text-5xl"
            {...fadeUp(0.3, reduced)}
            aria-hidden="true"
          >
            &
          </motion.p>

          <motion.h1
            className="mx-auto max-w-3xl text-balance font-serif text-[clamp(1.35rem,4.6vw,2.85rem)] font-medium leading-[1.25] tracking-[0.035em] text-emerald"
            {...fadeUp(0.4, reduced)}
          >
            {groom.fullName.toUpperCase()}
          </motion.h1>

          <OrnamentDivider className="my-8 sm:my-10" />

          <motion.p
            className="mx-auto max-w-md font-display text-lg italic leading-relaxed text-charcoal/80 sm:text-xl"
            {...fadeUp(0.55, reduced)}
          >
            Request the pleasure of your company at their wedding reception.
          </motion.p>

          <motion.p
            className="mt-10 label-caps text-emerald"
            {...fadeUp(0.68, reduced)}
          >
            {event.dateDisplay.toUpperCase()}
            <span className="mx-3 text-gold/70">·</span>
            {event.dayDisplay.toUpperCase()}
          </motion.p>
        </div>
      </div>
    </header>
  );
}
