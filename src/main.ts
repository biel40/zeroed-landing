import './style.css';
import { startEmbers } from './embers';
import { currentZone, initDossier, initReel, initShots, initStageParallax, initTimecodes, updateKinetic } from './showcase';

const root = document.documentElement;
const body = document.body;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

/* ───────── Language ───────── */
const translations: Record<string, Record<string, string>> = {
  es: {
    'header.edition': '<i aria-hidden="true"></i> BETA CERRADA',
    'tape.text': 'BURNED MANSION ✕ LOS MUERTOS VIENEN ✕ NO HAY SALIDA ✕ AGUANTA UNA RONDA MÁS ✕&nbsp;',
    'gate.eyebrow': '<span class="blink" aria-hidden="true"></span> EXPEDIENTE 115',
    'gate.enter': 'ENTRAR',
    'hero.eyebrow': '<span class="blink" aria-hidden="true"></span> UN FPS DE SUPERVIVENCIA CONTRA ZOMBIS',
    'hero.line1': 'LA MANSIÓN',
    'hero.line2': 'TE <em class="blood">ESPERA.</em>',
    'hero.intro': 'La siguiente ronda puede ser la última.<br />Entra en <strong>Burned Mansion</strong>, solo o en cooperativo.',
    'hero.cta': 'APUNTARME',
    'signup.eyebrow': 'EXPEDIENTE 115',
    'signup.title': 'Sé parte de<br />la <span>primera ronda.</span>',
    'signup.copy': 'Apúntate a la beta. Si eres seleccionado, recibirás la invitación por email.',
    'signup.email': 'Tu email',
    'signup.consent': 'Quiero recibir la invitación y comunicaciones sobre esta beta. He leído la <a href="/privacy.html#beta">política de privacidad</a>.',
    'signup.submit': 'APUNTARME A LA BETA',
    'signup.privacy': 'Privacidad y uso ↗',
    'experience.eyebrow': 'NUEVA EXPERIENCIA',
    'experience.title': 'Entra. Descubre.<br /><span>No pares.</span>',
    'experience.card1.title': 'Nueva apertura',
    'experience.card1.copy': 'Una cinemática y un menú principal con una escena dedicada a cada mapa.',
    'experience.card2.title': 'Gráficos a tu medida',
    'experience.card2.copy': 'Calidad Auto o Ultra Max con HDR, oclusión, sombras, reflejos y microdetalle.',
    'experience.card3.title': 'Juega como quieras',
    'experience.card3.copy': 'Teclado, táctil y mando; PWA, Android, Windows y Linux. Menús navegables con mando.',
    'maps.eyebrow': 'EXPEDIENTES DE MAPA',
    'maps.title': 'Tres destinos.<br /><span>Una sola pesadilla.</span>',
    'maps.available': 'DISPONIBLE · BETA',
    'maps.development': 'EN DESARROLLO · PREMIUM',
    'maps.burned.copy': 'Solo y cooperativo de 2 jugadores. Descubre pistas dinámicas en «La última voluntad» y desbloquea el trofeo Platino.',
    'maps.burned.mode': 'Solo / 2J cooperativo',
    'maps.burned.secret': 'Easter egg secundario',
    'maps.burned.trophy': 'Platino disponible',
    'maps.station.copy': 'Búnker soviético con red eléctrica, forja KOVKA, ФАКЕЛ-33, Anillos y evacuación mediante el Protocolo 33 contra el CAPITÁN URSS.',
    'maps.station.event': 'Protocolo 33',
    'maps.cathedral.copy': 'La Seu de Palma en una Catedral multinivel: vidrieras, campanario, terrazas y catacumbas. El altar SACRAMENTUM mejora armas. «El último aliento» y «El Rito de los Reyes» culminan en IUDICIUM y JAUME I, huida en barca y las tres calaveras doradas.',
    'maps.cathedral.easter': 'Doble easter egg',
    'arsenal.eyebrow': 'ARSENAL ACTUALIZADO',
    'arsenal.title': 'Cada bala cuenta.<br /><span>Cada arma mata.</span>',
    'arsenal.weapons': 'ARMAS PRINCIPALES',
    'arsenal.copy': 'Recarga por bala, inspecciones y rediseño completo de MP5 y Vector, con variantes forjadas: MP5A3 SENTINEL, VECTOR-X APEX, SCAR-X REQUIEM y AS VAL GHOST.',
    'arsenal.special': 'ARMAS ESPECIALES',
    'arsenal.specialCopy': 'EXHALIS y EXHALIS ASCENDANT con vórtices de almas renovados. REGIS MORTIS añade Ira del Rey y Royal Severance, junto a ФАКЕЛ-33, ZEUS-77 y VORTEX-9.',
    'arsenal.tactical': 'COMBATE TÁCTICO',
    'arsenal.tacticalTitle': 'F-1 · Posturas · Anillos',
    'arsenal.tacticalCopy': 'Granadas cocinables con zombis tullidos, de pie, agachado o tumbado. Anillos de Resurrección, Prestidigitación, Armadura y Doble Disparo.',
    'showcase.eyebrow': 'PROGRESIÓN Y VITRINA',
    'showcase.title': 'Tu legado queda.<br /><span>Que sepan tu nombre.</span>',
    'showcase.copy': 'Progresión sincronizada por cuenta en solitario y cooperativo. Nueva Vitrina con trofeos generales, de mapa y cooperativos, niveles, avisos y modelos 3D.',
    'showcase.base': 'Platino Base',
    'showcase.mansion': 'Platino Mansion',
    'showcase.maps': 'Trofeos de mapa',
    'showcase.available': 'DISPONIBLE',
    'showcase.secret': 'SECRETOS',
    'steps.title': 'Cómo entrar<br />en la <span>beta cerrada.</span>',
    'steps.one.title': 'Apúntate',
    'steps.one.copy': 'Deja tu email en el formulario. Sin cuentas, sin contraseñas.',
    'steps.two.title': 'Espera la señal',
    'steps.two.copy': 'Revisamos las solicitudes y elegimos a los primeros supervivientes.',
    'steps.three.title': 'Entra en la mansión',
    'steps.three.copy': 'Si eres seleccionado, recibirás la invitación por email.',
    'steps.final': '¿Cuántas rondas aguantarás?'
  },
  en: {
    'header.edition': '<i aria-hidden="true"></i> CLOSED BETA',
    'tape.text': 'BURNED MANSION ✕ THE DEAD ARE COMING ✕ NO WAY OUT ✕ SURVIVE ONE MORE ROUND ✕&nbsp;',
    'gate.eyebrow': '<span class="blink" aria-hidden="true"></span> DOSSIER 115',
    'gate.enter': 'ENTER',
    'hero.eyebrow': '<span class="blink" aria-hidden="true"></span> A ZOMBIE SURVIVAL FPS',
    'hero.line1': 'THE MANSION',
    'hero.line2': 'IS <em class="blood">WAITING.</em>',
    'hero.intro': 'The next round could be your last.<br />Enter <strong>Burned Mansion</strong>, solo or in co-op.',
    'hero.cta': 'JOIN THE BETA',
    'signup.eyebrow': 'DOSSIER 115',
    'signup.title': 'Be part of<br />the <span>first round.</span>',
    'signup.copy': 'Join the beta. If selected, you will receive an invitation by email.',
    'signup.email': 'Your email',
    'signup.consent': 'I want to receive the invitation and beta updates. I have read the <a href="/privacy.html#beta">privacy policy</a>.',
    'signup.submit': 'JOIN THE BETA',
    'signup.privacy': 'Privacy & usage ↗',
    'experience.eyebrow': 'NEW EXPERIENCE',
    'experience.title': 'Enter. Discover.<br /><span>Never stop.</span>',
    'experience.card1.title': 'New opening',
    'experience.card1.copy': 'A cinematic intro and a main menu with a dedicated scene for every map.',
    'experience.card2.title': 'Graphics your way',
    'experience.card2.copy': 'Auto or Ultra Max quality with HDR, ambient occlusion, shadows, reflections and scenery detail.',
    'experience.card3.title': 'Play your way',
    'experience.card3.copy': 'Keyboard, touch and controller; PWA, Android, Windows and Linux. Full controller menu navigation.',
    'maps.eyebrow': 'MAP DOSSIERS',
    'maps.title': 'Three destinations.<br /><span>One nightmare.</span>',
    'maps.available': 'AVAILABLE · BETA',
    'maps.development': 'IN DEVELOPMENT · PREMIUM',
    'maps.burned.copy': 'Solo and 2-player co-op. Follow dynamic clues in “The Last Will” and unlock the Platinum trophy.',
    'maps.burned.mode': 'Solo / 2P co-op',
    'maps.burned.secret': 'Secondary easter egg',
    'maps.burned.trophy': 'Platinum available',
    'maps.station.copy': 'A Soviet bunker with an electrical system, KOVKA forge, ФАКЕЛ-33, Rings and the Protocol 33 evacuation against CAPTAIN URSS.',
    'maps.station.event': 'Protocol 33',
    'maps.cathedral.copy': 'Palma’s La Seu reimagined across multiple levels: stained glass, bell tower, terraces and catacombs. The SACRAMENTUM altar upgrades weapons. “The Last Breath” and “The Rite of the Kings” lead to IUDICIUM and JAUME I, a final boat escape and the three golden skulls.',
    'maps.cathedral.easter': 'Double easter egg',
    'arsenal.eyebrow': 'UPDATED ARSENAL',
    'arsenal.title': 'Every bullet counts.<br /><span>Every weapon kills.</span>',
    'arsenal.weapons': 'PRIMARY WEAPONS',
    'arsenal.copy': 'Ball-by-ball reloading, inspections and complete MP5 and Vector redesigns, including MP5A3 SENTINEL, VECTOR-X APEX, SCAR-X REQUIEM and AS VAL GHOST.',
    'arsenal.special': 'SPECIAL WEAPONS',
    'arsenal.specialCopy': 'EXHALIS and EXHALIS ASCENDANT with renewed soul vortices. REGIS MORTIS adds King’s Rage and Royal Severance, plus ФАКЕЛ-33, ZEUS-77 and VORTEX-9.',
    'arsenal.tactical': 'TACTICAL COMBAT',
    'arsenal.tacticalTitle': 'F-1 · Stances · Rings',
    'arsenal.tacticalCopy': 'Cookable F-1 grenades with crippled zombies, standing, crouching or prone stances, and Resurrection, Prestidigitation, Armor and Double Shot Rings.',
    'showcase.eyebrow': 'PROGRESSION & TROPHIES',
    'showcase.title': 'Your legacy remains.<br /><span>Make your name known.</span>',
    'showcase.copy': 'Account-synchronized progression in solo and co-op. A new Trophy Case with general, map and co-op trophies, levels, unlock alerts and 3D inspection.',
    'showcase.base': 'Base Platinum',
    'showcase.mansion': 'Mansion Platinum',
    'showcase.maps': 'Map trophies',
    'showcase.available': 'AVAILABLE',
    'showcase.secret': 'SECRETS',
    'steps.title': 'How to enter<br />the <span>closed beta.</span>',
    'steps.one.title': 'Sign up',
    'steps.one.copy': 'Leave your email in the form. No accounts. No passwords.',
    'steps.two.title': 'Wait for the signal',
    'steps.two.copy': 'We review applications and select the first survivors.',
    'steps.three.title': 'Enter the mansion',
    'steps.three.copy': 'If selected, you will receive the invitation by email.',
    'steps.final': 'How many rounds can you survive?'
  },
  ca: {
    'header.edition': '<i aria-hidden="true"></i> BETA TANCADA',
    'tape.text': 'BURNED MANSION ✕ ARRIBEN els MORTS ✕ NO HI HA SORTIDA ✕ RESISTEIX UNA RONDA MÉS ✕&nbsp;',
    'gate.eyebrow': '<span class="blink" aria-hidden="true"></span> EXPEDIENT 115',
    'gate.enter': 'ENTRAR',
    'hero.eyebrow': '<span class="blink" aria-hidden="true"></span> UN FPS DE SUPERVIVÈNCIA CONTRA ZOMBIS',
    'hero.line1': 'LA MANSIÓ',
    'hero.line2': 'T<span aria-hidden="true">’</span> <em class="blood">ESPERA.</em>',
    'hero.intro': 'La següent ronda podria ser l’última.<br />Entra a <strong>Burned Mansion</strong>, sol o en cooperatiu.',
    'hero.cta': 'APUNTAR-M’HI',
    'signup.eyebrow': 'EXPEDIENT 115',
    'signup.title': 'Forma part de<br />la <span>primera ronda.</span>',
    'signup.copy': 'Apunta’t a la beta. Si ets seleccionat, rebràs la invitació per correu.',
    'signup.email': 'El teu correu',
    'signup.consent': 'Vull rebre la invitació i comunicacions sobre aquesta beta. He llegit la <a href="/privacy.html#beta">política de privadesa</a>.',
    'signup.submit': 'APUNTAR-M’HI A LA BETA',
    'signup.privacy': 'Privadesa i ús ↗',
    'experience.eyebrow': 'NOVA EXPERIÈNCIA',
    'experience.title': 'Entra. Descobreix.<br /><span>No t’aturis.</span>',
    'experience.card1.title': 'Nova obertura',
    'experience.card1.copy': 'Una cinemàtica i un menú principal amb una escena dedicada a cada mapa.',
    'experience.card2.title': 'Gràfics al teu gust',
    'experience.card2.copy': 'Qualitat Auto o Ultra Max amb HDR, oclusió, ombres, reflexos i microdetall.',
    'experience.card3.title': 'Juga com vulguis',
    'experience.card3.copy': 'Teclat, tàctil i comandament; PWA, Android, Windows i Linux. Menús navegables amb comandament.',
    'maps.eyebrow': 'EXPEDIENTS DE MAPA',
    'maps.title': 'Tres destins.<br /><span>Un sol malson.</span>',
    'maps.available': 'DISPONIBLE · BETA',
    'maps.development': 'EN DESENVOLUPAMENT · PREMIUM',
    'maps.burned.copy': 'Sol i cooperatiu de 2 jugadors. Descobreix pistes dinàmiques a «La darrera voluntat» i desbloqueja el trofeu Platí.',
    'maps.burned.mode': 'Sol / 2J cooperatiu',
    'maps.burned.secret': 'Easter egg secundari',
    'maps.burned.trophy': 'Platí disponible',
    'maps.station.copy': 'Búnquer soviètic amb sistema elèctric, forja KOVKA, ФАКЕЛ-33, Anells i evacuació mitjançant el Protocol 33 contra el CAPITÀ URSS.',
    'maps.station.event': 'Protocol 33',
    'maps.cathedral.copy': 'La Seu de Palma en una Catedral multinivell: vidrieres, campanar, terrasses i catacumbes. L’altar SACRAMENTUM millora les armes. «El darrer alè» i «El Ritu dels Reis» desemboquen en IUDICIUM i JAUME I, fugida final en barca i les tres calaveres daurades.',
    'maps.cathedral.easter': 'Doble easter egg',
    'arsenal.eyebrow': 'ARSENAL ACTUALITZAT',
    'arsenal.title': 'Cada bala compta.<br /><span>Cada arma mata.</span>',
    'arsenal.weapons': 'ARMES PRINCIPALS',
    'arsenal.copy': 'Recàrrega bala a bala, inspeccions i redisseny complet del MP5 i Vector, amb variants forjades: MP5A3 SENTINEL, VECTOR-X APEX, SCAR-X REQUIEM i AS VAL GHOST.',
    'arsenal.special': 'ARMES ESPECIALS',
    'arsenal.specialCopy': 'EXHALIS i EXHALIS ASCENDANT amb vòrtexs d’ànimes renovats. REGIS MORTIS afegeix Ira del Rei i Royal Severance, a més de ФАКЕЛ-33, ZEUS-77 i VORTEX-9.',
    'arsenal.tactical': 'COMBAT TÀCTIC',
    'arsenal.tacticalTitle': 'F-1 · Postures · Anells',
    'arsenal.tacticalCopy': 'Granades cocinables amb zombis tullats, dret, ajupit o estirat. Anells de Resurrecció, Prestidigitació, Armadura i Doble Dispar.',
    'showcase.eyebrow': 'PROGRESSIÓ I VITRINA',
    'showcase.title': 'El teu llegat perdura.<br /><span>Que sàpiguen el teu nom.</span>',
    'showcase.copy': 'Progressió sincronitzada per compte en solitari i cooperatiu. Nova Vitrina amb trofeus generals, de mapa i cooperatius, nivells, avisos i inspecció 3D.',
    'showcase.base': 'Platí Base',
    'showcase.mansion': 'Platí Mansió',
    'showcase.maps': 'Trofeus de mapa',
    'showcase.available': 'DISPONIBLE',
    'showcase.secret': 'SEGRETS',
    'steps.title': 'Com entrar<br />a la <span>beta tancada.</span>',
    'steps.one.title': 'Apunta-t’hi',
    'steps.one.copy': 'Deixa el teu correu al formulari. Sense comptes, sense contrasenyes.',
    'steps.two.title': 'Espera el senyal',
    'steps.two.copy': 'Revisem les sol·licituds i triem els primers supervivents.',
    'steps.three.title': 'Entra a la mansió',
    'steps.three.copy': 'Si ets seleccionat, rebràs la invitació per correu.',
    'steps.final': 'Quantes rondes aguantaràs?'
  }
};

