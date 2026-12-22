import { useEffect, useRef } from 'react';

interface ConfettiBurstProps {
  active: boolean;
  onDone?: () => void;
}

const COLORS = ['#0284C7', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#38BDF8'];

export function ConfettiBurst({ active, onDone }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 85 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * w * 0.25,
      y: h * 0.22 + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 11,
      vy: Math.random() * -8 - 3,
      size: Math.random() * 7 + 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.24,
      alpha: 1,
    }));

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, w, h);

      let alive = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.vy += 0.22;
        p.y += p.vy;
        p.rot += p.vRot;
        p.alpha = Math.max(0, 1 - elapsed / 2400);
        if (p.alpha <= 0.02 || p.y > h + 30) continue;
        alive++;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      }

      if (alive > 0 && elapsed < 2500) {
        raf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        onDone?.();
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, onDone]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none"
    />
  );
}
