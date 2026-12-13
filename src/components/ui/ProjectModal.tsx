import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Info, X } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { ProjectArtwork } from '../../assets/projectVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(4, 10, 22, 0.78)',
            backdropFilter: 'blur(8px)',
            display: 'grid',
            placeItems: 'center',
            padding: '1.25rem',
            zIndex: 110,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="icy-panel"
            style={{
              width: '100%',
              maxWidth: '640px',
              padding: 'clamp(1.35rem, 3vw, 2rem)',
              maxHeight: '90vh',
              overflowY: 'auto',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              style={{
                position: 'absolute',
                top: '1.15rem',
                right: '1.15rem',
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                display: 'grid',
                placeItems: 'center',
                background: 'var(--icy-bg-inset)',
                border: '1px solid var(--icy-border-subtle)',
                color: 'var(--icy-text-primary)',
              }}
            >
              <X size={18} />
            </button>

            <div className="tag-pill-icy" style={{ marginBottom: '0.85rem' }}>
              PROJECT {project.index} · {project.category}
            </div>

            <h3
              id="project-modal-title"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 1.9rem)',
                fontWeight: 700,
                color: 'var(--icy-text-primary)',
                marginBottom: '1rem',
              }}
            >
              {project.title}
            </h3>

            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid var(--icy-border-subtle)',
                background: 'linear-gradient(145deg, #061124 0%, #0B1930 100%)',
                marginBottom: '1.25rem',
              }}
            >
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={`${project.title} screenshot`}
                  style={{
                    width: '100%',
                    maxHeight: '340px',
                    objectFit: 'contain',
                    display: 'block',
                    padding: '0.5rem',
                  }}
                />
              ) : (
                <ProjectArtwork visualKey={project.visualKey} />
              )}
            </div>

            <p style={{ color: 'var(--icy-text-secondary)', marginBottom: '1.25rem', lineHeight: 1.7 }}>
              {project.description}
            </p>

            <div style={{ marginBottom: '1.25rem' }}>
              <h4
                className="font-mono"
                style={{
                  fontSize: '0.76rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--icy-accent-cyan)',
                  marginBottom: '0.6rem',
                }}
              >
                Project Scope
              </h4>
              <ul style={{ display: 'grid', gap: '0.45rem', paddingLeft: '1.1rem', color: 'var(--icy-text-muted)' }}>
                {project.focusAreas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {project.technologies.map((tech) => (
                <span key={tech} className="tag-pill-icy">
                  {tech}
                </span>
              ))}
            </div>

            {(!project.liveUrl || !project.githubUrl) && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.65rem',
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  background: 'rgba(0, 150, 199, 0.09)',
                  border: '1px solid rgba(0, 150, 199, 0.24)',
                  color: 'var(--icy-text-secondary)',
                  fontSize: '0.84rem',
                  marginBottom: '1.25rem',
                }}
              >
                <Info size={17} style={{ color: 'var(--icy-accent-cyan)', flexShrink: 0, marginTop: '2px' }} />
                <span>
                  {!project.liveUrl && !project.githubUrl
                    ? 'Repository and live demo links are currently set as editable placeholders in '
                    : 'Live demo link is currently set as an editable placeholder in '}
                  <code className="font-mono">src/data/projects.ts</code>
                  {!project.liveUrl && project.githubUrl ? ' (GitHub link is active below).' : '.'}
                </span>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink size={16} />
                  Open Live Demo
                </a>
              ) : (
                <button type="button" className="btn-icy-secondary" disabled style={{ opacity: 0.7, cursor: 'not-allowed' }}>
                  <ExternalLink size={16} />
                  Live Demo Placeholder
                </button>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icy-secondary"
                >
                  <Github size={16} />
                  View on GitHub
                </a>
              ) : (
                <button type="button" className="btn-icy-ghost" disabled style={{ opacity: 0.7, cursor: 'not-allowed' }}>
                  <Github size={16} />
                  GitHub Link Placeholder
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
