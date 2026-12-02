interface FloralCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  tone?: 'gold' | 'emerald';
}

const rotations: Record<FloralCornerProps['position'], string> = {
  'top-left': 'rotate-0',
  'top-right': 'rotate-90',
  'bottom-right': 'rotate-180',
  'bottom-left': '-rotate-90',
};

const positions: Record<FloralCornerProps['position'], string> = {
  'top-left': 'top-2 left-2',
  'top-right': 'top-2 right-2',
  'bottom-right': 'bottom-2 right-2',
  'bottom-left': 'bottom-2 left-2',
};

/** Minimal corner mark — quiet luxury, not heavy ornament. */
export function FloralCorner({
  position,
  className = '',
  tone = 'emerald',
}: FloralCornerProps) {
  const stroke = tone === 'gold' ? '#C5A875' : '#173D35';

  return (
    <svg
      className={`pointer-events-none absolute h-8 w-8 opacity-50 sm:h-10 sm:w-10 ${positions[position]} ${rotations[position]} ${className}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 4 H18" stroke={stroke} strokeWidth="0.9" />
      <path d="M4 4 V18" stroke={stroke} strokeWidth="0.9" />
      <circle cx="4" cy="4" r="1.1" fill={stroke} opacity="0.7" />
    </svg>
  );
}
