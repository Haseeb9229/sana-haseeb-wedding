interface OrnamentDividerProps {
  className?: string;
  tone?: 'gold' | 'emerald';
}

export function OrnamentDivider({
  className = '',
  tone = 'gold',
}: OrnamentDividerProps) {
  const color = tone === 'gold' ? '#C5A875' : '#173D35';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-10 sm:w-16 opacity-70"
        style={{
          background: `linear-gradient(90deg, transparent, ${color})`,
        }}
      />
      <span
        className="h-1 w-1 rotate-45"
        style={{ backgroundColor: color, opacity: 0.85 }}
      />
      <span
        className="h-px w-10 sm:w-16 opacity-70"
        style={{
          background: `linear-gradient(90deg, ${color}, transparent)`,
        }}
      />
    </div>
  );
}
