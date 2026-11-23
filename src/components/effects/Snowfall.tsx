import { useEffect, useRef } from 'react';
import type { WeatherIntensity } from '@/stores/weather.store';

/**
 * Qor yog'ishi — bitta <canvas>, sahifa ustida, bosishlarni o'tkazib yuboradi.
 *
 * Tabiiylik uchun:
 *  - O'lcham taqsimoti: mayda parchalar ko'p, kattalari kam (haqiqiy qordagi kabi).
 *  - Chuqurlik: uzoqdagilari kichik, sekin, aniq; kameraga juda yaqinlari katta, yumshoq-xira ("bokeh").
 *  - Harakat: har parcha o'z tezligida tebranib tushadi; shamol ekran bo'ylab bir xil emas (joy va vaqtga
 *    qarab o'zgaradigan oqim), yengil parchalar shamolga ko'proq beriladi.
 *  - Kristallar kam va har biri boshqacha; ular yassi aylanmaydi — havoda ag'darilib tushadi.
 *  - Parchalar ekran chetida birdan paydo bo'lmaydi — asta ko'rinadi.
 *
 * Tezlik: barcha shakllar bir marta oldindan chiziladi (sprite), har kadrda faqat drawImage.
 * Yorliq yashirin bo'lsa to'xtaydi; harakat kadrlar orasidagi vaqtga bog'liq (60/120 Hz bir xil).
 */
const DENSITY: Record<WeatherIntensity, number> = { light: 0.55, medium: 1, heavy: 1.8 };
/** Ekranning har shuncha px² maydoniga bitta parcha (medium) */
const AREA_PER_FLAKE = 9_000;
const MAX_FLAKES = 320;
const CRYSTAL_SHARE = 0.05;
/** Kameraga juda yaqin, xira katta parchalar ulushi */
const BOKEH_SHARE = 0.04;

type Kind = 'dot' | 'bokeh' | 'crystal';

interface Flake {
  kind: Kind;
  sprite: HTMLCanvasElement;
  x: number;
  y: number;
  /** Chizish radiusi, px */
  r: number;
  /** 0 — uzoq, 1 — yaqin */
  depth: number;
  vy: number;
  /** Shamolga beriluvchanlik: yengil/kichik parcha ko'proq */
  drift: number;
  phase: number;
  freq: number;
  amp: number;
  spin: number;
  spinSpeed: number;
  /** Ag'darilish (kristallar uchun) */
  tumble: number;
  tumbleSpeed: number;
  alpha: number;
  /** Paydo bo'lish (0 → 1) */
  fade: number;
}

/**
 * Yumshoq dumaloq parcha. `softness`: 0 — aniq chetli, 1 — butunlay xira (bokeh).
 * `shadow` — och fonda ko'rinishi uchun pastki soya kuchi (bokeh'da 0: aks holda kulrang dog'dek ko'rinadi).
 */
function makeDotSprite(size: number, softness: number, shadow: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const h = size / 2;
  if (shadow > 0) {
    // Ko'kish-kulrang nozik soya: to'q fonda sezilmaydi, och fonda oq parchani ajratib turadi
    const sh = g.createRadialGradient(h, h + size * 0.05, h * 0.3, h, h + size * 0.05, h * 0.85);
    sh.addColorStop(0, `rgba(45,65,110,${shadow})`);
    sh.addColorStop(1, 'rgba(45,65,110,0)');
    g.fillStyle = sh;
    g.fillRect(0, 0, size, size);
  }

  const core = h * (0.62 - softness * 0.4);
  const grad = g.createRadialGradient(h, h, 0, h, h, h * 0.92);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(core / h, `rgba(255,255,255,${0.95 - softness * 0.35})`);
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

/** Dendrit kristall — har biri tasodifiy: shoxchalar soni, uzunligi va burchagi boshqa */
function makeCrystalSprite(size: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const h = size / 2;
  const arm = h * 0.86;
  const branchCount = 2 + Math.floor(Math.random() * 2);
  const branches = Array.from({ length: branchCount }, (_, i) => ({
    at: 0.3 + (i / branchCount) * 0.5 + Math.random() * 0.08,
    len: 0.18 + Math.random() * 0.2,
    angle: 0.75 + Math.random() * 0.35,
  }));
  const tip = Math.random() < 0.5;

  g.translate(h, h);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  const draw = (color: string, width: number) => {
    g.strokeStyle = color;
    g.lineWidth = width;
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((Math.PI / 3) * i);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -arm);
      for (const b of branches) {
        const y = -arm * b.at;
        const dx = Math.sin(b.angle) * arm * b.len;
        const dy = Math.cos(b.angle) * arm * b.len;
        g.moveTo(0, y);
        g.lineTo(-dx, y - dy);
        g.moveTo(0, y);
        g.lineTo(dx, y - dy);
      }
      if (tip) {
        g.moveTo(-arm * 0.06, -arm * 0.94);
        g.lineTo(0, -arm);
        g.lineTo(arm * 0.06, -arm * 0.94);
      }
      g.stroke();
      g.restore();
    }
    // markaz
    g.beginPath();
    g.arc(0, 0, arm * 0.08, 0, Math.PI * 2);
    g.stroke();
  };
  draw('rgba(45,65,110,0.22)', size * 0.06);
  draw('rgba(255,255,255,0.95)', size * 0.026);
  return c;
}

