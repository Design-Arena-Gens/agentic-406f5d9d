'use client';

import { useEffect, useRef } from 'react';

const COLOR_STOPS = [
  { color: [108, 71, 255], amplitude: 0.35 },
  { color: [27, 255, 228], amplitude: 0.28 },
  { color: [255, 138, 252], amplitude: 0.32 },
];

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let frame = 0;

    const resize = () => {
      const { innerWidth, innerHeight } = window;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const animate = () => {
      const { innerWidth: width, innerHeight: height } = window;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#02010a';
      ctx.fillRect(0, 0, width, height);

      const time = frame * 0.012;

      COLOR_STOPS.forEach((stop, index) => {
        const x =
          width * (0.3 + 0.35 * Math.cos(time * (0.6 + index * 0.12) + index));
        const y =
          height *
          (0.35 + stop.amplitude * Math.sin(time * (0.8 + index * 0.1)));

        const radius = Math.max(width, height) * (0.7 - index * 0.15);
        const gradient = ctx.createRadialGradient(
          x,
          y,
          radius * 0.05,
          x,
          y,
          radius
        );

        gradient.addColorStop(
          0,
          `rgba(${stop.color[0]}, ${stop.color[1]}, ${stop.color[2]}, 0.85)`
        );
        gradient.addColorStop(
          0.5,
          `rgba(${stop.color[0]}, ${stop.color[1]}, ${stop.color[2]}, 0.14)`
        );
        gradient.addColorStop(1, 'rgba(2, 1, 10, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      frame += 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    window.addEventListener('resize', resize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-hidden
        className="h-full w-full opacity-70 [mix-blend-mode:screen]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(77,54,204,0.35),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(20,130,255,0.28),_transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
    </div>
  );
}
