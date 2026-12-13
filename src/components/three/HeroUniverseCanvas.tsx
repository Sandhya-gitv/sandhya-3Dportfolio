import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import type { HeroChartVariant } from '../../data/heroCharts';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

interface HeroUniverseCanvasProps {
  activeChart: HeroChartVariant | null;
  hoveredChart: HeroChartVariant | null;
  isSphereHovered: boolean;
  onChartHoverStart: (variant: HeroChartVariant) => void;
  onChartHoverEnd: (variant: HeroChartVariant) => void;
  onActivateChart: (variant: HeroChartVariant) => void;
  onSphereHoverStart: () => void;
  onSphereHoverEnd: () => void;
  onSphereToggleTouch: () => void;
  onClearAllHovers: () => void;
}

interface UniverseSceneProps extends HeroUniverseCanvasProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

type PanelVariant = HeroChartVariant | 'analytics-combo';

// Shared no-op raycast disables hit testing on decorative lines, sprites, particles, and glow layers
const NOOP_RAYCAST: THREE.Object3D['raycast'] = () => {};

function generateFibonacciNodes(count: number, radius: number): THREE.Vector3[] {
  const nodes: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    nodes.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return nodes;
}

function createRadialGlowTexture(
  inner: string,
  mid: string,
  outer: string
): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, mid);
  grad.addColorStop(0.72, outer);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const BORDER_PALETTE: Record<PanelVariant, string> = {
  'bar-cyan': '#38F2FF',
  'gauge-dial': '#60A5FA',
  'kpi-trend': '#38F2FF',
  'donut-ring': '#38F2FF',
  'histogram-pink': '#FF5CA8',
  'kpi-dual-purple': '#C084FC',
  'line-magenta': '#38F2FF',
  'analytics-combo': '#818CF8',
  'bottom-bar-donut': '#60A5FA',
  'kpi-metric-badge': '#FF5CA8',
};

