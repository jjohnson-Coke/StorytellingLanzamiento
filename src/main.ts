import './styles.css';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { SLIDES, type Scene, type Step, type Transition } from './slides';

gsap.registerPlugin(CustomEase);
CustomEase.create('tec', 'M0,0 C0.2,0.75 0.2,1 1,1');
gsap.defaults({ ease: 'power3.out' });

const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const isReduced = () => reducedMQ.matches;

/* ==========================================================
   Montaje
   ========================================================== */
const viewport = document.getElementById('viewport')!;
const stage = document.getElementById('stage')!;
const progress = document.getElementById('progress')!;

const slideEls = SLIDES.map((def, i) => {
  const sec = document.createElement('section');
  sec.className = `slide s-${def.id}`;
  sec.setAttribute('aria-roledescription', 'diapositiva');
  sec.setAttribute('aria-label', `${i + 1} de ${SLIDES.length}: ${def.nav}`);
  sec.setAttribute('aria-hidden', 'true');
  sec.innerHTML = def.html();
  stage.appendChild(sec);
  return sec;
});

const grain = document.createElement('div');
grain.className = 'grain';
stage.appendChild(grain);

const controls = document.createElement('div');
controls.className = 'controls';
controls.innerHTML = `
  <div class="counter" aria-hidden="true"><span class="cur">01</span> / ${String(SLIDES.length).padStart(2, '0')}</div>
  <nav aria-label="Diapositivas"><ol class="dots">
    ${SLIDES.map((d, i) => `<li><button class="dot" type="button" data-i="${i}" data-tip="${d.nav}" aria-label="Ir a la diapositiva ${i + 1}: ${d.nav}"></button></li>`).join('')}
  </ol></nav>
  <button class="btn-fs" type="button" data-tip="Pantalla completa" aria-label="Pantalla completa">
    <svg class="ic-enter" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>
    <svg class="ic-exit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>
  </button>
  <p class="sr-only" aria-live="polite" id="live"></p>`;
stage.appendChild(controls);

const dots = Array.from(controls.querySelectorAll<HTMLButtonElement>('.dot'));
const counterCur = controls.querySelector('.cur')!;
const fsBtn = controls.querySelector<HTMLButtonElement>('.btn-fs')!;
const live = controls.querySelector('#live')!;

/* ==========================================================
   Escalado del escenario (letterbox, sin deformar)
   ========================================================== */
// Versión móvil: con la pantalla en vertical se usa un escenario de 900×1600.
let portrait = false;
function fit() {
  const w = viewport.clientWidth;
  const h = viewport.clientHeight;
  const nowPortrait = h > w * 1.05;
  if (nowPortrait !== portrait) {
    portrait = nowPortrait;
    document.documentElement.classList.toggle('is-portrait', portrait);
    if (current >= 0) remount(); // ajusta la slide actual al nuevo diseño
  }
  const W = portrait ? 900 : 1920;
  const H = portrait ? 1600 : 1080;
  const s = Math.min(w / W, h / H);
  const x = (w - W * s) / 2;
  const y = (h - H * s) / 2;
  stage.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
}

/* ==========================================================
   Ciclo de vida de cada slide
   ========================================================== */
interface Live {
  ctx: gsap.Context;
  tl: gsap.core.Timeline;
  steps: Step[];
}

let current = -1;
let stepIndex = 0;
let liveScene: Live | null = null;
let transition: gsap.core.Timeline | null = null;
let leaving: { el: HTMLElement; ctx: gsap.Context } | null = null;

function mount(i: number): Live {
  const el = slideEls[i];
  const reduced = isReduced();
  let tl!: gsap.core.Timeline;
  const steps: Step[] = [];
  const ctx = gsap.context(() => {
    tl = gsap.timeline({ paused: true });
    const scene: Scene = {
      el,
      tl,
      reduced,
      steps,
      add: <T,>(fn: () => T): T => {
        let out!: T;
        ctx.add(() => { out = fn(); });
        return out;
      },
      loop(anim, at = '>') {
        anim.pause();
        if (!reduced) tl.call(() => { anim.play(0); }, undefined, at);
      },
    };
    SLIDES[i].enter(scene);
  }, el);
  return { ctx, tl, steps };
}

function cleanupLeaving() {
  if (!leaving) return;
  leaving.ctx.revert();
  gsap.set(leaving.el, { clearProps: 'all' });
  leaving.el.classList.remove('is-active');
  leaving.el.setAttribute('aria-hidden', 'true');
  leaving = null;
}

