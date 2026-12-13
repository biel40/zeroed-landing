export type EmberMode = 'fire' | 'dust';

/**
 * Floating particles drawn on the shared backdrop canvas. Skipped with reduced motion.
 * 'fire' sends glowing embers up; 'dust' lets cold specks drift down, for Station 33.
 * Switching modes blends smoothly instead of swapping every particle at once.
 */
export function startEmbers(canvas: HTMLCanvasElement, reducedMotion: MediaQueryList) {
  let targetMix = 0;
  const control = { setMode(mode: EmberMode) { targetMix = mode === 'dust' ? 1 : 0; } };
  const ctx = canvas.getContext('2d');
  if (!ctx || reducedMotion.matches) return control;

  type Ember = { x: number; y: number; r: number; vy: number; vx: number; life: number; phase: number };
  // One pre-rendered glow sprite per mode keeps each frame to cheap drawImage calls.
  const makeSprite = (stops: [number, string][]) => {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const spriteCtx = sprite.getContext('2d')!;
    const glow = spriteCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (const [offset, color] of stops) glow.addColorStop(offset, color);
    spriteCtx.fillStyle = glow;
    spriteCtx.fillRect(0, 0, 64, 64);
    return sprite;
  };
  const fireSprite = makeSprite([[0, 'rgba(255, 200, 120, 1)'], [0.3, 'rgba(255, 90, 30, .55)'], [1, 'rgba(160, 20, 10, 0)']]);
  const dustSprite = makeSprite([[0, 'rgba(225, 255, 245, .9)'], [0.3, 'rgba(127, 209, 199, .35)'], [1, 'rgba(20, 80, 70, 0)']]);
  let width = 0;
  let height = 0;
  let embers: Ember[] = [];
  let mix = 0;
  const spawn = (initial = false, fromTop = false): Ember => ({
    x: Math.random() * width,
    y: initial ? Math.random() * height : fromTop ? -10 : height + 10,
    r: Math.random() * 1.8 + 0.5,
    vy: Math.random() * 0.6 + 0.25,
    vx: (Math.random() - 0.5) * 0.3,
    life: Math.random() * 0.6 + 0.4,
    phase: Math.random() * Math.PI * 2,
  });
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (width * height) / 18000));
    embers = Array.from({ length: count }, () => spawn(true));
  };
  resize();
  window.addEventListener('resize', resize);

  let running = true;
  let t = 0;
  const tick = () => {
    if (!running) return;
    t += 0.016;
    mix += (targetMix - mix) * 0.03;
    // Embers rise fast; dust sinks slowly. In between they hang in the air for a moment.
    const lift = 1 - mix * 1.45;
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    for (const e of embers) {
      e.y -= e.vy * lift;
      e.x += e.vx + Math.sin(t * 1.3 + e.phase) * (0.35 - mix * 0.2);
      if (e.y < -10) Object.assign(e, spawn());
      else if (e.y > height + 10) Object.assign(e, spawn(false, true));
      const rise = Math.min(1, e.y / height + 0.15);
      const fade = (rise * (1 - mix) + 0.7 * mix) * e.life;
      const flick = 0.65 + Math.sin(t * (8 - mix * 6) + e.phase * 3) * 0.35;
      const alpha = Math.max(0, fade * flick);
      const size = e.r * (10 - mix * 4);
      if (mix < 0.99) {
        ctx.globalAlpha = alpha * (1 - mix);
        ctx.drawImage(fireSprite, e.x - size / 2, e.y - size / 2, size, size);
      }
      if (mix > 0.01) {
        ctx.globalAlpha = alpha * mix;
        ctx.drawImage(dustSprite, e.x - size / 2, e.y - size / 2, size, size);
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  document.addEventListener('visibilitychange', () => {
    const wasRunning = running;
    running = !document.hidden;
    if (running && !wasRunning) requestAnimationFrame(tick);
  });
  return control;
}