function createPanelTexture(variant: PanelVariant): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  const isWide =
    variant === 'kpi-dual-purple' ||
    variant === 'analytics-combo' ||
    variant === 'bottom-bar-donut';
  const isSquare = variant === 'donut-ring' || variant === 'gauge-dial';
  const isPill = variant === 'kpi-metric-badge';

  canvas.width = isWide ? 640 : isPill ? 520 : isSquare ? 380 : 520;
  canvas.height = isWide ? 360 : isPill ? 210 : isSquare ? 360 : 340;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const w = canvas.width;
  const h = canvas.height;
  const borderCol = BORDER_PALETTE[variant];

  // Bright holographic translucent glass surface
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, 'rgba(18, 52, 124, 0.8)');
  bgGrad.addColorStop(0.55, 'rgba(32, 42, 118, 0.74)');
  bgGrad.addColorStop(1, 'rgba(72, 30, 124, 0.76)');

  ctx.save();
  ctx.shadowColor = borderCol;
  ctx.shadowBlur = 20;
  ctx.fillStyle = bgGrad;
  ctx.beginPath();
  ctx.roundRect(10, 10, w - 20, h - 20, 20);
  ctx.fill();
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // Inner bright highlight rim
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(15, 15, w - 30, h - 30, 16);
  ctx.stroke();

  // Header strip
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.roundRect(24, 24, w - 48, 28, 8);
  ctx.fill();

  ['#38F2FF', '#C084FC', '#FF5CA8'].forEach((dot, idx) => {
    ctx.fillStyle = dot;
    ctx.beginPath();
    ctx.arc(42 + idx * 15, 38, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  if (variant === 'bar-cyan') {
    ctx.fillStyle = '#E0F7FF';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('DATA VOLUME', 98, 43);

    const heights = [82, 138, 104, 174, 146, 204, 164, 218, 184, 148];
    heights.forEach((bh, i) => {
      const bx = 42 + i * 44;
      const by = h - 36 - bh;
      const g = ctx.createLinearGradient(0, by, 0, h - 36);
      g.addColorStop(0, i % 3 === 0 ? '#5EF7FF' : i % 3 === 1 ? '#2DD4BF' : '#A78BFA');
      g.addColorStop(1, 'rgba(56, 242, 255, 0.25)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(bx, by, 28, bh, [6, 6, 0, 0]);
      ctx.fill();
    });
  } else if (variant === 'gauge-dial') {
    const cx = w / 2;
    const cy = h / 2 + 16;
    ctx.lineWidth = 24;
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.arc(cx, cy, 98, Math.PI * 0.78, Math.PI * 2.22);
    ctx.stroke();

    const g = ctx.createLinearGradient(cx - 98, cy, cx + 98, cy);
    g.addColorStop(0, '#38F2FF');
    g.addColorStop(0.55, '#818CF8');
    g.addColorStop(1, '#FF5CA8');
    ctx.strokeStyle = g;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, 98, Math.PI * 0.78, Math.PI * 1.9);
    ctx.stroke();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 62, cy - 46);
    ctx.stroke();

    ctx.fillStyle = '#38F2FF';
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 'kpi-trend') {
    ctx.fillStyle = '#E0F7FF';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('KPI // 24.8K', 98, 43);

    // Mini decorative KPI numeral + trend sparkline + bars
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('87.4%', 38, 114);

    ctx.fillStyle = '#38F2FF';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('+14.2% INDEX', 188, 108);

    ctx.strokeStyle = '#38F2FF';
    ctx.lineWidth = 4.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(42, 188);
    ctx.lineTo(132, 162);
    ctx.lineTo(222, 182);
    ctx.lineTo(318, 142);
    ctx.lineTo(458, 154);
    ctx.stroke();

    const bars = [48, 76, 58, 94, 72, 106, 84, 64];
    bars.forEach((bh, i) => {
      ctx.fillStyle = i % 2 === 0 ? '#38F2FF' : '#C084FC';
      ctx.beginPath();
      ctx.roundRect(44 + i * 54, h - 34 - bh, 34, bh, [4, 4, 0, 0]);
      ctx.fill();
    });
  } else if (variant === 'donut-ring') {
    const cx = w / 2;
    const cy = h / 2 + 12;
    ctx.lineWidth = 34;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.arc(cx, cy, 94, 0, Math.PI * 2);
    ctx.stroke();

    const arcs = [
      { s: -Math.PI / 2, e: Math.PI * 0.45, c: '#38F2FF' },
      { s: Math.PI * 0.54, e: Math.PI * 1.12, c: '#FF5CA8' },
      { s: Math.PI * 1.2, e: Math.PI * 1.44, c: '#A855F7' },
    ];
    ctx.lineCap = 'round';
    arcs.forEach((a) => {
      ctx.strokeStyle = a.c;
      ctx.beginPath();
      ctx.arc(cx, cy, 94, a.s, a.e);
      ctx.stroke();
    });

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('76%', cx, cy + 12);
    ctx.textAlign = 'left';
  } else if (variant === 'histogram-pink') {
    ctx.fillStyle = '#FFE4F2';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('DISTRIBUTION', 98, 43);

    const bars = [58, 98, 74, 134, 112, 158, 144, 182, 162, 198, 168, 134];
    bars.forEach((bh, i) => {
      const bx = 42 + i * 37;
      const by = h - 36 - bh;
      ctx.fillStyle = i % 2 === 0 ? '#FF5CA8' : '#38F2FF';
      ctx.beginPath();
      ctx.roundRect(bx, by, 23, bh, [5, 5, 0, 0]);
      ctx.fill();
    });
  } else if (variant === 'kpi-dual-purple') {
    ctx.fillStyle = '#F3E8FF';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('INSIGHT STUDIO // TELEMETRY', 102, 44);

    [0, 1].forEach((col) => {
      const x = 32 + col * 292;
      ctx.fillStyle = 'rgba(20, 34, 96, 0.78)';
      ctx.strokeStyle = col === 0 ? '#38F2FF' : '#FF5CA8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(x, 72, 276, 252, 16);
      ctx.fill();
      ctx.stroke();

      const cx = x + 138;
      const cy = 180;
      ctx.lineWidth = 22;
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.arc(cx, cy, 62, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = col === 0 ? '#38F2FF' : '#FF5CA8';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, 62, -Math.PI / 2, col === 0 ? Math.PI * 0.68 : Math.PI * 0.92);
      ctx.stroke();

      ctx.strokeStyle = '#C084FC';
      ctx.beginPath();
      ctx.arc(cx, cy, 62, Math.PI * 0.82, Math.PI * 1.38);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(col === 0 ? '92%' : '64%', cx, cy + 10);
      ctx.textAlign = 'left';

      ctx.fillStyle = col === 0 ? '#38F2FF' : '#FF5CA8';
      ctx.beginPath();
      ctx.roundRect(x + 44, 282, 134, 11, 5.5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.beginPath();
      ctx.roundRect(x + 184, 282, 50, 11, 5.5);
      ctx.fill();
    });
  } else if (variant === 'line-magenta') {
    ctx.fillStyle = '#E0F7FF';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('TREND SERIES', 98, 43);

    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.5;
    for (let y = 92; y <= 278; y += 46) {
      ctx.beginPath();
      ctx.moveTo(36, y);
      ctx.lineTo(w - 36, y);
      ctx.stroke();
    }

    const pts1 = [
      [42, 255], [96, 202], [156, 232], [216, 156], [280, 184], [344, 122], [410, 146], [474, 94],
    ];
    const pts2 = [
      [42, 272], [96, 242], [156, 192], [216, 214], [280, 138], [344, 168], [410, 108], [474, 126],
    ];

    [
      { pts: pts2, col: '#FF5CA8' },
      { pts: pts1, col: '#38F2FF' },
    ].forEach(({ pts, col }) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.stroke();

      pts.forEach(([px, py]) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  } else if (variant === 'analytics-combo') {
    ctx.fillStyle = '#E0F7FF';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('ANALYTICAL MATRIX', 102, 44);

    for (let r = 0; r < 5; r++) {
      const y = 78 + r * 48;
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.roundRect(30, y, 208, 32, 8);
      ctx.fill();
      ctx.fillStyle = r % 2 === 0 ? '#38F2FF' : '#FF5CA8';
      ctx.beginPath();
      ctx.roundRect(42, y + 10, 125 - r * 14, 12, 6);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(18, 36, 94, 0.78)';
    ctx.strokeStyle = 'rgba(56, 242, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(260, 74, 350, 252, 16);
    ctx.fill();
    ctx.stroke();

    const barH = [62, 98, 80, 134, 116, 158, 140, 174];
    barH.forEach((bh, i) => {
      const bx = 282 + i * 39;
      ctx.fillStyle = i % 2 === 0 ? '#38F2FF' : '#C084FC';
      ctx.beginPath();
      ctx.roundRect(bx, 304 - bh, 24, bh, [4, 4, 0, 0]);
      ctx.fill();
    });
  } else if (variant === 'bottom-bar-donut') {
    ctx.fillStyle = '#E0F7FF';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('SEGMENT OVERVIEW', 102, 44);

    const barH = [66, 102, 84, 138, 118, 158, 132];
    barH.forEach((bh, i) => {
      ctx.fillStyle = i % 2 === 0 ? '#38F2FF' : '#2DD4BF';
      ctx.beginPath();
      ctx.roundRect(42 + i * 44, 304 - bh, 28, bh, [5, 5, 0, 0]);
      ctx.fill();
    });

    const cx = 492;
    const cy = 200;
    ctx.fillStyle = '#38F2FF';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 78, 0, Math.PI * 0.92);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FF5CA8';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 78, Math.PI * 0.92, Math.PI * 1.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#A855F7';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 78, Math.PI * 1.5, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
  } else {
    // kpi-metric-badge
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 48px sans-serif';
    ctx.fillText('142.6K', 42, 135);
    ctx.fillStyle = '#38F2FF';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('SIGNALS', 278, 130);
    ctx.fillStyle = '#FF5CA8';
    ctx.beginPath();
    ctx.roundRect(42, 158, 220, 12, 6);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function FloatingDashboardPanel({
  variant,
  position,
  rotation = [0, 0, 0],
  size = [1.2, 0.75],
  floatSpeed = 1.4,
  isHovered = false,
  isActive = false,
  hasAnyActive = false,
  isSphereFocused = false,
  reducedMotion = false,
  onHoverStart,
  onHoverEnd,
  onActivate,
}: {
  variant: HeroChartVariant;
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
  floatSpeed?: number;
  isHovered?: boolean;
  isActive?: boolean;
  hasAnyActive?: boolean;
  isSphereFocused?: boolean;
  reducedMotion?: boolean;
  onHoverStart?: (variant: HeroChartVariant) => void;
  onHoverEnd?: (variant: HeroChartVariant) => void;
  onActivate?: (variant: HeroChartVariant) => void;
}) {
  const texture = useMemo(() => createPanelTexture(variant), [variant]);
  const borderCol = BORDER_PALETTE[variant];

  const groupRef = useRef<THREE.Group>(null);
  const planeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const slabMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const edgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const progressBarRef = useRef<THREE.Mesh>(null);
  const hoverElapsedRef = useRef(0);

  const boxGeo = useMemo(() => new THREE.BoxGeometry(size[0], size[1], 0.045), [size]);
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(boxGeo), [boxGeo]);

  useEffect(() => {
    return () => {
      texture?.dispose();
      boxGeo.dispose();
      edgesGeo.dispose();
    };
  }, [texture, boxGeo, edgesGeo]);

  useFrame((_, delta) => {
    if (isHovered && !isActive && !isSphereFocused) {
      hoverElapsedRef.current = Math.min(2, hoverElapsedRef.current + delta);
    } else {
      hoverElapsedRef.current = 0;
    }

    if (progressBarRef.current) {
      const progress = isHovered && !isActive && !isSphereFocused ? hoverElapsedRef.current / 2 : 0;
      progressBarRef.current.scale.x = Math.max(0.001, progress);
      progressBarRef.current.visible = progress > 0.01;
    }

    const dimmedByChart = hasAnyActive && !isActive;
    const recessedBySphere = isSphereFocused && !isActive && !hasAnyActive;

    const targetScale = isActive ? 1.12 : isHovered ? 1.07 : recessedBySphere ? 0.94 : 1;
    const targetX = recessedBySphere ? position[0] * 1.12 : position[0];
    const targetZ = isActive
      ? position[2] + 0.35
      : isHovered
        ? position[2] + 0.16
        : recessedBySphere
          ? position[2] - 0.48
          : position[2];
    const targetOpacity = dimmedByChart ? 0.34 : recessedBySphere ? 0.4 : 0.98;
    const lerpSpeed = reducedMotion ? 1 : 0.14;

    if (groupRef.current) {
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, lerpSpeed);
      groupRef.current.scale.set(s, s, s);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, lerpSpeed);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, lerpSpeed);
    }
    if (planeMatRef.current) {
      planeMatRef.current.opacity = THREE.MathUtils.lerp(planeMatRef.current.opacity, targetOpacity, lerpSpeed);
    }
    if (slabMatRef.current) {
      slabMatRef.current.opacity = THREE.MathUtils.lerp(
        slabMatRef.current.opacity,
        dimmedByChart || recessedBySphere ? 0.16 : 0.48,
        lerpSpeed
      );
      slabMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        slabMatRef.current.emissiveIntensity,
        isHovered || isActive ? 0.38 : 0.14,
        lerpSpeed
      );
    }
    if (edgeMatRef.current) {
      edgeMatRef.current.opacity = THREE.MathUtils.lerp(
        edgeMatRef.current.opacity,
        dimmedByChart || recessedBySphere ? 0.28 : isHovered || isActive ? 1 : 0.85,
        lerpSpeed
      );
    }
  });

  if (!texture) return null;

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.pointerType === 'touch') return;
    if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
    onHoverStart?.(variant);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.pointerType === 'touch') return;
    if (typeof document !== 'undefined') document.body.style.cursor = '';
    onHoverEnd?.(variant);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onActivate?.(variant);
  };

  return (
    <Float speed={reducedMotion ? 0 : floatSpeed} rotationIntensity={0.08} floatIntensity={0.2}>
      <group ref={groupRef} position={position} rotation={rotation}>
        {/* Exact-bounds interactive slab mesh: only this single mesh handles raycast events */}
        <mesh
          geometry={boxGeo}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <meshStandardMaterial
            ref={slabMatRef}
            color="#0C224E"
            emissive={borderCol}
            emissiveIntensity={0.14}
            transparent
            opacity={0.48}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>

        {/* Glowing 3D Neon Edge Frame (raycast disabled to prevent Line.threshold inflation) */}
        <lineSegments geometry={edgesGeo} raycast={NOOP_RAYCAST}>
          <lineBasicMaterial ref={edgeMatRef} color={borderCol} transparent opacity={0.85} />
        </lineSegments>

        {/* Front Crisp Chart Texture (raycast disabled so pointer events never double-fire on children) */}
        <mesh position={[0, 0, 0.025]} raycast={NOOP_RAYCAST}>
          <planeGeometry args={size} />
          <meshBasicMaterial ref={planeMatRef} map={texture} transparent opacity={0.98} />
        </mesh>

        {/* 2-Second JARVIS Hover Lock Progress Bar */}
        <mesh
          ref={progressBarRef}
          position={[0, -size[1] / 2 - 0.032, 0.03]}
          visible={false}
          raycast={NOOP_RAYCAST}
        >
          <planeGeometry args={[size[0] * 0.92, 0.024]} />
          <meshBasicMaterial color="#38F2FF" transparent opacity={0.95} />
        </mesh>
      </group>
    </Float>
  );
}

