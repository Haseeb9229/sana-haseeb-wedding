import type { ReactNode } from 'react';

interface SectionFrameProps {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: 'white' | 'cream';
}

export function SectionFrame({
  children,
  className = '',
  id,
  tone = 'white',
}: SectionFrameProps) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-2xl px-5 sm:px-6 ${className}`}
    >
      <div
        className={`relative px-6 py-10 sm:px-12 sm:py-14 ${
          tone === 'white' ? 'invite-card' : 'bg-cream hairline'
        }`}
      >
        <div className="pointer-events-none absolute inset-3 border border-emerald/10" aria-hidden="true" />
        <div className="relative z-10">{children}</div>
      </div>
    </section>
  );
}