function updateChrome() {
  const n = SLIDES.length;
  dots.forEach((d, k) => {
    if (k === current) d.setAttribute('aria-current', 'step');
    else d.removeAttribute('aria-current');
  });
  counterCur.textContent = String(current + 1).padStart(2, '0');
  progress.style.transform = `scaleX(${(current + 1) / n})`;
  live.textContent = `Diapositiva ${current + 1} de ${n}: ${SLIDES[current].nav}`;
  const hash = `#/${current + 1}`;
  if (location.hash !== hash) history.replaceState(null, '', hash);
}

function goTo(target: number, opts: { revealSteps?: boolean; immediate?: boolean } = {}) {
  target = Math.max(0, Math.min(SLIDES.length - 1, target));
  if (target === current) return;

  // Si hay una transición en curso, se completa al instante.
  if (transition) transition.progress(1);
  cleanupLeaving();

  const dir = current === -1 ? 1 : target > current ? 1 : -1;
  const prevEl = current >= 0 ? slideEls[current] : null;
  const prevScene = liveScene;
  const nextEl = slideEls[target];

  current = target;
  stepIndex = 0;
  liveScene = mount(target);

  nextEl.classList.add('is-active');
  nextEl.setAttribute('aria-hidden', 'false');

  if (opts.revealSteps && liveScene.steps.length) {
    liveScene.steps.forEach((s) => s.instant());
    stepIndex = liveScene.steps.length;
  }

  updateChrome();

  const reduced = isReduced();
  const kind: Transition = SLIDES[target].transition;
  const D = reduced ? 0.3 : kind === 'fade' ? 0.8 : kind === 'zoom' ? 0.85 : 0.75;

  if (prevEl && prevScene) leaving = { el: prevEl, ctx: prevScene.ctx };

  const tr = gsap.timeline({
    onComplete: () => {
      cleanupLeaving();
      transition = null;
    },
  });
  transition = tr;

  gsap.set(nextEl, { zIndex: 2 });
  if (prevEl) gsap.set(prevEl, { zIndex: 1 });

  if (opts.immediate || !prevEl) {
    tr.fromTo(nextEl, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.3 : 0.6, ease: 'sine.out' });
  } else if (reduced || kind === 'fade') {
    tr.fromTo(nextEl, { autoAlpha: 0 }, { autoAlpha: 1, duration: D, ease: 'sine.inOut' }, 0);
    tr.to(prevEl, { autoAlpha: 0, duration: D * 0.8, ease: 'sine.inOut' }, 0);
  } else if (kind === 'push') {
    tr.fromTo(nextEl, { autoAlpha: 0, x: 160 * dir }, { autoAlpha: 1, x: 0, duration: D, ease: 'tec' }, 0);
    tr.to(prevEl, { autoAlpha: 0, x: -160 * dir, duration: D * 0.85, ease: 'power2.inOut' }, 0);
  } else {
    tr.fromTo(nextEl, { autoAlpha: 0, scale: dir > 0 ? 0.92 : 1.08 }, { autoAlpha: 1, scale: 1, duration: D, ease: 'tec' }, 0);
    tr.to(prevEl, { autoAlpha: 0, scale: dir > 0 ? 1.08 : 0.94, duration: D * 0.85, ease: 'power2.inOut' }, 0);
  }

  // Entrada de la slide: arranca poco después de iniciar la transición.
  const scene = liveScene;
  if (reduced) {
    scene.tl.progress(1);
  } else {
    gsap.delayedCall(0.12, () => {
      if (liveScene === scene) scene.tl.play(0);
    });
  }
}

/** Vuelve a montar la slide actual (al cambiar entre horizontal y vertical). */
function remount() {
  if (transition) transition.progress(1);
  cleanupLeaving();
  if (!liveScene) return;
  const revealed = stepIndex;
  liveScene.ctx.revert();
  liveScene = mount(current);
  if (revealed && liveScene.steps.length) {
    liveScene.steps.forEach((s) => s.instant());
    stepIndex = liveScene.steps.length;
  }
  liveScene.tl.progress(1);
}

function next() {
  const s = liveScene;
  if (s && stepIndex < s.steps.length) {
    s.steps[stepIndex].show();
    stepIndex++;
    return;
  }
  goTo(current + 1);
}

function prev() {
  const s = liveScene;
  if (s && stepIndex > 0) {
    stepIndex--;
    s.steps[stepIndex].hide();
    return;
  }
  goTo(current - 1, { revealSteps: true });
}

/* ==========================================================
   Entrada: teclado, clic, swipe, puntos, hash
   ========================================================== */
