import { gsap } from 'gsap';
import * as C from './content';
import type { Rich } from './content';
import { ring, logo, icon, timelineIcon, heroine, mentor, station, STATION_SIZE, visitor } from './art';

/* ==========================================================
   Tipos
   ========================================================== */
export type Transition = 'fade' | 'push' | 'zoom';

export interface Step {
  show(): void;
  hide(): void;
  /** Deja el paso ya revelado sin animación (al regresar desde la slide siguiente). */
  instant(): void;
}

export interface Scene {
  el: HTMLElement;
  tl: gsap.core.Timeline;
  reduced: boolean;
  /** Registra una animación continua que arranca en `at` dentro de la entrada. */
  loop(anim: gsap.core.Animation, at?: gsap.Position): void;
  steps: Step[];
  /** Ejecuta `fn` dentro del contexto de la slide (para limpiar al salir). */
  add<T>(fn: () => T): T;
}

export interface SlideDef {
  id: string;
  nav: string;
  transition: Transition;
  html(): string;
  enter(s: Scene): void;
}

/* ==========================================================
   Utilidades
   ========================================================== */
const E = 'tec';
const STAG = 0.08;

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function rich(r: Rich): string {
  if (typeof r === 'string') return esc(r);
  return r.map((p) => (typeof p === 'string' ? esc(p) : `<span class="accent">${esc(p.text)}</span>`)).join('');
}

/** Líneas con máscara para revelar subiendo. */
const lines = (arr: Rich[]) => arr.map((l) => `<span class="mask"><span class="line">${rich(l)}</span></span>`).join('');

const q = <T extends Element = HTMLElement>(el: Element, sel: string) => el.querySelector(sel) as T;
const qa = <T extends Element = HTMLElement>(el: Element, sel: string) => Array.from(el.querySelectorAll(sel)) as T[];

/* Repertorio de entradas */
const up = (tl: gsap.core.Timeline, t: gsap.TweenTarget, at: gsap.Position = 0, v: gsap.TweenVars = {}) =>
  tl.from(t, { y: 48, autoAlpha: 0, duration: 0.8, ease: E, stagger: STAG, ...v }, at);

const maskUp = (tl: gsap.core.Timeline, t: gsap.TweenTarget, at: gsap.Position = 0) =>
  tl.from(t, { yPercent: 105, duration: 0.85, ease: E, stagger: STAG }, at);

const blurIn = (tl: gsap.core.Timeline, t: gsap.TweenTarget, at: gsap.Position = 0, v: gsap.TweenVars = {}) =>
  tl.fromTo(
    t,
    { filter: 'blur(28px)', scale: 1.1, autoAlpha: 0 },
    { filter: 'blur(0px)', scale: 1, autoAlpha: 1, duration: 0.9, ease: E, stagger: STAG, clearProps: 'filter', ...v },
    at,
  );

