import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  hasHalo: boolean;
  hasCross: boolean;
  haloColor: string;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
}

interface StarfieldBackgroundProps {
  theme: 'dark' | 'light';
}

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function StarfieldBackground({ theme }: StarfieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rand = createSeededRandom(20280414);
    const starCount = isMobile ? 520 : 1280;
    const dustCount = isMobile ? 18 : 42;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const starPalette = ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#F3F8FF', '#E2F3FF', '#DDF7FF'];
    const haloPalette = [
      'rgba(255, 255, 255, 0.34)',
      'rgba(0, 217, 255, 0.28)',
      'rgba(125, 165, 255, 0.28)',
      'rgba(167, 139, 250, 0.22)',
    ];

    const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
      const isHero = i < (isMobile ? 8 : 20);
      const hasHalo = isHero || i < (isMobile ? 22 : 58);
      return {
        x: rand(),
        y: rand(),
        r: isHero ? 1.55 + rand() * 0.9 : hasHalo ? 1.15 + rand() * 0.7 : 0.45 + rand() * 1.15,
        baseAlpha: isHero ? 0.88 + rand() * 0.12 : hasHalo ? 0.7 + rand() * 0.28 : 0.38 + rand() * 0.58,
        twinkleSpeed: 0.45 + rand() * 1.75,
        phase: rand() * Math.PI * 2,
        color: starPalette[Math.floor(rand() * starPalette.length)],
        hasHalo,
        hasCross: isHero,
        haloColor: haloPalette[i % haloPalette.length],
      };
    });

    const dust: DustParticle[] = Array.from({ length: dustCount }, (_, i) => ({
      x: rand(),
      y: rand(),
      vx: (rand() - 0.5) * 0.00004,
      vy: -(0.00003 + rand() * 0.00005),
      r: 0.8 + rand() * 1.3,
      alpha: 0.28 + rand() * 0.42,
      color: i % 3 === 0 ? '#00D9FF' : i % 3 === 1 ? '#FFFFFF' : '#A78BFA',
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);
      if (theme === 'light') {
        return;
      }

      const t = now * 0.001;

      // Subtle deep-space atmospheric nebula glows
      const glowA = ctx.createRadialGradient(width * 0.78, height * 0.22, 0, width * 0.78, height * 0.22, width * 0.5);
      glowA.addColorStop(0, 'rgba(88, 56, 198, 0.16)');
      glowA.addColorStop(0.55, 'rgba(14, 38, 86, 0.08)');
      glowA.addColorStop(1, 'rgba(5, 11, 28, 0)');
      ctx.fillStyle = glowA;
      ctx.fillRect(0, 0, width, height);

      const glowB = ctx.createRadialGradient(width * 0.22, height * 0.72, 0, width * 0.22, height * 0.72, width * 0.45);
      glowB.addColorStop(0, 'rgba(0, 175, 235, 0.11)');
      glowB.addColorStop(0.6, 'rgba(32, 22, 92, 0.06)');
      glowB.addColorStop(1, 'rgba(5, 11, 28, 0)');
      ctx.fillStyle = glowB;
      ctx.fillRect(0, 0, width, height);

      // Render stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = s.x * width;
        const sy = s.y * height;

        const twinkle = reducedMotion
          ? 1
          : 0.68 + 0.32 * Math.sin(t * s.twinkleSpeed + s.phase);
        const alpha = Math.min(1, s.baseAlpha * twinkle);

        if (s.hasHalo) {
          const haloRadius = s.hasCross ? s.r * 9 : s.r * 5.2;
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, haloRadius);
          grad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.65).toFixed(3)})`);
          grad.addColorStop(0.32, s.haloColor);
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (s.hasCross) {
          const rayLen = s.r * (6.5 + (reducedMotion ? 0 : 1.8 * Math.sin(t * 1.4 + s.phase)));
          ctx.save();
          ctx.globalAlpha = alpha * 0.72;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(sx - rayLen, sy);
          ctx.lineTo(sx + rayLen, sy);
          ctx.moveTo(sx, sy - rayLen);
          ctx.lineTo(sx, sy + rayLen);
          ctx.stroke();
          ctx.restore();
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render slow drifting cosmic particles
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        if (!reducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y < -0.02) p.y = 1.02;
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    if (reducedMotion) {
      drawFrame(lastTime, 0);
    } else {
      const loop = (now: number) => {
        if (!document.hidden) {
          const dt = Math.min(now - lastTime, 60);
          drawFrame(now, dt);
        }
        lastTime = now;
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isMobile, reducedMotion, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
