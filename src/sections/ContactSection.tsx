import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { fadeUpVariant, viewportOnce } from '../animations/motionVariants';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [draftOpened, setDraftOpened] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Recruiter / Collaborator'}`
    );
    const body = encodeURIComponent(
      `Hi Sandhya,\n\n${message.trim() || 'I would love to connect regarding a Data Analyst opportunity.'}\n\nBest regards,\n${senderName.trim() || ''}${senderEmail.trim() ? `\nEmail: ${senderEmail.trim()}` : ''}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
    window.setTimeout(() => setDraftOpened(false), 3500);
  };

  const inputStyle = {
    width: '100%',
    padding: '0.82rem 1rem',
    borderRadius: '12px',
    border: '1px solid rgba(0, 150, 199, 0.25)',
    background: 'rgba(255, 255, 255, 0.85)',
    color: 'var(--icy-text-primary)',
    fontSize: '0.92rem',
    fontFamily: 'inherit',
  } as const;

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="06 // CONNECT"
          title="Let's Create Something Meaningful."
          subtitle="Have an opportunity, project idea or collaboration in mind? I'd love to connect."
        />

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <GlassCard accent="cyan">
            <div
              className="contact-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.05fr)',
                gap: 'clamp(1.75rem, 4vw, 3rem)',
                padding: 'clamp(1.5rem, 4vw, 2.75rem)',
              }}
            >
              {/* Left Direct Info & Quick Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.75rem', minWidth: 0 }}>
                <div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)',
                      fontWeight: 700,
                      color: 'var(--icy-text-primary)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    Open to Data Analyst Internships &amp; Collaborations
                  </h3>
                  <p style={{ color: 'var(--icy-text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                    Reach out directly via email or connect on LinkedIn and GitHub. You can also download
                    my resume below.
                  </p>
                </div>

                <div style={{ display: 'grid', gap: '0.85rem' }}>
                  <div
                    style={{
                      padding: '0.95rem 1.1rem',
                      borderRadius: '14px',
                      border: '1px solid var(--icy-border-subtle)',
                      background: 'var(--icy-bg-inset)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                      <Mail size={18} style={{ color: 'var(--icy-accent-cyan)', flexShrink: 0 }} />
                      <a
                        href={`mailto:${PROFILE.email}`}
                        style={{
                          fontSize: '0.92rem',
                          fontWeight: 600,
                          color: 'var(--icy-text-primary)',
                          wordBreak: 'break-all',
                        }}
                      >
                        {PROFILE.email}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn-icy-ghost"
                      style={{ padding: '0.45rem 0.8rem', fontSize: '0.8rem', borderRadius: '9px' }}
                    >
                      {copied ? (
                        <>
                          <Check size={14} style={{ color: 'var(--icy-accent-teal)' }} />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          Copy Email
                        </>
                      )}
                    </button>
                  </div>

                  <div
                    style={{
                      padding: '0.9rem 1.1rem',
                      borderRadius: '14px',
                      border: '1px solid var(--icy-border-subtle)',
                      background: 'var(--icy-bg-inset)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      color: 'var(--icy-text-secondary)',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                    }}
                  >
                    <MapPin size={18} style={{ color: 'var(--icy-accent-teal)', flexShrink: 0 }} />
                    <span>{PROFILE.college}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                    <Mail size={16} />
                    Send Email
                  </a>

                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFilename}
                    type="application/pdf"
                    className="btn-icy-secondary"
                  >
                    <Download size={16} />
                    Download Resume
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-icy-ghost"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-icy-ghost"
                    aria-label="GitHub Profile"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                </div>
              </div>

              {/* Right Interactive Mailto Composer */}
              <form
                onSubmit={handleSubmit}
                style={{
                  display: 'grid',
                  gap: '1rem',
                  padding: '1.35rem',
                  borderRadius: '18px',
                  border: '1px solid var(--icy-border-subtle)',
                  background: 'var(--icy-bg-inset)',
                  minWidth: 0,
                }}
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono"
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: 'var(--icy-accent-cyan)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Recruiter or Collaborator Name"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono"
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: 'var(--icy-accent-cyan)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono"
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: 'var(--icy-accent-cyan)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell me about the internship, analytics project, or role..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                  <Send size={16} />
                  Compose Email Draft
                </button>

                {draftOpened && (
                  <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--icy-accent-teal)', textAlign: 'center' }}>
                    Opening your email client with a pre-filled message to {PROFILE.email}.
                  </p>
                )}
              </form>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <style>{`
        #contact input::placeholder,
        #contact textarea::placeholder {
          color: #6783A1;
        }
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: minmax(0, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
