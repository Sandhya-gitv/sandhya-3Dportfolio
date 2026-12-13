import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2.5px',
        transformOrigin: '0% 50%',
        scaleX,
        background:
          'linear-gradient(90deg, var(--accent-cyan), var(--accent-teal), var(--accent-purple))',
        zIndex: 100,
        pointerEvents: 'none',
      }}
    />
  );
}
