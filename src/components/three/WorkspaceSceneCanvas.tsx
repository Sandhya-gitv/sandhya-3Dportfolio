import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function createMainDashboardTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Deep navy background
  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#071426');
  bg.addColorStop(1, '#0C1E3B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  // Subtle grid
  ctx.strokeStyle = 'rgba(0, 217, 255, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 32; x < 1024; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 576);
    ctx.stroke();
  }
  for (let y = 32; y < 576; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Top Header Bar
  ctx.fillStyle = 'rgba(11, 25, 48, 0.9)';
  ctx.fillRect(0, 0, 1024, 54);
  ctx.fillStyle = '#00D9FF';
  ctx.fillRect(0, 52, 1024, 2);

  ctx.fillStyle = '#F5F8FF';
  ctx.font = 'bold 20px Inter, sans-serif';
  ctx.fillText('POWER BI // ANALYTICAL WORKSPACE', 28, 34);

  const pills = ['SQL', 'PYTHON', 'POWER BI', 'EDA'];
  pills.forEach((pill, i) => {
    const px = 630 + i * 92;
    ctx.fillStyle = 'rgba(0, 217, 255, 0.14)';
    ctx.strokeStyle = 'rgba(0, 217, 255, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(px, 14, 80, 26, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#00D9FF';
    ctx.font = '600 12px monospace';
    ctx.fillText(pill, px + 15, 31);
  });

  // Top 3 Visual Summary Panels (with sparklines, no fake numbers)
  const cardColors = ['#00D9FF', '#00C6B8', '#8065FF'];
  const cardTitles = ['DISTRIBUTION', 'TREND VELOCITY', 'SEGMENT MIX'];
  for (let i = 0; i < 3; i++) {
    const x = 28 + i * 326;
    ctx.fillStyle = 'rgba(11, 28, 56, 0.85)';
    ctx.strokeStyle = 'rgba(0, 217, 255, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x, 76, 306, 98, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = cardColors[i];
    ctx.font = '600 12px monospace';
    ctx.fillText(cardTitles[i], x + 18, 102);

    // Sparkline
    ctx.strokeStyle = cardColors[i];
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let s = 0; s < 8; s++) {
      const sx = x + 22 + s * 36;
      const sy = 148 - ((Math.sin(s * 0.9 + i * 1.4) + 1) * 16 + (s % 2) * 6);
      if (s === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
  }

  // Main Left Chart Panel: Grouped Bar + Trend Line
  ctx.fillStyle = 'rgba(11, 28, 56, 0.85)';
  ctx.strokeStyle = 'rgba(0, 217, 255, 0.2)';
  ctx.beginPath();
  ctx.roundRect(28, 196, 610, 348, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F5F8FF';
  ctx.font = '600 15px Inter, sans-serif';
  ctx.fillText('MULTI-DIMENSIONAL CATEGORY ANALYSIS', 50, 228);

  const barHeights = [120, 175, 145, 225, 190, 250, 210, 265, 230, 275];
  barHeights.forEach((h, i) => {
    const bx = 56 + i * 56;
    const by = 505 - h;
    const grad = ctx.createLinearGradient(0, by, 0, 505);
    grad.addColorStop(0, i % 3 === 0 ? '#00D9FF' : i % 3 === 1 ? '#00C6B8' : '#8065FF');
    grad.addColorStop(1, 'rgba(7, 20, 38, 0.2)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(bx, by, 34, h, [6, 6, 0, 0]);
    ctx.fill();
  });

  // Smooth curve over bars
  ctx.strokeStyle = '#F5F8FF';
  ctx.lineWidth = 3;
  ctx.beginPath();
  barHeights.forEach((h, i) => {
    const cx = 73 + i * 56;
    const cy = 490 - h;
    if (i === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });
  ctx.stroke();

  // Main Right Chart Panel: Donut Ring + Horizontal Bars
  ctx.fillStyle = 'rgba(11, 28, 56, 0.85)';
  ctx.strokeStyle = 'rgba(128, 101, 255, 0.25)';
  ctx.beginPath();
  ctx.roundRect(658, 196, 338, 348, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F5F8FF';
  ctx.font = '600 15px Inter, sans-serif';
  ctx.fillText('FEATURE BREAKDOWN', 682, 228);

  const cx = 827;
  const cy = 330;
  const radius = 72;
  const segments = [
    { start: -Math.PI / 2, end: Math.PI * 0.45, color: '#00D9FF' },
    { start: Math.PI * 0.52, end: Math.PI * 1.05, color: '#00C6B8' },
    { start: Math.PI * 1.12, end: Math.PI * 1.44, color: '#8065FF' },
  ];
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  segments.forEach((seg) => {
    ctx.strokeStyle = seg.color;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, seg.start, seg.end);
    ctx.stroke();
  });

  // Horizontal progress visual bars
  const widths = [220, 175, 135];
  widths.forEach((w, i) => {
    const y = 442 + i * 30;
    ctx.fillStyle = 'rgba(245, 248, 255, 0.08)';
    ctx.beginPath();
    ctx.roundRect(684, y, 284, 12, 6);
    ctx.fill();

    ctx.fillStyle = cardColors[i];
    ctx.beginPath();
    ctx.roundRect(684, y, w, 12, 6);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSideSqlTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#071426';
  ctx.fillRect(0, 0, 768, 540);
  ctx.fillStyle = '#0D1F3C';
  ctx.fillRect(0, 0, 768, 48);
  ctx.fillStyle = '#8065FF';
  ctx.fillRect(0, 46, 768, 2);

  ctx.fillStyle = '#F5F8FF';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('SQL // QUERY & EDA PIPELINE', 24, 30);

  const lines = [
    { text: 'SELECT category, release_year,', color: '#00D9FF' },
    { text: '       COUNT(*) AS total_titles', color: '#F5F8FF' },
    { text: 'FROM catalog_records', color: '#00C6B8' },
    { text: 'WHERE status IS NOT NULL', color: '#8065FF' },
    { text: 'GROUP BY category, release_year', color: '#00D9FF' },
    { text: 'ORDER BY total_titles DESC;', color: '#F5F8FF' },
  ];
  ctx.font = '18px monospace';
  lines.forEach((line, idx) => {
    ctx.fillStyle = line.color;
    ctx.fillText(line.text, 28, 95 + idx * 32);
  });

  // Scatter plot panel below SQL
  ctx.fillStyle = 'rgba(11, 28, 56, 0.85)';
  ctx.strokeStyle = 'rgba(0, 217, 255, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(24, 300, 720, 212, 12);
  ctx.fill();
  ctx.stroke();

  const pts = [
    [70, 470], [125, 445], [160, 460], [210, 415], [260, 430],
    [320, 385], [370, 398], [430, 360], [490, 375], [560, 335], [640, 325],
  ];
  pts.forEach(([px, py], i) => {
    ctx.fillStyle = i % 2 === 0 ? '#00D9FF' : '#8065FF';
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSideForecastTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#071426';
  ctx.fillRect(0, 0, 768, 540);
  ctx.fillStyle = '#0D1F3C';
  ctx.fillRect(0, 0, 768, 48);
  ctx.fillStyle = '#00C6B8';
  ctx.fillRect(0, 46, 768, 2);

  ctx.fillStyle = '#F5F8FF';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('PYTHON // FORECAST & PATTERNS', 24, 30);

  // Grid
  ctx.strokeStyle = 'rgba(245, 248, 255, 0.08)';
  for (let y = 110; y <= 430; y += 64) {
    ctx.beginPath();
    ctx.moveTo(32, y);
    ctx.lineTo(736, y);
    ctx.stroke();
  }

  // Area curve
  const areaGrad = ctx.createLinearGradient(0, 120, 0, 440);
  areaGrad.addColorStop(0, 'rgba(0, 198, 184, 0.42)');
  areaGrad.addColorStop(1, 'rgba(0, 198, 184, 0.0)');
  ctx.fillStyle = areaGrad;
  ctx.beginPath();
  ctx.moveTo(42, 390);
  ctx.bezierCurveTo(180, 340, 290, 220, 420, 250);
  ctx.bezierCurveTo(540, 275, 620, 155, 722, 138);
  ctx.lineTo(722, 430);
  ctx.lineTo(42, 430);
  ctx.closePath();
  ctx.fill();

  // Stroke
  ctx.strokeStyle = '#00D9FF';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(42, 390);
  ctx.bezierCurveTo(180, 340, 290, 220, 420, 250);
  ctx.bezierCurveTo(540, 275, 620, 155, 722, 138);
  ctx.stroke();

  // Nodes
  [
    [42, 390],
    [230, 285],
    [420, 250],
    [580, 195],
    [722, 138],
  ].forEach(([nx, ny]) => {
    ctx.fillStyle = '#071426';
    ctx.strokeStyle = '#00C6B8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(nx, ny, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Footer pills
  ['CLEANING', 'FEATURES', 'FORECAST'].forEach((lbl, i) => {
    const x = 36 + i * 235;
    ctx.fillStyle = 'rgba(0, 217, 255, 0.1)';
    ctx.strokeStyle = 'rgba(0, 217, 255, 0.25)';
    ctx.beginPath();
    ctx.roundRect(x, 462, 210, 42, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F5F8FF';
    ctx.font = '600 14px monospace';
    ctx.fillText(lbl, x + 56, 488);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function WorkstationRig({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const prismRef = useRef<THREE.Mesh>(null);

  const mainTex = useMemo(() => createMainDashboardTexture(), []);
  const leftTex = useMemo(() => createSideSqlTexture(), []);
  const rightTex = useMemo(() => createSideForecastTexture(), []);

  useEffect(() => {
    return () => {
      mainTex?.dispose();
      leftTex?.dispose();
      rightTex?.dispose();
    };
  }, [mainTex, leftTex, rightTex]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      const targetY = -0.1 + state.pointer.x * 0.22;
      const targetX = 0.14 + state.pointer.y * 0.1;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.055);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.055);
    }
    if (prismRef.current) {
      prismRef.current.rotation.y += delta * 0.4;
      prismRef.current.rotation.x += delta * 0.22;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.32, 0]} rotation={[0.14, -0.1, 0]}>
      {/* Realistic 3D Desk Surface */}
      <group position={[0, -0.68, 0.3]}>
        <mesh receiveShadow>
          <boxGeometry args={[4.45, 0.09, 1.85]} />
          <meshStandardMaterial color="#0A172D" metalness={0.62} roughness={0.22} />
        </mesh>
        {/* Front glowing desk trim */}
        <mesh position={[0, 0.015, 0.93]}>
          <boxGeometry args={[4.42, 0.018, 0.016]} />
          <meshBasicMaterial color="#00D9FF" />
        </mesh>
        {/* Desk mat */}
        <mesh position={[0, 0.05, 0.26]}>
          <boxGeometry args={[2.15, 0.014, 0.84]} />
          <meshStandardMaterial color="#061020" roughness={0.65} metalness={0.2} />
        </mesh>
        {/* Keyboard chassis */}
        <mesh position={[-0.18, 0.072, 0.28]}>
          <boxGeometry args={[1.08, 0.032, 0.36]} />
          <meshStandardMaterial color="#122746" metalness={0.5} roughness={0.35} />
        </mesh>
        {/* Keyboard glow strip */}
        <mesh position={[-0.18, 0.09, 0.28]}>
          <boxGeometry args={[0.96, 0.008, 0.26]} />
          <meshStandardMaterial color="#0A1B36" emissive="#00D9FF" emissiveIntensity={0.28} />
        </mesh>
        {/* Wireless mouse */}
        <mesh position={[0.68, 0.072, 0.28]}>
          <boxGeometry args={[0.18, 0.035, 0.28]} />
          <meshStandardMaterial color="#152C4E" metalness={0.55} roughness={0.3} />
        </mesh>
        {/* Angled analytical tablet on right */}
        <group position={[1.45, 0.07, 0.12]} rotation={[0, -0.25, 0]}>
          <mesh>
            <boxGeometry args={[0.66, 0.025, 0.46]} />
            <meshStandardMaterial color="#112442" metalness={0.6} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.016, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.58, 0.38]} />
            <meshBasicMaterial color="#0A2847" />
          </mesh>
        </group>
      </group>

      {/* Monitor Mount & Articulated Arm */}
      <group position={[0, -0.18, -0.3]}>
        <mesh position={[0, -0.42, 0]}>
          <boxGeometry args={[0.85, 0.04, 0.46]} />
          <meshStandardMaterial color="#132A4D" metalness={0.78} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0.02, -0.06]}>
          <cylinderGeometry args={[0.055, 0.07, 0.88, 16]} />
          <meshStandardMaterial color="#1A355E" metalness={0.82} roughness={0.22} />
        </mesh>
      </group>

      {/* Center Main Power BI Dashboard Monitor */}
      <group position={[0, 0.48, -0.16]}>
        {/* Aluminum bezel */}
        <mesh>
          <boxGeometry args={[2.56, 1.48, 0.07]} />
          <meshStandardMaterial color="#0D1F3C" metalness={0.68} roughness={0.25} />
        </mesh>
        {/* High-res CanvasTexture Screen */}
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[2.42, 1.35]} />
          {mainTex ? (
            <meshBasicMaterial map={mainTex} />
          ) : (
            <meshStandardMaterial color="#071426" emissive="#0B2A4D" />
          )}
        </mesh>
        {/* Top ambient light bar */}
        <mesh position={[0, 0.745, 0.02]}>
          <boxGeometry args={[2.5, 0.016, 0.02]} />
          <meshBasicMaterial color="#00D9FF" />
        </mesh>
      </group>

      {/* Left Floating SQL / EDA Monitor */}
      <Float speed={1.45} rotationIntensity={0.08} floatIntensity={0.14}>
        <group position={[-1.88, 0.44, 0.24]} rotation={[0, 0.48, 0]}>
          <mesh>
            <boxGeometry args={[1.38, 0.98, 0.05]} />
            <meshStandardMaterial color="#0D1F3C" metalness={0.65} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.28, 0.88]} />
            {leftTex ? (
              <meshBasicMaterial map={leftTex} />
            ) : (
              <meshStandardMaterial color="#071426" emissive="#12214A" />
            )}
          </mesh>
        </group>
      </Float>

      {/* Right Floating Forecast Monitor */}
      <Float speed={1.35} rotationIntensity={0.08} floatIntensity={0.14}>
        <group position={[1.88, 0.44, 0.24]} rotation={[0, -0.48, 0]}>
          <mesh>
            <boxGeometry args={[1.38, 0.98, 0.05]} />
            <meshStandardMaterial color="#0D1F3C" metalness={0.65} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.28, 0.88]} />
            {rightTex ? (
              <meshBasicMaterial map={rightTex} />
            ) : (
              <meshStandardMaterial color="#071426" emissive="#0B2E3C" />
            )}
          </mesh>
        </group>
      </Float>

      {/* Floating 3D Analytical Accent Prism */}
      <mesh ref={prismRef} position={[1.45, 1.32, 0.15]}>
        <octahedronGeometry args={[0.19, 0]} />
        <meshStandardMaterial color="#00D9FF" emissive="#8065FF" emissiveIntensity={0.55} wireframe />
      </mesh>
    </group>
  );
}

function WorkspaceFallback() {
  return (
    <div
      className="glass-panel"
      style={{
        height: '100%',
        minHeight: '340px',
        borderRadius: '22px',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <div>
        <div className="tag-pill" style={{ marginBottom: '0.75rem' }}>
          3D DIGITAL WORKSPACE
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          SQL · Python · Power BI · Excel Analytical Workstation
        </p>
      </div>
    </div>
  );
}

export function WorkspaceSceneCanvas() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <WebGLErrorBoundary fallback={<WorkspaceFallback />}>
      <div
        style={{
          width: '100%',
          height: 'clamp(330px, 40vw, 440px)',
          borderRadius: '24px',
          overflow: 'hidden',
          border: '1px solid var(--border-glass)',
          background:
            'radial-gradient(circle at 50% 40%, rgba(0, 217, 255, 0.13) 0%, rgba(11, 25, 48, 0.82) 60%, rgba(7, 20, 38, 0.96) 100%)',
          boxShadow: 'var(--shadow-glass)',
          position: 'relative',
        }}
      >
        <Canvas
          dpr={[1, 1.65]}
          camera={{ position: [0, 0.48, isMobile ? 6.75 : 6.05], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.95} />
          <directionalLight position={[3, 5, 4]} intensity={1.45} color="#F5F8FF" />
          <pointLight position={[4, 3, 4]} intensity={1.9} color="#00D9FF" />
          <pointLight position={[-4, 2, 3]} intensity={1.5} color="#8065FF" />
          <pointLight position={[0, -2, 3]} intensity={1.1} color="#00C6B8" />
          <WorkstationRig reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
