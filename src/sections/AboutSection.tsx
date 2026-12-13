import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Compass, GraduationCap, Sparkles } from 'lucide-react';
import { INFO_CARDS, PROFILE } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { fadeUpVariant, staggerContainer, viewportOnce } from '../animations/motionVariants';

const WorkspaceSceneCanvas = lazy(() =>
  import('../components/three/WorkspaceSceneCanvas').then((m) => ({
    default: m.WorkspaceSceneCanvas,
  }))
);

const CARD_ICONS = {
  education: GraduationCap,
  goal: Compass,
  leadership: Briefcase,
  mindset: Sparkles,
} as const;

const CARD_ACCENTS = {
  education: 'cyan',
  goal: 'teal',
  leadership: 'purple',
  mindset: 'cyan',
} as const;

const ICON_COLORS = {
  cyan: '#007EA7',
  teal: '#008B82',
  purple: '#5B42F3',
} as const;

export function AboutSection() {
  return (
    <section id="about" className="section-padding ambient-grid">
      <div className="container">
        <SectionHeading
          eyebrow="01 // ABOUT ME"
          title="Beyond The Data."
          subtitle={PROFILE.college}
        />

        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'center',
          }}
        >
          {/* Left Icy-Blue Narrative Panel + Info Cards */}
          <div style={{ minWidth: 0, display: 'grid', gap: '1.25rem' }}>
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <GlassCard accent="cyan">
                <div style={{ padding: 'clamp(1.25rem, 2.6vw, 1.75rem)', display: 'grid', gap: '0.95rem' }}>
                  {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      style={{
                        color: idx === 0 ? 'var(--icy-text-primary)' : 'var(--icy-text-secondary)',
                        fontWeight: idx === 0 ? 500 : 400,
                        fontSize: idx === 0 ? '1.02rem' : '0.95rem',
                        lineHeight: 1.72,
                      }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 205px), 1fr))',
                gap: '0.95rem',
              }}
            >
              {INFO_CARDS.map((card) => {
                const Icon = CARD_ICONS[card.id];
                const accent = CARD_ACCENTS[card.id];
                const iconColor = ICON_COLORS[accent];

                return (
                  <motion.div key={card.id} variants={fadeUpVariant}>
                    <GlassCard accent={accent} className="about-info-card">
                      <div style={{ padding: '1.15rem' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '0.6rem',
                          }}
                        >
                          <span
                            className="font-mono"
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.09em',
                              color: iconColor,
                            }}
                          >
                            {card.label}
                          </span>
                          <Icon size={17} style={{ color: iconColor }} />
                        </div>
                        <div
                          className="font-display"
                          style={{
                            fontSize: '1.05rem',
                            fontWeight: 700,
                            color: 'var(--icy-text-primary)',
                            marginBottom: '0.2rem',
                          }}
                        >
                          {card.value}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--icy-text-muted)' }}>
                          {card.detail}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Right 3D Digital Workspace */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            style={{ position: 'relative', minWidth: 0 }}
          >
            <Suspense
              fallback={
                <div
                  className="glass-panel"
                  style={{ height: 'clamp(330px, 40vw, 440px)', borderRadius: '24px' }}
                />
              }
            >
              <WorkspaceSceneCanvas />
            </Suspense>

            <div
              className="icy-panel animate-float-slow"
              style={{
                position: 'absolute',
                bottom: '-14px',
                left: '20px',
                padding: '0.58rem 0.95rem',
                borderRadius: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                pointerEvents: 'none',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '999px',
                  background: '#00A896',
                  boxShadow: '0 0 8px rgba(0, 168, 150, 0.7)',
                }}
              />
              <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--icy-text-primary)' }}>
                3D Analytical Workstation · Interactive
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) {
          .about-grid {
            grid-template-columns: minmax(0, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
