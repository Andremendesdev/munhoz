interface BadgeProps {
  children: React.ReactNode;
  pulse?: boolean;
  className?: string;
}

export function Badge({ children, pulse = false, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase ${className}`}
      style={{
        background: 'rgba(201,168,76,0.08)',
        border: '1px solid rgba(201,168,76,0.2)',
        color: 'var(--color-gold)',
        letterSpacing: '0.12em',
      }}
    >
      {pulse && (
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse-dot shrink-0"
          style={{ background: 'var(--color-gold)', boxShadow: '0 0 6px var(--color-gold)' }}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