/** Shamol oqimi: joy (x, y) va vaqtga qarab silliq o'zgaradi — sinuslar yig'indisi (shovqinning arzon o'rnini bosadi) */
function windAt(x: number, y: number, t: number, gust: number) {
  return (
    gust +
    9 * Math.sin(x * 0.0021 + t * 0.27) +
    6 * Math.sin(y * 0.0034 - t * 0.19 + 1.3) +
    4 * Math.sin((x + y) * 0.0013 + t * 0.41 + 4.1)
  );
}

export function Snowfall({ intensity = 'medium' }: { intensity?: WeatherIntensity }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const sharp = makeDotSprite(48, 0.15, 0.34);
    const soft = makeDotSprite(48, 0.5, 0.24);
    const bokeh = makeDotSprite(96, 1, 0);
    const crystals = Array.from({ length: 6 }, () => makeCrystalSprite(96));

    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = performance.now();
    let time = 0;
    // Umumiy shamol "zarbasi": vaqti-vaqti bilan kuchayib-susayadi
    let gust = 0;
    let gustTarget = 0;
    let gustTimer = 0;

    /** `keep` — ekrandan chiqqan parcha tepadan qayta tushganda turi va chuqurligi saqlanadi (chizish tartibi buzilmasin) */
    const spawn = (anywhere: boolean, keep?: { kind: Kind; depth: number }): Flake => {
      const roll = Math.random();
      const kind: Kind = keep?.kind ?? (roll < CRYSTAL_SHARE ? 'crystal' : roll < CRYSTAL_SHARE + BOKEH_SHARE ? 'bokeh' : 'dot');
      // Darajali taqsimot: kichik (uzoq) parchalar ko'p, yaqinlari kam
      const depth = keep?.depth ?? (kind === 'bokeh' ? 0.92 + Math.random() * 0.08 : Math.random() ** 1.8);

      let r: number;
      let sprite: HTMLCanvasElement;
      if (kind === 'crystal') {
        r = 4 + depth * 6;
        sprite = crystals[Math.floor(Math.random() * crystals.length)]!;
      } else if (kind === 'bokeh') {
        r = 9 + Math.random() * 9;
        sprite = bokeh;
      } else {
        r = 0.8 + depth * 3.2;
        sprite = depth > 0.55 ? soft : sharp;
      }

      return {
        kind,
        sprite,
        x: Math.random() * (width + 80) - 40,
        y: anywhere ? Math.random() * height : -r * 3 - Math.random() * 60,
        r,
        depth,
        // Yaqin parchalar ekranda tezroq ko'rinadi; har biriga o'z "og'irligi"
        vy: (16 + depth * 52) * (0.8 + Math.random() * 0.4) * (kind === 'bokeh' ? 1.35 : 1),
        drift: (1.3 - depth * 0.6) * (kind === 'crystal' ? 1.2 : 1),
        phase: Math.random() * Math.PI * 2,
        freq: 0.4 + Math.random() * 1.1,
        amp: 4 + depth * 14 + Math.random() * 6,
        spin: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 1.6,
        tumble: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.8 + Math.random() * 1.8,
        alpha: kind === 'bokeh' ? 0.18 + Math.random() * 0.12 : 0.35 + depth * 0.6,
        fade: anywhere ? 1 : 0,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(MAX_FLAKES, Math.round(((width * height) / AREA_PER_FLAKE) * DENSITY[intensity]));
      if (flakes.length > target) flakes = flakes.slice(0, target);
      while (flakes.length < target) flakes.push(spawn(true));
      // Uzoqdagilar avval, yaqinlari ustidan chizilsin
      flakes.sort((a, b) => a.depth - b.depth);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;

      gustTimer -= dt;
      if (gustTimer <= 0) {
        gustTarget = (Math.random() - 0.35) * 28;
        gustTimer = 5 + Math.random() * 8;
      }
      gust += (gustTarget - gust) * Math.min(1, dt * 0.35);

      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.phase += f.freq * dt;
        f.tumble += f.tumbleSpeed * dt;
        f.spin += f.spinSpeed * dt;
        if (f.fade < 1) f.fade = Math.min(1, f.fade + dt * 1.2);

        const wind = windAt(f.x, f.y, time, gust) * f.drift;
        // Tebranish: gorizontal chayqalish + tushish tezligining ozgina o'zgarishi ("suzish")
        f.x += (wind + Math.cos(f.phase) * f.amp) * dt;
        f.y += f.vy * (0.85 + 0.15 * Math.sin(f.phase * 1.7)) * dt;

        if (f.y - f.r * 2 > height) Object.assign(f, spawn(false, f));
        if (f.x < -50) f.x += width + 100;
        else if (f.x > width + 50) f.x -= width + 100;

        const s = f.r * 2;
        ctx.globalAlpha = f.alpha * f.fade;
        if (f.kind === 'crystal') {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.spin);
          // Ag'darilish: bir o'q bo'yicha siqiladi (3D aylanish taassuroti)
          ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(f.tumble)));
          ctx.drawImage(f.sprite, -s, -s, s * 2, s * 2);
          ctx.restore();
        } else {
          ctx.drawImage(f.sprite, f.x - s, f.y - s, s * 2, s * 2);
        }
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
  }, [intensity]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[55]" />;
}
