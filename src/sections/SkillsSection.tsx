import { motion } from 'framer-motion';
import {
  BarChart3,
  Binary,
  Braces,
  Code2,
  Database,
  FileSpreadsheet,
  Filter,
  Globe,
  Layers,
  LineChart,
  Search,
  Sigma,
  Terminal,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillAccent, type SkillItem } from '../data/skills';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useTilt } from '../hooks/useTilt';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { fadeUpVariant, staggerContainer, viewportOnce } from '../animations/motionVariants';

const SKILL_ICONS: Record<SkillItem['iconKey'], typeof Database> = {
  sql: Database,
  excel: FileSpreadsheet,
  powerbi: BarChart3,
  statistics: Sigma,
  python: Terminal,
  c: Binary,
  javascript: Braces,
  html: Globe,
  css: Layers,
  react: Code2,
  cleaning: Filter,
  visualization: LineChart,
  eda: Search,
};

const ACCENT_HEX: Record<SkillAccent, string> = {
  cyan: '#007EA7',
  teal: '#008B82',
  purple: '#5B42F3',
};

function SkillCard({ skill }: { skill: SkillItem }) {
  const isTouch = useMediaQuery('(pointer: coarse)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { tiltStyle, handleMouseMove, handleMouseLeave } = useTilt(8, isTouch || reducedMotion);
  const Icon = SKILL_ICONS[skill.iconKey];
  const accentColor = ACCENT_HEX[skill.accent];

  return (
    <motion.div variants={fadeUpVariant} style={{ height: '100%' }}>
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card"
        style={{
          ...tiltStyle,
          height: '100%',
          padding: '1.3rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-24px',
            right: '-24px',
            width: '88px',
            height: '88px',
            borderRadius: '999px',
            background: `radial-gradient(circle, ${accentColor}1E, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />

        <div
          className="animate-float-slow"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '13px',
            display: 'grid',
            placeItems: 'center',
            background: `${accentColor}16`,
            border: `1px solid ${accentColor}38`,
            color: accentColor,
          }}
        >
          <Icon size={21} />
        </div>

        <div>
          <h4
            className="font-display"
            style={{
              fontSize: '1.08rem',
              fontWeight: 700,
              color: 'var(--icy-text-primary)',
              marginBottom: '0.3rem',
            }}
          >
            {skill.name}
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--icy-text-muted)', lineHeight: 1.55 }}>
            {skill.subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="02 // MY TECH STACK"
          title="Tools Behind My Thinking."
          subtitle="Core technologies, analytical workflows, and engineering foundations I apply to explore datasets and build clean interfaces."
        />

        <div style={{ display: 'grid', gap: '2rem' }}>
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.id} className="icy-category-box">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1.15rem',
                  paddingBottom: '0.7rem',
                  borderBottom: '1px solid rgba(135, 206, 250, 0.25)',
                }}
              >
                <h3
                  className="font-display"
                  style={{ fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-primary)' }}
                >
                  {category.title}
                </h3>
                <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)' }}>
                  {category.tag} · {category.skills.length} ITEMS
                </span>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
                  gap: '1rem',
                }}
              >
                {category.skills.map((skill) => (
                  <SkillCard key={skill.id} skill={skill} />
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