window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tgt = e.target as HTMLElement;
  const onButton = tgt?.tagName === 'BUTTON';
  switch (e.key) {
    case 'ArrowRight':
    case 'PageDown':
      e.preventDefault();
      next();
      break;
    case ' ':
    case 'Enter':
      if (onButton) return; // deja que el botón enfocado se active
      e.preventDefault();
      next();
      break;
    case 'ArrowLeft':
    case 'PageUp':
    case 'Backspace':
      e.preventDefault();
      prev();
      break;
    case 'Home':
      e.preventDefault();
      goTo(0);
      break;
    case 'End':
      e.preventDefault();
      goTo(SLIDES.length - 1);
      break;
    case 'f':
    case 'F':
      e.preventDefault();
      toggleFullscreen();
      break;
    default:
      if (/^[1-9]$/.test(e.key)) {
        e.preventDefault();
        goTo(Number(e.key) - 1);
      }
  }
});

stage.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('button, a, input, nav')) return;
  if (suppressClick) return;
  const r = stage.getBoundingClientRect();
  if (e.clientX - r.left >= r.width / 2) next();
  else prev();
});

let touchX = 0;
let touchY = 0;
let suppressClick = false;
viewport.addEventListener('touchstart', (e) => {
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
}, { passive: true });
viewport.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    suppressClick = true;
    setTimeout(() => (suppressClick = false), 400);
    if (dx < 0) next();
    else prev();
  }
}, { passive: true });

dots.forEach((d) =>
  d.addEventListener('click', (e) => {
    goTo(Number(d.dataset.i));
    if (e.detail > 0) d.blur(); // clic con mouse: no dejar el tooltip pegado
  }),
);

function fromHash(): number | null {
  const m = location.hash.match(/^#\/(\d+)$/);
  if (!m) return null;
  const n = Number(m[1]) - 1;
  return n >= 0 && n < SLIDES.length ? n : null;
}
window.addEventListener('hashchange', () => {
  const n = fromHash();
  if (n !== null && n !== current) goTo(n);
});

/* ==========================================================
   Pantalla completa (con prefijo webkit para Safari)
   ========================================================== */
type FSDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> | void };
type FSEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
const fsDoc = document as FSDoc;
const isFs = () => Boolean(fsDoc.fullscreenElement || fsDoc.webkitFullscreenElement);

function toggleFullscreen() {
  const root = document.documentElement as FSEl;
  try {
    if (!isFs()) {
      if (root.requestFullscreen) void root.requestFullscreen().catch(() => undefined);
      else root.webkitRequestFullscreen?.();
    } else if (fsDoc.exitFullscreen) {
      void fsDoc.exitFullscreen().catch(() => undefined);
    } else {
      fsDoc.webkitExitFullscreen?.();
    }
  } catch {
    /* el navegador no permite pantalla completa */
  }
}

function onFsChange() {
  const on = isFs();
  fsBtn.classList.toggle('is-on', on);
  const label = on ? 'Salir de pantalla completa' : 'Pantalla completa';
  fsBtn.dataset.tip = label;
  fsBtn.setAttribute('aria-label', label);
  wake();
  setTimeout(fit, 50);
}
// iPhone no permite pantalla completa en páginas web: se oculta el botón.
const fsSupported = Boolean(
  (document as FSDoc & { fullscreenEnabled?: boolean; webkitFullscreenEnabled?: boolean }).fullscreenEnabled ||
    (document as FSDoc & { webkitFullscreenEnabled?: boolean }).webkitFullscreenEnabled,
);
fsBtn.classList.toggle('is-unsupported', !fsSupported);
fsBtn.addEventListener('click', (e) => {
  toggleFullscreen();
  if (e.detail > 0) fsBtn.blur();
});
document.addEventListener('fullscreenchange', onFsChange);
document.addEventListener('webkitfullscreenchange', onFsChange);

/* Auto-ocultar controles en pantalla completa */
let idleTimer = 0;
function wake() {
  document.body.classList.remove('is-idle');
  window.clearTimeout(idleTimer);
  if (isFs()) idleTimer = window.setTimeout(() => document.body.classList.add('is-idle'), 2500);
}
window.addEventListener('mousemove', wake, { passive: true });
window.addEventListener('pointerdown', wake, { passive: true });

/* ==========================================================
   Arranque
   ========================================================== */
window.addEventListener('resize', fit);
window.visualViewport?.addEventListener('resize', fit);
fit();

const start = () => goTo(fromHash() ?? 0, { immediate: true });
if (document.fonts?.ready) {
  // Espera a la fuente (máx. 1.5 s) para que la primera entrada no salte.
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(start);
} else {
  start();
}
