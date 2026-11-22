import { useEffect, useRef } from 'react';

export default function PetalHeartsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Falling petals
    const petals = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 6 + Math.random() * 8,
      vy: 0.6 + Math.random() * 1.1,
      vx: -0.4 + Math.random() * 0.8,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      alpha: 0.35 + Math.random() * 0.4,
      color: Math.random() > 0.4 ? '#E94E77' : '#F48FB1',
    }));

    // Rising mini hearts
    const hearts = Array.from({ length: 16 }, () => ({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 200,
      size: 8 + Math.random() * 10,
      vy: 0.45 + Math.random() * 0.75,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.2 + Math.random() * 0.35,
    }));

    // Twinkling golden sparkles
    const sparkles = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.025 + Math.random() * 0.04,
    }));

    const drawMiniHeart = (x, y, size, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 20, size / 20);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#D9385A';
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.bezierCurveTo(-10, -4, -14, -12, -6, -15);
      ctx.bezierCurveTo(-1, -17, 0, -11, 0, -10);
      ctx.bezierCurveTo(0, -11, 1, -17, 6, -15);
      ctx.bezierCurveTo(14, -12, 10, -4, 0, 6);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sparkles
      for (const s of sparkles) {
        s.phase += s.speed;
        const opacity = 0.2 + ((Math.sin(s.phase) + 1) / 2) * 0.65;
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = '#E8C57B';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Falling petals
      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.angle) * 0.45;
        p.angle += p.spin;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Rising hearts
      for (const h of hearts) {
        h.y -= h.vy;
        h.sway += 0.025;
        const hx = h.x + Math.sin(h.sway) * 14;
        if (h.y < -30) {
          h.y = canvas.height + 30;
          h.x = Math.random() * canvas.width;
        }
        drawMiniHeart(hx, h.y, h.size, h.alpha);
      }

      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
