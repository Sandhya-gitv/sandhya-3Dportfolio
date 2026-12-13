import { useCallback, useState, type MouseEvent } from 'react';

interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  isHovered: boolean;
}

const INITIAL_TILT: TiltState = {
  rotateX: 0,
  rotateY: 0,
  glareX: 50,
  glareY: 50,
  isHovered: false,
};

export function useTilt(maxDegrees = 8, disabled = false) {
  const [tilt, setTilt] = useState<TiltState>(INITIAL_TILT);

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (disabled) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * (maxDegrees * 2);
      const rotateX = (0.5 - y) * (maxDegrees * 2);

      setTilt({
        rotateX,
        rotateY,
        glareX: x * 100,
        glareY: y * 100,
        isHovered: true,
      });
    },
    [disabled, maxDegrees]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt(INITIAL_TILT);
  }, []);

  const tiltStyle = {
    transform: `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) scale3d(${tilt.isHovered && !disabled ? '1.015, 1.015, 1.015' : '1, 1, 1'})`,
    transition: tilt.isHovered
      ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
      : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return {
    tilt,
    tiltStyle,
    handleMouseMove,
    handleMouseLeave,
  };
}
