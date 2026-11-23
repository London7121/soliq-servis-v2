import { useEffect, useRef } from 'react';

/**
 * Bayram effektlari — bitta <canvas>, sahifa ustida, bosishlarni o'tkazib yuboradi.
 *   petals   — Navro'z: o'rik gullari va alohida gulbarglar, sekin chayqalib, ag'darilib tushadi
 *   confetti — Mustaqillik kuni: bayroq ranglaridagi konfetti (havo rang, oq, yashil, qizil)
 * Qor (Snowfall) bilan bir xil tamoyil: shakllar oldindan chiziladi, yorliq yashirin bo'lsa to'xtaydi.
 */
type Kind = 'petals' | 'confetti';

/** O'zbekiston bayrog'i ranglari */
const FLAG = ['#0099b5', '#ffffff', '#1eb53a', '#ce1126'];
const AREA_PER_PARTICLE: Record<Kind, number> = { petals: 16_000, confetti: 12_000 };
const MAX: Record<Kind, number> = { petals: 130, confetti: 170 };

interface P {
  sprite: HTMLCanvasElement;
  x: number;
  y: number;
  size: number;
  vy: number;
  phase: number;
  freq: number;
  amp: number;
  rot: number;
  rotSpeed: number;
  tumble: number;
  tumbleSpeed: number;
  alpha: number;
}

function canvas(size: number) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return [c, c.getContext('2d')!] as const;
}

/** Bitta gulbarg: tomchisimon, oqdan pushtiga */
function petalSprite(tint: string): HTMLCanvasElement {
  const [c, g] = canvas(64);
  g.translate(32, 32);
  const grad = g.createLinearGradient(0, -26, 0, 26);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(1, tint);
  g.fillStyle = grad;
  g.strokeStyle = 'rgba(190,90,120,0.35)';
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(0, -26);
  g.bezierCurveTo(18, -18, 16, 14, 0, 26);
  g.bezierCurveTo(-16, 14, -18, -18, 0, -26);
  g.fill();
  g.stroke();
  return c;
}

/** O'rik guli: 5 ta barg, o'rtasi pushti changchilar bilan */
function blossomSprite(): HTMLCanvasElement {
  const [c, g] = canvas(96);
  g.translate(48, 48);
  for (let i = 0; i < 5; i++) {
    g.save();
    g.rotate((Math.PI * 2 * i) / 5);
    const grad = g.createRadialGradient(0, -22, 2, 0, -18, 20);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#f7c6d4');
    g.fillStyle = grad;
    g.strokeStyle = 'rgba(190,90,120,0.3)';
    g.lineWidth = 1;
    g.beginPath();
    g.ellipse(0, -21, 13, 19, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();
  }
  g.fillStyle = '#e88aa6';
  g.beginPath();
  g.arc(0, 0, 7, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#f2c94c';
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8;
    g.beginPath();
    g.arc(Math.cos(a) * 9, Math.sin(a) * 9, 1.8, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

/** Konfetti bo'lagi: to'rtburchak yoki ingichka lenta */
function confettiSprite(color: string, ribbon: boolean): HTMLCanvasElement {
  const [c, g] = canvas(48);
  g.translate(24, 24);
  g.fillStyle = color;
  if (ribbon) g.fillRect(-4, -18, 8, 36);
  else g.fillRect(-10, -7, 20, 14);
  // Oq bo'lak och fonda ko'rinishi uchun nozik hoshiya
  if (color === '#ffffff') {
    g.strokeStyle = 'rgba(17,28,55,0.25)';
    g.lineWidth = 1.5;
    if (ribbon) g.strokeRect(-4, -18, 8, 36);
    else g.strokeRect(-10, -7, 20, 14);
  }
  return c;
}

export function FestiveFall({ kind }: { kind: Kind }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;

    const sprites =
      kind === 'petals'
        ? { many: [petalSprite('#f9d3de'), petalSprite('#f4b6c8'), petalSprite('#fde7ee')], few: [blossomSprite()] }
        : { many: FLAG.flatMap((c) => [confettiSprite(c, false), confettiSprite(c, true)]), few: [] as HTMLCanvasElement[] };

    let items: P[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = performance.now();
    let time = 0;

    const spawn = (anywhere: boolean): P => {
      const isFew = sprites.few.length > 0 && Math.random() < 0.18;
      const list = isFew ? sprites.few : sprites.many;
      const depth = Math.random() ** 1.5;
      const size = kind === 'petals' ? (isFew ? 14 + depth * 12 : 6 + depth * 8) : 5 + depth * 6;
      return {
        sprite: list[Math.floor(Math.random() * list.length)]!,
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -size * 3 - Math.random() * 80,
        size,
        vy: kind === 'petals' ? 26 + depth * 40 : 60 + depth * 90,
        phase: Math.random() * Math.PI * 2,
        freq: 0.7 + Math.random() * 1.3,
        amp: kind === 'petals' ? 18 + depth * 30 : 10 + depth * 16,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * (kind === 'petals' ? 1.6 : 6),
        tumble: Math.random() * Math.PI * 2,
        tumbleSpeed: kind === 'petals' ? 1 + Math.random() * 2 : 4 + Math.random() * 6,
        alpha: 0.55 + depth * 0.45,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(MAX[kind], Math.round((w * h) / AREA_PER_PARTICLE[kind]));
      if (items.length > target) items = items.slice(0, target);
      while (items.length < target) items.push(spawn(true));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      const wind = 14 * Math.sin(time * 0.23) + 8 * Math.sin(time * 0.61 + 1.7);

      ctx.clearRect(0, 0, w, h);
      for (const p of items) {
        p.phase += p.freq * dt;
        p.rot += p.rotSpeed * dt;
        p.tumble += p.tumbleSpeed * dt;
        p.x += (wind + Math.cos(p.phase) * p.amp) * dt;
        p.y += p.vy * dt;
        if (p.y - p.size * 2 > h) Object.assign(p, spawn(false));
        if (p.x < -40) p.x = w + 40;
        else if (p.x > w + 40) p.x = -40;

        ctx.globalAlpha = p.alpha;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        // Ag'darilish — bir o'q bo'yicha siqiladi (havoda aylanayotgandek)
        ctx.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(p.tumble)));
        ctx.drawImage(p.sprite, -p.size, -p.size, p.size * 2, p.size * 2);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [kind]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[55]" />;
}