const pop = (tl: gsap.core.Timeline, t: gsap.TweenTarget, at: gsap.Position = 0, v: gsap.TweenVars = {}) =>
  tl.from(t, { scale: 0.6, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.7)', stagger: STAG, ...v }, at);

const spinIn = (tl: gsap.core.Timeline, t: gsap.TweenTarget, at: gsap.Position = 0, v: gsap.TweenVars = {}) =>
  tl.from(t, { rotation: -140, scale: 0.86, autoAlpha: 0, duration: 1.1, ease: E, ...v }, at);

const growX = (tl: gsap.core.Timeline, t: gsap.TweenTarget, at: gsap.Position = 0, v: gsap.TweenVars = {}) =>
  tl.from(t, { scaleX: 0, duration: 0.7, ease: E, ...v }, at);

/** Rotación lenta + brillo que respira para el anillo de marca. */
function ringLoops(s: Scene, root: Element, at: gsap.Position) {
  const svgs = qa(root, '.ring svg');
  const glow = q(root, '.ring-glow');
  s.loop(gsap.to(svgs, { rotation: '+=360', duration: 60, ease: 'none', repeat: -1 }), at);
  s.loop(gsap.fromTo(glow, { opacity: 0.35 }, { opacity: 0.85, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }), at);
}

/* ==========================================================
   Slides
   ========================================================== */

const portada: SlideDef = {
  id: 'portada',
  nav: C.portada.nav,
  transition: 'fade',
  html: () => `
    <div class="slide__bg bg-right"></div>
    <div class="slide__content">
      <div class="col">
        <p class="eyebrow">${esc(C.portada.eyebrow)}</p>
        <h1 class="display">${lines(C.portada.lines)}</h1>
        <span class="sep"></span>
        <p class="subtitle">${esc(C.portada.subtitle)}</p>
      </div>
      ${ring()}
    </div>`,
  enter(s) {
    const { el, tl } = s;
    gsap.set(q(el, '.ring-glow'), { opacity: 0.35 });
    spinIn(tl, qa(el, '.ring svg'), 0);
    blurIn(tl, q(el, '.ring .logo'), 0.25);
    up(tl, q(el, '.eyebrow'), 0.1);
    maskUp(tl, qa(el, '.display .line'), 0.15);
    growX(tl, q(el, '.sep'), 0.45);
    up(tl, q(el, '.subtitle'), 0.5);
    ringLoops(s, el, 1.1);
  },
};

const agenda: SlideDef = {
  id: 'agenda',
  nav: C.agenda.nav,
  transition: 'push',
  html: () => `
    <div class="slide__bg bg-left"></div>
    <div class="slide__content">
      <div class="col">
        <p class="eyebrow">${esc(C.agenda.eyebrow)}</p>
        <h2 class="title">${lines(C.agenda.title)}</h2>
        <span class="sep"></span>
        <p class="body">${esc(C.agenda.body)}</p>
      </div>
      <div class="agenda-tabs" role="tablist" aria-label="${esc(C.agenda.eyebrow)}">
        <button class="agenda-tab is-on" type="button" role="tab" id="tab-guest" aria-controls="agenda-guest" aria-selected="true" data-view="guest">${esc(C.agenda.tabs.guest)}</button>
        <button class="agenda-tab" type="button" role="tab" id="tab-internal" aria-controls="agenda-internal" aria-selected="false" data-view="internal">${esc(C.agenda.tabs.internal)}</button>
      </div>
      ${(['guest', 'internal'] as const)
        .map(
          (view) => `<ol class="agenda-list${view === 'guest' ? '' : ' is-off'}" id="agenda-${view}" role="tabpanel" aria-labelledby="tab-${view}" data-view="${view}">
        ${(view === 'guest' ? C.agenda.guest : C.agenda.items)
          .map(
            (i) => `<li><span class="time">${esc(i.time)}</span><span class="act">${esc(i.activity)}${
              i.detail ? `<span class="det">${esc(i.detail)}</span>` : ''
            }</span></li>`,
          )
          .join('')}
      </ol>`,
        )
        .join('')}
    </div>`,
  enter(s) {
    const { el, tl } = s;
    const tabs = qa<HTMLButtonElement>(el, '.agenda-tab');
    const lists = qa(el, '.agenda-list');
    // Siempre abre con la agenda del invitado.
    let view = 'guest';
    const paint = () => {
      tabs.forEach((t) => {
        const on = t.dataset.view === view;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', String(on));
      });
      lists.forEach((l) => l.classList.toggle('is-off', l.dataset.view !== view));
    };
    paint();

    up(tl, q(el, '.eyebrow'), 0);
    maskUp(tl, qa(el, '.title .line'), 0.05);
    growX(tl, q(el, '.sep'), 0.35);
    up(tl, q(el, '.body'), 0.4);
    tl.from(tabs, { y: -20, autoAlpha: 0, duration: 0.6, ease: E, stagger: 0.06 }, 0.1);
    tl.from(qa(el, '.agenda-list[data-view="guest"] li'), { x: 140, autoAlpha: 0, duration: 0.75, ease: E, stagger: STAG }, 0.15);

    // Cambio de agenda con las pestañas (al reasignar onclick no se duplican eventos).
    const tablist = q(el, '.agenda-tabs');
    tablist.onclick = (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.agenda-tab');
      if (!btn || btn.dataset.view === view) return;
      const from = q(el, `.agenda-list[data-view="${view}"]`);
      view = btn.dataset.view!;
      const to = q(el, `.agenda-list[data-view="${view}"]`);
      if (e.detail > 0) btn.blur();
      s.add(() => {
        gsap.killTweensOf([...qa(el, '.agenda-list li')]);
        const t = gsap.timeline();
        t.to(qa(from, 'li'), { x: -60, autoAlpha: 0, duration: s.reduced ? 0.01 : 0.3, ease: 'power2.in', stagger: s.reduced ? 0 : 0.04 })
          .add(() => {
            paint();
            gsap.set(qa(from, 'li'), { clearProps: 'all' });
          })
          .fromTo(
            qa(to, 'li'),
            { x: 120, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: s.reduced ? 0.01 : 0.6, ease: E, stagger: s.reduced ? 0 : 0.06, clearProps: 'transform' },
          );
        return t;
      });
    };
  },
};

const tunnel: SlideDef = {
  id: 'tunnel',
  nav: C.tunnel.nav,
  transition: 'zoom',
  html: () => `
    <div class="slide__bg bg-center"></div>
    <div class="slide__content">
      <svg class="tunnel-svg" viewBox="0 0 1920 1080" aria-hidden="true">
        ${[0, 1, 2, 3, 4].map(() => '<ellipse cx="960" cy="540" rx="1500" ry="950" stroke="#56B4E3"/>').join('')}
      </svg>
      <div class="vignette"></div>
      <div class="center-top">
        <p class="eyebrow">${esc(C.tunnel.eyebrow)}</p>
        <h2 class="title">${esc(C.tunnel.title)}</h2>
        <p class="subtitle">${esc(C.tunnel.subtitle)}</p>
      </div>
    </div>`,
  enter(s) {
    const { el, tl } = s;
    const rings = qa<SVGEllipseElement>(el, '.tunnel-svg ellipse');
    // Estado del túnel: p = avance del warp, mul = escala de entrada, a = opacidad global
    const st = { p: 0, mul: 0.04, a: 0 };
    const render = () => {
      rings.forEach((r, i) => {
        const u = (i + st.p + 0.5) % 5;
        const t = (u - 0.5) / 4; // -0.125 … 1.125; en reposo 0, .25, .5, .75, 1
        const scale = 0.4 * Math.pow(2.5, t) * st.mul;
        const fadeIn = Math.min(1, Math.max(0, (t + 0.125) / 0.125));
        const fadeOut = Math.min(1, Math.max(0, (1.125 - t) / 0.125));
        const intensity = 0.25 + 0.75 * Math.min(1, Math.max(0, t));
        gsap.set(r, { scale, svgOrigin: '960 540', opacity: fadeIn * fadeOut * intensity * st.a });
        r.setAttribute('stroke-width', (1.5 + 2.5 * Math.max(0, t)).toFixed(2));
      });
    };
    render();
    tl.to(st, { mul: 1, a: 1, duration: 1.15, ease: E, onUpdate: render }, 0);
    up(tl, q(el, '.eyebrow'), 0.2);
    blurIn(tl, q(el, '.title'), 0.3);
    up(tl, q(el, '.subtitle'), 0.5);
    s.loop(gsap.to(st, { p: 1, duration: 7, ease: 'none', repeat: -1, onUpdate: render }), 1.15);
  },
};

const linea: SlideDef = {
  id: 'linea',
  nav: C.lineaTiempo.nav,
  transition: 'push',
  html: () => `
    <div class="slide__bg bg-top"></div>
    <div class="slide__content">
      <div class="head">
        <p class="eyebrow">${esc(C.lineaTiempo.eyebrow)}</p>
        <h2 class="title">${esc(C.lineaTiempo.title)}</h2>
      </div>
      <div class="timeline">
        <span class="tl-track"></span>
        ${C.lineaTiempo.milestones
          .map(
            (m) => `<div class="tl-item${m.highlight ? ' is-hl' : ''}">
              <div class="tl-box">${m.highlight ? logo() : m.icon ? timelineIcon(m.icon) : ''}</div>
              <span class="tl-dot"></span>
              <div class="tl-year">${esc(m.year)}</div>
              <p class="tl-text">${esc(m.text)}</p>
            </div>`,
          )
          .join('')}
      </div>
      <p class="footer">${esc(C.lineaTiempo.footer)}</p>
    </div>`,
  enter({ el, tl }) {
    up(tl, q(el, '.eyebrow'), 0);
    up(tl, q(el, '.title'), 0.06);
    const items = qa(el, '.tl-item');
    const start = 0.15;
    const D = 0.85;
    const vertical = document.documentElement.classList.contains('is-portrait');
    tl.from(q(el, '.tl-track'), { [vertical ? 'scaleY' : 'scaleX']: 0, duration: D, ease: 'sine.inOut' }, start);
    // Cada hito aparece cuando la línea lo alcanza (inversa de sine.inOut)
    items.forEach((it, i) => {
      const f = i / items.length;
      const x = Math.acos(1 - 2 * f) / Math.PI;
      const at = start + D * x;
      const hl = it.classList.contains('is-hl');
      if (hl) {
        tl.from(q(it, '.tl-dot'), { scale: 0, duration: 0.4, ease: 'back.out(3)' }, at);
        tl.from(q(it, '.tl-box'), { scale: 0.6, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.8)' }, at);
        tl.from(qa(it, '.tl-year, .tl-text'), { y: 30, autoAlpha: 0, duration: 0.5, ease: E, stagger: 0.06 }, at + 0.05);
        tl.fromTo(q(it, '.tl-box'), { filter: 'brightness(1.8)' }, { filter: 'brightness(1)', duration: 0.6, ease: 'sine.out', clearProps: 'filter' }, at + 0.25);
      } else {
        tl.from(q(it, '.tl-dot'), { scale: 0, duration: 0.35, ease: 'back.out(3)' }, at);
        tl.from(qa(it, '.tl-box, .tl-year, .tl-text'), { y: 36, autoAlpha: 0, duration: 0.45, ease: E, stagger: 0.05 }, at);
      }
    });
    tl.from(q(el, '.footer'), { autoAlpha: 0, duration: 0.6, ease: 'sine.out' }, 0.6);
  },
};

const bienvenida: SlideDef = {
  id: 'bienvenida',
  nav: C.bienvenida.nav,
  transition: 'push',
  html: () => `
    <div class="slide__bg bg-left"></div>
    <div class="slide__content">
      <div class="col">
        <p class="eyebrow">${esc(C.bienvenida.eyebrow)}</p>
        <h2 class="display">${lines(C.bienvenida.title)}</h2>
        <span class="sep"></span>
        <p class="big">${lines(C.bienvenida.tagline)}</p>
      </div>
      <div class="steps">
        ${C.bienvenida.steps
          .map(
            (st) => `<div class="step${st.highlight ? ' is-hl' : ''}">
              <span class="num">${esc(st.n)}</span>
              <div><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></div>
              ${st.highlight ? '<span class="sheen"></span>' : ''}
            </div>`,
          )
          .join('')}
      </div>
    </div>`,
  enter({ el, tl }) {
    up(tl, q(el, '.eyebrow'), 0);
    maskUp(tl, qa(el, '.display .line'), 0.05);
    growX(tl, q(el, '.sep'), 0.3);
    maskUp(tl, qa(el, '.big .line'), 0.35);
    const steps = qa(el, '.step');
    tl.from(steps.slice(0, 2), { x: 180, autoAlpha: 0, duration: 0.7, ease: E, stagger: 0.1 }, 0.15);
    tl.from(steps[2], { x: 180, autoAlpha: 0, duration: 0.7, ease: E }, 0.4);
    tl.fromTo(q(el, '.sheen'), { xPercent: -160 }, { xPercent: 420, duration: 0.8, ease: 'power2.inOut' }, 0.75);
    tl.fromTo(steps[2], { scale: 1 }, { scale: 1.035, duration: 0.25, ease: 'sine.out', yoyo: true, repeat: 1 }, 0.8);
  },
};

/** Posición de cada isla en la versión móvil: cuadrícula de 3 columnas. */
function islandPortrait(i: number, w: number, h: number) {
  const col = i === 6 ? 1 : i % 3;
  const row = Math.floor(i / 3);
  const cx = [187, 450, 713][col];
  const top = 330 + row * 340;
  return `--pl:${cx - w / 2}px;--pt:${top + 240 - h * 0.7}px;--bl:${cx - 90}px;--bt:${top + 222}px;--lx:${cx}px;--ly:${top + 252}px`;
}

const islas: SlideDef = {
  id: 'islas',
  nav: C.islas.nav,
  transition: 'zoom',
  html: () => {
    const BEAM_TOP = 372;
    const visitors = [
      { x: 285, h: 158, feet: 918 },
      { x: 555, h: 170, feet: 930 },
      { x: 825, h: 150, feet: 912 },
      { x: 1095, h: 166, feet: 926 },
      { x: 1365, h: 154, feet: 916 },
      { x: 1635, h: 172, feet: 932 },
    ];
    return `
    <div class="slide__bg bg-scene"></div>
    <div class="slide__content">
      <div class="isl-haze"></div>
      <svg class="isl-floor" viewBox="0 0 1920 1080" aria-hidden="true">
        <ellipse cx="960" cy="905" rx="940" ry="150" />
        <ellipse cx="960" cy="905" rx="700" ry="108" />
        <ellipse cx="960" cy="905" rx="450" ry="68" />
      </svg>
      ${C.islas.islands
        .map((i) => {
          const sz = STATION_SIZE[i.station];
          return `<span class="beam" style="left:${i.x - 2}px;top:${BEAM_TOP}px;height:${sz.top - BEAM_TOP + 24}px"></span>`;
        })
        .join('')}
      <span class="ptc"></span><span class="ptc"></span><span class="ptc"></span>
      ${C.islas.islands.map((i, k) => `<span class="sbase" style="left:${i.x - 130}px;top:822px;${islandPortrait(k, 200, 320)}"></span>`).join('')}
      ${C.islas.islands
        .map((i, k) => {
          const sz = STATION_SIZE[i.station];
          return `<div class="station st-${i.station}" style="left:${i.x - sz.w / 2}px;top:${sz.top}px;width:${sz.w}px;height:${sz.h}px;${islandPortrait(k, sz.w, sz.h)}">${station(i.station, i.icon)}</div>`;
        })
        .join('')}
      ${visitors.map((v, k) => `<div class="visitor" style="left:${v.x - (v.h / 180) * 30}px;top:${v.feet - v.h}px">${visitor(v.h, k)}</div>`).join('')}
      <div class="head">
        <p class="eyebrow">${esc(C.islas.eyebrow)}</p>
        <h2 class="title">${esc(C.islas.title)}</h2>
      </div>
      <p class="isl-note">${esc(C.islas.note)}</p>
      ${C.islas.islands.map((i, k) => `<div class="isl-icon" style="left:${i.x}px;${islandPortrait(k, 200, 320)}">${icon(i.icon)}<span>${esc(i.name)}</span></div>`).join('')}
    </div>`;
  },
  enter(s) {
    const { el, tl } = s;
    up(tl, qa(el, '.head > *'), 0);
    tl.from(q(el, '.isl-note'), { x: 40, autoAlpha: 0, duration: 0.7, ease: E }, 0.5);
    tl.from(q(el, '.isl-floor'), { scale: 0.7, autoAlpha: 0, transformOrigin: '50% 84%', duration: 1, ease: E }, 0);
    tl.from(qa(el, '.isl-icon'), { y: -90, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.06 }, 0.1);
    tl.from(qa(el, '.beam'), { scaleY: 0, duration: 0.55, ease: E, stagger: 0.06 }, 0.3);
    const stations = qa(el, '.station');
    stations.forEach((st, i) => {
      if (i % 2 === 0) tl.from(st, { scale: 0.6, autoAlpha: 0, duration: 0.55, ease: 'back.out(1.6)', transformOrigin: '50% 100%' }, 0.4 + i * 0.05);
      else tl.fromTo(st, { filter: 'blur(20px)', scale: 1.1, autoAlpha: 0 }, { filter: 'blur(0px)', scale: 1, autoAlpha: 1, duration: 0.55, ease: E, clearProps: 'filter' }, 0.4 + i * 0.05);
    });
    tl.from(qa(el, '.sbase'), { scaleX: 0.2, autoAlpha: 0, duration: 0.5, ease: E, stagger: 0.04 }, 0.45);
    tl.from(qa(el, '.visitor'), { y: 24, autoAlpha: 0, duration: 0.6, ease: E, stagger: 0.05 }, 0.55);

    // Partículas por la elipse exterior del piso
    const ptcs = qa(el, '.ptc');
    const orbit = { a: 0 };
    const setters = ptcs.map((p) => ({ x: gsap.quickSetter(p, 'x', 'px'), y: gsap.quickSetter(p, 'y', 'px') }));
    const place = () =>
      setters.forEach((st, i) => {
        const ang = orbit.a + (i * Math.PI * 2) / 3;
        st.x(960 + 940 * Math.cos(ang) - 7);
        st.y(905 + 150 * Math.sin(ang) - 7);
      });
    place();
    tl.from(ptcs, { autoAlpha: 0, duration: 0.5 }, 0.7);
    s.loop(gsap.to(orbit, { a: Math.PI * 2, duration: 14, ease: 'none', repeat: -1, onUpdate: place }), 0.2);

    // Meridianos del globo
    const mers = qa<SVGEllipseElement>(el, '.mer');
    const g = { t: 0 };
    const spin = () => mers.forEach((m, i) => m.setAttribute('rx', (90 * Math.abs(Math.cos(g.t + (i * Math.PI) / 4))).toFixed(2)));
    spin();
    s.loop(gsap.to(g, { t: Math.PI, duration: 6, ease: 'none', repeat: -1, onUpdate: spin }), 0.2);

    // Search Bar: la búsqueda se escribe sola y aparecen resultados
    const typed = q(el, '.s-typed');
    const caret = q(el, '.s-caret');
    const results = qa(el, '.s-results rect');
    const search = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    search
      .fromTo(typed, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 1.3, ease: 'steps(8)' }, 0)
      .fromTo(caret, { x: -58 }, { x: 0, duration: 1.3, ease: 'steps(8)' }, 0)
      .fromTo(results, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: E, stagger: 0.12 }, 1.45)
      .to([typed, ...results], { autoAlpha: 0, duration: 0.4, ease: 'sine.in' }, 3.6)
      .set(typed, { autoAlpha: 1, scaleX: 0 }, 4.0);
    s.loop(search, 0.8);
    s.loop(gsap.fromTo(caret, { opacity: 1 }, { opacity: 0.1, duration: 0.5, ease: 'steps(1)', yoyo: true, repeat: -1 }), 0.8);

    // Podcast: ondas de sonido que salen del micrófono
    s.loop(
      gsap.to(qa(el, '.pod-w'), {
        opacity: 1,
        duration: 0.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        repeatDelay: 0.6,
        delay: (i: number) => Math.floor(i / 2) * 0.22,
      }),
      0.8,
    );

    // Chatbot: la conversación aparece en secuencia
    const bubbles = qa(el, '.c-b1, .c-b2, .c-b3');
    const chat = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    chat
      .fromTo(bubbles, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: E, stagger: 0.7 }, 0)
      .to(bubbles, { autoAlpha: 0, duration: 0.4, ease: 'sine.in' }, 4.2);
    s.loop(chat, 0.8);
    s.loop(gsap.to(qa(el, '.c-dot'), { y: -5, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.15 }), 0.8);

    // Reflejo del espejo
    s.loop(gsap.fromTo(q(el, '.mirror-sheen'), { x: -40 }, { x: 260, duration: 4.5, ease: 'sine.inOut', repeat: -1, repeatDelay: 1.5 }), 0.9);

    // Haces de luz que respiran levemente
    s.loop(gsap.to(qa(el, '.beam'), { opacity: 0.6, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.3, from: 'center' } }), 1.1);
  },
};

