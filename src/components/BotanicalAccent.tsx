import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface BotanicalAccentProps {
  position?: 'left' | 'right';
  className?: string;
}

/** Soft swaying botanical accent for the hero. */
export function BotanicalAccent({
  position = 'left',
  className = '',
}: BotanicalAccentProps) {
  const reduced = usePrefersReducedMotion();
  const isLeft = position === 'left';

  return (
    <motion.svg
      className={`pointer-events-none absolute top-1/2 hidden h-44 w-12 -translate-y-1/2 opacity-50 sm:block ${
        isLeft ? 'left-2 md:left-6' : 'right-2 md:right-6 scale-x-[-1]'
      } ${className}`}
      viewBox="0 0 40 160"
      fill="none"
      aria-hidden="true"
      animate={
        reduced
          ? undefined
          : {
              rotate: isLeft ? [0, 2.2, 0, -1.8, 0] : [0, -2.2, 0, 1.8, 0],
              y: [0, -6, 0],
            }
      }
      transition={
        reduced
          ? undefined
          : {
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: isLeft ? 0 : 0.8,
            }
      }
    >
      <path
        d="M20 8 C18 40, 22 70, 20 152"
        stroke="#0F2B25"
        strokeWidth="1"
        opacity="0.7"
      />
      <path
        d="M20 42 C10 38, 6 48, 12 54 C16 50, 20 48, 20 42Z"
        fill="#14352E"
        opacity="0.45"
        stroke="#0F2B25"
        strokeWidth="0.65"
      />
      <path
        d="M20 78 C30 74, 34 84, 28 90 C24 86, 20 84, 20 78Z"
        fill="#14352E"
        opacity="0.42"
        stroke="#0F2B25"
        strokeWidth="0.65"
      />
      <path
        d="M20 112 C11 109, 8 118, 14 123 C17 119, 20 117, 20 112Z"
        fill="#14352E"
        opacity="0.4"
        stroke="#0F2B25"
        strokeWidth="0.65"
      />
      <circle cx="20" cy="20" r="1.4" fill="#8F7344" opacity="0.85" />
    </motion.svg>
  );
}
