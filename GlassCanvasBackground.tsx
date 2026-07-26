import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface Shard {
  cx: number; cy: number; size: number; sides: number; angle: number;
  vx: number; vy: number; va: number; alpha: number; warm: boolean;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export default function GlassCanvasBackground({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, shards: Shard[] = [], raf = 0;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    const createShard = (): Shard => ({
      cx: rand(0, W), cy: rand(0, H), size: rand(30, 130),
      sides: Math.random() > 0.5 ? 3 : 4, angle: rand(0, Math.PI * 2),
      vx: (Math.random() - 0.5) * rand(0.05, 0.22),
      vy: (Math.random() - 0.5) * rand(0.05, 0.22),
      va: (Math.random() - 0.5) * 0.0022, alpha: rand(0.05, 0.13),
      warm: Math.random() > 0.72,
    });

    const shardRGB = (s: Shard) => (s.warm ? '221,160,92' : themeRef.current === 'day' ? '16,155,184' : '56,201,236');

    const drawShard = (s: Shard) => {
      ctx.save();
      ctx.translate(s.cx, s.cy);
      ctx.rotate(s.angle);
      ctx.beginPath();
      for (let i = 0; i < s.sides; i++) {
        const a = (i / s.sides) * Math.PI * 2;
        const r = s.size * (i % 2 === 0 ? 1 : 0.7);
        i === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      const rgb = shardRGB(s);
      ctx.strokeStyle = `rgba(${rgb},${s.alpha * 1.7})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      const grad = ctx.createLinearGradient(-s.size, -s.size, s.size, s.size);
      grad.addColorStop(0, `rgba(${rgb},${s.alpha * 0.5})`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      shards.forEach((s) => {
        s.cx += s.vx; s.cy += s.vy; s.angle += s.va;
        if (s.cx < -s.size * 2) s.cx = W + s.size;
        if (s.cx > W + s.size * 2) s.cx = -s.size;
        if (s.cy < -s.size * 2) s.cy = H + s.size;
        if (s.cy > H + s.size * 2) s.cy = -s.size;
        drawShard(s);
      });
      raf = requestAnimationFrame(animate);
    };

    resize();
    shards = Array.from({ length: 18 }, createShard);
    window.addEventListener('resize', resize);

    if (!reduceMotion) {
      animate();
    } else {
      shards.forEach(drawShard);
    }

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden="true" />;
}