const personajes: SlideDef = {
  id: 'personajes',
  nav: C.personajes.nav,
  transition: 'push',
  html: () => `
    <div class="slide__bg bg-top"></div>
    <div class="slide__content">
      <div class="head">
        <p class="eyebrow">${esc(C.personajes.eyebrow)}</p>
        <h2 class="title">${esc(C.personajes.title)}</h2>
      </div>
      <span class="arrow left" aria-hidden="true">‹</span>
      <span class="arrow right" aria-hidden="true">›</span>
      <div class="cards">
        ${C.personajes.characters
          .map((ch) => {
            const art =
              ch.id === 'mascota'
                ? `<img src="${__MASCOT_SRC__}" alt="${esc(ch.alt)}" width="200" height="250" decoding="async">`
                : ch.id === 'protagonista'
                  ? heroine(esc(ch.alt))
                  : mentor(esc(ch.alt));
            return `<div class="pwrap${ch.selected ? ' is-sel' : ''}"><div class="pmove">
              ${ch.selected ? `<span class="badge">${esc(C.personajes.badge)}</span>` : ''}
              <div class="pcard">
                ${ch.selected ? '<span class="spin"></span>' : ''}
                <div class="pinner">
                  <div class="avatar-stage${ch.id === 'mascota' ? ' white' : ''}">${art}</div>
                  <p class="ptag">${esc(ch.tag)}</p>
                  <h3 class="pname${ch.name.length > 20 ? ' small' : ''}">${esc(ch.name)}</h3>
                  ${ch.attributes
                    .map(
                      (a) => `<div class="attr"><div class="row"><span>${esc(a.label)}</span><b data-v="${a.value}">${a.value}</b></div>
                      <div class="bar"><span class="fill" style="display:block;transform:scaleX(${a.value / 100})"></span></div></div>`,
                    )
                    .join('')}
                </div>
              </div>
            </div></div>`;
          })
          .join('')}
      </div>
    </div>`,
  enter(s) {
    const { el, tl } = s;
    up(tl, qa(el, '.head > *'), 0);
    const [a, b, c] = qa(el, '.pmove');
    tl.from(a, { x: -260, autoAlpha: 0, duration: 0.8, ease: E }, 0.1);
    tl.from(c, { x: 260, autoAlpha: 0, duration: 0.8, ease: E }, 0.1);
    tl.fromTo(b, { scale: 0.7, autoAlpha: 0 }, { scale: 1.06, autoAlpha: 1, duration: 0.8, ease: E }, 0.05);
    tl.from(qa(el, '.arrow'), { autoAlpha: 0, x: (i: number) => (i === 0 ? 30 : -30), duration: 0.6, ease: E }, 0.4);
    tl.from(q(el, '.badge'), { scale: 0, autoAlpha: 0, y: 20, duration: 0.6, ease: 'back.out(3)' }, 0.55);
    tl.from(qa(el, '.fill'), { scaleX: 0, duration: 0.6, ease: E, stagger: 0.03 }, 0.25);
    qa(el, '.attr b').forEach((n, i) => {
      const target = Number(n.dataset.v);
      const o = { v: 0 };
      tl.to(o, { v: target, duration: 0.6, ease: E, onUpdate: () => (n.textContent = String(Math.round(o.v))) }, 0.25 + i * 0.03);
    });
    s.loop(gsap.to(q(el, '.spin'), { rotation: 360, duration: 6, ease: 'none', repeat: -1 }), 0.6);
  },
};

