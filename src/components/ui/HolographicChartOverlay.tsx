import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Cpu, Info, Sparkles, TrendingUp, X } from 'lucide-react';
import { HERO_CHARTS, type HeroChartSpec, type HeroChartVariant, type PieSliceDatum } from '../../data/heroCharts';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface HolographicChartOverlayProps {
  activeChart: HeroChartVariant | null;
  openedBy: 'hover' | 'click' | 'keyboard';
  onClose: () => void;
}

const KPI_ACCENT_COLORS = {
  cyan: '#38F2FF',
  teal: '#00C6B8',
  purple: '#A78BFA',
  magenta: '#FF5CA8',
} as const;

function DonutSvg({
  slices,
  title,
  centerLabel,
}: {
  slices: PieSliceDatum[];
  title?: string;
  centerLabel: string;
}) {
  const r = 56;
  const circumference = 2 * Math.PI * r;
  let accumulated = 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
      {title && (
        <span className="font-mono" style={{ fontSize: '0.72rem', color: '#9BD9FF', letterSpacing: '0.08em' }}>
          {title}
        </span>
      )}
      <svg viewBox="0 0 160 160" style={{ width: '164px', height: '164px' }} aria-hidden="true">
        <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="18" />
        {slices.map((slice) => {
          const segLen = (slice.percentage / 100) * circumference;
          const gap = 4;
          const dashArray = `${Math.max(0, segLen - gap)} ${circumference}`;
          const dashOffset = -accumulated;
          accumulated += segLen;
          return (
            <circle
              key={slice.label}
              cx="80"
              cy="80"
              r={r}
              fill="none"
              stroke={slice.color}
              strokeWidth="18"
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              transform="rotate(-90 80 80)"
            />
          );
        })}
        <text
          x="80"
          y="78"
          textAnchor="middle"
          fill="#F5F8FF"
          fontSize="18"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          {centerLabel}
        </text>
        <text x="80" y="96" textAnchor="middle" fill="#8CC8FF" fontSize="8" fontFamily="JetBrains Mono">
          SAMPLE MIX
        </text>
      </svg>

      <div style={{ display: 'grid', gap: '0.45rem', width: '100%' }}>
        {slices.map((slice) => (
          <div
            key={slice.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              padding: '0.42rem 0.68rem',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(56, 242, 255, 0.14)',
              fontSize: '0.82rem',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#DCEBFF' }}>
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '999px',
                  background: slice.color,
                  boxShadow: `0 0 8px ${slice.color}`,
                }}
              />
              {slice.label}
            </span>
            <span className="font-mono" style={{ color: '#FFFFFF', fontWeight: 700 }}>
              {slice.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PieSvg({ slices }: { slices: PieSliceDatum[] }) {
  const cx = 80;
  const cy = 80;
  const r = 64;
  let startAngle = -Math.PI / 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
      <svg viewBox="0 0 160 160" style={{ width: '160px', height: '160px' }} aria-hidden="true">
        {slices.map((slice) => {
          const angle = (slice.percentage / 100) * Math.PI * 2;
          const endAngle = startAngle + angle;
          const x1 = cx + r * Math.cos(startAngle);
          const y1 = cy + r * Math.sin(startAngle);
          const x2 = cx + r * Math.cos(endAngle);
          const y2 = cy + r * Math.sin(endAngle);
          const largeArc = angle > Math.PI ? 1 : 0;
          const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
          startAngle = endAngle;
          return <path key={slice.label} d={path} fill={slice.color} stroke="#071632" strokeWidth="2" />;
        })}
      </svg>

      <div style={{ display: 'grid', gap: '0.4rem', width: '100%' }}>
        {slices.map((slice) => (
          <div
            key={slice.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem',
              fontSize: '0.8rem',
              padding: '0.35rem 0.6rem',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.05)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#DCEBFF' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: slice.color }} />
              {slice.label}
            </span>
            <span className="font-mono" style={{ color: '#FFFFFF', fontWeight: 700 }}>
              {slice.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BarChartSvg({ spec }: { spec: HeroChartSpec }) {
  const bars = spec.bars ?? [];
  const maxVal = Math.max(...bars.map((b) => b.value), 100);
  const chartW = 540;
  const chartH = 215;
  const padX = 36;
  const baseY = 178;
  const usableW = chartW - padX * 2;
  const slotW = usableW / Math.max(bars.length, 1);
  const barW = Math.min(44, slotW * 0.56);

  return (
    <div>
      {spec.highestCategory && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.35rem 0.78rem',
            borderRadius: '999px',
            background: 'rgba(0, 198, 184, 0.16)',
            border: '1px solid rgba(0, 198, 184, 0.45)',
            color: '#5EF7FF',
            fontSize: '0.78rem',
            fontWeight: 600,
            marginBottom: '0.85rem',
          }}
        >
          <TrendingUp size={14} />
          Highest Category: {spec.highestCategory}
        </div>
      )}

      <svg viewBox={`0 0 ${chartW} ${chartH}`} style={{ width: '100%', height: 'auto' }} aria-hidden="true">
        {[0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = baseY - ratio * 135;
          return (
            <line
              key={ratio}
              x1={padX - 10}
              y1={y}
              x2={chartW - padX + 10}
              y2={y}
              stroke="rgba(56, 242, 255, 0.14)"
              strokeDasharray="4 4"
            />
          );
        })}
        <line x1={padX - 10} y1={baseY} x2={chartW - padX + 10} y2={baseY} stroke="rgba(245, 248, 255, 0.28)" />

        {bars.map((bar, idx) => {
          const bh = (bar.value / maxVal) * 132;
          const bx = padX + idx * slotW + (slotW - barW) / 2;
          const by = baseY - bh;
          return (
            <g key={bar.label}>
              <rect x={bx} y={by} width={barW} height={bh} rx="6" fill={bar.color} fillOpacity="0.88" />
              <text
                x={bx + barW / 2}
                y={by - 8}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono"
              >
                {bar.value}
              </text>
              <text
                x={bx + barW / 2}
                y={baseY + 18}
                textAnchor="middle"
                fill="#B8D4F5"
                fontSize="10.5"
                fontFamily="Inter, sans-serif"
              >
                {bar.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function LineChartSvg({ spec }: { spec: HeroChartSpec }) {
  const pts = spec.linePoints ?? [];
  const w = 560;
  const h = 220;
  const padX = 42;
  const baseY = 180;
  const usableW = w - padX * 2;
  const stepX = usableW / Math.max(pts.length - 1, 1);

  const primaryCoords = pts.map((p, i) => [padX + i * stepX, baseY - (p.primary / 100) * 135] as const);
  const secondaryCoords = pts.map((p, i) => [padX + i * stepX, baseY - (p.secondary / 100) * 135] as const);

  const toPath = (coords: readonly (readonly [number, number])[]) =>
    coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

  return (
    <div>
      {spec.growthLabel && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.35rem 0.78rem',
            borderRadius: '999px',
            background: 'rgba(56, 242, 255, 0.14)',
            border: '1px solid rgba(56, 242, 255, 0.42)',
            color: '#5EF7FF',
            fontSize: '0.78rem',
            fontWeight: 600,
            marginBottom: '0.85rem',
          }}
        >
          <TrendingUp size={14} />
          {spec.growthLabel}
        </div>
      )}

      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto' }} aria-hidden="true">
        {[0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = baseY - ratio * 135;
          return (
            <line
              key={ratio}
              x1={padX - 10}
              y1={y}
              x2={w - padX + 10}
              y2={y}
              stroke="rgba(255, 255, 255, 0.1)"
              strokeDasharray="3 4"
            />
          );
        })}
        <line x1={padX - 10} y1={baseY} x2={w - padX + 10} y2={baseY} stroke="rgba(255,255,255,0.28)" />

        <path d={toPath(secondaryCoords)} fill="none" stroke="#FF5CA8" strokeWidth="3" strokeLinejoin="round" />
        <path d={toPath(primaryCoords)} fill="none" stroke="#38F2FF" strokeWidth="3.5" strokeLinejoin="round" />

        {primaryCoords.map(([x, y], idx) => (
          <g key={pts[idx].period}>
            <circle cx={x} cy={y} r="5" fill="#FFFFFF" stroke="#38F2FF" strokeWidth="2.5" />
            <text
              x={x}
              y={y - 10}
              textAnchor="middle"
              fill="#5EF7FF"
              fontSize="10"
              fontWeight="700"
              fontFamily="JetBrains Mono"
            >
              {pts[idx].primary}
            </text>
            <text
              x={x}
              y={baseY + 18}
              textAnchor="middle"
              fill="#B8D4F5"
              fontSize="10.5"
              fontFamily="JetBrains Mono"
            >
              {pts[idx].period}
            </text>
          </g>
        ))}

        {secondaryCoords.map(([x, y], idx) => (
          <circle key={`sec-${idx}`} cx={x} cy={y} r="4" fill="#FFFFFF" stroke="#FF5CA8" strokeWidth="2" />
        ))}
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem', fontSize: '0.8rem' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#DCEBFF' }}>
          <span style={{ width: '10px', height: '3px', background: '#38F2FF' }} /> Primary Series
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#DCEBFF' }}>
          <span style={{ width: '10px', height: '3px', background: '#FF5CA8' }} /> Baseline Series
        </span>
      </div>
    </div>
  );
}

function GaugeSvg({ percent, label }: { percent: number; label: string }) {
  const r = 74;
  const cx = 110;
  const cy = 104;
  const startAngle = Math.PI * 0.8;
  const totalSpan = Math.PI * 1.4;
  const activeEnd = startAngle + (percent / 100) * totalSpan;
  const fullEnd = startAngle + totalSpan;

  const polar = (ang: number, rad: number) => [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)];
  const [sx, sy] = polar(startAngle, r);
  const [fx, fy] = polar(fullEnd, r);
  const [ax, ay] = polar(activeEnd, r);
  const [nx, ny] = polar(activeEnd, r - 18);

  return (
    <div style={{ display: 'grid', placeItems: 'center' }}>
      <svg viewBox="0 0 220 170" style={{ width: '220px', height: '170px' }} aria-hidden="true">
        <defs>
          <linearGradient id="jarvisGaugeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38F2FF" />
            <stop offset="55%" stopColor="#8065FF" />
            <stop offset="100%" stopColor="#FF5CA8" />
          </linearGradient>
        </defs>
        <path
          d={`M ${sx} ${sy} A ${r} ${r} 0 1 1 ${fx} ${fy}`}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d={`M ${sx} ${sy} A ${r} ${r} 0 ${percent > 50 ? 1 : 0} 1 ${ax} ${ay}`}
          fill="none"
          stroke="url(#jarvisGaugeGrad)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="7" fill="#38F2FF" />
        <text
          x={cx}
          y={cy + 36}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="26"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          {percent}%
        </text>
        <text x={cx} y={cy + 54} textAnchor="middle" fill="#8CC8FF" fontSize="9.5" fontFamily="JetBrains Mono">
          {label.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}

function HolographicChartBody({ spec }: { spec: HeroChartSpec }) {
  if (spec.id === 'kpi-dual-purple' && spec.slices && spec.secondarySlices) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1.5rem',
        }}
      >
        <DonutSvg slices={spec.slices} title="COVERAGE MIX" centerLabel="80%" />
        <DonutSvg slices={spec.secondarySlices} title="AUTOMATION SPLIT" centerLabel="64%" />
      </div>
    );
  }

  if (spec.id === 'bottom-bar-donut' && spec.bars && spec.slices) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.9fr)',
          gap: '1.5rem',
          alignItems: 'center',
        }}
        className="holo-split-grid"
      >
        <BarChartSvg spec={spec} />
        <PieSvg slices={spec.slices} />
      </div>
    );
  }

  if (spec.chartType === 'Gauge Chart' && spec.gaugePercent !== undefined) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)',
          gap: '1.5rem',
          alignItems: 'center',
        }}
        className="holo-split-grid"
      >
        <GaugeSvg percent={spec.gaugePercent} label={spec.gaugeLabel ?? 'Progress'} />
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {(spec.kpis ?? []).map((kpi) => (
            <div
              key={kpi.label}
              style={{
                padding: '0.75rem 1rem',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(56, 242, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#F5F8FF' }}>{kpi.label}</div>
                <div style={{ fontSize: '0.76rem', color: '#9BB9DE' }}>{kpi.note}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="font-display" style={{ fontSize: '1.25rem', fontWeight: 700, color: KPI_ACCENT_COLORS[kpi.accent] }}>
                  {kpi.value}
                </div>
                <div className="font-mono" style={{ fontSize: '0.72rem', color: '#00E5CC' }}>
                  {kpi.delta}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (spec.chartType === 'KPI Dashboard') {
    return (
      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '0.9rem',
          }}
        >
          {(spec.kpis ?? []).map((kpi) => {
            const col = KPI_ACCENT_COLORS[kpi.accent];
            return (
              <div
                key={kpi.label}
                style={{
                  padding: '1rem 1.1rem',
                  borderRadius: '16px',
                  background: 'rgba(10, 28, 66, 0.65)',
                  border: `1px solid ${col}55`,
                  boxShadow: `0 0 24px ${col}1A`,
                }}
              >
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#9CC4EE', marginBottom: '0.35rem' }}>
                  {kpi.label.toUpperCase()}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.55rem', marginBottom: '0.25rem' }}>
                  <span className="font-display" style={{ fontSize: '1.85rem', fontWeight: 700, color: '#FFFFFF' }}>
                    {kpi.value}
                  </span>
                  <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: col }}>
                    {kpi.delta}
                  </span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#9BB9DE' }}>{kpi.note}</div>
              </div>
            );
          })}
        </div>
        {spec.bars && <BarChartSvg spec={spec} />}
      </div>
    );
  }

  if (spec.chartType === 'Donut Chart' && spec.slices) {
    return (
      <div style={{ maxWidth: '340px', marginInline: 'auto' }}>
        <DonutSvg slices={spec.slices} centerLabel="100%" />
      </div>
    );
  }

  if (spec.chartType === 'Line Chart') {
    return <LineChartSvg spec={spec} />;
  }

  return <BarChartSvg spec={spec} />;
}

export function HolographicChartOverlay({
  activeChart,
  openedBy,
  onClose,
}: HolographicChartOverlayProps) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const cardRef = useRef<HTMLDivElement>(null);
  const openedAtRef = useRef<number>(0);
  const hasEnteredCardRef = useRef<boolean>(false);

  useEffect(() => {
    if (!activeChart) return;
    openedAtRef.current = performance.now();
    hasEnteredCardRef.current = false;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChart, onClose]);

  const spec = activeChart ? HERO_CHARTS[activeChart] : null;

  const handleBackdropPointerMove = () => {
    if (openedBy !== 'hover') return;
    // Allow 480ms settle window on initial expansion before collapsing if pointer sweeps outside
    if (performance.now() - openedAtRef.current > 480 && !hasEnteredCardRef.current) {
      onClose();
    }
  };

  const overlayContent = (
    <AnimatePresence>
      {spec && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="holo-chart-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.3 }}
          onClick={onClose}
          onMouseMove={handleBackdropPointerMove}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(4, 11, 28, 0.58)',
            backdropFilter: 'blur(7px)',
            WebkitBackdropFilter: 'blur(7px)',
            display: 'grid',
            placeItems: 'center',
            padding: 'clamp(1rem, 3vw, 2rem)',
            zIndex: 950,
          }}
        >
          <motion.div
            ref={cardRef}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={() => {
              hasEnteredCardRef.current = true;
            }}
            onMouseLeave={() => {
              if (openedBy === 'hover') {
                onClose();
              }
            }}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.72, y: 24, rotateX: 8 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0, rotateX: 0 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.78, y: 18 }
            }
            transition={{ duration: reducedMotion ? 0.05 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              maxWidth: '780px',
              maxHeight: '88vh',
              overflowY: 'auto',
              position: 'relative',
              borderRadius: '24px',
              padding: 'clamp(1.35rem, 3vw, 2.15rem)',
              background:
                'linear-gradient(145deg, rgba(6, 22, 52, 0.9) 0%, rgba(12, 26, 66, 0.86) 55%, rgba(30, 18, 70, 0.88) 100%)',
              backdropFilter: 'blur(22px)',
              WebkitBackdropFilter: 'blur(22px)',
              border: '1px solid rgba(56, 242, 255, 0.52)',
              boxShadow:
                '0 0 70px rgba(0, 217, 255, 0.28), 0 24px 64px rgba(2, 8, 22, 0.72), inset 0 0 36px rgba(56, 242, 255, 0.08)',
              color: '#F5F8FF',
            }}
          >
            {/* Subtle JARVIS Corner Bracket Reticles */}
            {[
              { top: '10px', left: '10px', borderTop: '2px solid #38F2FF', borderLeft: '2px solid #38F2FF' },
              { top: '10px', right: '10px', borderTop: '2px solid #38F2FF', borderRight: '2px solid #38F2FF' },
              { bottom: '10px', left: '10px', borderBottom: '2px solid #38F2FF', borderLeft: '2px solid #38F2FF' },
              { bottom: '10px', right: '10px', borderBottom: '2px solid #38F2FF', borderRight: '2px solid #38F2FF' },
            ].map((corner, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  width: '16px',
                  height: '16px',
                  pointerEvents: 'none',
                  opacity: 0.78,
                  ...corner,
                }}
              />
            ))}

            {/* One-time subtle holographic activation scan sweep */}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ top: '0%', opacity: 0.7 }}
                animate={{ top: '100%', opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'linear-gradient(90deg, transparent, #38F2FF, #FFFFFF, #38F2FF, transparent)',
                  boxShadow: '0 0 18px #38F2FF',
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1.15rem',
              }}
            >
              <div>
                <div
                  className="font-mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.72rem',
                    color: '#5EF7FF',
                    letterSpacing: '0.1em',
                    marginBottom: '0.45rem',
                  }}
                >
                  <Cpu size={14} />
                  {spec.moduleCode} · {spec.chartType.toUpperCase()}
                </div>

                <h3
                  id="holo-chart-title"
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.35rem, 2.6vw, 1.85rem)',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    marginBottom: '0.25rem',
                  }}
                >
                  {spec.title}
                </h3>

                <p style={{ fontSize: '0.9rem', color: '#A5C3E8' }}>{spec.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close holographic chart"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'rgba(56, 242, 255, 0.1)',
                  border: '1px solid rgba(56, 242, 255, 0.35)',
                  color: '#5EF7FF',
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Main High-Definition Chart Surface */}
            <div
              style={{
                padding: 'clamp(1rem, 2.2vw, 1.45rem)',
                borderRadius: '18px',
                background: 'rgba(5, 16, 40, 0.65)',
                border: '1px solid rgba(56, 242, 255, 0.22)',
                marginBottom: '1.15rem',
              }}
            >
              <HolographicChartBody spec={spec} />
            </div>

            {/* Analytical Insight Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.65rem',
                padding: '0.85rem 1rem',
                borderRadius: '14px',
                background: 'rgba(56, 242, 255, 0.08)',
                border: '1px solid rgba(56, 242, 255, 0.22)',
                marginBottom: '0.85rem',
              }}
            >
              <Activity size={17} style={{ color: '#38F2FF', flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: '0.88rem', color: '#E4F1FF', lineHeight: 1.55 }}>{spec.insight}</p>
            </div>

            {/* Clear Sample Data Notice + Controls Hint */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.65rem',
                fontSize: '0.76rem',
                color: '#8EB3DC',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Info size={14} style={{ color: '#00C6B8' }} />
                {spec.sampleNotice} (not project performance metrics).
              </span>
              <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#5EF7FF' }}>
                <Sparkles size={13} />
                {openedBy === 'hover' ? 'Move pointer away or press ESC to collapse' : 'Tap outside or press ESC to close'}
              </span>
            </div>
          </motion.div>

          <style>{`
            @media (max-width: 680px) {
              .holo-split-grid {
                grid-template-columns: minmax(0, 1fr) !important;
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(overlayContent, document.body);
}
