import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/certifications';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { CertificateModal } from '../components/ui/CertificateModal';
import { fadeUpVariant, staggerContainer, viewportOnce } from '../animations/motionVariants';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" className="section-padding ambient-grid">
      <div className="container">
        <SectionHeading
          eyebrow="05 // CREDENTIALS"
          title="Learning Never Stops."
          subtitle="Verified job simulations, cohort learning programs, and technical certifications."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.25rem',
          }}
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div key={cert.id} variants={fadeUpVariant} style={{ height: '100%' }}>
              <GlassCard accent={cert.accent} className="cert-card">
                <div
                  style={{
                    padding: '1.4rem',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.1rem',
                  }}
                >
                  <div>
                    {/* Certificate thumbnail or frosted issuer emblem */}
                    {cert.imageUrl ? (
                      <div
                        style={{
                          height: '148px',
                          borderRadius: '14px',
                          border: '1px solid var(--icy-border)',
                          background: 'rgba(255, 255, 255, 0.84)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '0.45rem',
                          marginBottom: '1rem',
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={cert.imageUrl}
                          alt={`${cert.title} certificate`}
                          loading="lazy"
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            width: 'auto',
                            height: 'auto',
                            objectFit: 'contain',
                            borderRadius: '8px',
                          }}
                        />
                      </div>
                    ) : (
                      <div
                        style={{
                          height: '112px',
                          borderRadius: '14px',
                          border: '1px solid var(--icy-border)',
                          background:
                            'linear-gradient(135deg, rgba(0, 150, 199, 0.12), rgba(91, 66, 243, 0.1))',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.45rem',
                          marginBottom: '1rem',
                          padding: '0.75rem',
                          textAlign: 'center',
                        }}
                      >
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '10px',
                            display: 'grid',
                            placeItems: 'center',
                            background: 'rgba(255, 255, 255, 0.72)',
                            border: '1px solid rgba(0, 150, 199, 0.3)',
                            color: 'var(--icy-accent-cyan)',
                          }}
                        >
                          <Award size={18} />
                        </div>
                        <span
                          className="font-mono"
                          style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--icy-text-primary)', letterSpacing: '0.03em' }}
                        >
                          {cert.issuer}
                        </span>
                      </div>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        marginBottom: '0.65rem',
                      }}
                    >
                      <span className="tag-pill-icy" style={{ fontSize: '0.7rem' }}>
                        {cert.type}
                      </span>
                      <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--icy-text-muted)' }}>
                        {cert.dateLabel}
                      </span>
                    </div>

                    <h3
                      className="font-display"
                      style={{
                        fontSize: '1.12rem',
                        fontWeight: 700,
                        color: 'var(--icy-text-primary)',
                        marginBottom: '0.3rem',
                        lineHeight: 1.3,
                      }}
                    >
                      {cert.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 600,
                        color: 'var(--icy-accent-teal)',
                        marginBottom: '0.65rem',
                      }}
                    >
                      {cert.issuer}
                    </p>

                    <p style={{ fontSize: '0.88rem', color: 'var(--icy-text-muted)', lineHeight: 1.62 }}>
                      {cert.summary}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.6rem', paddingTop: '0.25rem' }}>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="btn-icy-secondary"
                      style={{
                        width: '100%',
                        padding: '0.68rem 0.95rem',
                        fontSize: '0.85rem',
                      }}
                    >
                      <Award size={15} />
                      Preview Details
                      {cert.credentialUrl && <ExternalLink size={14} />}
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
}