const momentos: SlideDef = {
  id: 'momentos',
  nav: C.momentos.nav,
  transition: 'fade',
  html: () => `
    <div class="slide__bg bg-diag"></div>
    <div class="slide__content">
      <div class="head">
        <p class="eyebrow">${esc(C.momentos.eyebrow)}</p>
        <h2 class="display">${lines([C.momentos.title])}</h2>
      </div>
      <div class="mcards">
        ${C.momentos.cards
          .map(
            (m) => `<div class="mcard${m.tone !== 'default' ? ' ' + m.tone : ''}">
              <div class="num">${esc(m.n)}</div><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></div>`,
          )
          .join('')}
      </div>
    </div>`,
  enter({ el, tl }) {
    up(tl, q(el, '.eyebrow'), 0);
    maskUp(tl, qa(el, '.display .line'), 0.08);
    tl.from(qa(el, '.mcard'), { y: 90, autoAlpha: 0, duration: 0.8, ease: E, stagger: 0.12 }, 0.25);
    tl.from(qa(el, '.mcard .num'), { scale: 0.6, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.7)', stagger: 0.12 }, 0.4);
  },
};

const origen: SlideDef = {
  id: 'origen',
  nav: C.origen.nav,
  transition: 'push',
  html: () => `
    <div class="slide__bg bg-left"></div>
    <div class="slide__content">
      <div class="col">
        <p class="eyebrow">${esc(C.origen.eyebrow)}</p>
        <h2 class="title">${esc(C.origen.title)}</h2>
        <span class="sep"></span>
        <p class="lede">${esc(C.origen.body)}</p>
        <p class="big">${rich(C.origen.closing)}</p>
      </div>
      <div class="dialog">
        <span class="link"></span>
        <span class="spark-core"></span>
        <span class="msg"></span><span class="msg"></span><span class="msg rev"></span><span class="msg rev"></span>
        ${C.origen.people
          .map((p, i) => `<div class="person" style="left:${i === 0 ? 10 : 522}px"><div class="circle">${esc(p.initials)}</div><p class="pn">${esc(p.name)}</p></div>`)
          .join('')}
      </div>
    </div>`,
  enter(s) {
    const { el, tl } = s;
    up(tl, qa(el, '.col > *'), 0);
    const [p1, p2] = qa(el, '.person');
    tl.from(p1, { x: -220, autoAlpha: 0, duration: 0.8, ease: E }, 0.1);
    tl.from(p2, { x: 220, autoAlpha: 0, duration: 0.8, ease: E }, 0.1);
    tl.from(q(el, '.link'), { scaleX: 0, duration: 0.5, ease: 'power2.inOut' }, 0.55);
    tl.from(q(el, '.spark-core'), { scale: 0, autoAlpha: 0, duration: 0.5, ease: 'back.out(2.2)' }, 0.9);
    // Partículas que viajan por la línea en ambos sentidos
    qa(el, '.msg').forEach((m, i) => {
      const rev = m.classList.contains('rev');
      const t = gsap.timeline({ repeat: -1, delay: i * 0.9, repeatDelay: 0.6 });
      t.fromTo(m, { x: rev ? 252 : 0 }, { x: rev ? 0 : 252, duration: 2.2, ease: 'sine.inOut' }, 0)
        .fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'sine.out' }, 0)
        .to(m, { opacity: 0, duration: 0.4, ease: 'sine.in' }, 1.8);
      s.loop(t, 1.2);
    });
    s.loop(gsap.fromTo(q(el, '.spark-core'), { scale: 1 }, { scale: 1.25, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }), 1.4);
  },
};

