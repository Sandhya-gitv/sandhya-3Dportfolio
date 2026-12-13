import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Eye, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProjectArtwork } from '../assets/projectVisuals';
import { ProjectModal } from '../components/ui/ProjectModal';
import { useTilt } from '../hooks/useTilt';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { fadeUpVariant, staggerContainer, viewportOnce } from '../animations/motionVariants';

const ACCENT_ICY: Record<ProjectItem['accent'], string> = {
  cyan: '#007EA7',
  teal: '#008B82',
  purple: '#5B42F3',
};

const ACCENT_LINE: Record<ProjectItem['accent'], string> = {
  cyan: '#00B4D8',
  teal: '#00C6B8',
  purple: '#7B61FF',
};

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const isTouch = useMediaQuery('(pointer: coarse)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { tilt, tiltStyle, handleMouseMove, handleMouseLeave } = useTilt(6, isTouch || reducedMotion);
  const accentColor = ACCENT_ICY[project.accent];
  const lineColor = ACCENT_LINE[project.accent];

  return (
    <motion.article variants={fadeUpVariant} style={{ height: '100%' }}>
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card"
        style={{
          ...tiltStyle,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative',
          borderColor: tilt.isHovered ? `${lineColor}` : undefined,
        }}
      >
        {/* Top accent hairline */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '0 0 auto 0',
            height: '2.5px',
            background: `linear-gradient(90deg, transparent, ${lineColor}, transparent)`,
            zIndex: 4,
          }}
        />

        {/* Subtle specular highlight tracking cursor */}
        {tilt.isHovered && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(0, 180, 216, 0.14), transparent 55%)`,
              pointerEvents: 'none',
              zIndex: 3,
            }}
          />
        )}

        <div
          style={{
            borderBottom: '1px solid var(--icy-border-subtle)',
            background: 'linear-gradient(145deg, #061124 0%, #0B1930 100%)',
          }}
        >
          {project.imageUrl ? (
            <div
              style={{
                height: '260px',
                padding: '0.65rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <img
                src={project.imageUrl}
                alt={`${project.title} preview`}
                loading="lazy"
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: '10px',
                }}
              />
            </div>
          ) : (
            <ProjectArtwork visualKey={project.visualKey} />
          )}
        </div>

        <div
          style={{
            padding: '1.55rem',
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'space-between',
            gap: '1.35rem',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '0.6rem',
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 600, color: accentColor }}>
                {project.index} // {project.category.toUpperCase()}
              </span>
            </div>

            <h3
              className="font-display"
              style={{
                fontSize: '1.4rem',
                fontWeight: 700,
                color: 'var(--icy-text-primary)',
                marginBottom: '0.65rem',
              }}
            >
              {project.title}
            </h3>

            <p style={{ color: 'var(--icy-text-secondary)', fontSize: '0.94rem', lineHeight: 1.68, marginBottom: '1rem' }}>
              {project.description}
            </p>

            <ul style={{ display: 'grid', gap: '0.45rem', listStyle: 'none' }}>
              {project.focusAreas.slice(0, 2).map((area) => (
                <li
                  key={area}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.45rem',
                    fontSize: '0.83rem',
                    color: 'var(--icy-text-muted)',
                    lineHeight: 1.5,
                  }}
                >
                  <CheckCircle2 size={14} style={{ color: accentColor, flexShrink: 0, marginTop: '3px' }} />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.25rem' }}>
              {project.technologies.map((tech) => (
                <span key={tech} className="tag-pill-icy">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="btn-primary"
                style={{ flex: '1 1 135px', padding: '0.74rem 1rem', fontSize: '0.88rem' }}
              >
                <Eye size={16} />
                View Project
              </button>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icy-secondary"
                  style={{ flex: '1 1 120px', padding: '0.74rem 1rem', fontSize: '0.88rem' }}
                >
                  <Github size={16} />
                  GitHub
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="btn-icy-secondary"
                  title="GitHub URL placeholder — click to view details"
                  style={{ flex: '1 1 120px', padding: '0.74rem 1rem', fontSize: '0.88rem' }}
                >
                  <Github size={16} />
                  GitHub
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="section-padding ambient-grid">
      <div className="container">
        <SectionHeading
          eyebrow="03 // FEATURED WORK"
          title="Turning Ideas Into Projects."
          subtitle="A curated 3D interactive gallery of analytical dashboards, forecasting models, deep learning classifiers, and focused web experiences."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="projects-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '1.5rem',
          }}
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
          ))}
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <style>{`
        @media (max-width: 820px) {
          .projects-grid {
            grid-template-columns: minmax(0, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
