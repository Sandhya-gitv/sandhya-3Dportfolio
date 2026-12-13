import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export function LoadingScreen() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 700);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--bg-deep-navy)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.25rem',
            zIndex: 200,
          }}
        >
          <div style={{ position: 'relative', width: '76px', height: '76px', display: 'grid', placeItems: 'center' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '999px',
                border: '1.5px solid rgba(0, 217, 255, 0.16)',
                borderTopColor: 'var(--accent-cyan)',
                borderRightColor: 'var(--accent-purple)',
              }}
            />
            <span
              className="font-display"
              style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}
            >
              SS<span style={{ color: 'var(--accent-cyan)' }}>.</span>
            </span>
          </div>

          <div
            className="font-mono"
            style={{
              fontSize: '0.74rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
            }}
          >
            Initializing Data Universe
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
