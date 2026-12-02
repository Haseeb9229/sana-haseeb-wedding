import { AnimatePresence, motion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { AnimatedFlorals } from './AnimatedFlorals';
import { OrnamentDivider } from './OrnamentDivider';

interface OpeningEnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function OpeningEnvelope({ isOpen, onOpen }: OpeningEnvelopeProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-ivory px-5"
          initial={{ opacity: 1 }}
          exit={
            reduced
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                }
          }
          role="dialog"
          aria-modal="true"
          aria-labelledby="invitation-open-title"
        >
          <div className="pointer-events-none absolute inset-4 border border-emerald/25 sm:inset-8" />
          <div className="pointer-events-none absolute inset-5 border border-gold/25 sm:inset-9" />
          <AnimatedFlorals variant="opening" />

          <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
            <motion.p
              className="label-caps text-muted-gold"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Sana & Haseeb
            </motion.p>

            <motion.h2
              id="invitation-open-title"
              className="mt-5 font-display text-3xl font-normal tracking-wide text-emerald sm:text-4xl"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
            >
              A Celebration of Love
            </motion.h2>

            <OrnamentDivider className="my-7" />

            <motion.div
              className="relative mb-10 h-40 w-64 sm:h-44 sm:w-72"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32 }}
              aria-hidden="true"
            >
              {/* Envelope body */}
              <div className="absolute inset-x-0 bottom-0 top-7 border border-emerald/20 bg-white shadow-[0_16px_40px_rgba(52,51,47,0.08)]">
                <div className="absolute inset-3 border border-beige" />
              </div>

              {/* Flap */}
              <div
                className="absolute left-0 right-0 top-0"
                style={{
                  height: '48%',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: '#EEE9DE',
                  borderBottom: '1px solid rgba(23,61,53,0.12)',
                }}
              />

              {/* Monogram seal */}
              <div className="absolute left-1/2 top-[46%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-ivory shadow-[0_6px_18px_rgba(52,51,47,0.08)]">
                <span className="font-serif text-sm tracking-[0.18em] text-emerald">
                  {weddingConfig.monogram}
                </span>
              </div>
            </motion.div>

            <motion.button
              type="button"
              onClick={onOpen}
              className="btn-primary min-w-[12rem]"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.55 }}
              whileHover={reduced ? undefined : { y: -1 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
            >
              Open Invitation
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