const languageKey = 'zeroed-language';
let currentLanguage = 'es';
function applyLanguage(lang: string) {
  const selected = translations[lang] ? lang : 'es';
  currentLanguage = selected;
  const dictionary = translations[selected] ?? translations['es']!;
  document.documentElement.lang = selected;
  document.title = selected === 'en'
    ? 'ZEROED | Survive. Resist. Unlock.'
    : selected === 'ca'
      ? 'ZEROED | Sobreviu. Resisteix. Desbloqueja.'
      : 'ZEROED | Sobrevive. Resiste. Desbloquea.';
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const value = dictionary[el.dataset['i18n']!];
    if (value) el.innerHTML = value;
  });
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((button) => {
    button.classList.toggle('active', button.dataset['lang'] === selected);
  });
  try { localStorage.setItem(languageKey, selected); } catch { /* Ignore. */ }
  window.dispatchEvent(new CustomEvent('zeroed:language', { detail: selected }));
}

let initialLanguage = 'es';
try { initialLanguage = localStorage.getItem(languageKey) || 'es'; } catch { /* Ignore. */ }
document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset['lang'] || 'es'));
});
applyLanguage(initialLanguage);

// Rough-edged filter shared by every tally mark so they look painted, not vector-perfect.
body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>
  <filter id="blood-goo" x="-10%" y="-20%" width="120%" height="200%" color-interpolation-filters="sRGB">
    <feGaussianBlur id="goo-blur" in="SourceGraphic" stdDeviation="3" result="blur"/>
    <feColorMatrix in="blur" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -7" result="goo"/>
    <feComposite in="SourceGraphic" in2="goo" operator="atop" result="body"/>
    <feGaussianBlur id="goo-soft" in="goo" stdDeviation="2.5" result="soft"/>
    <feSpecularLighting in="soft" surfaceScale="5" specularConstant="1" specularExponent="24" lighting-color="#ffc2c2" result="spec"><feDistantLight azimuth="225" elevation="32"/></feSpecularLighting>
    <feComposite in="spec" in2="goo" operator="in" result="gloss"/>
    <feComposite in="gloss" in2="body" operator="arithmetic" k2=".5" k3="1"/>
  </filter></svg>`);
// The goo blur is in px, so it follows the title size or small screens melt the letters into a blob.
const bloodWord = document.querySelector<HTMLElement>('.blood');
const gooBlur = document.getElementById('goo-blur');
const gooSoft = document.getElementById('goo-soft');
function syncGoo() {
  if (!bloodWord) return;
  const size = parseFloat(getComputedStyle(bloodWord).fontSize);
  gooBlur?.setAttribute('stdDeviation', (size * .023).toFixed(2));
  gooSoft?.setAttribute('stdDeviation', (size * .019).toFixed(2));
}
syncGoo();
window.addEventListener('resize', syncGoo, { passive: true });

/* ───────── Boot sequence ───────── */
const glitch = document.querySelector<HTMLElement>('.wordmark .glitch');
function triggerGlitch() {
  if (!glitch) return;
  glitch.classList.remove('go');
  void glitch.offsetWidth;
  glitch.classList.add('go');
}
const bootDelay = reducedMotion.matches ? 0 : 1250;
// The entry gate resolves this on the visitor's first click; everything timed from the boot waits for it.
let enter!: () => void;
const entered = new Promise<void>((resolve) => { enter = resolve; });
function afterEntry(fn: () => void, delay: number) {
  void entered.then(() => window.setTimeout(fn, delay));
}
afterEntry(() => {
  body.classList.remove('is-booting');
  body.classList.add('is-ready');
  triggerGlitch();
  window.setTimeout(() => body.classList.add('is-dripping'), reducedMotion.matches ? 0 : 1300);
}, bootDelay);

/* ───────── Tally marks (round counter) ───────── */
const SVG_NS = 'http://www.w3.org/2000/svg';
function wobble(seed: number) {
  const x = Math.sin(seed * 999) * 10000;
  return x - Math.floor(x) - 0.5;
}
function tallyPath(index: number) {
  if (index === 4) return `M4 ${58 + wobble(9) * 6} Q60 ${42 + wobble(3) * 8} 114 ${18 + wobble(5) * 6}`;
  const x = 16 + index * 24;
  return `M${x + wobble(index) * 4} 8 Q${x + wobble(index + 4) * 8} 40 ${x + wobble(index + 8) * 5} 72`;
}
function renderTally(svg: SVGSVGElement, count: number, animateFrom = count) {
  svg.replaceChildren();
  for (let i = 0; i < Math.min(count, 5); i++) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', tallyPath(i));
    path.setAttribute('pathLength', '1');
    if (i >= animateFrom) {
      path.classList.add('mark');
      path.style.setProperty('--d', `${(i - animateFrom) * 0.18}s`);
    }
    svg.append(path);
  }
}

const hudTally = document.querySelector<SVGSVGElement>('#round-tally')!;
const roundFlash = document.querySelector<HTMLElement>('.round-flash')!;
let round = 0;
function setRound(next: number) {
  if (next <= round) return;
  const previous = round;
  round = next;
  renderTally(hudTally, round, previous);
  if (previous > 0 && !reducedMotion.matches) {
    roundFlash.classList.remove('go');
    void roundFlash.offsetWidth;
    roundFlash.classList.add('go');
    triggerGlitch();
  }
}
afterEntry(() => setRound(1), bootDelay + 300);

// Step tallies count 1, 2, 3 and draw themselves when revealed.
document.querySelectorAll<SVGSVGElement>('.step-tally .tally').forEach((svg, i) => {
  svg.dataset['count'] = String(i + 1);
});

/* ───────── Text decode (eyebrows read like a corrupted file being restored) ───────── */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$▓▒░';
function scramble(el: HTMLElement) {
  const text = el.dataset['text'] ?? el.textContent ?? '';
  el.dataset['text'] = text;
  if (reducedMotion.matches) return;
  const start = performance.now();
  const duration = 260 + text.length * 28;
  el.classList.add('scrambling');
  const frame = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const solved = Math.floor(progress * text.length);
    el.textContent = text.slice(0, solved) + [...text.slice(solved)]
      .map((ch) => (ch === ' ' || ch === '·' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join('');
    if (progress < 1) requestAnimationFrame(frame);
    else el.classList.remove('scrambling');
  };
  requestAnimationFrame(frame);
}

// Counters roll through random digits before settling on their real value.
function rollCount(el: HTMLElement) {
  const target = el.dataset['roll'] ?? el.textContent ?? '';
  if (reducedMotion.matches) return;
  let ticks = 0;
  const timer = window.setInterval(() => {
    el.textContent = String(Math.floor(Math.random() * 100));
    if (++ticks > 14) { window.clearInterval(timer); el.textContent = target; }
  }, 55);
}

/* ───────── Scroll reveals & round progression ───────── */
const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const el = entry.target as HTMLElement;
    el.classList.add('in');
    el.querySelectorAll<HTMLElement>('[data-scramble]').forEach(scramble);
    el.querySelectorAll<HTMLElement>('[data-roll]').forEach(rollCount);
    const tally = el.querySelector<SVGSVGElement>('.step-tally .tally');
    if (tally) window.setTimeout(() => renderTally(tally, Number(tally.dataset['count']), 0), 300 + (parseInt(el.style.getPropertyValue('--d')) || 0));
    revealObserver.unobserve(el);
  }
}, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
// Shutter reveals start fully clipped, which hides them from IntersectionObserver, so their
// container is watched instead and opens its direct .clip-reveal children.
const clipObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.querySelectorAll(':scope > .clip-reveal').forEach((el) => el.classList.add('in'));
    clipObserver.unobserve(entry.target);
  }
}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
new Set([...document.querySelectorAll('.clip-reveal')].map((el) => el.parentElement!)).forEach((parent) => clipObserver.observe(parent));
afterEntry(() => {
  document.querySelectorAll<HTMLElement>('.hero [data-scramble]').forEach(scramble);
  document.querySelectorAll<HTMLElement>('.dossier [data-roll]').forEach(rollCount);
}, bootDelay + 200);

afterEntry(() => initDossier(scramble, reducedMotion), bootDelay + 3000);

/* ───────── Embers (they turn into falling dust inside Station 33) ───────── */
const embers = startEmbers(document.querySelector<HTMLCanvasElement>('#embers')!, reducedMotion);

/* ───────── Scroll-driven: blood bar, hero parallax, kinetic type, map zones, active nav ───────── */
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav a')];
const navTargets = navLinks.map((link) => document.querySelector<HTMLElement>(link.hash));
let scrollFrame = 0;
function onScroll() {
  scrollFrame = 0;
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  root.style.setProperty('--progress', String(max > 0 ? Math.min(1, y / max) : 0));
  if (!reducedMotion.matches) {
    root.style.setProperty('--scroll', String(Math.min(y, 1200)));
    updateKinetic();
  }
  const zone = currentZone();
  if (body.dataset['zone'] !== zone) {
    body.dataset['zone'] = zone;
    embers.setMode(zone === 'station' ? 'dust' : 'fire');
  }
  let current = -1;
  navTargets.forEach((target, i) => { if (target && target.getBoundingClientRect().top < window.innerHeight * 0.4) current = i; });
  navLinks.forEach((link, i) => link.classList.toggle('active', i === current));
}
window.addEventListener('scroll', () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(onScroll); }, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScroll();

const roundObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting && body.classList.contains('is-ready')) setRound(Number((entry.target as HTMLElement).dataset['round']));
  }
}, { threshold: 0.35 });
afterEntry(() => {
  document.querySelectorAll('[data-round]').forEach((el) => roundObserver.observe(el));
}, bootDelay + 400);

/* ───────── Points (+10 on every hit, like the old days) ───────── */
const pointsLayer = document.getElementById('points-layer')!;
function addPoints(amount: number, x: number, y: number, big = false) {
  if (reducedMotion.matches) return;
  const pop = document.createElement('span');
  pop.className = big ? 'pop big' : 'pop';
  pop.textContent = `+${amount}`;
  pop.style.left = `${x}px`;
  pop.style.top = `${y}px`;
  pop.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 60)}px`);
  pointsLayer.append(pop);
  pop.addEventListener('animationend', () => pop.remove());
}
// Clicking on empty space "shoots": a bullet hole, a spark and a tiny recoil.
const mainEl = document.querySelector('main')!;
function shoot(x: number, y: number) {
  if (reducedMotion.matches) return;
  const hole = document.createElement('span');
  hole.className = 'hole';
  hole.style.left = `${x}px`;
  hole.style.top = `${y}px`;
  hole.style.setProperty('--r', `${Math.round(Math.random() * 360)}deg`);
  pointsLayer.append(hole);
  hole.addEventListener('animationend', (event) => { if (event.target === hole) hole.remove(); });
  mainEl.classList.remove('recoil');
  void mainEl.offsetWidth;
  mainEl.classList.add('recoil');
}
document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  if (target.closest('input, label, #beta-form, footer, dialog')) return;
  const bonus = target.closest<HTMLElement>('[data-points]');
  addPoints(bonus ? Number(bonus.dataset['points']) : 10, event.clientX, event.clientY);
  if (!target.closest('a, button')) shoot(event.clientX, event.clientY);
});

