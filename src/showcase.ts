/* Maps showcase: screenshots, lightbox, background reel, zones, kinetic type and the hero dossier. */

/* ───────── Screenshots ───────── */
// Captures live in public/assets/screens/. Any file that is missing shows a styled placeholder
// instead of a broken image, so the page can ship before every screenshot exists.
export function initShots() {
  const shots = [...document.querySelectorAll<HTMLElement>('.shot')];
  for (const shot of shots) {
    const img = shot.querySelector('img')!;
    const button = shot.querySelector<HTMLButtonElement>('.shot-open')!;
    const markMissing = () => {
      shot.classList.add('is-missing');
      button.disabled = true;
    };
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener('error', markMissing);
    img.addEventListener('load', () => {
      shot.classList.remove('is-missing');
      button.disabled = false;
    });
  }
  initLightbox(shots);
}

function initLightbox(shots: HTMLElement[]) {
  const dialog = document.querySelector<HTMLDialogElement>('#lightbox');
  if (!dialog) return;
  const image = dialog.querySelector('img')!;
  const caption = dialog.querySelector('figcaption')!;
  let index = 0;
  const available = () => shots.filter((shot) => !shot.classList.contains('is-missing'));
  const show = (shot: HTMLElement) => {
    const source = shot.querySelector('img')!;
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    caption.textContent = shot.querySelector('figcaption')?.textContent ?? '';
    index = available().indexOf(shot);
    // Restart the entrance animation for every capture, not only the first.
    const figure = dialog.querySelector('figure')!;
    figure.style.animation = 'none';
    void figure.offsetWidth;
    figure.style.animation = '';
  };
  const step = (delta: number) => {
    const list = available();
    if (list.length) show(list[(index + delta + list.length) % list.length]!);
  };
  for (const shot of shots) {
    shot.querySelector('.shot-open')!.addEventListener('click', () => {
      if (shot.classList.contains('is-missing')) return;
      show(shot);
      dialog.showModal();
    });
  }
  dialog.querySelector('.lb-close')!.addEventListener('click', () => dialog.close());
  dialog.querySelector('.lb-prev')!.addEventListener('click', () => step(-1));
  dialog.querySelector('.lb-next')!.addEventListener('click', () => step(1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  });
  // Clicking the dark backdrop (the dialog itself, not its content) closes it.
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
}

/* ───────── Background reel ───────── */
// The first capture of each map (marked data-reel) crossfades behind the page with a slow zoom.
export function initReel(reducedMotion: MediaQueryList) {
  const reel = document.querySelector<HTMLElement>('.reel');
  if (!reel) return;
  const sources = [...document.querySelectorAll<HTMLImageElement>('img[data-reel]')].map((img) => img.getAttribute('src')!);
  void Promise.allSettled(sources.map((src) => {
    const img = new Image();
    img.src = src;
    img.alt = '';
    img.decoding = 'async';
    return img.decode().then(() => img);
  })).then((results) => {
    const frames = results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []));
    if (!frames.length) return;
    reel.append(...frames);
    let current = 0;
    const showFrame = (i: number) => {
      frames.forEach((frame, n) => frame.classList.toggle('on', n === i));
      const frame = frames[i]!;
      frame.classList.remove('kb');
      void frame.offsetWidth;
      frame.classList.add('kb');
    };
    showFrame(0);
    if (frames.length > 1 && !reducedMotion.matches) {
      window.setInterval(() => { current = (current + 1) % frames.length; showFrame(current); }, 7000);
    }
  });
}

/* ───────── Security-camera timecodes on the map stages ───────── */
export function initTimecodes() {
  const codes = [...document.querySelectorAll<HTMLElement>('[data-timecode]')];
  const start = Date.now() - Math.floor(Math.random() * 3600) * 1000;
  const render = () => {
    const s = Math.floor((Date.now() - start) / 1000);
    const text = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0')).join(':');
    codes.forEach((code) => { code.textContent = text; });
  };
  render();
  window.setInterval(render, 1000);
}

/* ───────── Pointer parallax on the map artwork ───────── */
export function initStageParallax() {
  document.querySelectorAll<HTMLElement>('.map-stage').forEach((stage) => {
    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      stage.style.setProperty('--px', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
      stage.style.setProperty('--py', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.removeProperty('--px');
      stage.style.removeProperty('--py');
    });
  });
}

/* ───────── Hero dossier cycles through both locations ───────── */
const LOCATIONS = [
  { key: 'mansion', code: 'EXPEDIENTE 115', name: 'Burned Mansion', status: 'Infestada', note: '«Si estás leyendo esto, no abras la puerta del sótano.»' },
  { key: 'station', code: 'ОБЪЕКТ 33', name: 'Station 33', status: 'Sellada', note: '«No bajes a las vías. Ese tren no lleva pasajeros.»' },
];
export function initDossier(scramble: (el: HTMLElement) => void, reducedMotion: MediaQueryList) {
  const dossier = document.querySelector<HTMLElement>('.dossier');
  if (!dossier || reducedMotion.matches) return;
  const code = dossier.querySelector<HTMLElement>('.dossier-code')!;
  const title = dossier.querySelector<HTMLElement>('.dossier-title')!;
  const note = dossier.querySelector<HTMLElement>('.dossier-note')!;
  const status = dossier.querySelector<HTMLElement>('.status-live')!;
  let i = 0;
  window.setInterval(() => {
    if (document.hidden) return;
    i = (i + 1) % LOCATIONS.length;
    const loc = LOCATIONS[i]!;
    dossier.dataset['loc'] = loc.key;
    title.dataset['text'] = loc.name;
    scramble(title);
    title.classList.remove('swap');
    void title.offsetWidth;
    title.classList.add('swap');
    code.textContent = loc.code;
    status.lastChild!.textContent = ` ${loc.status}`;
    note.classList.add('fade');
    window.setTimeout(() => { note.textContent = loc.note; note.classList.remove('fade'); }, 400);
  }, 5200);
}

/* ───────── Scroll-driven pieces (called from main's scroll loop) ───────── */
const zones = [...document.querySelectorAll<HTMLElement>('[data-zone]')];
const chips = [...document.querySelectorAll<HTMLElement>('[data-chip]')];
/** The map whose block covers the middle of the viewport, or '' outside the maps. */
export function currentZone() {
  const middle = window.innerHeight / 2;
  const zone = zones.find((el) => {
    const rect = el.getBoundingClientRect();
    return rect.top < middle && rect.bottom > middle;
  });
  const key = zone?.dataset['zone'] ?? '';
  chips.forEach((chip) => chip.classList.toggle('active', chip.dataset['chip'] === key));
  return key;
}

const kineticRows = [...document.querySelectorAll<HTMLElement>('.k-row')];
export function updateKinetic() {
  for (const row of kineticRows) {
    const rect = row.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > window.innerHeight + 200) continue;
    // 0 → 1 while the row travels from the bottom of the viewport to the top.
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const direction = Number(row.dataset['k'] ?? 1);
    const travel = Math.max(0, row.scrollWidth - window.innerWidth);
    const x = direction > 0 ? -travel * progress : -travel * (1 - progress);
    row.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
  }
}
