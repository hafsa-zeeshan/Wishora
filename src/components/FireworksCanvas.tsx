import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface FireworksHandle {
  launchVolley: (bursts?: number) => void;
  launchBurstAt: (xRatio: number, yRatio: number) => void;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
  kind: 'spark' | 'confetti';
  rotation: number;
  vRot: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
  trail: { x: number; y: number }[];
}

const PALETTE = ['#f5c451', '#ffe399', '#f27d6b', '#ffac99', '#9e75ff', '#49d3b8', '#fff8e8'];

export const FireworksCanvas = forwardRef<FireworksHandle>(function FireworksCanvas(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const createExplosion = (x: number, y: number, primaryColor?: string) => {
    const isMobile = window.innerWidth < 640;
    const sparkCount = isMobile ? 28 : 54;
    const confettiCount = isMobile ? 10 : 20;
    const baseColor = primaryColor || PALETTE[Math.floor(Math.random() * PALETTE.length)];
    const secondaryColor = PALETTE[Math.floor(Math.random() * PALETTE.length)];

    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * (isMobile ? 3.8 : 5.4);
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: i % 3 === 0 ? secondaryColor : baseColor,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        size: 1.8 + Math.random() * 2.4,
        gravity: 0.06,
        kind: 'spark',
        rotation: 0,
        vRot: 0,
      });
    }

    for (let i = 0; i < confettiCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 4.2;
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 1,
        decay: 0.008 + Math.random() * 0.008,
        size: 5 + Math.random() * 4,
        gravity: 0.095,
        kind: 'confetti',
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.22,
      });
    }
  };

  const ensureLoop = () => {
    if (rafRef.current !== null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tick = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      // Update rockets
      const nextRockets: Rocket[] = [];
      for (const r of rocketsRef.current) {
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 6) r.trail.shift();
        r.y += r.vy;
        r.vy *= 0.985;

        ctx.beginPath();
        r.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.2;
        ctx.globalAlpha = 0.75;
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#fff9e6';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.2) {
          createExplosion(r.x, r.y, r.color);
        } else {
          nextRockets.push(r);
        }
      }
      rocketsRef.current = nextRockets;

      // Update sparks & confetti
      const nextSparks: Spark[] = [];
      for (const s of sparksRef.current) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += s.gravity;
        s.vx *= s.kind === 'confetti' ? 0.975 : 0.98;
        s.alpha -= s.decay;
        s.rotation += s.vRot;

        if (s.alpha <= 0.02) continue;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        if (s.kind === 'confetti') {
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rotation);
          ctx.fillRect(-s.size * 0.5, -s.size * 0.28, s.size, s.size * 0.56);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        nextSparks.push(s);
      }
      sparksRef.current = nextSparks;

      if (rocketsRef.current.length > 0 || sparksRef.current.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useImperativeHandle(ref, () => ({
    launchBurstAt(xRatio: number, yRatio: number) {
      if (isReducedMotion()) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      createExplosion(width * xRatio, height * yRatio);
      ensureLoop();
    },
    launchVolley(bursts = 5) {
      if (isReducedMotion()) return;
      const count = window.innerWidth < 640 ? Math.min(bursts, 3) : bursts;
      for (let i = 0; i < count; i++) {
        const timer = window.setTimeout(() => {
          const width = window.innerWidth;
          const height = window.innerHeight;
          const startX = width * (0.14 + Math.random() * 0.72);
          const targetY = height * (0.16 + Math.random() * 0.34);
          rocketsRef.current.push({
            x: startX,
            y: height * 0.96,
            targetY,
            vy: -(11 + Math.random() * 5),
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            trail: [],
          });
          ensureLoop();
        }, i * 260);
        timersRef.current.push(timer);
      }
    },
  }));

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
});