const problema: SlideDef = {
  id: 'problema',
  nav: C.problema.nav,
  transition: 'fade',
  html: () => `
    <div class="slide__bg bg-gray">
      <span class="fog f1"></span><span class="fog f2"></span><span class="fog f3"></span>
      <span class="dawn"></span>
    </div>
    <div class="slide__content">
      <div class="col">
        <p class="eyebrow">${esc(C.problema.eyebrow)}</p>
        <h2 class="title">${esc(C.problema.title)}</h2>
        <span class="sep"></span>
        <div class="shifts">
          ${C.problema.shifts
            .map(
              (sh) => `<div class="shift"><span class="from">${esc(sh.from)}<span class="strike"></span></span>
              <svg class="to-arrow" viewBox="0 0 48 24" aria-hidden="true"><path d="M2 12h40M32 3l10 9-10 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span class="to">${esc(sh.to)}</span></div>`,
            )
            .join('')}
        </div>
        <p class="body">${esc(C.problema.body)}</p>
      </div>
    </div>`,
  enter(s) {
    const { el, tl } = s;
    tl.from(qa(el, '.fog'), { autoAlpha: 0, duration: 1.2, ease: 'sine.out', stagger: 0.1 }, 0);
    tl.from(q(el, '.dawn'), { autoAlpha: 0, scale: 0.7, duration: 1.2, ease: 'sine.out' }, 0);
    tl.fromTo(
      qa(el, '.col > .eyebrow, .col > .title, .col > .sep, .shift .from, .col > .body'),
      { filter: 'blur(20px)', autoAlpha: 0, y: 16 },
      { filter: 'blur(0px)', autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.06, clearProps: 'filter' },
      0,
    );
    tl.from(qa(el, '.strike'), { scaleX: 0, duration: 0.35, ease: 'power2.inOut', stagger: 0.08 }, 0.45);
    tl.from(qa(el, '.to-arrow'), { x: -24, autoAlpha: 0, duration: 0.4, ease: E, stagger: 0.08 }, 0.55);
    tl.from(qa(el, '.to'), { x: -40, autoAlpha: 0, duration: 0.5, ease: E, stagger: 0.08 }, 0.6);
    s.loop(gsap.to(q(el, '.dawn'), { scale: 1.06, opacity: 0.85, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 }), 1.2);
    const [f1, f2, f3] = qa(el, '.fog');
    s.loop(gsap.to(f1, { x: -120, y: 40, duration: 16, ease: 'sine.inOut', yoyo: true, repeat: -1 }), 0.5);
    s.loop(gsap.to(f2, { x: 90, y: -50, duration: 19, ease: 'sine.inOut', yoyo: true, repeat: -1 }), 0.5);
    s.loop(gsap.to(f3, { x: -70, y: 60, duration: 22, ease: 'sine.inOut', yoyo: true, repeat: -1 }), 0.5);
  },
};

const reveal: SlideDef = {
  id: 'reveal',
  nav: C.reveal.nav,
  transition: 'zoom',
  html: () => `
    <div class="slide__bg bg-center"></div>
    <div class="slide__content">
      <div class="head">
        <p class="eyebrow">${esc(C.reveal.eyebrow)}</p>
        <h2 class="q">${esc(C.reveal.question)}</h2>
      </div>
      <div class="reveal-fx" aria-hidden="true">
        <span class="flash"></span>
        ${[600, 900, 1300].map((d) => `<span class="wave" style="width:${d}px;height:${d}px;left:${-d / 2}px;top:${-d / 2}px"></span>`).join('')}
        ${Array.from({ length: 28 }, () => '<span class="spark"></span>').join('')}
      </div>
      ${ring()}
      <p class="big answer">${rich(C.reveal.answer)}</p>
    </div>`,
  enter(s) {
    const { el, tl, reduced } = s;
    up(tl, q(el, '.eyebrow'), 0);
    blurIn(tl, q(el, '.q'), 0.1);

    const ringEl = q(el, '.ring');
    const svgs = qa(el, '.ring svg');
    const glow = q(el, '.ring-glow');
    const logoEl = q(el, '.ring .logo');
    const answer = q(el, '.answer');
    const waves = qa(el, '.wave');
    const flash = q(el, '.flash');
    const sparks = qa(el, '.spark');

    gsap.set([ringEl, answer], { autoAlpha: 0 });
    gsap.set(waves, { scale: 0.1, opacity: 0 });
    gsap.set(glow, { opacity: 0.4 });

    // Ángulos repartidos con algo de variación (determinista)
    const angles = sparks.map((_, i) => (i / sparks.length) * Math.PI * 2 + Math.sin(i * 12.9898) * 0.12);

    const reveal = gsap.timeline({ paused: true });
    reveal
      .set(ringEl, { autoAlpha: 1 }, 0)
      .fromTo(flash, { opacity: 0, scale: 0.4 }, { opacity: 0.75, scale: 1, duration: 0.45, ease: 'sine.out' }, 0)
      .to(flash, { opacity: 0, duration: 1.1, ease: 'sine.inOut' }, 0.45)
      .to(waves, { keyframes: [{ opacity: 0.95, duration: 0.15 }, { opacity: 0, duration: 1.25, ease: 'sine.in' }], scale: 1, duration: 1.4, ease: 'power2.out', stagger: 0.16 }, 0.05)
      .fromTo(svgs, { rotation: -140, scale: 0.7, autoAlpha: 0 }, { rotation: 0, scale: 1, autoAlpha: 1, duration: 1.2, ease: E }, 0.1)
      .fromTo(logoEl, { filter: 'blur(28px)', scale: 1.1, autoAlpha: 0 }, { filter: 'blur(0px)', scale: 1, autoAlpha: 1, duration: 0.9, ease: E }, 0.35)
      .fromTo(
        sparks,
        { x: (i: number) => Math.cos(angles[i]) * 200, y: (i: number) => Math.sin(angles[i]) * 200, opacity: 0, scale: 1 },
        {
          keyframes: [{ opacity: 1, duration: 0.15 }, { opacity: 0, duration: 1.05, ease: 'sine.in' }],
          x: (i: number) => Math.cos(angles[i]) * (420 + (i % 4) * 50),
          y: (i: number) => Math.sin(angles[i]) * (250 + (i % 3) * 15),
          scale: 0.4,
          duration: 1.2,
          ease: 'power3.out',
        },
        0.2,
      )
      .fromTo(answer, { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: E }, 0.85);

    // Animaciones continuas tras la revelación
    let loops: gsap.core.Animation[] = [];
    const startLoops = () => {
      stopLoops();
      if (reduced) return;
      loops = s.add(() => [
        gsap.to(svgs, { rotation: '+=360', duration: 60, ease: 'none', repeat: -1 }),
        gsap.fromTo(glow, { opacity: 0.4 }, { opacity: 0.9, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
        ...sparks.map((sp, i) =>
          gsap.fromTo(
            sp,
            { x: Math.cos(angles[i]) * 230, y: Math.sin(angles[i]) * 230, opacity: 0, scale: 0.8 },
            {
              keyframes: [{ opacity: 0.9, duration: 0.3 }, { opacity: 0, duration: 2.1, ease: 'sine.in' }],
              x: Math.cos(angles[i]) * 470,
              y: Math.sin(angles[i]) * 270,
              scale: 0.3,
              duration: 2.4,
              ease: 'sine.out',
              repeat: -1,
              delay: (i * 0.37) % 2.4,
            },
          ),
        ),
      ]);
    };
    const stopLoops = () => {
      loops.forEach((l) => l.kill());
      loops = [];
    };
    reveal.eventCallback('onComplete', startLoops);

    s.steps.push({
      show: () => {
        stopLoops();
        reveal.timeScale(reduced ? 4 : 1).play();
      },
      hide: () => {
        stopLoops();
        gsap.set(sparks, { opacity: 0 });
        reveal.timeScale(reduced ? 4 : 2.2).reverse();
      },
      instant: () => {
        reveal.progress(1);
      },
    });
  },
};

const networking: SlideDef = {
  id: 'networking',
  nav: C.networking.nav,
  transition: 'push',
  html: () => {
    const sizes = [86, 64, 96, 72, 84, 60, 92, 70];
    const R = 300;
    const nodes = sizes.map((d, i) => {
      const a = ((i * 45 + 22.5) * Math.PI) / 180;
      return { d, a, x: 370 + R * Math.cos(a), y: 370 + R * Math.sin(a) };
    });
    return `
    <div class="slide__bg bg-right"></div>
    <div class="slide__content">
      <div class="col">
        <p class="eyebrow">${esc(C.networking.eyebrow)}</p>
        <h2 class="title">${lines(C.networking.title)}</h2>
        <span class="sep"></span>
        <p class="lede">${esc(C.networking.body)}</p>
        <div class="pills">${C.networking.pills.map((p) => `<span class="pill">${esc(p)}</span>`).join('')}</div>
      </div>
      <div class="net" aria-hidden="true">
        ${nodes.map((n) => `<span class="nline" style="width:${R}px;transform:rotate(${(n.a * 180) / Math.PI}deg)"></span>`).join('')}
        ${nodes.map((n) => `<span class="npulse" data-x="${n.x - 370}" data-y="${n.y - 370}" data-r="${R}"></span>`).join('')}
        ${nodes.map((n) => `<span class="node" style="width:${n.d}px;height:${n.d}px;left:${n.x - n.d / 2}px;top:${n.y - n.d / 2}px"></span>`).join('')}
        <span class="hub">${esc(C.networking.hub)}</span>
      </div>
    </div>`;
  },
  enter(s) {
    const { el, tl } = s;
    up(tl, q(el, '.eyebrow'), 0);
    maskUp(tl, qa(el, '.title .line'), 0.05);
    growX(tl, q(el, '.sep'), 0.35);
    up(tl, q(el, '.lede'), 0.4);
    up(tl, qa(el, '.pill'), 0.5);
    pop(tl, q(el, '.hub'), 0.15, { scale: 0.4 });
    pop(tl, qa(el, '.node'), 0.25, { stagger: 0.05 });
    tl.from(qa(el, '.nline'), { scaleX: 0, duration: 0.45, ease: E, stagger: 0.03 }, 0.6);
    qa(el, '.npulse').forEach((p, i) => {
      const x = Number(p.dataset.x);
      const y = Number(p.dataset.y);
      const k = 95 / Number(p.dataset.r); // termina en el borde del nodo central
      gsap.set(p, { x, y, opacity: 0 });
      const t = gsap.timeline({ repeat: -1, delay: i * 0.35, repeatDelay: 0.9 });
      t.fromTo(p, { x, y }, { x: x * k, y: y * k, duration: 1.9, ease: 'sine.in' }, 0)
        .fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0)
        .to(p, { opacity: 0, duration: 0.3 }, 1.6);
      s.loop(t, 1.15);
    });
  },
};

const gracias: SlideDef = {
  id: 'gracias',
  nav: C.gracias.nav,
  transition: 'fade',
  html: () => `
    <div class="slide__bg bg-right"></div>
    <div class="slide__content">
      <div class="col">
        <p class="eyebrow">${esc(C.gracias.eyebrow)}</p>
        <h2 class="display">${lines([C.gracias.title])}</h2>
        <span class="sep"></span>
        <p class="big">${lines(C.gracias.lines)}</p>
      </div>
      <span class="halo"></span>
      <div class="thanks-ring">${ring()}</div>
    </div>`,
  enter(s) {
    const { el, tl } = s;
    up(tl, q(el, '.eyebrow'), 0);
    maskUp(tl, qa(el, '.display .line'), 0.05);
    growX(tl, q(el, '.sep'), 0.35);
    maskUp(tl, qa(el, '.big .line'), 0.4);
    tl.from(q(el, '.halo'), { scale: 0.5, autoAlpha: 0, duration: 1, ease: E }, 0.05);
    gsap.set(q(el, '.ring-glow'), { opacity: 0.35 });
    spinIn(tl, qa(el, '.ring svg'), 0.05);
    blurIn(tl, q(el, '.ring .logo'), 0.3);
    ringLoops(s, el, 1.15);
    s.loop(gsap.to(q(el, '.thanks-ring'), { y: -12, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 }), 1.15);
    s.loop(gsap.to(q(el, '.halo'), { scale: 1.05, opacity: 0.8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }), 1.15);
  },
};

export const SLIDES: SlideDef[] = [
  portada, agenda, personajes, tunnel, linea, bienvenida, islas, momentos, origen, problema, reveal, networking, gracias,
];