/* ───────── Flashlight & card tilt ───────── */
const finePointer = window.matchMedia('(pointer: fine)');
if (finePointer.matches && !reducedMotion.matches) {
  let frame = 0;
  let mx = 0;
  let my = 0;
  window.addEventListener('pointermove', (event) => {
    mx = event.clientX;
    my = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      root.style.setProperty('--mx', `${mx}px`);
      root.style.setProperty('--my', `${my}px`);
      frame = 0;
    });
  }, { passive: true });
  afterEntry(() => body.classList.add('has-pointer'), bootDelay + 800);

  document.querySelectorAll<HTMLElement>('.card, .play-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      card.style.setProperty('--cx', `${px * 100}%`);
      card.style.setProperty('--cy', `${py * 100}%`);
      const tilt = card.classList.contains('play-card') ? 0.5 : 1;
      card.style.transform = `perspective(800px) rotateX(${(0.5 - py) * 6 * tilt}deg) rotateY(${(px - 0.5) * 8 * tilt}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

/* ───────── Maps showcase ───────── */
initShots();
initTimecodes();
if (finePointer.matches && !reducedMotion.matches) initStageParallax();
// A gameplay video, when configured, already fills the background; the reel would sit under it.
if (!import.meta.env['VITE_BETA_VIDEO_URL']?.trim()) initReel(reducedMotion);

/* ───────── Play links ───────── */
// The web game lives at zeroed.es (VITE_PLAY_WEB_URL overrides it). Set VITE_PLAY_ANDROID_URL at
// build time; until it exists, the Android buttons lead to the news signup so nobody hits a dead end.
const playUrls: Record<string, string | undefined> = {
  web: import.meta.env['VITE_PLAY_WEB_URL']?.trim() || 'https://zeroed.es',
  android: import.meta.env['VITE_PLAY_ANDROID_URL']?.trim(),
};
document.querySelectorAll<HTMLAnchorElement>('[data-play]').forEach((link) => {
  const url = playUrls[link.dataset['play'] ?? ''];
  link.href = url || '#novedades';
  if (url && /^https?:/.test(url)) link.rel = 'noopener';
});

// The floating "Jugar ahora" button takes over whenever the hero button is off screen,
// so playing is always one click away.
const heroPlay = document.querySelector<HTMLElement>('.cta-hero');
const playFloat = document.querySelector<HTMLAnchorElement>('.play-float');
if (heroPlay && playFloat) {
  new IntersectionObserver(([entry]) => {
    const show = !entry!.isIntersecting;
    playFloat.classList.toggle('show', show);
    // Only one of the two copies is ever in the accessibility tree and tab order.
    playFloat.setAttribute('aria-hidden', String(!show));
    playFloat.tabIndex = show ? 0 : -1;
  }).observe(heroPlay);
}

/* ───────── News signup ───────── */
const form = document.querySelector<HTMLFormElement>('#beta-form')!;
const signup = document.querySelector<HTMLElement>('.signup')!;
const status = document.getElementById('form-status')!;
const submit = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
const submitLabel = submit.querySelector<HTMLElement>('.cta-label')!;
const defaultLabel = submitLabel.textContent;
let pending = false;
function setStatus(message: string, error = false) {
  status.textContent = message;
  status.classList.toggle('err', error);
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (pending || !form.reportValidity()) return;
  const fields = new FormData(form);
  pending = true;
  submit.disabled = true;
  submitLabel.textContent = 'ENVIANDO…';
  setStatus('Enviando tu solicitud…');
  void (async () => {
    try {
      const response = await fetch('/api/beta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(25000),
        body: JSON.stringify({ email: fields.get('email'), consent: fields.get('consent') === 'on', website: fields.get('website') }),
      });
      if (!response.ok) {
        setStatus(currentLanguage === 'en'
          ? (response.status === 503 ? 'The news list is not open yet. Check back soon.' : 'We could not send your subscription. Try again in a few minutes.')
          : currentLanguage === 'ca'
            ? (response.status === 503 ? 'La llista de novetats encara no està oberta. Torna aviat.' : 'No hem pogut enviar la subscripció. Torna-ho a provar en uns minuts.')
            : (response.status === 503 ? 'La lista de novedades todavía no está abierta. Vuelve pronto.' : 'No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos minutos.'), true);
        return;
      }
      const result: { ok?: boolean } = await response.json();
      if (result.ok !== true) throw new Error('Unexpected signup response');
      form.reset();
      setStatus(currentLanguage === 'en'
        ? 'Subscribed! We will email you when there is Zeroed news.'
        : currentLanguage === 'ca'
          ? 'Subscrit! T’escriurem quan hi hagi novetats de Zeroed.'
          : '¡Dentro! Te escribiremos cuando haya novedades de Zeroed.');
      const rect = submit.getBoundingClientRect();
      addPoints(1000, rect.left + rect.width / 2, rect.top, true);
      setRound(5);
      signup.classList.remove('success');
      void signup.offsetWidth;
      signup.classList.add('success');
    } catch {
      setStatus(currentLanguage === 'en'
        ? 'We could not confirm the submission. Check your connection and try again.'
        : currentLanguage === 'ca'
          ? 'No hem pogut confirmar l’enviament. Comprova la connexió i torna-ho a provar.'
          : 'No hemos podido confirmar el envío. Comprueba tu conexión e inténtalo de nuevo en unos minutos.', true);
    } finally {
      pending = false;
      submit.disabled = false;
      submitLabel.textContent = defaultLabel;
    }
  })();
});

/* ───────── Optional gameplay background ───────── */
const posterUrl = import.meta.env['VITE_BETA_POSTER_URL']?.trim();
const videoUrl = import.meta.env['VITE_BETA_VIDEO_URL']?.trim();
const poster = document.querySelector<HTMLImageElement>('#background-poster')!;
const video = document.querySelector<HTMLVideoElement>('#background-video')!;
const toggle = document.querySelector<HTMLButtonElement>('#video-toggle')!;
if (posterUrl) {
  poster.src = posterUrl;
  poster.addEventListener('load', () => { poster.hidden = false; });
  video.poster = posterUrl;
}

const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
// Keep the still image on reduced-motion and data-saving devices.
if (videoUrl && !reducedMotion.matches && !connection?.saveData) {
  video.src = videoUrl;
  video.muted = true;
  video.addEventListener('playing', () => {
    video.hidden = false;
    toggle.hidden = false;
    toggle.textContent = 'Pausar fondo';
  });
  video.addEventListener('pause', () => { toggle.textContent = 'Reproducir fondo'; });
  video.addEventListener('error', () => { video.hidden = true; toggle.hidden = true; });
  toggle.addEventListener('click', () => {
    if (video.paused) void video.play().catch(() => { /* Retain the still background. */ });
    else video.pause();
  });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) video.pause(); });
  // Autoplay can be blocked by the Instagram browser; the poster remains visible.
  void video.play().catch(() => { toggle.hidden = false; toggle.textContent = 'Reproducir fondo'; });
}

/* ───────── Background music ───────── */
// Music is on by default. Browsers block audio with sound until the visitor interacts, so if the
// immediate attempt is refused it starts on the first gesture. The choice is remembered across visits.
// The icon always mirrors what the audio element is really doing, never just the stored preference.
const music = document.querySelector<HTMLAudioElement>('#bg-music')!;
const musicToggle = document.querySelector<HTMLButtonElement>('#music-toggle')!;
const MUSIC_KEY = 'zeroed-music-v2';
const MUSIC_VOLUME = 0.35;
let musicWanted = true;
try { musicWanted = localStorage.getItem(MUSIC_KEY) !== 'off'; } catch { /* Storage can be blocked. */ }
let musicFade = 0;

function fadeMusic(target: number, onDone?: () => void) {
  window.clearInterval(musicFade);
  musicFade = window.setInterval(() => {
    const before = music.volume;
    const step = (target - before) / 6;
    music.volume = Math.abs(step) < 0.01 ? target : Math.min(1, Math.max(0, before + step));
    // iOS ignores volume changes from script, so finish at once instead of fading forever.
    if (music.volume === target || music.volume === before) { window.clearInterval(musicFade); onDone?.(); }
  }, 60);
}
function musicIsOn() { return musicWanted && !music.paused; }
function renderMusic() {
  const on = musicIsOn();
  musicToggle.setAttribute('aria-pressed', String(on));
  musicToggle.setAttribute('aria-label', on ? 'Silenciar música de fondo' : 'Activar música de fondo');
}
function playMusic() {
  if (music.paused) music.volume = 0;
  return music.play().then(() => { fadeMusic(MUSIC_VOLUME); renderMusic(); }).catch(() => renderMusic());
}
function stopMusic() {
  fadeMusic(0, () => { music.pause(); renderMusic(); });
}
function rememberMusic(on: boolean) {
  musicWanted = on;
  renderMusic();
  try { localStorage.setItem(MUSIC_KEY, on ? 'on' : 'off'); } catch { /* Ignore. */ }
}

music.addEventListener('error', () => { musicToggle.hidden = true; });
['play', 'playing', 'pause', 'ended', 'emptied'].forEach((name) => music.addEventListener(name, renderMusic));
musicToggle.hidden = false;
renderMusic();
musicToggle.addEventListener('click', () => {
  if (musicIsOn()) { rememberMusic(false); stopMusic(); return; }
  rememberMusic(true);
  void playMusic();
});
if (musicWanted) {
  // Try to start immediately; if the browser blocks it, the first accepted gesture starts it instead.
  void playMusic();
  const gestures = ['pointerdown', 'pointerup', 'mousedown', 'click', 'keydown', 'touchend'] as const;
  const unlock = (event: Event) => {
    // The toggle's own click handler deals with gestures on it.
    if (event.target instanceof Node && musicToggle.contains(event.target)) return;
    if (!musicWanted) { gestures.forEach((name) => window.removeEventListener(name, unlock)); return; }
    if (!music.paused) return;
    // Keep listening until playback really starts: not every event counts as a gesture for the browser.
    void playMusic().then(() => {
      if (!music.paused) gestures.forEach((name) => window.removeEventListener(name, unlock));
    });
  };
  gestures.forEach((name) => window.addEventListener(name, unlock));
}

/* ───────── Entry gate ───────── */
// The click on the gate is the gesture that lets the music start with sound. Visitors who muted it
// from the header toggle skip the gate, since there is nothing to unlock.
const gate = document.getElementById('gate')!;
const gateEnter = document.getElementById('gate-enter')!;
const behindGate = document.querySelectorAll<HTMLElement>('.header, main, footer');
function openGate() {
  behindGate.forEach((el) => { el.inert = false; });
  body.classList.remove('is-gated');
  enter();
}
if (musicWanted) {
  behindGate.forEach((el) => { el.inert = true; });
  gateEnter.focus({ preventScroll: true });
  gateEnter.addEventListener('click', () => {
    rememberMusic(true);
    void playMusic();
    openGate();
  });
} else {
  gate.hidden = true;
  openGate();
}
// Don't keep playing in a background tab.
let resumeMusic = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    resumeMusic = !music.paused;
    music.pause();
  } else if (resumeMusic) {
    resumeMusic = false;
    void playMusic();
  }
});
