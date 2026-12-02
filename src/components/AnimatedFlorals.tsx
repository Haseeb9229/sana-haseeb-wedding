import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface AnimatedFloralsProps {
  variant?: 'hero' | 'opening' | 'section';
  className?: string;
}

function Bloom({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="4.2" fill="#8F7344" opacity="0.9" />
      <path
        d="M40 18 C46 28, 46 36, 40 40 C34 36, 34 28, 40 18Z"
        fill="#0F2B25"
        opacity="0.42"
        stroke="#0F2B25"
        strokeWidth="0.75"
      />
      <path
        d="M40 62 C34 52, 34 44, 40 40 C46 44, 46 52, 40 62Z"
        fill="#0F2B25"
        opacity="0.42"
        stroke="#0F2B25"
        strokeWidth="0.75"
      />
      <path
        d="M18 40 C28 34, 36 34, 40 40 C36 46, 28 46, 18 40Z"
        fill="#14352E"
        opacity="0.4"
        stroke="#0F2B25"
        strokeWidth="0.75"
      />
      <path
        d="M62 40 C52 46, 44 46, 40 40 C44 34, 52 34, 62 40Z"
        fill="#14352E"
        opacity="0.4"
        stroke="#0F2B25"
        strokeWidth="0.75"
      />
      <path
        d="M24 24 C34 30, 36 36, 40 40 C34 36, 30 34, 24 24Z"
        fill="#6E5733"
        opacity="0.45"
        stroke="#5A4628"
        strokeWidth="0.6"
      />
      <path
        d="M56 56 C46 50, 44 44, 40 40 C46 44, 50 46, 56 56Z"
        fill="#6E5733"
        opacity="0.45"
        stroke="#5A4628"
        strokeWidth="0.6"
      />
    </svg>
  );
}

function StemLeaf({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 8 C22 40, 26 78, 24 112"
        stroke="#0F2B25"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d="M24 36 C12 32, 8 44, 16 52 C20 46, 24 44, 24 36Z"
        fill="#14352E"
        opacity="0.48"
        stroke="#0F2B25"
        strokeWidth="0.65"
      />
      <path
        d="M24 68 C36 64, 40 76, 32 84 C28 78, 24 76, 24 68Z"
        fill="#14352E"
        opacity="0.45"
        stroke="#0F2B25"
        strokeWidth="0.65"
      />
      <circle cx="24" cy="14" r="2.2" fill="#8F7344" opacity="0.85" />
    </svg>
  );
}

/** Soft floating florals — muted when prefers-reduced-motion is on. */
export function AnimatedFlorals({
  variant = 'hero',
  className = '',
}: AnimatedFloralsProps) {
  const reduced = usePrefersReducedMotion();

  const items =
    variant === 'opening'
      ? [
          { id: 1, type: 'bloom' as const, className: 'left-4 top-10 h-14 w-14 sm:left-10 sm:top-14 sm:h-16 sm:w-16', delay: 0 },
          { id: 2, type: 'bloom' as const, className: 'right-4 bottom-12 h-12 w-12 sm:right-12 sm:bottom-16 sm:h-14 sm:w-14', delay: 0.4 },
          { id: 3, type: 'stem' as const, className: 'left-2 bottom-8 h-28 w-11 opacity-85 sm:left-8 sm:h-36', delay: 0.2 },
          { id: 4, type: 'stem' as const, className: 'right-2 top-16 h-24 w-10 scale-x-[-1] opacity-85 sm:right-8 sm:h-32', delay: 0.55 },
        ]
      : variant === 'section'
        ? [
            { id: 1, type: 'bloom' as const, className: 'left-2 top-4 h-10 w-10 opacity-75 sm:left-4', delay: 0 },
            { id: 2, type: 'bloom' as const, className: 'right-2 bottom-4 h-9 w-9 opacity-70 sm:right-4', delay: 0.35 },
          ]
        : [
            { id: 1, type: 'bloom' as const, className: 'left-[4%] top-[12%] h-14 w-14 sm:h-16 sm:w-16', delay: 0 },
            { id: 2, type: 'bloom' as const, className: 'right-[6%] top-[18%] h-12 w-12 sm:h-16 sm:w-16', delay: 0.5 },
            { id: 3, type: 'stem' as const, className: 'left-[2%] bottom-[8%] h-32 w-12 sm:h-40', delay: 0.2 },
            { id: 4, type: 'stem' as const, className: 'right-[3%] bottom-[12%] h-28 w-11 scale-x-[-1] sm:h-36', delay: 0.7 },
            { id: 5, type: 'bloom' as const, className: 'left-[12%] bottom-[18%] h-10 w-10 opacity-70', delay: 1 },
            { id: 6, type: 'bloom' as const, className: 'right-[14%] top-[42%] h-9 w-9 opacity-65', delay: 0.85 },
          ];

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {items.map((item) => (
        <motion.div
          key={item.id}
          className={`absolute ${item.className}`}
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={
            reduced
              ? { opacity: 0.7 }
              : {
                  opacity: [0.62, 0.92, 0.62],
                  y: [0, -8, 0],
                  rotate: item.type === 'stem' ? [0, 2.5, 0, -2.5, 0] : [0, 4, 0, -4, 0],
                  scale: [0.98, 1.03, 0.98],
                }
          }
          transition={
            reduced
              ? { duration: 0 }
              : {
                  duration: item.type === 'stem' ? 9 : 7,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          {item.type === 'bloom' ? <Bloom className="h-full w-full" /> : <StemLeaf className="h-full w-full" />}
        </motion.div>
      ))}
    </div>
  );
}
