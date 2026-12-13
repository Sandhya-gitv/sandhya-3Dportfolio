import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, ImagePlus, X } from 'lucide-react';
import type { CertificationItem } from '../../data/certifications';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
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
              maxWidth: '580px',
              padding: 'clamp(1.35rem, 3vw, 2rem)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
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
              {certificate.type} · {certificate.dateLabel}
            </div>

            <h3
              id="cert-modal-title"
              style={{
                fontSize: 'clamp(1.35rem, 2.8vw, 1.7rem)',
                fontWeight: 700,
                color: 'var(--icy-text-primary)',
                marginBottom: '0.35rem',
              }}
            >
              {certificate.title}
            </h3>

            <p style={{ color: 'var(--icy-accent-teal)', fontWeight: 700, fontSize: '0.94rem', marginBottom: '1.25rem' }}>
              {certificate.issuer}
            </p>

            {certificate.imageUrl ? (
              <div
                style={{
                  borderRadius: '16px',
                  border: '1px solid var(--icy-border)',
                  background: 'rgba(255, 255, 255, 0.88)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.65rem',
                  marginBottom: '1.25rem',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={certificate.imageUrl}
                  alt={`${certificate.title} certificate`}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '360px',
                    width: 'auto',
                    height: 'auto',
                    borderRadius: '10px',
                    objectFit: 'contain',
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  borderRadius: '16px',
                  border: '1px dashed rgba(0, 150, 199, 0.35)',
                  background: 'var(--icy-bg-inset)',
                  padding: '2.25rem 1.5rem',
                  textAlign: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: 'rgba(0, 150, 199, 0.12)',
                    color: 'var(--icy-accent-cyan)',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 0.85rem',
                  }}
                >
                  <ImagePlus size={22} />
                </div>
                <p style={{ color: 'var(--icy-text-primary)', fontWeight: 700, marginBottom: '0.35rem' }}>
                  Certificate Image Slot
                </p>
                <p style={{ color: 'var(--icy-text-muted)', fontSize: '0.84rem' }}>
                  Add your certificate image inside <code className="font-mono">public/certificates/</code> and
                  update <code className="font-mono">imageUrl</code> in{' '}
                  <code className="font-mono">src/data/certifications.ts</code>.
                </p>
              </div>
            )}

            <p style={{ color: 'var(--icy-text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.35rem' }}>
              {certificate.summary}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {certificate.credentialUrl ? (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink size={16} />
                  Verify Credential
                </a>
              ) : (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.84rem',
                    color: 'var(--icy-text-muted)',
                  }}
                >
                  <Award size={16} style={{ color: 'var(--icy-accent-cyan)' }} />
                  Credential link editable in <code className="font-mono">src/data/certifications.ts</code>
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
