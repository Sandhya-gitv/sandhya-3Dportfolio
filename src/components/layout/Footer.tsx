import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        background: 'rgba(5, 14, 28, 0.55)',
        paddingTop: '2.75rem',
        paddingBottom: '4.5rem',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.75rem',
        }}
      >
        <div>
          <div
            className="font-display"
            style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.25rem',
            }}
          >
            {PROFILE.name}
            <span style={{ color: 'var(--accent-cyan)' }}>.</span>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            {PROFILE.title} · {PROFILE.degreeShort}
          </p>
        </div>

        <nav
          aria-label="Footer quick navigation"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1.2rem',
            fontSize: '0.86rem',
            color: 'var(--text-muted)',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{ transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-cyan)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="glass-panel"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <Github size={17} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="glass-panel"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <Linkedin size={17} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send Email"
            className="glass-panel"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <Mail size={17} />
          </a>
        </div>
      </div>

      <div
        className="container"
        style={{
          marginTop: '1.75rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '0.75rem',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
        }}
      >
        <span>
          © {currentYear} {PROFILE.name}. All rights reserved.
        </span>
        <span className="font-mono" style={{ fontSize: '0.75rem', opacity: 0.85 }}>
          {PROFILE.tagline}
        </span>
      </div>
    </footer>
  );
}