function FresnelAtmosphere({ radius }: { radius: number }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          colorA: { value: new THREE.Color('#38F2FF') },
          colorB: { value: new THREE.Color('#FF5CA8') },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewDir = normalize(-mvPosition.xyz);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 colorA;
          uniform vec3 colorB;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 1.9);
            vec3 col = mix(colorA, colorB, 0.25 + 0.35 * vNormal.y);
            gl_FragColor = vec4(col, fresnel * 0.95);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.FrontSide,
      }),
    []
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  return (
    <mesh material={material} raycast={NOOP_RAYCAST}>
      <sphereGeometry args={[radius, 44, 44]} />
    </mesh>
  );
}

function PerspectiveFloorAndPedestal({ isMobile }: { isMobile: boolean }) {
  const horizonGlow = useMemo(
    () =>
      createRadialGlowTexture(
        'rgba(220, 250, 255, 0.95)',
        'rgba(0, 217, 255, 0.55)',
        'rgba(128, 101, 255, 0.25)'
      ),
    []
  );

  const floorGridPositions = useMemo(() => {
    const lines: number[] = [];
    const extent = isMobile ? 10 : 16;
    const step = 1.1;
    for (let x = -extent; x <= extent; x += step) {
      lines.push(x, 0, -extent, x, 0, extent);
    }
    for (let z = -extent; z <= extent; z += step) {
      lines.push(-extent, 0, z, extent, 0, z);
    }
    return new Float32Array(lines);
  }, [isMobile]);

  useEffect(() => {
    return () => {
      horizonGlow?.dispose();
    };
  }, [horizonGlow]);

  return (
    <group position={[0, -1.86, 0]}>
      {horizonGlow && (
        <mesh position={[0, 0.45, -2.4]} scale={[11.5, 3.6, 1]} raycast={NOOP_RAYCAST}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={horizonGlow}
            transparent
            opacity={0.72}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}

      <lineSegments position={[0, -0.1, 0]} raycast={NOOP_RAYCAST}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[floorGridPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#38BDF8" transparent opacity={0.42} />
      </lineSegments>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.095, 0]} raycast={NOOP_RAYCAST}>
        <circleGeometry args={[3.4, 64]} />
        <meshBasicMaterial color="#0E2E68" transparent opacity={0.62} />
      </mesh>

      <mesh position={[0, -0.04, 0]} raycast={NOOP_RAYCAST}>
        <cylinderGeometry args={[2.18, 2.38, 0.08, 64]} />
        <meshStandardMaterial color="#0F1D48" metalness={0.7} roughness={0.22} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} raycast={NOOP_RAYCAST}>
        <torusGeometry args={[2.2, 0.028, 12, 96]} />
        <meshBasicMaterial color="#A855F7" />
      </mesh>

      <mesh position={[0, 0.035, 0]} raycast={NOOP_RAYCAST}>
        <cylinderGeometry args={[1.72, 1.88, 0.075, 64]} />
        <meshStandardMaterial color="#132556" metalness={0.75} roughness={0.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.076, 0]} raycast={NOOP_RAYCAST}>
        <torusGeometry args={[1.74, 0.032, 12, 96]} />
        <meshBasicMaterial color="#FF6B9E" />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.084, 0]} raycast={NOOP_RAYCAST}>
        <torusGeometry args={[1.3, 0.026, 12, 96]} />
        <meshBasicMaterial color="#5EF7FF" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]} raycast={NOOP_RAYCAST}>
        <circleGeometry args={[1.28, 48]} />
        <meshBasicMaterial color="#38F2FF" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

function DataParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const sprite = useMemo(
    () =>
      createRadialGlowTexture(
        'rgba(255, 255, 255, 1)',
        'rgba(56, 242, 255, 0.85)',
        'rgba(236, 72, 153, 0.28)'
      ),
    []
  );

  useEffect(() => {
    return () => {
      sprite?.dispose();
    };
  }, [sprite]);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#38F2FF'),
      new THREE.Color('#FF5CA8'),
      new THREE.Color('#C084FC'),
    ];

    for (let i = 0; i < count; i++) {
      const radius = 2.0 + ((i * 43) % 100) / 18;
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - (2 * ((i + 0.5) / count)));

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta) * 1.45;
      pos[i * 3 + 1] = radius * Math.cos(phi) * 0.78;
      pos[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.85;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.032;
    }
  });

  return (
    <points ref={pointsRef} raycast={NOOP_RAYCAST}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        map={sprite ?? undefined}
        vertexColors
        transparent
        opacity={0.95}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function UniverseRig({
  isMobile,
  reducedMotion,
  activeChart,
  hoveredChart,
  isSphereHovered,
  onChartHoverStart,
  onChartHoverEnd,
  onActivateChart,
  onSphereHoverStart,
  onSphereHoverEnd,
  onSphereToggleTouch,
}: UniverseSceneProps) {
  const hasAnyActive = activeChart !== null;
  const isSphereActive = isSphereHovered && !activeChart && !hoveredChart;

  const rigRef = useRef<THREE.Group>(null);
  const sphereShowcaseRef = useRef<THREE.Group>(null);
  const globeGroupRef = useRef<THREE.Group>(null);
  const innerLatticeRef = useRef<THREE.Mesh>(null);
  const detailShellRef = useRef<THREE.Mesh>(null);
  const detailShellMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const detailEdgesMatRef = useRef<THREE.LineBasicMaterial>(null);
  const detailNodesMeshRef = useRef<THREE.InstancedMesh>(null);
  const detailNodeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringOuterRef = useRef<THREE.Group>(null);
  const ringMidRef = useRef<THREE.Group>(null);
  const ringInnerRef = useRef<THREE.Group>(null);
  const holoOrbitARef = useRef<THREE.Group>(null);
  const holoOrbitBRef = useRef<THREE.Group>(null);
  const holoOrbitAMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const holoOrbitBMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const spherePointLightRef = useRef<THREE.PointLight>(null);
  const detailMixRef = useRef(0);

  const coreGlowTex = useMemo(
    () =>
      createRadialGlowTexture(
        'rgba(255, 255, 255, 0.96)',
        'rgba(56, 242, 255, 0.7)',
        'rgba(59, 130, 246, 0.25)'
      ),
    []
  );

  useEffect(() => {
    return () => {
      coreGlowTex?.dispose();
    };
  }, [coreGlowTex]);

  const radius = 1.32;
  const nodeCount = isMobile ? 75 : 155;
  const detailNodeCount = isMobile ? 110 : 225;

  const { nodes, edgePositions } = useMemo(() => {
    const pts = generateFibonacciNodes(nodeCount, radius);
    const segments: number[] = [];
    const maxDist = isMobile ? 0.85 : 0.6;

    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(pts[i].x, pts[i].y, pts[i].z);
          segments.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      nodes: pts,
      edgePositions: new Float32Array(segments),
    };
  }, [isMobile, nodeCount]);

  // High-density holographic constellation revealed smoothly when hovering the central sphere
  const { detailNodes, detailEdgePositions } = useMemo(() => {
    const pts = generateFibonacciNodes(detailNodeCount, radius * 1.015);
    const segments: number[] = [];
    const maxDist = isMobile ? 0.68 : 0.49;

    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(pts[i].x, pts[i].y, pts[i].z);
          segments.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      detailNodes: pts,
      detailEdgePositions: new Float32Array(segments),
    };
  }, [isMobile, detailNodeCount]);

  const crosshairPositions = useMemo(
    () =>
      new Float32Array([
        -2.25, 0, 0, 2.25, 0, 0,
        0, -2.1, 0, 0, 2.25, 0,
      ]),
    []
  );

  useEffect(() => {
    const mesh = detailNodesMeshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const palette = ['#FFFFFF', '#38F2FF', '#60A5FA', '#7DF9FF'];

    detailNodes.forEach((pt, idx) => {
      dummy.position.copy(pt);
      const scale = idx % 4 === 0 ? 1.35 : 0.88;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      color.set(palette[idx % palette.length]);
      mesh.setColorAt(idx, color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [detailNodes]);

  useFrame((state, delta) => {
    const lerpSpeed = reducedMotion ? 1 : 0.085;
    const targetDetail = isSphereActive ? 1 : 0;
    detailMixRef.current = THREE.MathUtils.lerp(detailMixRef.current, targetDetail, lerpSpeed);
    const mix = detailMixRef.current;

    if (sphereShowcaseRef.current) {
      const targetScale = THREE.MathUtils.lerp(1, isMobile ? 1.34 : 1.52, mix);
      const targetPosZ = THREE.MathUtils.lerp(0, isMobile ? 0.8 : 1.12, mix);
      const targetPosX = THREE.MathUtils.lerp(0, isMobile ? 0 : -0.3, mix);
      sphereShowcaseRef.current.scale.setScalar(targetScale);
      sphereShowcaseRef.current.position.z = targetPosZ;
      sphereShowcaseRef.current.position.x = targetPosX;
    }

    if (detailShellMatRef.current) {
      detailShellMatRef.current.opacity = mix * 0.34;
    }
    if (detailEdgesMatRef.current) {
      detailEdgesMatRef.current.opacity = mix * 0.62;
    }
    if (detailNodeMatRef.current) {
      detailNodeMatRef.current.opacity = mix * 0.96;
    }
    if (holoOrbitAMatRef.current) {
      holoOrbitAMatRef.current.opacity = mix * 0.86;
    }
    if (holoOrbitBMatRef.current) {
      holoOrbitBMatRef.current.opacity = mix * 0.78;
    }
    if (spherePointLightRef.current) {
      spherePointLightRef.current.intensity = mix * 3.4;
    }

    if (!reducedMotion) {
      if (globeGroupRef.current) {
        globeGroupRef.current.rotation.y += delta * (0.14 + 0.38 * mix);
        globeGroupRef.current.rotation.x += delta * (0.022 + 0.045 * mix);
      }
      if (innerLatticeRef.current) {
        innerLatticeRef.current.rotation.y -= delta * (0.11 + 0.26 * mix);
        innerLatticeRef.current.rotation.z += delta * 0.08 * mix;
      }
      if (detailShellRef.current) {
        detailShellRef.current.rotation.y -= delta * (0.2 + 0.16 * mix);
        detailShellRef.current.rotation.z -= delta * 0.06 * mix;
      }
      if (ringOuterRef.current) {
        ringOuterRef.current.rotation.z += delta * (0.18 + 0.12 * mix);
        ringOuterRef.current.rotation.x = THREE.MathUtils.lerp(0, 0.32, mix);
      }
      if (ringMidRef.current) {
        ringMidRef.current.rotation.z -= delta * (0.24 + 0.14 * mix);
        ringMidRef.current.rotation.y = THREE.MathUtils.lerp(0, -0.36, mix);
      }
      if (ringInnerRef.current) {
        ringInnerRef.current.rotation.z += delta * (0.2 + 0.14 * mix);
        ringInnerRef.current.rotation.x = THREE.MathUtils.lerp(0, -0.28, mix);
      }
      if (holoOrbitARef.current) {
        holoOrbitARef.current.rotation.z += delta * 0.36;
      }
      if (holoOrbitBRef.current) {
        holoOrbitBRef.current.rotation.z -= delta * 0.32;
      }
    }

    if (rigRef.current) {
      // Dampen rig parallax subtly while hovering an individual target so hitboxes stay steady under the cursor
      const parallaxGain = hoveredChart || isSphereActive ? 0.35 : 1;
      const targetX = state.pointer.y * 0.1 * parallaxGain;
      const targetY = state.pointer.x * 0.15 * parallaxGain;
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetX, 0.05);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetY, 0.05);
    }
  });

  const handleSpherePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.pointerType === 'touch') return;
    if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
    onSphereHoverStart();
  };

  const handleSpherePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.pointerType === 'touch') return;
    if (typeof document !== 'undefined') document.body.style.cursor = '';
    onSphereHoverEnd();
  };

  const handleSphereClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const isTouch =
      'pointerType' in e.nativeEvent && (e.nativeEvent as PointerEvent).pointerType === 'touch';
    if (isMobile || isTouch) {
      onSphereToggleTouch();
    }
  };

  // Desktop: center-right at x=2.25 so icy-blue panel (x<=-0.57) never collides with dashboards!
  // Mobile: positioned lower to align cleanly inside the mobile 3D showcase spacer below the icy-blue panel!
  const rigPosition: [number, number, number] = isMobile ? [0, -1.05, -1.25] : [2.25, 0.04, -0.45];
  const rigScale = isMobile ? 0.56 : 0.84;

  return (
    <group ref={rigRef} position={rigPosition} scale={rigScale}>
      <PerspectiveFloorAndPedestal isMobile={isMobile} />

      {/* Fixed Exact-Bounds Hitbox for the Central Sphere (prevents feedback jitter while scaling) */}
      <mesh
        position={[0, 0.06, 0]}
        onPointerOver={handleSpherePointerOver}
        onPointerOut={handleSpherePointerOut}
        onClick={handleSphereClick}
      >
        <sphereGeometry args={[radius, 24, 24]} />
        <meshBasicMaterial transparent opacity={0} colorWrite={false} depthWrite={false} />
      </mesh>

      {/* Central Holographic Network Sphere Visual Assembly */}
      <group ref={sphereShowcaseRef} position={[0, 0.06, 0]}>
        <pointLight ref={spherePointLightRef} position={[0, 0.35, 2.1]} intensity={0} distance={6} color="#38F2FF" />

        {coreGlowTex && (
          <sprite scale={[3.3, 3.3, 1]} raycast={NOOP_RAYCAST}>
            <spriteMaterial
              map={coreGlowTex}
              transparent
              opacity={0.78}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </sprite>
        )}

        <mesh raycast={NOOP_RAYCAST}>
          <sphereGeometry args={[1.2, 36, 36]} />
          <meshBasicMaterial
            color="#0B4F9E"
            transparent
            opacity={0.34}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        <FresnelAtmosphere radius={1.38} />

        <group ref={globeGroupRef}>
          <mesh raycast={NOOP_RAYCAST}>
            <icosahedronGeometry args={[radius, 3]} />
            <meshBasicMaterial
              color="#38F2FF"
              wireframe
              transparent
              opacity={0.44}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          <lineSegments raycast={NOOP_RAYCAST}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[edgePositions, 3]} />
            </bufferGeometry>
            <lineBasicMaterial
              color="#7DF9FF"
              transparent
              opacity={0.78}
              blending={THREE.AdditiveBlending}
            />
          </lineSegments>

          {/* Enlarged-State Dense Network Edges & Luminous Node Constellation (1 Instanced Draw Call) */}
          <lineSegments raycast={NOOP_RAYCAST}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[detailEdgePositions, 3]} />
            </bufferGeometry>
            <lineBasicMaterial
              ref={detailEdgesMatRef}
              color="#38F2FF"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
            />
          </lineSegments>

          <instancedMesh
            ref={detailNodesMeshRef}
            args={[undefined, undefined, detailNodes.length]}
            raycast={NOOP_RAYCAST}
          >
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial
              ref={detailNodeMatRef}
              color="#FFFFFF"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </instancedMesh>

          {nodes.map((pos, idx) => {
            const isMajor = idx % 5 === 0;
            const haloCol = idx % 4 === 0 ? '#FF5CA8' : idx % 3 === 0 ? '#C084FC' : '#38F2FF';
            return (
              <group key={idx} position={[pos.x, pos.y, pos.z]}>
                <mesh raycast={NOOP_RAYCAST}>
                  <sphereGeometry args={[isMajor ? 0.042 : 0.026, 8, 8]} />
                  <meshBasicMaterial color="#FFFFFF" />
                </mesh>
                {isMajor && (
                  <mesh raycast={NOOP_RAYCAST}>
                    <sphereGeometry args={[0.082, 8, 8]} />
                    <meshBasicMaterial
                      color={haloCol}
                      transparent
                      opacity={0.58}
                      blending={THREE.AdditiveBlending}
                    />
                  </mesh>
                )}
              </group>
            );
          })}
        </group>

        {/* High-Resolution Holographic Geodesic Core Revealed on Sphere Hover */}
        <mesh ref={detailShellRef} raycast={NOOP_RAYCAST}>
          <icosahedronGeometry args={[1.22, 4]} />
          <meshBasicMaterial
            ref={detailShellMatRef}
            color="#60A5FA"
            wireframe
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh ref={innerLatticeRef} raycast={NOOP_RAYCAST}>
          <sphereGeometry args={[1.02, 22, 22]} />
          <meshBasicMaterial
            color="#60A5FA"
            wireframe
            transparent
            opacity={0.42}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <lineSegments raycast={NOOP_RAYCAST}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[crosshairPositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#7DF9FF" transparent opacity={0.55} />
        </lineSegments>

        {/* Concentric Orbital Rings */}
        <group ref={ringOuterRef}>
          <mesh raycast={NOOP_RAYCAST}>
            <torusGeometry args={[1.82, 0.025, 12, 110, Math.PI * 0.85]} />
            <meshBasicMaterial color="#C084FC" blending={THREE.AdditiveBlending} transparent opacity={0.9} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI]} raycast={NOOP_RAYCAST}>
            <torusGeometry args={[1.82, 0.025, 12, 110, Math.PI * 0.78]} />
            <meshBasicMaterial color="#38F2FF" blending={THREE.AdditiveBlending} transparent opacity={0.9} />
          </mesh>
          <mesh raycast={NOOP_RAYCAST}>
            <torusGeometry args={[1.95, 0.015, 10, 120]} />
            <meshBasicMaterial color="#FF5CA8" transparent opacity={0.75} blending={THREE.AdditiveBlending} />
          </mesh>
          <mesh position={[1.95, 0, 0]} raycast={NOOP_RAYCAST}>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[-1.95, 0, 0]} raycast={NOOP_RAYCAST}>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshBasicMaterial color="#38F2FF" />
          </mesh>
        </group>

        <group ref={ringMidRef}>
          <mesh rotation={[0, 0, 0.55]} raycast={NOOP_RAYCAST}>
            <torusGeometry args={[1.6, 0.028, 12, 96, Math.PI * 0.68]} />
            <meshBasicMaterial color="#FF6B9E" blending={THREE.AdditiveBlending} transparent opacity={0.95} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI + 0.55]} raycast={NOOP_RAYCAST}>
            <torusGeometry args={[1.6, 0.028, 12, 96, Math.PI * 0.62]} />
            <meshBasicMaterial color="#5EF7FF" blending={THREE.AdditiveBlending} transparent opacity={0.95} />
          </mesh>
          <mesh position={[0, 1.6, 0]} raycast={NOOP_RAYCAST}>
            <sphereGeometry args={[0.058, 10, 10]} />
            <meshBasicMaterial color="#FF5CA8" />
          </mesh>
        </group>

        <group ref={ringInnerRef}>
          <mesh rotation={[0, 0, -0.4]} raycast={NOOP_RAYCAST}>
            <torusGeometry args={[1.44, 0.018, 10, 96, Math.PI * 1.1]} />
            <meshBasicMaterial color="#7DF9FF" transparent opacity={0.78} blending={THREE.AdditiveBlending} />
          </mesh>
        </group>

        {/* Additional 3D Inclined Orbital Telemetry Rings during Sphere Focus */}
        <group ref={holoOrbitARef} rotation={[0.58, 0.42, 0]}>
          <mesh raycast={NOOP_RAYCAST}>
            <torusGeometry args={[1.68, 0.016, 10, 120]} />
            <meshBasicMaterial
              ref={holoOrbitAMatRef}
              color="#38F2FF"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
        <group ref={holoOrbitBRef} rotation={[-0.64, -0.38, 0]}>
          <mesh raycast={NOOP_RAYCAST}>
            <torusGeometry args={[1.86, 0.014, 10, 120]} />
            <meshBasicMaterial
              ref={holoOrbitBMatRef}
              color="#60A5FA"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      </group>

      {/* 3D Floating Glass Dashboard Slabs Surrounding the Central Sphere */}
      {isMobile ? (
        <>
          <FloatingDashboardPanel
            variant="bar-cyan"
            position={[-2.1, 1.1, 0.15]}
            rotation={[0, 0.2, 0]}
            size={[1.25, 0.78]}
            floatSpeed={1.3}
            isHovered={hoveredChart === 'bar-cyan'}
            isActive={activeChart === 'bar-cyan'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="kpi-dual-purple"
            position={[2.1, 1.05, 0.1]}
            rotation={[0, -0.2, 0]}
            size={[1.4, 0.8]}
            floatSpeed={1.45}
            isHovered={hoveredChart === 'kpi-dual-purple'}
            isActive={activeChart === 'kpi-dual-purple'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="donut-ring"
            position={[-2.05, -0.45, 0.22]}
            rotation={[0, 0.18, 0]}
            size={[0.92, 0.88]}
            floatSpeed={1.5}
            isHovered={hoveredChart === 'donut-ring'}
            isActive={activeChart === 'donut-ring'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="line-magenta"
            position={[2.15, -0.48, 0.18]}
            rotation={[0, -0.18, 0]}
            size={[1.22, 0.74]}
            floatSpeed={1.35}
            isHovered={hoveredChart === 'line-magenta'}
            isActive={activeChart === 'line-magenta'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
        </>
      ) : (
        <>
          {/* LEFT WING (5 distinct 3D slabs cleanly between icy-blue panel and sphere) */}
          <FloatingDashboardPanel
            variant="bar-cyan"
            position={[-2.35, 1.52, 0.1]}
            rotation={[0.04, 0.28, 0]}
            size={[1.24, 0.78]}
            floatSpeed={1.35}
            isHovered={hoveredChart === 'bar-cyan'}
            isActive={activeChart === 'bar-cyan'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="gauge-dial"
            position={[-1.48, 1.88, 0.26]}
            rotation={[0.05, 0.18, 0]}
            size={[0.74, 0.7]}
            floatSpeed={1.55}
            isHovered={hoveredChart === 'gauge-dial'}
            isActive={activeChart === 'gauge-dial'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="kpi-trend"
            position={[-2.42, 0.48, 0.08]}
            rotation={[0, 0.3, 0]}
            size={[1.2, 0.78]}
            floatSpeed={1.4}
            isHovered={hoveredChart === 'kpi-trend'}
            isActive={activeChart === 'kpi-trend'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="donut-ring"
            position={[-1.68, -0.12, 0.35]}
            rotation={[0, 0.22, 0]}
            size={[0.84, 0.8]}
            floatSpeed={1.45}
            isHovered={hoveredChart === 'donut-ring'}
            isActive={activeChart === 'donut-ring'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="histogram-pink"
            position={[-2.25, -0.92, 0.16]}
            rotation={[-0.04, 0.26, 0]}
            size={[1.22, 0.76]}
            floatSpeed={1.25}
            isHovered={hoveredChart === 'histogram-pink'}
            isActive={activeChart === 'histogram-pink'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />

          {/* RIGHT WING (4 distinct 3D slabs comfortably inside right 1440px edge) */}
          <FloatingDashboardPanel
            variant="kpi-metric-badge"
            position={[1.38, 1.98, 0.22]}
            rotation={[0.05, -0.16, 0]}
            size={[0.98, 0.42]}
            floatSpeed={1.6}
            isHovered={hoveredChart === 'kpi-metric-badge'}
            isActive={activeChart === 'kpi-metric-badge'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="kpi-dual-purple"
            position={[2.22, 1.25, 0.14]}
            rotation={[0.04, -0.26, 0]}
            size={[1.52, 0.88]}
            floatSpeed={1.4}
            isHovered={hoveredChart === 'kpi-dual-purple'}
            isActive={activeChart === 'kpi-dual-purple'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="line-magenta"
            position={[2.32, 0.15, 0.22]}
            rotation={[0, -0.28, 0]}
            size={[1.34, 0.82]}
            floatSpeed={1.3}
            isHovered={hoveredChart === 'line-magenta'}
            isActive={activeChart === 'line-magenta'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
          <FloatingDashboardPanel
            variant="bottom-bar-donut"
            position={[2.16, -0.94, 0.15]}
            rotation={[-0.04, -0.24, 0]}
            size={[1.44, 0.82]}
            floatSpeed={1.5}
            isHovered={hoveredChart === 'bottom-bar-donut'}
            isActive={activeChart === 'bottom-bar-donut'}
            hasAnyActive={hasAnyActive}
            isSphereFocused={isSphereActive}
            reducedMotion={reducedMotion}
            onHoverStart={onChartHoverStart}
            onHoverEnd={onChartHoverEnd}
            onActivate={onActivateChart}
          />
        </>
      )}

      <DataParticles count={isMobile ? 95 : 260} />
    </group>
  );
}

function HeroFallbackVisual() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: '380px',
          height: '380px',
          borderRadius: '999px',
          border: '1px solid rgba(56, 242, 255, 0.45)',
          background:
            'radial-gradient(circle, rgba(56, 242, 255, 0.3) 0%, rgba(236, 72, 153, 0.16) 48%, transparent 74%)',
          boxShadow: '0 0 90px rgba(56, 242, 255, 0.25)',
        }}
      />
    </div>
  );
}

export function HeroUniverseCanvas({
  activeChart,
  hoveredChart,
  isSphereHovered,
  onChartHoverStart,
  onChartHoverEnd,
  onActivateChart,
  onSphereHoverStart,
  onSphereHoverEnd,
  onSphereToggleTouch,
  onClearAllHovers,
}: HeroUniverseCanvasProps) {
  const isMobile = useMediaQuery('(max-width: 860px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.cursor = '';
      }
    };
  }, []);

  return (
    <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
      <div
        aria-hidden="true"
        onPointerLeave={onClearAllHovers}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'auto',
          touchAction: 'pan-y',
          zIndex: 0,
        }}
      >
        <Canvas
          dpr={[1, 1.65]}
          camera={{ position: [0, 0.22, isMobile ? 7.35 : 7.45], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onPointerMissed={() => {
            onClearAllHovers();
          }}
        >
          <ambientLight intensity={activeChart ? 0.55 : isSphereHovered ? 0.92 : 1.15} />
          <pointLight position={[4, 4, 5]} intensity={activeChart ? 1.3 : 2.6} color="#38F2FF" />
          <pointLight position={[-4, 2, 4]} intensity={activeChart ? 0.95 : 1.9} color="#A855F7" />
          <pointLight position={[2, -2, 4]} intensity={activeChart ? 0.85 : 1.8} color="#FF5CA8" />
          <UniverseRig
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            activeChart={activeChart}
            hoveredChart={hoveredChart}
            isSphereHovered={isSphereHovered}
            onChartHoverStart={onChartHoverStart}
            onChartHoverEnd={onChartHoverEnd}
            onActivateChart={onActivateChart}
            onSphereHoverStart={onSphereHoverStart}
            onSphereHoverEnd={onSphereHoverEnd}
            onSphereToggleTouch={onSphereToggleTouch}
            onClearAllHovers={onClearAllHovers}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
