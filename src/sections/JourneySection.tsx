import { motion } from 'framer-motion';
import { Briefcase, Code2, GraduationCap, LineChart, Sparkles } from 'lucide-react';
import { JOURNEY_MILESTONES, type JourneyMilestone } from '../data/journey';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { fadeUpVariant, staggerContainer, viewportOnce } from '../animations/motionVariants';

const CATEGORY_ICONS: Record<JourneyMilestone['category'], typeof GraduationCap> = {
  Education: GraduationCap,
  Skills: LineChart,
  Experience: Sparkles,
  Leadership: Briefcase,
  Projects: Code2,
};

const ACCENT_COLORS = {
  cyan: '#007EA7',
  teal: '#008B82',
  purple: '#5B42F3',
} as const;

export function JourneySection() {
  return (
    <section id="journey" className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="04 // TIMELINE"
          title="My Journey So Far."
          subtitle="Academic milestones, hands-on analytics learning, leadership coordination, and applied projects."
        />

        <div style={{ position: 'relative', maxWidth: '880px', marginInline: 'auto' }}>
          {/* Vertical glowing spine */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '12px',
              bottom: '12px',
              left: '21px',
              width: '2px',
              background:
                'linear-gradient(180deg, var(--accent-cyan), var(--accent-teal) 55%, var(--accent-purple))',
              opacity: 0.55,
            }}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            style={{ display: 'grid', gap: '1.35rem' }}
          >
            {JOURNEY_MILESTONES.map((milestone) => {
              const Icon = CATEGORY_ICONS[milestone.category];
              const color = ACCENT_COLORS[milestone.accent];

              return (
                <motion.div
                  key={milestone.id}
                  variants={fadeUpVariant}
                  className="journey-item"
                  style={{
                    position: 'relative',
                    paddingLeft: '3.6rem',
                  }}
                >
                  {/* Node marker */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '4px',
                      top: '1.25rem',
                      width: '36px',
                      height: '36px',
                      borderRadius: '11px',
                      background: '#EAF6FF',
                      border: `1.5px solid ${color}`,
                      boxShadow: `0 6px 18px ${color}35`,
                      display: 'grid',
                      placeItems: 'center',
                      color,
                      zIndex: 2,
                    }}
                  >
                    <Icon size={17} />
                  </div>

                  <GlassCard accent={milestone.accent}>
                    <div style={{ padding: '1.35rem 1.5rem' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.65rem',
                          marginBottom: '0.55rem',
                        }}
                      >
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.09em',
                            color,
                          }}
                        >
                          {milestone.category}
                        </span>

                        <span className="tag-pill-icy" style={{ fontSize: '0.72rem' }}>
                          {milestone.period}
                        </span>
                      </div>

                      <h3
                        className="font-display"
                        style={{
                          fontSize: '1.18rem',
                          fontWeight: 700,
                          color: 'var(--icy-text-primary)',
                          marginBottom: '0.25rem',
                        }}
                      >
                        {milestone.title}
                      </h3>

                      <div
                        style={{
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          color: 'var(--icy-accent-teal)',
                          marginBottom: '0.6rem',
                        }}
                      >
                        {milestone.organization}
                      </div>

                      <p style={{ fontSize: '0.93rem', color: 'var(--icy-text-secondary)', lineHeight: 1.68 }}>
                        {milestone.description}
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) {
          .journey-item {
            padding-left: 3.05rem !important;
          }
        }
      `}</style>
    </section>
  );
}
