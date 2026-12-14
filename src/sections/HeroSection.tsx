import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Cpu, Download, Sparkles, User } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { HERO_CHARTS, HERO_CHART_LIST, type HeroChartVariant } from '../data/heroCharts';
import { EASE_PREMIUM } from '../animations/motionVariants';
import { HolographicChartOverlay } from '../components/ui/HolographicChartOverlay';

const HeroUniverseCanvas = lazy(() =>
  import('../components/three/HeroUniverseCanvas').then((m) => ({
    default: m.HeroUniverseCanvas,
  }))
);

const HOVER_ACTIVATION_MS = 2000;

export function HeroSection() {
  const [hoveredChart, setHoveredChart] = useState<HeroChartVariant | null>(null);
  const [activeChart, setActiveChart] = useState<HeroChartVariant | null>(null);
  const [openedBy, setOpenedBy] = useState<'hover' | 'click' | 'keyboard'>('hover');
  const [isSphereHovered, setIsSphereHovered] = useState(false);
  const hoverTimerRef = useRef<number | null>(null);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearHoverTimer();
  }, [clearHoverTimer]);

  const handleChartHoverStart = useCallback(
    (variant: HeroChartVariant) => {
      if (activeChart) return;
      clearHoverTimer();
      setIsSphereHovered(false);
      setHoveredChart(variant);
      hoverTimerRef.current = window.setTimeout(() => {
        setOpenedBy('hover');
        setActiveChart(variant);
        setHoveredChart(null);
      }, HOVER_ACTIVATION_MS);
    },
    [activeChart, clearHoverTimer]
  );

  const handleChartHoverEnd = useCallback(
    (variant: HeroChartVariant) => {
      clearHoverTimer();
      setHoveredChart((prev) => (prev === variant ? null : prev));
    },
    [clearHoverTimer]
  );

  const handleSphereHoverStart = useCallback(() => {
    if (activeChart) return;
    clearHoverTimer();
    setHoveredChart(null);
    setIsSphereHovered(true);
  }, [activeChart, clearHoverTimer]);

  const handleSphereHoverEnd = useCallback(() => {
    setIsSphereHovered(false);
  }, []);

  const handleSphereToggleTouch = useCallback(() => {
    if (activeChart) return;
    clearHoverTimer();
    setHoveredChart(null);
    setIsSphereHovered((prev) => !prev);
  }, [activeChart, clearHoverTimer]);

  const handleClearAllHovers = useCallback(() => {
    clearHoverTimer();
    setHoveredChart(null);
    setIsSphereHovered(false);
    if (typeof document !== 'undefined') {
      document.body.style.cursor = '';
    }
  }, [clearHoverTimer]);

  const handleActivateChart = useCallback(
    (variant: HeroChartVariant) => {
      clearHoverTimer();
      setHoveredChart(null);
      setIsSphereHovered(false);
      setOpenedBy('click');
      setActiveChart(variant);
    },
    [clearHoverTimer]
  );

  const handleKeyboardOpen = useCallback(
    (variant: HeroChartVariant) => {
      clearHoverTimer();
      setHoveredChart(null);
      setIsSphereHovered(false);
      setOpenedBy('keyboard');
      setActiveChart(variant);
    },
    [clearHoverTimer]
  );

  const handleCloseChart = useCallback(() => {
    clearHoverTimer();
    setHoveredChart(null);
    setActiveChart(null);
  }, [clearHoverTimer]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const hoveredSpec = hoveredChart ? HERO_CHARTS[hoveredChart] : null;

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - 74px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        paddingTop: 'clamp(1.75rem, 3.8vw, 3.25rem)',
        paddingBottom: 'clamp(1.15rem, 2.2vw, 1.65rem)',
        gap: '1.75rem',
      }}
    >
      {/* Full-Luminosity 3D Data Universe Scene */}
      <Suspense fallback={null}>
        <HeroUniverseCanvas
          activeChart={activeChart}
          hoveredChart={hoveredChart}
          isSphereHovered={isSphereHovered}
          onChartHoverStart={handleChartHoverStart}
          onChartHoverEnd={handleChartHoverEnd}
          onActivateChart={handleActivateChart}
          onSphereHoverStart={handleSphereHoverStart}
          onSphereHoverEnd={handleSphereHoverEnd}
          onSphereToggleTouch={handleSphereToggleTouch}
          onClearAllHovers={handleClearAllHovers}
        />
      </Suspense>

      {/* Subtle Atmospheric Depth Aura behind the 3D Universe */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '8%',
          right: '8%',
          width: '500px',
          height: '500px',
          borderRadius: '999px',
          background:
            'radial-gradient(circle, rgba(0, 217, 255, 0.14), rgba(168, 85, 247, 0.09) 48%, transparent 74%)',
          filter: 'blur(48px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Keyboard-Accessible Holographic Chart Selector (visually hidden until focused via Tab) */}
      <div
        role="region"
        aria-label="Interactive 3D holographic charts keyboard controls"
        className="holo-kb-controls"
      >
        {HERO_CHART_LIST.map((chart) => (
          <button
            key={chart.id}
            type="button"
            onClick={() => handleKeyboardOpen(chart.id)}
            className="holo-kb-btn"
          >
            Inspect {chart.title} ({chart.chartType})
          </button>
        ))}
      </div>

      {/* Main Hero Content Track */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <div
          className="container hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 470px) minmax(0, 1fr)',
            gap: '2rem',
            alignItems: 'center',
          }}
        >
          {/* Light Icy-Blue Glassmorphism Introduction Panel (Left Only) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            onPointerEnter={handleClearAllHovers}
            className="hero-icy-panel icy-panel"
            style={{
              maxWidth: '470px',
              width: '100%',
              minWidth: 0,
              pointerEvents: 'auto',
              position: 'relative',
              borderRadius: '26px',
              padding: 'clamp(1.4rem, 3vw, 2.2rem)',
              overflow: 'hidden',
            }}
          >
            {/* Delicate cyan top accent hairline */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0 0 auto 0',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #00B4D8, #00C6B8, transparent)',
                pointerEvents: 'none',
              }}
            />

            <div className="tag-pill-icy" style={{ marginBottom: '1.1rem' }}>
              <Sparkles size={13} />
              3D DATA UNIVERSE · {PROFILE.degreeShort}
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.15rem, 4.1vw, 3.35rem)',
                fontWeight: 700,
                letterSpacing: '-0.035em',
                color: 'var(--icy-text-primary)',
                marginBottom: '0.55rem',
                lineHeight: 1.08,
              }}
            >
              {PROFILE.name.toUpperCase()}
            </h1>

            <p
              className="font-display"
              style={{
                fontSize: 'clamp(1rem, 1.65vw, 1.22rem)',
                fontWeight: 700,
                color: 'var(--icy-accent-cyan)',
                marginBottom: '0.65rem',
              }}
            >
              {PROFILE.title} <span style={{ color: 'var(--icy-text-muted)', fontWeight: 400 }}>|</span>{' '}
              <span style={{ color: 'var(--icy-text-primary)' }}>{PROFILE.degreeShort}</span>
            </p>

            <p
              className="font-display"
              style={{
                fontSize: 'clamp(1.2rem, 2vw, 1.55rem)',
                fontWeight: 700,
                marginBottom: '0.45rem',
                background: 'linear-gradient(120deg, #0077B6 0%, #009E93 58%, #5B42F3 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>

            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--icy-accent-teal)',
                fontWeight: 600,
                marginBottom: '0.85rem',
              }}
            >
              {PROFILE.secondaryTagline}
            </p>

            <p
              style={{
                fontSize: 'clamp(0.92rem, 1.2vw, 0.98rem)',
                color: 'var(--icy-text-secondary)',
                lineHeight: 1.68,
                marginBottom: '1.55rem',
              }}
            >
              {PROFILE.heroDescription}
            </p>

            <div
              className="hero-cta-group"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.72rem',
                alignItems: 'center',
              }}
            >
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollToSection('projects')}
                style={{ padding: '0.78rem 1.28rem', fontSize: '0.9rem' }}
              >
                Explore My Work
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="btn-icy-secondary"
              >
                <User size={15} />
                About Me
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                type="application/pdf"
                className="btn-icy-ghost"
              >
                <Download size={15} />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Open 3D Universe Showcase Space on Right */}
          <div aria-hidden="true" className="hero-universe-spacer" />
        </div>
      </div>

      {/* Subtle 2-Second JARVIS Hover Lock Countdown Pill */}
      <AnimatePresence>
        {hoveredSpec && !activeChart && (
          <motion.div
            key={hoveredSpec.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              bottom: '1.5rem',
              right: '5.25rem',
              zIndex: 60,
              padding: '0.68rem 1rem',
              borderRadius: '14px',
              background: 'rgba(6, 20, 48, 0.88)',
              backdropFilter: 'blur(14px)',
              border: '1px solid rgba(56, 242, 255, 0.48)',
              boxShadow: '0 0 28px rgba(0, 217, 255, 0.24)',
              minWidth: '240px',
              pointerEvents: 'none',
            }}
          >
            <div
              className="font-mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.68rem',
                color: '#5EF7FF',
                marginBottom: '0.28rem',
              }}
            >
              <Cpu size={13} />
              HOLO-LOCKING · HOLD 2s
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '0.45rem' }}>
              {hoveredSpec.title}
            </div>
            <div
              style={{
                height: '3px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.14)',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, ease: 'linear' }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #38F2FF, #8065FF)',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enlarged JARVIS Holographic Chart Modal Overlay */}
      <HolographicChartOverlay
        activeChart={activeChart}
        openedBy={openedBy}
        onClose={handleCloseChart}
      />

      {/* Dedicated Bottom Scroll Indicator Track */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'center',
          paddingTop: '0.2rem',
        }}
      >
        <a
          href="#about"
          onPointerEnter={handleClearAllHovers}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('about');
          }}
          aria-label="Scroll down to About section"
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-muted)',
            padding: '0.2rem 0.75rem',
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: '0.66rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            Scroll
          </span>
          <span
            style={{
              width: '22px',
              height: '36px',
              borderRadius: '999px',
              border: '1.5px solid var(--border-glass)',
              background: 'rgba(7, 20, 38, 0.48)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '6px',
            }}
          >
            <span
              className="animate-scroll-wheel"
              style={{
                width: '4px',
                height: '7px',
                borderRadius: '999px',
                background: 'var(--accent-cyan)',
              }}
            />
          </span>
        </a>
      </div>

      <style>{`
        .holo-kb-controls {
          position: absolute;
          top: 0.75rem;
          right: 1.5rem;
          z-index: 20;
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          max-width: 560px;
          justify-content: flex-end;
        }
        .holo-kb-btn {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
        .holo-kb-btn:focus {
          position: static;
          width: auto;
          height: auto;
          margin: 0;
          clip: auto;
          overflow: visible;
          padding: 0.4rem 0.75rem;
          border-radius: 10px;
          background: rgba(6, 22, 52, 0.92);
          border: 1px solid #38F2FF;
          color: #F5F8FF;
          font-size: 0.76rem;
          font-family: 'JetBrains Mono', monospace;
        }
        @media (max-width: 1080px) {
          .hero-grid {
            grid-template-columns: minmax(0, 420px) minmax(0, 1fr) !important;
          }
        }
        @media (max-width: 860px) {
          .hero-grid {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 1.25rem !important;
          }
          .hero-icy-panel {
            max-width: 100% !important;
          }
          .hero-universe-spacer {
            display: block !important;
            height: 235px;
          }
        }
        @media (max-width: 480px) {
          .hero-cta-group > a,
          .hero-cta-group > button {
            width: 100%;
          }
          .hero-universe-spacer {
            height: 215px;
          }
        }
      `}</style>
    </section>
  );
}
