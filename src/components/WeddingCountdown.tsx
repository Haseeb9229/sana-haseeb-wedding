import { motion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding';
import { useCountdown } from '@/hooks/useCountdown';
import { AnimatedFlorals } from './AnimatedFlorals';
import { OrnamentDivider } from './OrnamentDivider';
import { SectionFrame } from './SectionFrame';

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function WeddingCountdown() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(
    weddingConfig.event.dateISO,
  );

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  return (
    <div className="relative overflow-hidden bg-ivory py-14 sm:py-20">
      <AnimatedFlorals variant="section" />
      <SectionFrame id="countdown" tone="cream">
        <div className="text-center">
          <p className="label-caps text-muted-gold">Until We Celebrate</p>
          <OrnamentDivider className="my-6" />

          {isPast ? (
            <p className="font-display text-2xl text-emerald sm:text-3xl">
              The celebration has begun
            </p>
          ) : (
            <div
              className="mx-auto grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
              role="timer"
              aria-live="polite"
              aria-atomic="true"
              aria-label="Countdown to the wedding reception"
            >
              {units.map((unit, index) => (
                <motion.div
                  key={unit.label}
                  className="glass-time px-2 py-4 sm:py-5"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06, duration: 0.45 }}
                >
                  <div className="font-serif text-3xl tabular-nums text-emerald sm:text-4xl">
                    {unit.label === 'Days' ? unit.value : pad(unit.value)}
                  </div>
                  <div className="mt-2 label-caps text-[0.58rem] text-charcoal/55">
                    {unit.label}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </SectionFrame>
    </div>
  );
}
