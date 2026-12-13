import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'cyan' | 'teal' | 'purple';
}

const ACCENT_TOP_BORDER: Record<'cyan' | 'teal' | 'purple', string> = {
  cyan: '#00B4D8',
  teal: '#00A896',
  purple: '#7B61FF',
};

export function GlassCard({ children, className = '', accent = 'cyan' }: GlassCardProps) {
  return (
    <div
      className={`glass-card ${className}`}
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '0 0 auto 0',
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${ACCENT_TOP_BORDER[accent]}, transparent)`,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      {children}
    </div>
  );
}
