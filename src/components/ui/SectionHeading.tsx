import { motion } from 'framer-motion';
import { fadeUpVariant, viewportOnce } from '../../animations/motionVariants';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      style={{
        textAlign: isCentered ? 'center' : 'left',
        maxWidth: isCentered ? '700px' : '680px',
        marginInline: isCentered ? 'auto' : undefined,
        marginBottom: 'clamp(2.25rem, 4vw, 3.25rem)',
      }}
    >
      <div
        className="tag-pill"
        style={{
          marginBottom: '1rem',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '999px',
            background: 'var(--accent-cyan)',
            boxShadow: '0 0 10px var(--accent-cyan)',
          }}
        />
        {eyebrow}
      </div>

      <h2
        style={{
          fontSize: 'clamp(2rem, 3.8vw, 3rem)',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: subtitle ? '0.85rem' : '0',
        }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          style={{
            fontSize: 'clamp(0.98rem, 1.4vw, 1.08rem)',
            color: 'var(--text-muted)',
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
